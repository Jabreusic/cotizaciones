import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash, Phone, Mail, Car } from 'lucide-react';
import { clientesAPI, vehiculosAPI } from '../services/api';

const ClientesPage = () => {
  const [clientes, setClientes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ nombre: '', celular: '', correo: '' });
  const [loading, setLoading] = useState(true);
  
  // Estados para vehículos
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [selectedClienteId, setSelectedClienteId] = useState(null);
  const [vehicleFormData, setVehicleFormData] = useState({ 
    marca: '', 
    modelo: '', 
    anio: '', 
    vin: '', 
    placa: '' 
  });
  const [editingVehicleId, setEditingVehicleId] = useState(null);
  const [vehiculos, setVehiculos] = useState({});

  useEffect(() => {
    cargarClientes();
  }, []);

  const cargarClientes = async () => {
    try {
      const response = await clientesAPI.obtener();
      setClientes(response.data);
      
      // Cargar vehículos para cada cliente
      const vehiculosPromises = response.data.map(cliente => 
        cargarVehiculosCliente(cliente.id)
      );
      await Promise.all(vehiculosPromises);
    } catch (error) {
      console.error('Error al cargar clientes:', error);
    } finally {
      setLoading(false);
    }
  };

  const cargarVehiculosCliente = async (clienteId) => {
    try {
      const response = await vehiculosAPI.obtenerPorCliente(clienteId);
      setVehiculos(prev => ({ ...prev, [clienteId]: response.data }));
    } catch (error) {
      console.error('Error al cargar vehículos:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await clientesAPI.actualizar(editingId, formData);
        setEditingId(null);
      } else {
        await clientesAPI.crear(formData);
      }
      setFormData({ nombre: '', celular: '', correo: '' });
      setShowForm(false);
      cargarClientes();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEdit = (cliente) => {
    setFormData(cliente);
    setEditingId(cliente.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro?')) {
      try {
        await clientesAPI.eliminar(id);
        cargarClientes();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  // Funciones para vehículos
  const handleAddVehicle = (clienteId) => {
    setSelectedClienteId(clienteId);
    setVehicleFormData({ marca: '', modelo: '', anio: '', vin: '', placa: '' });
    setEditingVehicleId(null);
    setShowVehicleForm(true);
  };

  const handleEditVehicle = (vehicle, clienteId) => {
    setSelectedClienteId(clienteId);
    setVehicleFormData(vehicle);
    setEditingVehicleId(vehicle.id);
    setShowVehicleForm(true);
  };

  const handleVehicleSubmit = async (e) => {
    e.preventDefault();
    try {
      const vehicleData = {
        ...vehicleFormData,
        cliente_id: selectedClienteId,
        anio: vehicleFormData.anio ? parseInt(vehicleFormData.anio) : null
      };

      if (editingVehicleId) {
        await vehiculosAPI.actualizar(editingVehicleId, vehicleData);
      } else {
        await vehiculosAPI.crear(vehicleData);
      }

      setShowVehicleForm(false);
      setVehicleFormData({ marca: '', modelo: '', anio: '', vin: '', placa: '' });
      setEditingVehicleId(null);
      await cargarVehiculosCliente(selectedClienteId);
    } catch (error) {
      console.error('Error al guardar vehículo:', error);
      alert('Error al guardar vehículo');
    }
  };

  const handleDeleteVehicle = async (vehicleId, clienteId) => {
    if (window.confirm('¿Está seguro de eliminar este vehículo?')) {
      try {
        await vehiculosAPI.eliminar(vehicleId);
        await cargarVehiculosCliente(clienteId);
      } catch (error) {
        console.error('Error al eliminar vehículo:', error);
        alert('Error al eliminar vehículo');
      }
    }
  };

  if (loading) return <div className="text-center py-8">Cargando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingId(null);
            setFormData({ nombre: '', celular: '', correo: '' });
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Nuevo Cliente</span>
        </button>
      </div>

      {showForm && (
        <div className="card bg-blue-50 border-blue-200">
          <h2 className="text-xl font-bold mb-4">
            {editingId ? 'Editar Cliente' : 'Nuevo Cliente'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Nombre"
              value={formData.nombre}
              onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
              required
              className="input-field"
            />
            <input
              type="tel"
              placeholder="Celular"
              value={formData.celular}
              onChange={(e) => setFormData({ ...formData, celular: e.target.value })}
              className="input-field"
            />
            <input
              type="email"
              placeholder="Correo"
              value={formData.correo}
              onChange={(e) => setFormData({ ...formData, correo: e.target.value })}
              className="input-field"
            />
            <div className="flex space-x-2">
              <button type="submit" className="btn-primary">Guardar</button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {showVehicleForm && (
        <div className="card bg-green-50 border-green-200">
          <h2 className="text-xl font-bold mb-4">
            {editingVehicleId ? 'Editar Vehículo' : 'Nuevo Vehículo'}
          </h2>
          <form onSubmit={handleVehicleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Marca *"
                value={vehicleFormData.marca}
                onChange={(e) => setVehicleFormData({ ...vehicleFormData, marca: e.target.value })}
                required
                className="input-field"
              />
              <input
                type="text"
                placeholder="Modelo *"
                value={vehicleFormData.modelo}
                onChange={(e) => setVehicleFormData({ ...vehicleFormData, modelo: e.target.value })}
                required
                className="input-field"
              />
              <input
                type="number"
                placeholder="Año"
                value={vehicleFormData.anio}
                onChange={(e) => setVehicleFormData({ ...vehicleFormData, anio: e.target.value })}
                className="input-field"
                min="1900"
                max="2100"
              />
              <input
                type="text"
                placeholder="VIN"
                value={vehicleFormData.vin}
                onChange={(e) => setVehicleFormData({ ...vehicleFormData, vin: e.target.value })}
                className="input-field"
              />
              <input
                type="text"
                placeholder="Placa"
                value={vehicleFormData.placa}
                onChange={(e) => setVehicleFormData({ ...vehicleFormData, placa: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="flex space-x-2">
              <button type="submit" className="btn-primary">Guardar Vehículo</button>
              <button
                type="button"
                onClick={() => {
                  setShowVehicleForm(false);
                  setVehicleFormData({ marca: '', modelo: '', anio: '', vin: '', placa: '' });
                }}
                className="btn-secondary"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid gap-4">
        {clientes.map((cliente) => (
          <div key={cliente.id} className="card hover:shadow-lg">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900">{cliente.nombre}</h3>
                <div className="flex items-center space-x-4 text-gray-600 mt-2">
                  {cliente.celular && (
                    <div className="flex items-center space-x-1">
                      <Phone size={16} />
                      <span>{cliente.celular}</span>
                    </div>
                  )}
                  {cliente.correo && (
                    <div className="flex items-center space-x-1">
                      <Mail size={16} />
                      <span>{cliente.correo}</span>
                    </div>
                  )}
                </div>

                {/* Sección de vehículos */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center space-x-2 text-gray-700">
                      <Car size={18} />
                      <span className="font-semibold">
                        Vehículos ({vehiculos[cliente.id]?.length || 0})
                      </span>
                    </div>
                    <button
                      onClick={() => handleAddVehicle(cliente.id)}
                      className="text-sm bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg flex items-center space-x-1"
                    >
                      <Plus size={14} />
                      <span>Agregar</span>
                    </button>
                  </div>

                  {vehiculos[cliente.id] && vehiculos[cliente.id].length > 0 ? (
                    <div className="space-y-2">
                      {vehiculos[cliente.id].map((vehiculo) => (
                        <div 
                          key={vehiculo.id} 
                          className="bg-gray-50 p-3 rounded-lg flex justify-between items-center"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">
                              {vehiculo.marca} {vehiculo.modelo}
                              {vehiculo.anio && <span className="text-gray-600"> ({vehiculo.anio})</span>}
                            </div>
                            <div className="text-sm text-gray-600 space-x-3">
                              {vehiculo.placa && <span>Placa: {vehiculo.placa}</span>}
                              {vehiculo.vin && <span>VIN: {vehiculo.vin}</span>}
                            </div>
                          </div>
                          <div className="flex space-x-1">
                            <button
                              onClick={() => handleEditVehicle(vehiculo, cliente.id)}
                              className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                            >
                              <Edit size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteVehicle(vehiculo.id, cliente.id)}
                              className="p-1 text-red-600 hover:bg-red-50 rounded"
                            >
                              <Trash size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No hay vehículos registrados</p>
                  )}
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(cliente)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                >
                  <Edit size={20} />
                </button>
                <button
                  onClick={() => handleDelete(cliente.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientesPage;
