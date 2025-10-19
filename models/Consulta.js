// models/Consulta.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Usuario = require('./Usuario');

const Consulta = sequelize.define('Consulta', {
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
  fecha_consulta: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  tipo_operacion: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  detalle_consulta: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: 'consultas',
});

// Definir la asociación: Una Consulta pertenece a un Usuario
Consulta.belongsTo(Usuario, { foreignKey: 'usuario_id' });

module.exports = Consulta;