// models/Arqueo.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Arqueo = sequelize.define('sgarqueoc', {
  // Sequelize usa el nombre de la tabla
  arc_fecha: { type: DataTypes.DATEONLY, allowNull: true },
  arc_hora: { type: DataTypes.STRING(15), allowNull: true },
  arc_cuadre: { type: DataTypes.STRING(12), allowNull: true },
  arc_cua: { type: DataTypes.STRING(12), allowNull: true },
  arc_venta: { type: DataTypes.STRING(14), allowNull: true },
  arc_ingreso: { type: DataTypes.STRING(12), allowNull: true },
  arc_pro: { type: DataTypes.STRING(12), allowNull: true },
  arc_emp: { type: DataTypes.STRING(12), allowNull: true },
  arc_otr: { type: DataTypes.STRING(12), allowNull: true },
  arc_arque: { type: DataTypes.DOUBLE, allowNull: true },
  arc_patio: { type: DataTypes.STRING(12), allowNull: true, defaultValue: '0' },
}, {
  tableName: 'sgarqueoc',
  timestamps: false // Tu tabla no tiene columnas 'createdAt'/'updatedAt'
});

module.exports = Arqueo;