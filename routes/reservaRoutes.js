/**
 * Rutas de Gestión de Reservas (/api/reservas)
 * Define los endpoints para la creación, lectura, actualización y eliminación de reservas.
 */
const express = require('express');
const router = express.Router();

// Importar el controlador de reserva para enlazar las funciones de lógica de negocio
const reservaController = require('../controllers/reservaController'); 
// Importa el middleware de protección para asegurar que solo usuarios autenticados puedan acceder
const { protect } = require('../middleware/auth'); 

// Todas las rutas de gestión de reservas deben estar protegidas.

// 1. Crear nueva reserva: POST /api/reservas
router.post('/', protect, reservaController.createReserva);

// 2. Obtener todas las reservas: GET /api/reservas
router.get('/', protect, reservaController.getReservas);

// 3. Obtener una sola reserva por ID: GET /api/reservas/:id
router.get('/:id', protect, reservaController.getReservaById);

// 4. Actualizar una reserva: PUT /api/reservas/:id
router.put('/:id', protect, reservaController.updateReserva);

// 5. Eliminar una reserva: DELETE /api/reservas/:id
router.delete('/:id', protect, reservaController.deleteReserva);

module.exports = router;
