const { DataTypes } = require('sequelize');
// **IMPORTANTE**: Asegúrate de que esta ruta sea correcta:
const sequelize = require('../config/db'); 
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv'); // Importar dotenv
dotenv.config(); // Cargar variables de entorno

// 1. Definición del Modelo Usuario
const Usuario = sequelize.define('Usuario', {
// [Contenido del modelo]
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        field: 'id_user' // Mapear a id_user en la tabla
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'password_hash' // Mapear a password_hash en la tabla
    },
    rol: {
        type: DataTypes.ENUM('admin', 'user'),
        defaultValue: 'user',
    }
}, {
    tableName: 'users', // Nombre de la tabla
    timestamps: false, // No usamos created_at ni updated_at por ahora
});


// 2. Hook: Encriptar la contraseña antes de guardar (para Registro)
Usuario.beforeCreate(async (usuario) => {
    if (usuario.password) {
        const salt = await bcrypt.genSalt(10);
        usuario.password = await bcrypt.hash(usuario.password, salt);
    }
});

// 3. Método: Comparar la contraseña (para Login)
Usuario.prototype.compararPassword = async function (passwordIngresada) {
    // Compara la contraseña sin hash con el hash guardado en la columna 'password'
    return await bcrypt.compare(passwordIngresada, this.password);
};

// 4. Sincronización (para crear la tabla si no existe)
async function syncAndSeed() {
    try {
        await sequelize.authenticate();
        console.log("✅ Conexión a MariaDB establecida con Sequelize.");
        
        // Sincronizar (crea la tabla si no existe)
        await Usuario.sync({ alter: true });
        console.log("🛠️ Verificación de tabla 'users' completada por Sequelize.");

        // Ejecutar la inserción del usuario administrador solo si no existe
        const existingAdmin = await Usuario.findOne({ where: { email: 'admin@motel.com' } });

        if (!existingAdmin) {
            // El hook beforeCreate se encargará de hashear 123456
            await Usuario.create({ 
                email: 'admin@motel.com', 
                password: '123456', 
                rol: 'admin' 
            });
            console.log("🔑 Usuario administrador creado: admin@motel.com (123456).");
        }

    } catch (error) {
        console.error("❌ Error CRÍTICO en la BD o Sequelize:", error.message);
        process.exit(1); 
    }
}

syncAndSeed();

module.exports = Usuario; // Exporta el modelo para que lo use el controlador
