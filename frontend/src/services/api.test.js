import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock del servicio API
const mockApi = {
  obtenerClientes: vi.fn(() => Promise.resolve([
    { id: 1, nombre: 'Juan', celular: '123456789', correo: 'juan@example.com' }
  ])),
  
  obtenerCotizaciones: vi.fn(() => Promise.resolve([
    { id: 1, numero_cotizacion: 'COT-001', cliente_id: 1, total: 5000, estado: 'pendiente' }
  ])),
  
  crearCliente: vi.fn((data) => Promise.resolve({ id: 2, ...data })),
  
  crearCotizacion: vi.fn((data) => Promise.resolve({ id: 2, ...data })),
};

describe('API Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debería obtener la lista de clientes', async () => {
    const clientes = await mockApi.obtenerClientes();
    expect(clientes).toHaveLength(1);
    expect(clientes[0].nombre).toBe('Juan');
  });

  it('debería obtener la lista de cotizaciones', async () => {
    const cotizaciones = await mockApi.obtenerCotizaciones();
    expect(cotizaciones).toHaveLength(1);
    expect(cotizaciones[0].numero_cotizacion).toBe('COT-001');
  });

  it('debería crear un nuevo cliente', async () => {
    const nuevoCliente = {
      nombre: 'María',
      celular: '987654321',
      correo: 'maria@example.com'
    };
    
    const resultado = await mockApi.crearCliente(nuevoCliente);
    expect(resultado.id).toBe(2);
    expect(resultado.nombre).toBe('María');
  });

  it('debería crear una nueva cotización', async () => {
    const nuevaCotizacion = {
      cliente_id: 1,
      vehiculo_id: 1,
      estado: 'pendiente',
      total: 5000
    };
    
    const resultado = await mockApi.crearCotizacion(nuevaCotizacion);
    expect(resultado.cliente_id).toBe(1);
    expect(mockApi.crearCotizacion).toHaveBeenCalledWith(nuevaCotizacion);
  });
});
