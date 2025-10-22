const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/sequelizeConfig'); // Importación desestructurada corregida

const Reserva = sequelize.define('Reserva', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fechaInicio: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW // SOLUCIÓN: Usar la fecha actual por defecto
    },
    fechaFin: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW // SOLUCIÓN: Usar la fecha actual por defecto
    },
    estado: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Pendiente'
    },
    // Llave foránea que referencia al usuario que hizo la reserva
    usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // CORRECCIÓN DE LA LLAVE FORÁNEA: Especifica 'id_user'
        references: {
            model: 'users', 
            key: 'id_user'  
        }
    }
}, {
    tableName: 'reservas',
    timestamps: true
});

module.exports = Reserva;