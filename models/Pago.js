// models/Pago.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Reserva = require('./Reserva');

const Pago = sequelize.define('Pago', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  reserva_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Reserva,
      key: 'id',
    }
  },
  monto: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  metodo_pago: {
    type: DataTypes.ENUM('efectivo', 'tarjeta', 'transferencia', 'credito'),
    allowNull: false,
  },
  fecha_pago: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  referencia_transaccion: {
    type: DataTypes.STRING(100),
    allowNull: true,
  },
}, {
  tableName: 'pagos',
});

// Definir la asociación: Un Pago pertenece a una Reserva
Pago.belongsTo(Reserva, { foreignKey: 'reserva_id' });
Reserva.hasMany(Pago, { foreignKey: 'reserva_id' });

module.exports = Pago;