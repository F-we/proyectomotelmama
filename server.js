// 1. IMPORTACIONES DE LIBRERÍAS
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); 
const dotenv = require('dotenv');

// --- Importaciones de la Lógica ---
const sequelize = require('./config/db'); // Módulo de conexión de Sequelize

// Importar las Rutas
const authRoutes = require('./routes/authRoutes'); // ¡NUEVO! Importa el router de autenticación
const arqueoRoutes = require('./routes/arqueoRoutes');
const reservaRoutes = require('./routes/reservaRoutes');

// Importar los modelos necesarios (para forzar la sincronización y el "seed" del admin)
// El modelo de usuario hace la sincronización automática
require('./models/userModel'); 
// Otros modelos que puedan ser necesarios:
// require('./models/Reserva');
// require('./models/Camarero');
// require('./models/Pago');
// require('./models/Acpm');
// require('./models/Consulta');
// require('./models/Arqueo');


// 2. CONFIGURACIÓN INICIAL
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000; 

// 3. MIDDLEWARE
// Configuración CORS (IMPORTANTE para tu frontend)
app.use(cors({
    origin: '*', // Permite solicitudes desde el frontend en localhost:3000
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// 4. PRUEBA DE CONEXIÓN A LA BASE DE DATOS
sequelize.authenticate()
    .then(() => {
        console.log('✅ Conexión a MariaDB establecida con éxito.');

        // 5. RUTAS DE LA API
        
        // Ruta de bienvenida simple
        app.get('/', (req, res) => {
            res.send(`API MLUNA corriendo en puerto ${PORT}`);
        });

        // ----------------------------------------------------
        // RUTAS DE AUTENTICACIÓN (Login y Registro)
        // ----------------------------------------------------
        // Esto usa el archivo routes/authRoutes.js y define el prefijo /api/auth
        app.use('/api/auth', authRoutes); 

        // ----------------------------------------------------
        // RUTAS DE FUNCIONALIDADES (Temporalmente sin protección)
        // ----------------------------------------------------
        
        // Usar rutas de funcionalidades (las protegeremos más tarde)
        app.use('/api/arqueos', arqueoRoutes); 
        app.use('/api/reservas', reservaRoutes); 

        // 6. INICIO DEL SERVIDOR
        app.listen(PORT, () => {
            console.log(`🚀 Servidor Express escuchando en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('❌ Error CRÍTICO en la base de datos o fallo en el arranque del servidor:', err.message);
        console.log('Asegúrese de que MariaDB esté corriendo y las credenciales sean correctas.');
        process.exit(1); 
    });
