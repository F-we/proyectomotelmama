// middleware/auth.js (Nuevo Archivo)

const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
    let token;

    // 1. Revisar si el token viene en el header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // El token está en el formato: "Bearer TOKEN_STRING"
            token = req.headers.authorization.split(' ')[1];

            // 2. Verificar el token
            const decoded = jwt.verify(token, 'TU_SECRETO_ULTRA_SEGURO'); // <--- USA EL MISMO SECRETO DEL authController
            
            // 3. Pasar la información del usuario al request
            // La ruta de Reservas ahora sabrá quién está haciendo la petición
            req.usuarioId = decoded.id;
            req.usuarioRol = decoded.rol;

            next(); // Continuar con el controlador de la ruta

        } catch (error) {
            console.error(error);
            return res.status(401).json({ message: 'No autorizado, token fallido o expirado.' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'No autorizado, no se encontró token.' });
    }
};

// Middleware para restringir acceso solo a 'admin'
exports.admin = (req, res, next) => {
    if (req.usuarioRol === 'admin') {
        next();
    } else {
        res.status(403).json({ message: 'Acceso denegado: solo para administradores.' });
    }
};