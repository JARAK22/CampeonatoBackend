/*o id (PK, autoincremental)
o nombre (string, obligatorio)
o edad (integer, obligatorio)
o equipoId (FK → Equipo.id) */

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Jugador = sequelize.define('jugador', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    edad: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    equipoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
});

module.exports = Jugador;
