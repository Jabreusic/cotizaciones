import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  es: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      clientes: 'Clientes',
      cotizaciones: 'Cotizaciones',
      configuracion: 'Configuración',
      cerrarSesion: 'Cerrar Sesión',
      
      // Dashboard
      bienvenido: 'Bienvenido a CotizApp',
      resumenNegocio: 'Resumen de tu negocio',
      totalClientes: 'Total de Clientes',
      cotizacionesPendientes: 'Cotizaciones Pendientes',
      cotizacionesAprobadas: 'Cotizaciones Aprobadas',
      ingresoTotal: 'Ingreso Total',
      ingresosUltimos7Dias: 'Ingresos Últimos 7 Días',
      cotizacionesPorEstado: 'Cotizaciones por Estado',
      topClientes: 'Top Clientes',
      nuevaCotizacion: 'Nueva Cotización',
      nuevoCliente: 'Nuevo Cliente',
      verReporte: 'Ver Reporte',
      
      // Clientes
      agregarCliente: 'Agregar Cliente',
      nombre: 'Nombre',
      celular: 'Celular',
      correo: 'Correo',
      editar: 'Editar',
      eliminar: 'Eliminar',
      guardar: 'Guardar',
      cancelar: 'Cancelar',
      
      // Cotizaciones
      nuevaCotizacionForm: 'Nueva Cotización',
      cliente: 'Cliente',
      vehiculo: 'Vehículo',
      descripcion: 'Descripción',
      cantidad: 'Cantidad',
      precio: 'Precio',
      subtotal: 'Subtotal',
      itebis: 'ITEBIS',
      total: 'Total',
      agregar: 'Agregar',
      descargarPDF: 'Descargar PDF',
      
      // Mensajes
      guardado: 'Guardado exitosamente',
      error: 'Error al procesar la solicitud',
      confirmacion: '¿Está seguro?',
      cargando: 'Cargando...',
      
      // Estados
      pendiente: 'Pendiente',
      aprobado: 'Aprobado',
      rechazado: 'Rechazado',
    }
  },
  en: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      clientes: 'Clients',
      cotizaciones: 'Quotations',
      configuracion: 'Settings',
      cerrarSesion: 'Logout',
      
      // Dashboard
      bienvenido: 'Welcome to CotizApp',
      resumenNegocio: 'Business Overview',
      totalClientes: 'Total Clients',
      cotizacionesPendientes: 'Pending Quotations',
      cotizacionesAprobadas: 'Approved Quotations',
      ingresoTotal: 'Total Income',
      ingresosUltimos7Dias: 'Income Last 7 Days',
      cotizacionesPorEstado: 'Quotations by Status',
      topClientes: 'Top Clients',
      nuevaCotizacion: 'New Quotation',
      nuevoCliente: 'New Client',
      verReporte: 'View Report',
      
      // Clientes
      agregarCliente: 'Add Client',
      nombre: 'Name',
      celular: 'Phone',
      correo: 'Email',
      editar: 'Edit',
      eliminar: 'Delete',
      guardar: 'Save',
      cancelar: 'Cancel',
      
      // Cotizaciones
      nuevaCotizacionForm: 'New Quotation',
      cliente: 'Client',
      vehiculo: 'Vehicle',
      descripcion: 'Description',
      cantidad: 'Quantity',
      precio: 'Price',
      subtotal: 'Subtotal',
      itebis: 'VAT',
      total: 'Total',
      agregar: 'Add',
      descargarPDF: 'Download PDF',
      
      // Mensajes
      guardado: 'Successfully saved',
      error: 'Error processing request',
      confirmacion: 'Are you sure?',
      cargando: 'Loading...',
      
      // Estados
      pendiente: 'Pending',
      aprobado: 'Approved',
      rechazado: 'Rejected',
    }
  },
  pt: {
    translation: {
      // Navigation
      dashboard: 'Dashboard',
      clientes: 'Clientes',
      cotizaciones: 'Cotações',
      configuracion: 'Configurações',
      cerrarSesion: 'Sair',
      
      // Dashboard
      bienvenido: 'Bem-vindo ao CotizApp',
      resumenNegocio: 'Resumo do Negócio',
      totalClientes: 'Total de Clientes',
      cotizacionesPendientes: 'Cotações Pendentes',
      cotizacionesAprobadas: 'Cotações Aprovadas',
      ingresoTotal: 'Receita Total',
      ingresosUltimos7Dias: 'Receita Últimos 7 Dias',
      cotizacionesPorEstado: 'Cotações por Status',
      topClientes: 'Principais Clientes',
      nuevaCotizacion: 'Nova Cotação',
      nuevoCliente: 'Novo Cliente',
      verReporte: 'Ver Relatório',
      
      // Clientes
      agregarCliente: 'Adicionar Cliente',
      nombre: 'Nome',
      celular: 'Telefone',
      correo: 'Email',
      editar: 'Editar',
      eliminar: 'Deletar',
      guardar: 'Salvar',
      cancelar: 'Cancelar',
      
      // Cotizações
      nuevaCotizacionForm: 'Nova Cotação',
      cliente: 'Cliente',
      vehiculo: 'Veículo',
      descripcion: 'Descrição',
      cantidad: 'Quantidade',
      precio: 'Preço',
      subtotal: 'Subtotal',
      itebis: 'ICMS',
      total: 'Total',
      agregar: 'Adicionar',
      descargarPDF: 'Baixar PDF',
      
      // Mensajes
      guardado: 'Salvo com sucesso',
      error: 'Erro ao processar',
      confirmacion: 'Tem certeza?',
      cargando: 'Carregando...',
      
      // Estados
      pendiente: 'Pendente',
      aprobado: 'Aprovado',
      rechazado: 'Rejeitado',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'es',
    fallbackLng: 'es',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
