import React, { useState, useEffect } from 'react';
import { Plus, FileText, Download, Trash, Eye, CheckCircle, X, Calculator, DollarSign, Wrench, Edit, Printer, MessageCircle } from 'lucide-react';
import { cotizacionesAPI, clientesAPI, vehiculosAPI } from '../services/api';

const CotizacionesPage = () => {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [vehiculos, setVehiculos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showItems, setShowItems] = useState(null);
  const [editingCotizacion, setEditingCotizacion] = useState(null);
  const [formData, setFormData] = useState({ cliente_id: '', vehiculo_id: '', observaciones: '' });
  const [items, setItems] = useState([]);
  const [itemForm, setItemForm] = useState({
    descripcion: '',
    cantidad: 1,
    costo_real: 0,
    mano_obra: 0,
    porcentaje_ganancia: 30
  });
  const [showCalculations, setShowCalculations] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  useEffect(() => {
    if (formData.cliente_id) {
      cargarVehiculos(formData.cliente_id);
    }
  }, [formData.cliente_id]);

  const cargarDatos = async () => {
    try {
      const [cotizRes, clientRes] = await Promise.all([
        cotizacionesAPI.obtener(),
        clientesAPI.obtener()
      ]);
      setCotizaciones(cotizRes.data);
      setClientes(clientRes.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const cargarVehiculos = async (cliente_id) => {
    try {
      const response = await vehiculosAPI.obtenerPorCliente(cliente_id);
      setVehiculos(response.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Calcular precio sugerido para el item
  const calcularPrecioSugerido = (item) => {
    const costoBase = parseFloat(item.costo_real) || 0;
    const manoObra = parseFloat(item.mano_obra) || 0;
    const porcentaje = parseFloat(item.porcentaje_ganancia) || 0;
    const cantidad = parseInt(item.cantidad) || 1;
    
    // Aplicar ganancia solo al costo de la pieza
    const gananciaPropia = costoBase * (porcentaje / 100);
    const precioConGanancia = costoBase + gananciaPropia;
    
    // Distribuir mano de obra entre la cantidad de items
    const manoObraPorItem = manoObra / cantidad;
    
    // Precio unitario final
    const precioUnitario = precioConGanancia + manoObraPorItem;
    
    return precioUnitario.toFixed(2);
  };

  // Agregar item a la lista
  const agregarItem = () => {
    if (!itemForm.descripcion || itemForm.cantidad <= 0) {
      alert('Por favor complete descripción y cantidad');
      return;
    }

    const precioSugerido = calcularPrecioSugerido(itemForm);
    const nuevoItem = {
      ...itemForm,
      id: Date.now(),
      precio_unitario: parseFloat(precioSugerido),
      subtotal: parseFloat(precioSugerido) * parseInt(itemForm.cantidad)
    };

    setItems([...items, nuevoItem]);
    setItemForm({
      descripcion: '',
      cantidad: 1,
      costo_real: 0,
      mano_obra: 0,
      porcentaje_ganancia: 30
    });
  };

  // Eliminar item de la lista
  const eliminarItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Calcular total de la cotización
  const calcularTotal = () => {
    return items.reduce((sum, item) => sum + (item.subtotal || 0), 0).toFixed(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (items.length === 0) {
      alert('Debe agregar al menos un item a la cotización');
      return;
    }

    try {
      await cotizacionesAPI.crear({
        cliente_id: formData.cliente_id,
        vehiculo_id: formData.vehiculo_id,
        observaciones: formData.observaciones,
        items: items.map(item => ({
          descripcion: item.descripcion,
          cantidad: item.cantidad,
          precio_unitario: item.precio_unitario
        }))
      });
      
      setFormData({ cliente_id: '', vehiculo_id: '', observaciones: '' });
      setItems([]);
      setShowForm(false);
      cargarDatos();
    } catch (error) {
      console.error('Error:', error);
      alert('Error al crear la cotización');
    }
  };

  const handleDescargarPDF = async (id) => {
    try {
      const response = await cotizacionesAPI.generarPDF(id);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `cotizacion-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentElement.removeChild(link);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleAprobar = async (id) => {
    try {
      await cotizacionesAPI.actualizarEstado(id, 'aprobada');
      cargarDatos();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEditar = (cotizacion) => {
    setEditingCotizacion(cotizacion);
    setFormData({
      cliente_id: cotizacion.cliente_id,
      vehiculo_id: cotizacion.vehiculo_id,
      observaciones: cotizacion.observaciones || ''
    });
    // Cargar items si existen
    if (cotizacion.items && cotizacion.items.length > 0) {
      setItems(cotizacion.items.map(item => ({
        ...item,
        id: item.id || Date.now() + Math.random()
      })));
    }
    setShowForm(true);
  };

  const handleEliminar = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta cotización?')) {
      try {
        await cotizacionesAPI.eliminar(id);
        cargarDatos();
      } catch (error) {
        console.error('Error:', error);
        alert('Error al eliminar la cotización');
      }
    }
  };

  const handleImprimir = async (id) => {
    try {
      const response = await cotizacionesAPI.generarPDF(id);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const printWindow = window.open(url, '_blank');
      if (printWindow) {
        printWindow.onload = () => {
          printWindow.print();
        };
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al imprimir la cotización');
    }
  };

  const handleEnviarWhatsApp = (cotizacion) => {
    // Buscar el cliente para obtener su número de teléfono
    const cliente = clientes.find(c => c.id === cotizacion.cliente_id);
    
    if (!cliente || !cliente.celular) {
      alert('El cliente no tiene número de WhatsApp registrado');
      return;
    }

    // Limpiar el número de teléfono (quitar espacios, guiones, etc.)
    const numeroLimpio = cliente.celular.replace(/\D/g, '');
    
    // Crear el mensaje
    const mensaje = `Hola ${cotizacion.cliente_nombre}! 👋

Te enviamos tu cotización #${cotizacion.numero_cotizacion}

🚗 Vehículo: ${cotizacion.marca} ${cotizacion.modelo}
💰 Total: $${cotizacion.total?.toFixed(2)}

${cotizacion.observaciones ? `📝 Observaciones: ${cotizacion.observaciones}` : ''}

Para más detalles, contáctanos.`;

    // Crear la URL de WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;
    
    // Abrir WhatsApp en una nueva ventana
    window.open(urlWhatsApp, '_blank');
  };

  if (loading) return <div className="text-center py-8">Cargando...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Cotizaciones</h1>
        <button
          onClick={() => {
            setShowForm(true);
            setFormData({ cliente_id: '', vehiculo_id: '', observaciones: '' });
          }}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>Nueva Cotización</span>
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingCotizacion ? 'Editar Cotización' : 'Nueva Cotización'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingCotizacion(null);
                  setItems([]);
                  setFormData({ cliente_id: '', vehiculo_id: '', observaciones: '' });
                }}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Sección de Cliente y Vehículo */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cliente *
                  </label>
                  <select
                    value={formData.cliente_id}
                    onChange={(e) => setFormData({ ...formData, cliente_id: e.target.value, vehiculo_id: '' })}
                    required
                    className="input-field"
                  >
                    <option value="">Seleccionar Cliente</option>
                    {clientes.map((c) => (
                      <option key={c.id} value={c.id}>{c.nombre}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Vehículo *
                  </label>
                  <select
                    value={formData.vehiculo_id}
                    onChange={(e) => setFormData({ ...formData, vehiculo_id: e.target.value })}
                    required
                    disabled={!formData.cliente_id}
                    className="input-field"
                  >
                    <option value="">Seleccionar Vehículo</option>
                    {vehiculos.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.marca} {v.modelo} {v.anio ? `(${v.anio})` : ''} - {v.placa || 'Sin placa'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Observaciones
                </label>
                <textarea
                  placeholder="Notas adicionales sobre la cotización..."
                  value={formData.observaciones}
                  onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
                  rows="3"
                  className="input-field"
                />
              </div>

              {/* Sección de Items */}
              <div className="border-t pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Items de la Cotización</h3>
                  <button
                    type="button"
                    onClick={() => setShowCalculations(!showCalculations)}
                    className="text-sm text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                  >
                    <Calculator size={16} />
                    <span>{showCalculations ? 'Ocultar' : 'Mostrar'} Cálculos Internos</span>
                  </button>
                </div>

                {/* Formulario de Item */}
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Agregar Item</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Descripción *
                      </label>
                      <input
                        type="text"
                        placeholder="Ej: Cambio de aceite y filtro"
                        value={itemForm.descripcion}
                        onChange={(e) => setItemForm({ ...itemForm, descripcion: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cantidad *
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={itemForm.cantidad}
                        onChange={(e) => setItemForm({ ...itemForm, cantidad: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    {showCalculations && (
                      <>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center space-x-1">
                            <DollarSign size={14} />
                            <span>Costo Real (sin mano de obra)</span>
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={itemForm.costo_real}
                            onChange={(e) => setItemForm({ ...itemForm, costo_real: e.target.value })}
                            className="input-field"
                            placeholder="0.00"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center space-x-1">
                            <Wrench size={14} />
                            <span>Mano de Obra</span>
                          </label>
                          <input
                            type="number"
                            step="0.01"
                            min="0"
                            value={itemForm.mano_obra}
                            onChange={(e) => setItemForm({ ...itemForm, mano_obra: e.target.value })}
                            className="input-field"
                            placeholder="0.00"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            % Ganancia
                          </label>
                          <input
                            type="number"
                            step="1"
                            min="0"
                            max="100"
                            value={itemForm.porcentaje_ganancia}
                            onChange={(e) => setItemForm({ ...itemForm, porcentaje_ganancia: e.target.value })}
                            className="input-field"
                            placeholder="30"
                          />
                        </div>
                      </>
                    )}

                    <div className="bg-blue-50 p-3 rounded border border-blue-200">
                      <label className="block text-sm font-medium text-blue-900 mb-1">
                        Precio Unitario Sugerido
                      </label>
                      <div className="text-2xl font-bold text-blue-600">
                        ${calcularPrecioSugerido(itemForm)}
                      </div>
                      <div className="text-xs text-blue-700 mt-1">
                        Subtotal: ${(calcularPrecioSugerido(itemForm) * (parseInt(itemForm.cantidad) || 0)).toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={agregarItem}
                    className="btn-success flex items-center space-x-2"
                  >
                    <Plus size={18} />
                    <span>Agregar Item</span>
                  </button>
                </div>

                {/* Lista de Items */}
                {items.length > 0 && (
                  <div className="border rounded-lg overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Descripción</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Cantidad</th>
                          {showCalculations && (
                            <>
                              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Costo Real</th>
                              <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">M. de Obra</th>
                              <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">% Ganancia</th>
                            </>
                          )}
                          <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Precio Unit.</th>
                          <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Subtotal</th>
                          <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {items.map((item) => (
                          <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3 text-sm text-gray-900">{item.descripcion}</td>
                            <td className="px-4 py-3 text-sm text-center text-gray-700">{item.cantidad}</td>
                            {showCalculations && (
                              <>
                                <td className="px-4 py-3 text-sm text-right text-gray-600">
                                  ${parseFloat(item.costo_real).toFixed(2)}
                                </td>
                                <td className="px-4 py-3 text-sm text-right text-gray-600">
                                  ${parseFloat(item.mano_obra).toFixed(2)}
                                </td>
                                <td className="px-4 py-3 text-sm text-center text-gray-600">
                                  {item.porcentaje_ganancia}%
                                </td>
                              </>
                            )}
                            <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">
                              ${parseFloat(item.precio_unitario).toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-sm text-right font-bold text-blue-600">
                              ${parseFloat(item.subtotal).toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-center">
                              <button
                                type="button"
                                onClick={() => eliminarItem(item.id)}
                                className="p-1 text-red-600 hover:bg-red-50 rounded"
                              >
                                <Trash size={18} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-50 border-t-2 border-gray-300">
                        <tr>
                          <td colSpan={showCalculations ? 6 : 3} className="px-4 py-3 text-right font-bold text-gray-900">
                            TOTAL:
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className="text-2xl font-bold text-green-600">
                              ${calcularTotal()}
                            </span>
                          </td>
                          <td></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                )}

                {items.length === 0 && (
                  <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                    No hay items agregados. Agregue al menos uno para continuar.
                  </div>
                )}
              </div>

              {/* Botones de Acción */}
              <div className="flex justify-end space-x-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingCotizacion(null);
                    setItems([]);
                    setFormData({ cliente_id: '', vehiculo_id: '', observaciones: '' });
                  }}
                  className="btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={items.length === 0}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editingCotizacion ? 'Actualizar' : 'Crear'} Cotización ({items.length} items)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid gap-4">
        {cotizaciones.map((cotizacion) => (
          <div key={cotizacion.id} className="card border-l-4 border-l-blue-500 hover:shadow-xl transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <FileText size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{cotizacion.numero_cotizacion}</h3>
                    <p className="text-sm text-gray-500">
                      {new Date(cotizacion.fecha_creacion).toLocaleDateString('es-DO')}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-bold ml-auto ${
                    cotizacion.estado === 'aprobada' 
                      ? 'bg-green-100 text-green-800 border border-green-300' 
                      : 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                  }`}>
                    {cotizacion.estado?.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">CLIENTE</p>
                    <p className="text-sm font-bold text-gray-900">{cotizacion.cliente_nombre}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">VEHÍCULO</p>
                    <p className="text-sm font-bold text-gray-900">
                      {cotizacion.marca} {cotizacion.modelo}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">SUBTOTAL</p>
                    <p className="text-sm font-bold text-gray-900">
                      ${(cotizacion.subtotal || 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-600 font-semibold">TOTAL</p>
                    <p className="text-lg font-bold text-blue-600">
                      ${(cotizacion.total || 0).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Items expandibles */}
            {showItems === cotizacion.id && (
              <div className="border-t pt-4 mb-4">
                <h4 className="font-bold text-gray-900 mb-3">Detalles de Items:</h4>
                {cotizacion.items && cotizacion.items.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-3 py-2 text-left">Descripción</th>
                          <th className="px-3 py-2 text-center">Cantidad</th>
                          <th className="px-3 py-2 text-right">Precio</th>
                          <th className="px-3 py-2 text-right">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cotizacion.items.map((item, idx) => (
                          <tr key={idx} className="border-b hover:bg-gray-50">
                            <td className="px-3 py-2">{item.descripcion}</td>
                            <td className="px-3 py-2 text-center">{item.cantidad}</td>
                            <td className="px-3 py-2 text-right">
                              ${(item.precio_unitario || item.precio_item || 0).toFixed(2)}
                            </td>
                            <td className="px-3 py-2 text-right font-semibold">
                              ${((item.precio_unitario || item.precio_item || 0) * item.cantidad).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 italic">No hay items en esta cotización</p>
                )}
              </div>
            )}

            {/* Botones de acciones */}
            <div className="flex flex-wrap gap-2 border-t pt-4">
                <button
                  onClick={() => setShowItems(showItems === cotizacion.id ? null : cotizacion.id)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                  title="Ver detalles"
                >
                  <Eye size={20} />
                </button>
                
                <button
                  onClick={() => handleEditar(cotizacion)}
                  className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                  title="Editar cotización"
                >
                  <Edit size={20} />
                </button>
                
                <button
                  onClick={() => handleAprobar(cotizacion.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    cotizacion.estado === 'aprobada' 
                      ? 'text-gray-400 cursor-not-allowed' 
                      : 'text-green-600 hover:bg-green-50'
                  }`}
                  title={cotizacion.estado === 'aprobada' ? 'Ya aprobada' : 'Aprobar cotización'}
                  disabled={cotizacion.estado === 'aprobada'}
                >
                  <CheckCircle size={20} />
                </button>
                
                <button
                  onClick={() => handleImprimir(cotizacion.id)}
                  className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                  title="Imprimir cotización"
                >
                  <Printer size={20} />
                </button>
                
                <button
                  onClick={() => handleDescargarPDF(cotizacion.id)}
                  className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  title="Descargar PDF"
                >
                  <Download size={20} />
                </button>
                
                <button
                  onClick={() => handleEnviarWhatsApp(cotizacion)}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  title="Enviar por WhatsApp"
                >
                  <MessageCircle size={20} />
                </button>
                
                <button
                  onClick={() => handleEliminar(cotizacion.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Eliminar cotización"
                >
                  <Trash size={20} />
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    );
  };

export default CotizacionesPage;
