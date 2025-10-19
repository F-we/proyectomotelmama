// models/Reserva.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Usuario = require('./Usuario'); // Importamos el modelo de Usuario

const Reserva = sequelize.define('Reserva', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario,
      key: 'id',
    }
  },
  fecha_entrada: { type: DataTypes.DATEONLY, allowNull: false },
  fecha_salida: { type: DataTypes.DATEONLY, allowNull: false },
  habitacion_numero: { type: DataTypes.STRING(10), allowNull: false },
  precio_total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  estado: { type: DataTypes.ENUM('pendiente', 'confirmada', 'cancelada'), allowNull: false, defaultValue: 'pendiente' },
  // Sequelize maneja automáticamente createdAt y updatedAt
}, {
  tableName: 'reservas',
});

// Definir la asociación: Una Reserva pertenece a un Usuario
Reserva.belongsTo(Usuario, { foreignKey: 'usuario_id' });
Usuario.hasMany(Reserva, { foreignKey: 'usuario_id' });

module.exports = Reserva;