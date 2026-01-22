import { lazy, Suspense } from 'react';

// Lazy loading para componentes pesados
export const DashboardNew = lazy(() => import('../pages/DashboardNew'));
export const ClientesPage = lazy(() => import('../pages/ClientesPage'));
export const CotizacionesPage = lazy(() => import('../pages/CotizacionesPage'));
export const ConfiguracionPage = lazy(() => import('../pages/ConfiguracionPage'));

// Componente de fallback de loading
export const PageLoader = () => (
  <div className="flex items-center justify-center h-96">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

// HOC para wrappear componentes lazy
export const withLazyLoad = (Component) => {
  return (props) => (
    <Suspense fallback={<PageLoader />}>
      <Component {...props} />
    </Suspense>
  );
};
