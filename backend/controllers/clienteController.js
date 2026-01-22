const db = require('../database/db');

// Obtener todos los clientes
exports.obtenerClientes = (req, res) => {
  db.all('SELECT * FROM clientes ORDER BY nombre ASC', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
};

// Obtener cliente por ID
exports.obtenerClientePorId = (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM clientes WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(row);
  });
};

// Crear nuevo cliente
exports.crearCliente = (req, res) => {
  const { nombre, celular, correo } = req.body;

  if (!nombre) {
    res.status(400).json({ error: 'El nombre es requerido' });
    return;
  }

  db.run(
    'INSERT INTO clientes (nombre, celular, correo) VALUES (?, ?, ?)',
    [nombre, celular || null, correo || null],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id: this.lastID, nombre, celular, correo });
    }
  );
};

// Actualizar cliente
exports.actualizarCliente = (req, res) => {
  const { id } = req.params;
  const { nombre, celular, correo } = req.body;

  db.run(
    'UPDATE clientes SET nombre = ?, celular = ?, correo = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?',
    [nombre, celular, correo, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: 'Cliente actualizado', id });
    }
  );
};

// Eliminar cliente
exports.eliminarCliente = (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM clientes WHERE id = ?', [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: 'Cliente eliminado' });
  });
};
