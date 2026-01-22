const PDFDocument = require('pdfkit');

function generarPDF(cotizacion, empresa) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margin: 40
      });

      const buffers = [];
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));
      doc.on('error', reject);

      // ===== ENCABEZADO =====
      doc.fontSize(20).font('Helvetica-Bold').fillColor('#1f2937').text(
        empresa?.nombre || 'COTIZACIÓN',
        { align: 'left' }
      );
      
      if (empresa?.numero) {
        doc.fontSize(10).font('Helvetica').fillColor('#6b7280').text(
          `RNC: ${empresa.numero}`,
          { align: 'left' }
        );
      }

      // Línea decorativa
      doc.moveTo(40, doc.y + 5).lineTo(555, doc.y + 5).strokeColor('#3b82f6').lineWidth(2).stroke();
      
      doc.moveDown();

      // ===== INFO COTIZACIÓN - DOS COLUMNAS =====
      const leftX = 40;
      const rightX = 300;
      const infoY = doc.y;

      // Columna izquierda
      doc.fontSize(11).font('Helvetica-Bold').fillColor('#1f2937').text('COTIZACIÓN', leftX, infoY);
      doc.fontSize(10).font('Helvetica').fillColor('#374151').text(
        `#${cotizacion.numero_cotizacion}`,
        leftX, infoY + 20
      );

      // Columna derecha
      doc.fontSize(9).font('Helvetica').fillColor('#6b7280');
      const today = new Date().toLocaleDateString('es-DO', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      doc.text(`Fecha: ${today}`, rightX, infoY);
      doc.text(
        `Estado: ${cotizacion.estado?.toUpperCase() || 'PENDIENTE'}`,
        rightX,
        infoY + 16
      );

      doc.moveDown(4);

      // ===== INFORMACIÓN DEL CLIENTE Y VEHÍCULO =====
      const sectionY = doc.y;

      // Fondo gris para secciones
      doc.rect(40, sectionY - 5, 515, 70).fillAndStroke('#f3f4f6', '#e5e7eb');

      doc.fontSize(10).font('Helvetica-Bold').fillColor('#1f2937').text('CLIENTE', 50, sectionY);
      doc.fontSize(9).font('Helvetica').fillColor('#374151').text(
        `${cotizacion.cliente_nombre || 'N/A'}`,
        50, sectionY + 18
      );
      if (cotizacion.celular) {
        doc.text(`📱 ${cotizacion.celular}`, 50, sectionY + 33);
      }
      if (cotizacion.correo) {
        doc.text(`✉️ ${cotizacion.correo}`, 50, sectionY + 48);
      }

      doc.fontSize(10).font('Helvetica-Bold').fillColor('#1f2937').text('VEHÍCULO', 280, sectionY);
      doc.fontSize(9).font('Helvetica').fillColor('#374151').text(
        `${cotizacion.marca || ''} ${cotizacion.modelo || ''}`,
        280, sectionY + 18
      );
      doc.text(
        `${cotizacion.anio || ''} | Placa: ${cotizacion.placa || 'N/A'}`,
        280, sectionY + 33
      );
      if (cotizacion.vin) {
        doc.text(`VIN: ${cotizacion.vin}`, 280, sectionY + 48);
      }

      doc.moveDown(6);

      // ===== TABLA DE ITEMS =====
      const tableY = doc.y;
      
      // Encabezado de tabla con fondo azul
      doc.rect(40, tableY, 515, 28).fillAndStroke('#2563eb', '#2563eb');
      
      doc.fontSize(11).font('Helvetica-Bold').fillColor('#ffffff');
      doc.text('DESCRIPCIÓN', 50, tableY + 8, { width: 210 });
      doc.text('CANT.', 268, tableY + 8, { align: 'center', width: 50 });
      doc.text('P. UNITARIO', 328, tableY + 8, { align: 'right', width: 85 });
      doc.text('SUBTOTAL', 450, tableY + 8, { align: 'right', width: 100 });

      let rowY = tableY + 32;
      let rowCount = 0;
      let totalCalculado = 0;

      // Filas de items
      if (cotizacion.items && cotizacion.items.length > 0) {
        cotizacion.items.forEach((item, index) => {
          const itemHeight = 25;
          
          // Fondo alternado
          if (rowCount % 2 === 0) {
            doc.rect(40, rowY - 2, 515, itemHeight).fill('#f8fafc');
          }

          // Obtener precio unitario - revisar ambas propiedades
          const precioUnitario = parseFloat(item.precio_unitario || item.precio_item || 0);
          const cantidad = parseInt(item.cantidad || 1);
          const subtotal = precioUnitario * cantidad;
          totalCalculado += subtotal;

          // Descripción
          doc.fontSize(10).font('Helvetica').fillColor('#1f2937');
          doc.text(
            item.descripcion || 'Servicio',
            50,
            rowY + 3,
            { width: 210, ellipsis: true }
          );

          // Cantidad
          doc.fontSize(10).font('Helvetica').fillColor('#374151');
          doc.text(
            cantidad.toString(),
            268,
            rowY + 3,
            { align: 'center', width: 50 }
          );

          // Precio unitario
          doc.fontSize(10).font('Helvetica-Bold').fillColor('#0369a1');
          doc.text(
            `RD$ ${precioUnitario.toFixed(2)}`,
            328,
            rowY + 3,
            { align: 'right', width: 85 }
          );

          // Subtotal
          doc.fontSize(10).font('Helvetica-Bold').fillColor('#1f2937');
          doc.text(
            `RD$ ${subtotal.toFixed(2)}`,
            450,
            rowY + 3,
            { align: 'right', width: 100 }
          );

          rowY += itemHeight;
          rowCount++;
        });
      } else {
        // Si no hay items
        doc.fontSize(10).font('Helvetica').fillColor('#9ca3af');
        doc.text('No hay items en esta cotización', 50, rowY + 5);
        rowY += 25;
      }

      // Línea separadora de tabla
      doc.moveTo(40, rowY).lineTo(555, rowY).strokeColor('#cbd5e1').lineWidth(1.5).stroke();

      // ===== TOTALES CON MEJOR DISEÑO =====
      const totalsY = rowY + 20;
      const labelX = 340;
      const valueX = 520;

      // Caja de resumen de totales
      doc.rect(340, totalsY - 10, 215, 100).fillAndStroke('#f0f9ff', '#bfdbfe').lineWidth(1);

      // Subtotal
      doc.fontSize(11).font('Helvetica').fillColor('#475569');
      doc.text('Subtotal:', labelX + 10, totalsY, { align: 'left' });
      doc.fontSize(11).font('Helvetica-Bold').fillColor('#1e40af');
      const subtotalMostrar = parseFloat(cotizacion.subtotal || totalCalculado || 0);
      doc.text(
        `RD$ ${subtotalMostrar.toFixed(2)}`,
        valueX - 10,
        totalsY,
        { align: 'right' }
      );

      // ITEBIS si existe
      if (cotizacion.itebis && parseFloat(cotizacion.itebis) > 0) {
        doc.fontSize(11).font('Helvetica').fillColor('#475569');
        doc.text('ITEBIS (18%):', labelX + 10, totalsY + 25, { align: 'left' });
        doc.fontSize(11).font('Helvetica-Bold').fillColor('#dc2626');
        doc.text(
          `RD$ ${parseFloat(cotizacion.itebis).toFixed(2)}`,
          valueX - 10,
          totalsY + 25,
          { align: 'right' }
        );
      }

      // TOTAL FINAL - Resaltado
      doc.rect(340, totalsY + 50, 215, 40).fillAndStroke('#1e293b', '#1e293b');
      
      doc.fontSize(11).font('Helvetica').fillColor('#ffffff');
      doc.text('TOTAL A PAGAR:', labelX + 10, totalsY + 57, { align: 'left' });
      
      doc.fontSize(16).font('Helvetica-Bold').fillColor('#10b981');
      const totalMostrar = parseFloat(cotizacion.total || subtotalMostrar || 0);
      doc.text(
        `RD$ ${totalMostrar.toFixed(2)}`,
        valueX - 10,
        totalsY + 57,
        { align: 'right' }
      );

      // ===== OBSERVACIONES =====
      if (cotizacion.observaciones) {
        doc.moveDown(3);
        const obsY = doc.y;
        
        doc.rect(40, obsY - 5, 515, 60).fillAndStroke('#fef3c7', '#fcd34d');
        
        doc.fontSize(10).font('Helvetica-Bold').fillColor('#92400e').text(
          '📝 OBSERVACIONES',
          50,
          obsY
        );
        doc.fontSize(9).font('Helvetica').fillColor('#78350f').text(
          cotizacion.observaciones,
          50,
          obsY + 18,
          { width: 495 }
        );
      }

      // ===== PIE DE PÁGINA =====
      const footerY = doc.page.height - 60;
      
      doc.moveTo(40, footerY).lineTo(555, footerY).strokeColor('#e5e7eb').lineWidth(1).stroke();
      
      doc.fontSize(9).font('Helvetica').fillColor('#6b7280');
      doc.text(
        `${empresa?.telefono || ''} | ${empresa?.direccion || ''}`,
        40,
        footerY + 10,
        { align: 'center', width: 515 }
      );
      
      doc.fontSize(8).font('Helvetica').fillColor('#9ca3af');
      const footerText = `Generado: ${new Date().toLocaleString('es-DO')}`;
      doc.text(footerText, 40, footerY + 25, { align: 'center', width: 515 });

      // Finalizar documento
      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

module.exports = { generarPDF };
