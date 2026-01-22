const db = require('../database/db');
const fs = require('fs');
const path = require('path');

// Obtener datos de empresa
exports.obtenerEmpresa = (req, res) => {
  db.get('SELECT * FROM empresa LIMIT 1', [], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    
    if (row && row.logo) {
      row.logo = row.logo.toString('base64');
    }
    
    res.json(row || {});
  });
};

// Actualizar datos de empresa
exports.actualizarEmpresa = (req, res) => {
  const { nombre, numero, direccion, telefono, email } = req.body;
  const logo = req.file;

  db.get('SELECT id FROM empresa LIMIT 1', [], (err, empresa) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (!empresa) {
      // Crear nueva entrada
      let logoBuffer = null;
      let logoFilename = null;

      if (logo) {
        logoBuffer = logo.buffer;
        logoFilename = logo.originalname;
      }

      db.run(
        'INSERT INTO empresa (nombre, numero, direccion, telefono, email, logo, logo_filename) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [nombre, numero, direccion, telefono, email, logoBuffer, logoFilename],
        function (err) {
          if (err) {
            res.status(500).json({ error: err.message });
            return;
          }
          res.json({ id: this.lastID, nombre, numero, direccion, telefono, email });
        }
      );
    } else {
      // Actualizar entrada existente
      if (logo) {
        const logoBuffer = logo.buffer;
        const logoFilename = logo.originalname;

        db.run(
          'UPDATE empresa SET nombre = ?, numero = ?, direccion = ?, telefono = ?, email = ?, logo = ?, logo_filename = ? WHERE id = ?',
          [nombre, numero, direccion, telefono, email, logoBuffer, logoFilename, empresa.id],
          function (err) {
            if (err) {
              res.status(500).json({ error: err.message });
              return;
            }
            res.json({ message: 'Empresa actualizada', id: empresa.id });
          }
        );
      } else {
        db.run(
          'UPDATE empresa SET nombre = ?, numero = ?, direccion = ?, telefono = ?, email = ? WHERE id = ?',
          [nombre, numero, direccion, telefono, email, empresa.id],
          function (err) {
            if (err) {
              res.status(500).json({ error: err.message });
              return;
            }
            res.json({ message: 'Empresa actualizada', id: empresa.id });
          }
        );
      }
    }
  });
};

// Obtener logo
exports.obtenerLogo = (req, res) => {
  db.get('SELECT logo, logo_filename FROM empresa LIMIT 1', [], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    if (!row || !row.logo) {
      res.status(404).json({ error: 'Logo no encontrado' });
      return;
    }

    res.contentType('image/png');
    res.send(row.logo);
  });
};
