import React from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { clientesAPI } from '../services/api';

const ClientesScreen = () => {
  const [clientes, setClientes] = useState([]);
  const [nombre, setNombre] = useState('');
  const [celular, setCelular] = useState('');
  const [correo, setCorreo] = useState('');

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try {
      const response = await clientesAPI.obtener();
      setClientes(response.data);
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'No se pudieron cargar los clientes');
    }
  };

  const agregarCliente = async () => {
    if (!nombre) {
      Alert.alert('Error', 'El nombre es requerido');
      return;
    }

    try {
      await clientesAPI.crear({ nombre, celular, correo });
      setNombre('');
      setCelular('');
      setCorreo('');
      cargarClientes();
      Alert.alert('Éxito', 'Cliente agregado correctamente');
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'No se pudo agregar el cliente');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Clientes</Text>
      </View>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nombre"
          value={nombre}
          onChangeText={setNombre}
        />
        <TextInput
          style={styles.input}
          placeholder="Celular"
          value={celular}
          onChangeText={setCelular}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Correo"
          value={correo}
          onChangeText={setCorreo}
          keyboardType="email-address"
        />
        <TouchableOpacity style={styles.button} onPress={agregarCliente}>
          <Text style={styles.buttonText}>Agregar Cliente</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.list}>
        {clientes.map((cliente) => (
          <View key={cliente.id} style={styles.clienteCard}>
            <Text style={styles.clienteName}>{cliente.nombre}</Text>
            <Text style={styles.clienteInfo}>{cliente.celular}</Text>
            <Text style={styles.clienteInfo}>{cliente.correo}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16
  },
  header: {
    marginBottom: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333'
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 20,
    elevation: 2
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    fontSize: 14
  },
  button: {
    backgroundColor: '#0066cc',
    borderRadius: 6,
    padding: 12,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  },
  list: {
    gap: 12
  },
  clienteCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    elevation: 2
  },
  clienteName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8
  },
  clienteInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  }
});

export default ClientesScreen;
