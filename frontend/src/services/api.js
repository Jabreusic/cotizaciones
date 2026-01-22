import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Clientes
export const clientesAPI = {
  obtener: () => api.get('/clientes'),
  obtenerPorId: (id) => api.get(`/clientes/${id}`),
  crear: (datos) => api.post('/clientes', datos),
  actualizar: (id, datos) => api.put(`/clientes/${id}`, datos),
  eliminar: (id) => api.delete(`/clientes/${id}`)
};

// Vehículos
export const vehiculosAPI = {
  obtener: () => api.get('/vehiculos'),
  obtenerPorCliente: (cliente_id) => api.get(`/vehiculos/cliente/${cliente_id}`),
  crear: (datos) => api.post('/vehiculos', datos),
  actualizar: (id, datos) => api.put(`/vehiculos/${id}`, datos),
  eliminar: (id) => api.delete(`/vehiculos/${id}`)
};

// Cotizaciones
export const cotizacionesAPI = {
  obtener: () => api.get('/cotizaciones'),
  obtenerPorId: (id) => api.get(`/cotizaciones/${id}`),
  crear: (datos) => api.post('/cotizaciones', datos),
  actualizar: (id, datos) => api.put(`/cotizaciones/${id}`, datos),
  eliminar: (id) => api.delete(`/cotizaciones/${id}`),
  actualizarEstado: (id, estado) => api.put(`/cotizaciones/${id}/estado`, { estado }),
  agregarItem: (cotizacion_id, datos) => api.post(`/cotizaciones/${cotizacion_id}/items`, datos),
  actualizarItem: (item_id, datos) => api.put(`/cotizaciones/items/${item_id}`, datos),
  eliminarItem: (item_id) => api.delete(`/cotizaciones/items/${item_id}`),
  generarPDF: (id) => api.get(`/cotizaciones/${id}/pdf`, { responseType: 'blob' })
};

// Empresa
export const empresaAPI = {
  obtener: () => api.get('/empresa'),
  actualizar: (datos, logo) => {
    const formData = new FormData();
    formData.append('nombre', datos.nombre);
    formData.append('numero', datos.numero);
    formData.append('direccion', datos.direccion);
    formData.append('telefono', datos.telefono);
    formData.append('email', datos.email);
    if (logo) {
      formData.append('logo', logo);
    }
    return api.put('/empresa', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  }
};

export default api;
