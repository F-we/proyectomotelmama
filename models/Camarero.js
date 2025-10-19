// models/Camarero.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Camarero = sequelize.define('Camarero', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nombre_completo: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  codigo_camarero: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
  },
  estado: {
    type: DataTypes.ENUM('activo', 'inactivo'),
    allowNull: false,
    defaultValue: 'activo',
  },
}, {
  tableName: 'camareros',
  // Sequelize maneja automáticamente createdAt y updatedAt
});

module.exports = Camarero;