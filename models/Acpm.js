// models/Acpm.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Acpm = sequelize.define('Acpm', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  hora: {
    type: DataTypes.TIME,
    allowNull: false,
  },
  vehiculo: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  litros_cargados: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  precio_por_litro: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  total_costo: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  responsable: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
}, {
  tableName: 'acpm',
});

module.exports = Acpm;