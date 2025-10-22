
// Importaciones de librerías y módulos
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Importamos sequelize y la función testConnection (corregido)
const { sequelize, testConnection } = require('./db/sequelizeConfig');

// Importaciones de modelos y rutas
const Usuario = require('./models/userModel'); // Usamos userModel según su estructura inicial
const Reserva = require('./models/Reserva');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes'); // Asegúrese que este archivo existe
const reservaRoutes = require('./routes/reservaRoutes'); 

// Cargar variables de entorno (incluye PORT=4000)
dotenv.config();

const app = express();
// Obtener el puerto de Express del archivo .env (debe ser 4000) o usar 4000 por defecto.
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// 1. Definición de Relaciones entre Modelos
// Define la relación de uno a muchos: Un Usuario tiene muchas Reservas
Usuario.hasMany(Reserva, { foreignKey: 'usuarioId' });
Reserva.belongsTo(Usuario, { foreignKey: 'usuarioId' }); 

// 2. Rutas de la API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reservas', reservaRoutes);

// Ruta de Bienvenida
app.get('/', (req, res) => {
    res.send('API MLuna - Estado OK');
});


// 3. Función de Inicialización del Servidor y Base de Datos
async function initializeServer() {
    try {
        // 1. Conectar y autenticar a la DB
        await testConnection(); 
        
        // 2. Sincronizar modelos (ya se hace dentro de testConnection, pero lo dejamos aquí como respaldo si lo movió)
        // await sequelize.sync({ alter: true }); 
        
        // 3. Iniciar el servidor Express en el puerto correcto (4000)
        app.listen(PORT, () => {
            console.log(`🚀 Servidor Express corriendo en http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('❌ Error CRÍTICO al iniciar el servidor. Revisar conexión a DB y código.', error);
        process.exit(1); 
    }
}

// Iniciar la aplicación
initializeServer();