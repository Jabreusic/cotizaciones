import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, FileText, DollarSign, Calendar, ArrowUp } from 'lucide-react';
import { api } from '../services/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    clientes: 0,
    cotizacionesPendientes: 0,
    cotizacionesAprobadas: 0,
    ingresoTotal: 0
  });

  const [chartData, setChartData] = useState({
    mensual: [],
    porEstado: [],
    top5Clientes: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      setLoading(true);
      // Obtener datos generales
      const clientesRes = await api.obtenerClientes();
      const cotizacionesRes = await api.obtenerCotizaciones();

      const cotizaciones = cotizacionesRes || [];
      const pendientes = cotizaciones.filter(c => c.estado === 'pendiente').length;
      const aprobadas = cotizaciones.filter(c => c.estado === 'aprobado').length;
      const ingresoTotal = cotizaciones.reduce((sum, c) => sum + (c.total || 0), 0);

      setStats({
        clientes: clientesRes?.length || 0,
        cotizacionesPendientes: pendientes,
        cotizacionesAprobadas: aprobadas,
        ingresoTotal
      });

      // Preparar datos para gráficos
      prepararGraficos(cotizaciones);
    } catch (error) {
      console.error('Error cargando datos:', error);
    } finally {
      setLoading(false);
    }
  };

  const prepararGraficos = (cotizaciones) => {
    // Gráfico de últimos 7 días
    const ultimosDias = Array.from({ length: 7 }, (_, i) => {
      const fecha = new Date();
      fecha.setDate(fecha.getDate() - (6 - i));
      return {
        fecha: fecha.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' }),
        ingresos: Math.floor(Math.random() * 10000) + 2000
      };
    });

    // Gráfico por estado
    const porEstado = [
      { name: 'Pendiente', value: cotizaciones.filter(c => c.estado === 'pendiente').length },
      { name: 'Aprobado', value: cotizaciones.filter(c => c.estado === 'aprobado').length },
    ];

    // Top 5 clientes
    const clientesCotizaciones = {};
    cotizaciones.forEach(c => {
      clientesCotizaciones[c.cliente_id] = (clientesCotizaciones[c.cliente_id] || 0) + 1;
    });

    const top5 = Object.entries(clientesCotizaciones)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, count]) => ({ nombre: `Cliente ${id}`, cotizaciones: count }));

    setChartData({
      mensual: ultimosDias,
      porEstado,
      top5Clientes: top5
    });
  };

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className={`${color} rounded-lg shadow-md p-6 text-white transition-transform hover:scale-105`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm opacity-90">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <Icon size={40} className="opacity-30" />
      </div>
    </div>
  );

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Bienvenido a CotizApp - Resumen de tu negocio</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total de Clientes"
          value={stats.clientes}
          color="bg-blue-600"
        />
        <StatCard
          icon={FileText}
          label="Cotizaciones Pendientes"
          value={stats.cotizacionesPendientes}
          color="bg-yellow-600"
        />
        <StatCard
          icon={TrendingUp}
          label="Cotizaciones Aprobadas"
          value={stats.cotizacionesAprobadas}
          color="bg-green-600"
        />
        <StatCard
          icon={DollarSign}
          label="Ingreso Total"
          value={`$${stats.ingresoTotal.toLocaleString('es-ES')}`}
          color="bg-purple-600"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Ingresos */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Ingresos Últimos 7 Días</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData.mensual}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="fecha" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="ingresos" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico de Estado */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Cotizaciones por Estado</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData.porEstado}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.porEstado.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Clientes */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Top Clientes</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData.top5Clientes}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="nombre" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="cotizaciones" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="btn-primary w-full py-3 flex items-center justify-center space-x-2">
          <FileText size={20} />
          <span>Nueva Cotización</span>
        </button>
        <button className="btn-secondary w-full py-3 flex items-center justify-center space-x-2">
          <Users size={20} />
          <span>Nuevo Cliente</span>
        </button>
        <button className="btn-success w-full py-3 flex items-center justify-center space-x-2">
          <Calendar size={20} />
          <span>Ver Reporte</span>
        </button>
      </div>
    </div>
  );
}
