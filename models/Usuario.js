// models/Usuario.js (¡Actualizado con bcryptjs y Hooks!)

const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const bcrypt = require('bcryptjs'); // <--- AÑADIDO: Importar bcryptjs

const Usuario = sequelize.define('Usuario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    // Aseguramos que la columna sea lo suficientemente grande para el hash de bcrypt
    password: { type: DataTypes.STRING(255), allowNull: false }, 
    rol: { type: DataTypes.ENUM('admin', 'user'), allowNull: false, defaultValue: 'user' },
    // Sequelize maneja automáticamente createdAt y updatedAt
}, {
    tableName: 'usuarios',
    timestamps: true, // Asegura que createdAt y updatedAt se incluyan
});


// ----------------------------------------------------
// HOOKS Y MÉTODOS DE SEGURIDAD (¡CRÍTICO!)
// ----------------------------------------------------

// HOOK: Encriptar la contraseña antes de guardar (Creación/Actualización)
Usuario.beforeSave(async (usuario, options) => {
    // Solo si la contraseña ha sido modificada (o es nueva)
    if (usuario.changed('password')) { 
        const salt = await bcrypt.genSalt(10);
        usuario.password = await bcrypt.hash(usuario.password, salt);
    }
});

// MÉTODO DE INSTANCIA: Para comparar la contraseña al iniciar sesión
Usuario.prototype.compararPassword = function (passwordIngresada) {
    // Usamos bcrypt.compare para comparar la contraseña plana con el hash guardado
    return bcrypt.compare(passwordIngresada, this.password);
};

module.exports = Usuario;