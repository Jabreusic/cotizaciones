import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';

describe('Layout Component', () => {
  it('debería renderizar el componente', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Contenido Test</div>
        </Layout>
      </BrowserRouter>
    );
    
    expect(screen.getByText('CotizApp')).toBeInTheDocument();
  });

  it('debería mostrar el menú de navegación', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Contenido</div>
        </Layout>
      </BrowserRouter>
    );
    
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Clientes')).toBeInTheDocument();
    expect(screen.getByText('Cotizaciones')).toBeInTheDocument();
  });

  it('debería renderizar el contenido hijo', () => {
    render(
      <BrowserRouter>
        <Layout>
          <div>Mi Contenido de Prueba</div>
        </Layout>
      </BrowserRouter>
    );
    
    expect(screen.getByText('Mi Contenido de Prueba')).toBeInTheDocument();
  });
});
