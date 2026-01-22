const db = require('../database/db');
const { generarNumeroCotizacion } = require('../utils/helpers');
const { generarPDF } = require('../utils/pdfGenerator');

// Obtener todas las cotizaciones
exports.obtenerCotizaciones = (req, res) => {
  db.all(`
    SELECT c.*, cl.nombre as cliente_nombre, v.marca, v.modelo, v.placa
    FROM cotizaciones c
    LEFT JOIN clientes cl ON c.cliente_id = cl.id
    LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
    ORDER BY c.fecha_creacion DESC
  `, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
};

// Obtener cotización por ID con sus items
exports.obtenerCotizacionPorId = (req, res) => {
  const { id } = req.params;
  
  db.get(`
    SELECT c.*, cl.nombre as cliente_nombre, cl.celular, cl.correo,
           v.marca, v.modelo, v.anio, v.vin, v.placa
    FROM cotizaciones c
    LEFT JOIN clientes cl ON c.cliente_id = cl.id
    LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
    WHERE c.id = ?
  `, [id], (err, cotizacion) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (!cotizacion) {
      res.status(404).json({ error: 'Cotización no encontrada' });
      return;
    }

    // Obtener items
    db.all(
      'SELECT * FROM items_cotizacion WHERE cotizacion_id = ? ORDER BY id ASC',
      [id],
      (err, items) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        // Agregar alias precio_unitario para compatibilidad con frontend/PDF
        const itemsConAlias = items.map(item => ({
          ...item,
          precio_unitario: item.precio_item
        }));
        res.json({ ...cotizacion, items: itemsConAlias });
      }
    );
  });
};

// Crear cotización
exports.crearCotizacion = (req, res) => {
  const { cliente_id, vehiculo_id, items, observaciones } = req.body;

  if (!cliente_id || !vehiculo_id) {
    res.status(400).json({ error: 'cliente_id y vehiculo_id son requeridos' });
    return;
  }

  const numero_cotizacion = generarNumeroCotizacion();

  db.run(
    'INSERT INTO cotizaciones (numero_cotizacion, cliente_id, vehiculo_id, observaciones) VALUES (?, ?, ?, ?)',
    [numero_cotizacion, cliente_id, vehiculo_id, observaciones || null],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      const cotizacion_id = this.lastID;

      // Agregar items
      if (items && items.length > 0) {
        let itemsInsertados = 0;
        let subtotal = 0;

        items.forEach((item) => {
          const subtotal_item = item.precio_item;
          subtotal += subtotal_item;

          db.run(
            `INSERT INTO items_cotizacion 
            (cotizacion_id, descripcion, cantidad, precio_calculo, precio_item, precio_real, mano_obra, ganancia, subtotal) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [cotizacion_id, item.descripcion, item.cantidad || 1, item.precio_calculo || 0, 
             item.precio_item || 0, item.precio_real || 0, item.mano_obra || 0, item.ganancia || 0, subtotal_item],
            (err) => {
              if (err) {
                console.error('Error insertando item:', err);
              }
              itemsInsertados++;

              if (itemsInsertados === items.length) {
                // Calcular totales
                calcularTotales(cotizacion_id, (err, totales) => {
                  if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                  }
                  res.json({ 
                    id: cotizacion_id, 
                    numero_cotizacion,
                    ...totales
                  });
                });
              }
            }
          );
        });
      } else {
        res.json({ id: cotizacion_id, numero_cotizacion });
      }
    }
  );
};

// Actualizar cotización
exports.actualizarCotizacion = (req, res) => {
  const { id } = req.params;
  const { cliente_id, vehiculo_id, observaciones, items } = req.body;

  db.run(
    'UPDATE cotizaciones SET cliente_id = ?, vehiculo_id = ?, observaciones = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
    [cliente_id, vehiculo_id, observaciones || null, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      // Si se proporcionan items, actualizar la lista completa
      if (items && items.length > 0) {
        // Primero eliminar todos los items existentes
        db.run('DELETE FROM items_cotizacion WHERE cotizacion_id = ?', [id], (err) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }

          // Insertar nuevos items
          let itemsInsertados = 0;
          items.forEach((item) => {
            const subtotal_item = item.precio_unitario * (item.cantidad || 1);
            
            db.run(
              `INSERT INTO items_cotizacion 
              (cotizacion_id, descripcion, cantidad, precio_calculo, precio_item, precio_real, mano_obra, ganancia, subtotal) 
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [id, item.descripcion, item.cantidad || 1, 0, 
               item.precio_unitario || 0, item.costo_real || 0, item.mano_obra || 0, 
               item.porcentaje_ganancia || 0, subtotal_item],
              (err) => {
                if (err) {
                  console.error('Error insertando item:', err);
                }
                itemsInsertados++;

                if (itemsInsertados === items.length) {
                  calcularTotales(id, (err, totales) => {
                    if (err) {
                      res.status(500).json({ error: err.message });
                      return;
                    }
                    res.json({ message: 'Cotización actualizada', id, ...totales });
                  });
                }
              }
            );
          });
        });
      } else {
        calcularTotales(id, (err, totales) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ message: 'Cotización actualizada', id, ...totales });
        });
      }
    }
  );
};

// Eliminar cotización
exports.eliminarCotizacion = (req, res) => {
  const { id } = req.params;

  // Primero eliminar los items
  db.run('DELETE FROM items_cotizacion WHERE cotizacion_id = ?', [id], (err) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    // Luego eliminar la cotización
    db.run('DELETE FROM cotizaciones WHERE id = ?', [id], function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      if (this.changes === 0) {
        res.status(404).json({ error: 'Cotización no encontrada' });
        return;
      }

      res.json({ message: 'Cotización eliminada correctamente' });
    });
  });
};

