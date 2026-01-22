import React from 'react';
import { BarChart3, FileText, Users } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Cotizaciones Pendientes</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">12</p>
            </div>
            <FileText size={40} className="text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Clientes</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">45</p>
            </div>
            <Users size={40} className="text-green-600 opacity-20" />
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Ingresos Totales</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">$12,500</p>
            </div>
            <BarChart3 size={40} className="text-purple-600 opacity-20" />
          </div>
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Bienvenido a CotizApp</h2>
        <p className="text-gray-600 mb-4">
          Sistema completo para la gestión de cotizaciones y facturas de servicios automotrices.
        </p>
        <ul className="space-y-2 text-gray-600">
          <li>✓ Gestión de clientes y vehículos</li>
          <li>✓ Creación de cotizaciones con múltiples items</li>
          <li>✓ Cálculo automático de precios, ITE BIS y ganancias</li>
          <li>✓ Generación de PDFs para impresión</li>
          <li>✓ Seguimiento de estado (pendiente/aprobada)</li>
          <li>✓ Configuración de empresa y logo</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
