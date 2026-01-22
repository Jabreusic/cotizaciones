function generarNumeroCotizacion() {
  const fecha = new Date();
  const año = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000).toString().padStart(5, '0');
  
  return `COT-${año}${mes}${dia}-${random}`;
}

function calcularGanancia(precio_real, mano_obra) {
  return precio_real + mano_obra;
}

function calcularPrecioItem(cantidad, precio_calculo) {
  if (cantidad === 0) return 0;
  return (precio_calculo / cantidad);
}

function calcularITEBIS(subtotal, porcentaje = 18) {
  return subtotal * (porcentaje / 100);
}

function calcularTotal(subtotal, itebis) {
  return subtotal + itebis;
}

module.exports = {
  generarNumeroCotizacion,
  calcularGanancia,
  calcularPrecioItem,
  calcularITEBIS,
  calcularTotal
};