// Actualizar estado de cotización
exports.actualizarEstadoCotizacion = (req, res) => {
  const { id } = req.params;
  const { estado } = req.body;

  const fecha_aprobacion = estado === 'aprobada' ? new Date().toISOString() : null;

  db.run(
    'UPDATE cotizaciones SET estado = ?, fecha_aprobacion = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
    [estado, fecha_aprobacion, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: `Cotización marcada como ${estado}`, id });
    }
  );
};

// Agregar item a cotización
exports.agregarItem = (req, res) => {
  const { cotizacion_id } = req.params;
  const { descripcion, cantidad, precio_calculo, precio_item, precio_real, mano_obra, ganancia } = req.body;

  if (!descripcion) {
    res.status(400).json({ error: 'Descripción es requerida' });
    return;
  }

  const subtotal_item = precio_item || 0;

  db.run(
    `INSERT INTO items_cotizacion 
    (cotizacion_id, descripcion, cantidad, precio_calculo, precio_item, precio_real, mano_obra, ganancia, subtotal) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [cotizacion_id, descripcion, cantidad || 1, precio_calculo || 0, precio_item || 0, 
     precio_real || 0, mano_obra || 0, ganancia || 0, subtotal_item],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      calcularTotales(cotizacion_id, (err, totales) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.json({ id: this.lastID, ...totales });
      });
    }
  );
};

// Actualizar item
exports.actualizarItem = (req, res) => {
  const { item_id } = req.params;
  const { descripcion, cantidad, precio_calculo, precio_item, precio_real, mano_obra, ganancia } = req.body;

  const subtotal_item = precio_item || 0;

  db.run(
    `UPDATE items_cotizacion 
    SET descripcion = ?, cantidad = ?, precio_calculo = ?, precio_item = ?, precio_real = ?, mano_obra = ?, ganancia = ?, subtotal = ?
    WHERE id = ?`,
    [descripcion, cantidad, precio_calculo, precio_item, precio_real, mano_obra, ganancia, subtotal_item, item_id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      // Obtener cotización_id para recalcular totales
      db.get('SELECT cotizacion_id FROM items_cotizacion WHERE id = ?', [item_id], (err, row) => {
        if (err || !row) {
          res.status(500).json({ error: 'Item no encontrado' });
          return;
        }

        calcularTotales(row.cotizacion_id, (err, totales) => {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ message: 'Item actualizado', ...totales });
        });
      });
    }
  );
};

// Eliminar item
exports.eliminarItem = (req, res) => {
  const { item_id } = req.params;

  db.get('SELECT cotizacion_id FROM items_cotizacion WHERE id = ?', [item_id], (err, row) => {
    if (err || !row) {
      res.status(500).json({ error: 'Item no encontrado' });
      return;
    }

    db.run('DELETE FROM items_cotizacion WHERE id = ?', [item_id], function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      calcularTotales(row.cotizacion_id, (err, totales) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.json({ message: 'Item eliminado', ...totales });
      });
    });
  });
};

// Generar PDF de cotización
exports.generarPDFCotizacion = async (req, res) => {
  const { id } = req.params;

  try {
    // Obtener cotización con items
    const cotizacion = await new Promise((resolve, reject) => {
      db.get(`
        SELECT c.*, cl.nombre as cliente_nombre, cl.celular, cl.correo,
               v.marca, v.modelo, v.anio, v.vin, v.placa
        FROM cotizaciones c
        LEFT JOIN clientes cl ON c.cliente_id = cl.id
        LEFT JOIN vehiculos v ON c.vehiculo_id = v.id
        WHERE c.id = ?
      `, [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });

    if (!cotizacion) {
      return res.status(404).json({ error: 'Cotización no encontrada' });
    }

    // Obtener items
    const items = await new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM items_cotizacion WHERE cotizacion_id = ? ORDER BY id ASC',
        [id],
        (err, rows) => {
          if (err) reject(err);
          else {
            // Agregar alias precio_unitario para compatibilidad
            const itemsConAlias = rows.map(item => ({
              ...item,
              precio_unitario: item.precio_item
            }));
            resolve(itemsConAlias);
          }
        }
      );
    });

    cotizacion.items = items;

    // Obtener datos de empresa
    const empresa = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM empresa LIMIT 1', [], (err, row) => {
        if (err) reject(err);
        else resolve(row || {});
      });
    });

    // Generar PDF
    const pdfBuffer = await generarPDF(cotizacion, empresa);
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=cotizacion-${cotizacion.numero_cotizacion}.pdf`);
    res.send(pdfBuffer);
    
  } catch (error) {
    console.error('Error generando PDF:', error);
    res.status(500).json({ error: 'Error al generar PDF: ' + error.message });
  }
};

// Función auxiliar para calcular totales
function calcularTotales(cotizacion_id, callback) {
  db.all(
    'SELECT SUM(subtotal) as total_items FROM items_cotizacion WHERE cotizacion_id = ?',
    [cotizacion_id],
    (err, rows) => {
      if (err) {
        callback(err);
        return;
      }

      const subtotal = rows[0]?.total_items || 0;

      // Obtener configuración de ITEBIS
      db.get('SELECT * FROM configuracion LIMIT 1', [], (err, config) => {
        const aplicar_itebis = config?.aplicar_itebis === 1;
        const porcentaje_itebis = config?.porcentaje_itebis || 18;
        
        const itebis = aplicar_itebis ? subtotal * (porcentaje_itebis / 100) : 0;
        const total = subtotal + itebis;

        db.run(
          'UPDATE cotizaciones SET subtotal = ?, itebis = ?, total = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
          [subtotal, itebis, total, cotizacion_id],
          (err) => {
            if (err) {
              callback(err);
              return;
            }
            callback(null, { subtotal, itebis, total });
          }
        );
      });
    }
  );
}
