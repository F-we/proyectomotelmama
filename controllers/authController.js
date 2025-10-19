// Importar el Modelo directamente, que ya maneja la conexión y lógica
const Usuario = require('../models/userModel'); 
const jwt = require('jsonwebtoken');
// No es necesario importar bcrypt aquí si usamos el método 'compararPassword' del modelo

// 1. GENERAR TOKEN JWT
const generarToken = (id, rol) => {
    // Usamos la variable de entorno para la clave secreta
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, {
        expiresIn: '1d', // Token expira en 1 día
    });
};

// 2. INICIAR SESIÓN (LOGIN)
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Buscar usuario con Sequelize
        const usuario = await Usuario.findOne({ 
            where: { email },
            // Seleccionar password_hash manualmente si se excluye por defecto
            attributes: ['id', 'email', 'password', 'rol'],
        });

        if (!usuario) {
            return res.status(401).json({ message: 'Credenciales inválidas: Usuario no encontrado.' });
        }

        // 2. Comparar la contraseña ingresada con el hash guardado (usando el método del modelo)
        const isMatch = await usuario.compararPassword(password);

        if (!isMatch) {
            return res.status(401).json({ message: 'Credenciales inválidas: Contraseña incorrecta.' });
        }

        // 3. Generar y devolver el token
        const token = generarToken(usuario.id, usuario.rol);

        res.json({
            id: usuario.id,
            email: usuario.email,
            rol: usuario.rol,
            token, // Esto es lo que el Frontend guardará
        });

    } catch (error) {
        console.error("Error en el controlador de login:", error);
        res.status(500).json({ message: 'Error en el servidor al intentar iniciar sesión.' });
    }
};


// 3. Obtener Usuario (Ejemplo de ruta protegida futura)
exports.getMe = async (req, res) => {
    if (!req.user) {
        return res.status(401).json({ message: 'No autorizado: Token inválido o expirado.' });
    }
    
    res.json({
        id: req.user.id,
        email: req.user.email,
        rol: req.user.rol,
    });
};
