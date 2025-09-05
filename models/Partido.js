/*o id (PK, autoincremental)
o campeonatoId (FK → Campeonato.id)
o equipoLocalId (FK → Equipo.id)
o equipoVisitanteId (FK → Equipo.id)
o fecha (date, obligatorio)
o resultado (string, opcional, ej: "2-1")*/

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Partido = sequelize.define('partido', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    campeonatoId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    equipoLocalId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    equipoVisitanteId: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    fecha: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: sequelize.literal('CURRENT_DATE'),
    },
    resultado: {
        type: DataTypes.STRING,
    },
});

module.exports = Partido;