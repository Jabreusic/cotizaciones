import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ClientesPage from './pages/ClientesPage';
import CotizacionesPage from './pages/CotizacionesPage';
import ConfiguracionPage from './pages/ConfiguracionPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/cotizaciones" element={<CotizacionesPage />} />
          <Route path="/configuracion" element={<ConfiguracionPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
