// routes/reservaRoutes.js
const express = require('express');
const Reserva = require('../models/Reserva');
const router = express.Router();

// 1. CONSULTAR TODAS LAS RESERVAS (GET)
router.get('/', async (req, res) => {
  try {
    const reservas = await Reserva.findAll({
      order: [['fecha_entrada', 'DESC']]
    });
    res.json(reservas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al consultar reservas.' });
  }
});

// 2. CREAR NUEVA RESERVA (POST)
router.post('/', async (req, res) => {
  try {
    const nuevaReserva = await Reserva.create(req.body);
    res.status(201).json(nuevaReserva);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Error al crear la reserva.', error: error.message });
  }
});

// 3. ACTUALIZAR RESERVA (PUT)
router.put('/:id', async (req, res) => {
  try {
    const [updated] = await Reserva.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedReserva = await Reserva.findByPk(req.params.id);
      return res.status(200).json(updatedReserva);
    }
    throw new Error('Reserva no encontrada');
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar la reserva.', error: error.message });
  }
});

// 4. ELIMINAR RESERVA (DELETE)
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Reserva.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      return res.status(204).send("Reserva eliminada con éxito");
    }
    throw new Error('Reserva no encontrada');
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar la reserva.', error: error.message });
  }
});

module.exports = router;