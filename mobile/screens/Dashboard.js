import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const Dashboard = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>CotizApp</Text>
        <Text style={styles.subtitle}>Sistema de Cotizaciones</Text>
      </View>

      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>12</Text>
          <Text style={styles.cardLabel}>Cotizaciones Pendientes</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>45</Text>
          <Text style={styles.cardLabel}>Clientes</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>$12,500</Text>
          <Text style={styles.cardLabel}>Ingresos</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Características</Text>
        <Text style={styles.featureItem}>✓ Gestión de clientes</Text>
        <Text style={styles.featureItem}>✓ Crear cotizaciones</Text>
        <Text style={styles.featureItem}>✓ Cálculos automáticos</Text>
        <Text style={styles.featureItem}>✓ Generar PDFs</Text>
        <Text style={styles.featureItem}>✓ Seguimiento de estado</Text>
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
    marginBottom: 20,
    paddingTop: 10
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333'
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4
  },
  cardContainer: {
    marginBottom: 20,
    gap: 12
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84
  },
  cardNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0066cc'
  },
  cardLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 8
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    elevation: 2
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12
  },
  featureItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8
  }
});

export default Dashboard;
