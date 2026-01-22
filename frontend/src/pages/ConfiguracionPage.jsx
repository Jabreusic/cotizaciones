import React, { useState, useEffect } from 'react';
import { Save, Upload } from 'lucide-react';
import { empresaAPI } from '../services/api';

const ConfiguracionPage = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    numero: '',
    direccion: '',
    telefono: '',
    email: ''
  });
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    cargarEmpresa();
  }, []);

  const cargarEmpresa = async () => {
    try {
      const response = await empresaAPI.obtener();
      if (response.data && response.data.id) {
        setFormData(response.data);
        if (response.data.logo) {
          setLogoPreview(`data:image/png;base64,${response.data.logo}`);
        }
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await empresaAPI.actualizar(formData, logo);
      setMessage('Empresa actualizada correctamente');
      setTimeout(() => setMessage(''), 3000);
      cargarEmpresa();
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error al actualizar empresa');
    }
  };

  if (loading) return <div className="text-center py-8">Cargando...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Configuración de Empresa</h1>

      {message && (
        <div className={`p-4 rounded-lg mb-6 ${message.includes('correctamente') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Información de la Empresa</h2>

          <input
            type="text"
            placeholder="Nombre de Empresa"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            className="input-field"
          />

          <input
            type="text"
            placeholder="Número de RNC o Cédula"
            value={formData.numero}
            onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
            className="input-field"
          />

          <textarea
            placeholder="Dirección"
            value={formData.direccion}
            onChange={(e) => setFormData({ ...formData, direccion: e.target.value })}
            rows="2"
            className="input-field"
          />

          <input
            type="tel"
            placeholder="Teléfono"
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            className="input-field"
          />

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="input-field"
          />
        </div>

        <div className="space-y-4 border-t pt-6">
          <h2 className="text-xl font-bold text-gray-900">Logo de la Empresa</h2>

          {logoPreview && (
            <div className="mb-4">
              <img src={logoPreview} alt="Logo Preview" className="h-32 object-contain" />
            </div>
          )}

          <label className="flex items-center justify-center px-4 py-6 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
            <input
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
              className="hidden"
            />
            <div className="flex items-center space-x-2 text-gray-600">
              <Upload size={20} />
              <span>Seleccionar Logo</span>
            </div>
          </label>
        </div>

        <button type="submit" className="btn-primary flex items-center space-x-2 w-full justify-center">
          <Save size={20} />
          <span>Guardar Cambios</span>
        </button>
      </form>
    </div>
  );
};

export default ConfiguracionPage;
