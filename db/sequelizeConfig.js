const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(
    process.env.DB_NAME,      
    process.env.DB_USER,      
    process.env.DB_PASSWORD,  
    {
        host: process.env.DB_HOST, 
        port: process.env.DB_PORT || 3306, 
        dialect: 'mariadb',        
        logging: false,            
    }
);

// Función de prueba de conexión y sincronización
async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexión a la base de datos (Sequelize) establecida con éxito.');

        // Sincronizar todos los modelos: crea las tablas si no existen (force: false)
        await sequelize.sync({ alter: true }); 
        console.log("🛠️ Todos los modelos han sido sincronizados (tablas creadas/actualizadas).");

    } catch (error) {
        console.error('❌ Error CRÍTICO de conexión a la base de datos (Sequelize):', error);
        process.exit(1); 
    }
}

// EXPORTACIÓN CORREGIDA: Exportamos tanto la instancia como la función
module.exports = { sequelize, testConnection };