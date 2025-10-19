/**
 * Rutas de Autenticación (/api/auth)
 * * Este módulo define las rutas POST para el login.
 */
const express = require('express');
const router = express.Router();
// Importar el controlador
const { login, getMe } = require('../controllers/authController');

// Ruta para el Login: POST /api/auth/login
// Llama a la función 'login' del controlador
router.post('/login', login); 

// Ruta de ejemplo (protegida) para obtener datos del usuario
// router.get('/me', protect, getMe);

module.exports = router;
