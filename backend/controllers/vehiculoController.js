const db = require('../database/db');

// Obtener todos los vehículos
exports.obtenerVehiculos = (req, res) => {
  db.all(`
    SELECT v.*, c.nombre as cliente_nombre 
    FROM vehiculos v 
    LEFT JOIN clientes c ON v.cliente_id = c.id 
    ORDER BY v.marca ASC
  `, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
};

// Obtener vehículos por cliente
exports.obtenerVehiculosPorCliente = (req, res) => {
  const { cliente_id } = req.params;
  db.all(
    'SELECT * FROM vehiculos WHERE cliente_id = ? ORDER BY marca ASC',
    [cliente_id],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
};

// Crear vehículo
exports.crearVehiculo = (req, res) => {
  const { cliente_id, marca, modelo, anio, vin, placa } = req.body;

  if (!cliente_id || !marca || !modelo) {
    res.status(400).json({ error: 'cliente_id, marca y modelo son requeridos' });
    return;
  }

  db.run(
    'INSERT INTO vehiculos (cliente_id, marca, modelo, anio, vin, placa) VALUES (?, ?, ?, ?, ?, ?)',
    [cliente_id, marca, modelo, anio || null, vin || null, placa || null],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ 
        id: this.lastID, 
        cliente_id, 
        marca, 
        modelo, 
        anio, 
        vin, 
        placa 
      });
    }
  );
};

// Actualizar vehículo
exports.actualizarVehiculo = (req, res) => {
  const { id } = req.params;
  const { marca, modelo, anio, vin, placa } = req.body;

  db.run(
    'UPDATE vehiculos SET marca = ?, modelo = ?, anio = ?, vin = ?, placa = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
    [marca, modelo, anio, vin, placa, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: 'Vehículo actualizado', id });
    }
  );
};

// Eliminar vehículo
exports.eliminarVehiculo = (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM vehiculos WHERE id = ?', [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Vehículo eliminado' });
  });
};
