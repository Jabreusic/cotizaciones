import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const clientesAPI = {
  obtener: () => api.get('/clientes'),
  crear: (datos) => api.post('/clientes', datos)
};

export const vehiculosAPI = {
  obtenerPorCliente: (cliente_id) => api.get(`/vehiculos/cliente/${cliente_id}`),
  crear: (datos) => api.post('/vehiculos', datos)
};

export const cotizacionesAPI = {
  obtener: () => api.get('/cotizaciones'),
  obtenerPorId: (id) => api.get(`/cotizaciones/${id}`),
  crear: (datos) => api.post('/cotizaciones', datos),
  actualizarEstado: (id, estado) => api.put(`/cotizaciones/${id}/estado`, { estado }),
  agregarItem: (cotizacion_id, datos) => api.post(`/cotizaciones/${cotizacion_id}/items`, datos)
};

export default api;
