// middleware/auth.js

const jwt = require('jsonwebtoken');
// **IMPORTANTE**: Cargar las variables de entorno si no estamos seguros de que server.js ya lo hizo
require('dotenv').config();

// CLAVE SECRETA: Debe ser EXACTAMENTE la misma que en .env
const JWT_SECRET = process.env.JWT_SECRET || 'SECRETO_DE_FALLBACK';

// Middleware 1: Proteger y Decodificar el Token
exports.protect = (req, res, next) => {
    let token;

    // 1. Revisar si el token viene en el header 'Authorization'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // 2. Verificar y decodificar el token
            const decoded = jwt.verify(token, JWT_SECRET);
            
            // 3. Pasar la información del usuario al request
            req.usuarioId = decoded.id;
            req.usuarioRol = decoded.rol;

            next(); 

        } catch (error) {
            console.error("JWT Error:", error.message);
            return res.status(401).json({ message: 'No autorizado, token fallido o expirado.' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'No autorizado, no se encontró token.' });
    }
};

// Middleware 2: Restringir acceso solo a 'admin'
exports.admin = (req, res, next) => {
    if (req.usuarioRol === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Acceso denegado: solo para administradores.' });
    }
};
