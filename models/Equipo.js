/*o id (PK, autoincremental)
o nombre (string, obligatorio, único)
o ciudad (string, opcional) */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Equipo = sequelize.define('equipo', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    ciudad: {
        type: DataTypes.STRING,
    },
});

module.exports = Equipo;