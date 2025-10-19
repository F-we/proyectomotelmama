// routes/arqueoRoutes.js
const express = require('express');
const sequelize = require('../config/db'); // <-- Importamos la conexión directa
// const Arqueo = require('../models/Arqueo'); // Ya no es necesario para el GET
const router = express.Router();

// RUTA 1: GET /api/arqueos
// Usando una consulta SQL RAW para evitar problemas de Sequelize sin clave primaria
router.get('/arqueos', async (req, res) => {
  try {
    // Ejecutamos la consulta SQL directamente
    const [arqueos, metadata] = await sequelize.query(
        "SELECT * FROM sgarqueoc ORDER BY arc_fecha DESC, arc_hora DESC"
    );
    res.json(arqueos); // Envía los datos como JSON
  } catch (error) {
    console.error("Error en la consulta SQL:", error); // Muestra el error real en tu terminal
    res.status(500).json({ message: 'Error al obtener los registros de arqueo.' });
  }
});

// RUTA 2: GET /api/arqueos/fecha/:fecha (Requiere Arqueo.js, lo dejamos pendiente)
/* router.get('/arqueos/fecha/:fecha', async (req, res) => {
  // Para que esta ruta funcione, el modelo Arqueo.js también debería usar consultas RAW.
  // Por ahora, solo nos enfocamos en que la ruta principal funcione.
  res.status(501).json({ message: 'Ruta temporalmente desactivada para la corrección.' });
});
*/

module.exports = router;