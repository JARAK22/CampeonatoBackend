const Equipo = require('./Equipo');
const Jugador = require('./Jugador');
const Partido = require('./Partido');
const Campeonato = require('./Campeonato');

// Equipo ↔ Jugador
Jugador.belongsTo(Equipo, { foreignKey: "equipoId", as: "equipo" });
Equipo.hasMany(Jugador, { foreignKey: "equipoId", as: "jugadores" });

// Partido ↔ Equipo (local y visitante)
Partido.belongsTo(Equipo, { foreignKey: "equipoLocalId", as: "local" });
Partido.belongsTo(Equipo, { foreignKey: "equipoVisitanteId", as: "visitante" });
Equipo.hasMany(Partido, { foreignKey: "equipoLocalId", as: "partidosLocal" });
Equipo.hasMany(Partido, { foreignKey: "equipoVisitanteId", as: "partidosVisitante" });

// Partido ↔ Campeonato
Partido.belongsTo(Campeonato, { foreignKey: "campeonatoId", as: "campeonato" });
Campeonato.hasMany(Partido, { foreignKey: "campeonatoId", as: "partidos" });

module.exports = {
    Equipo,
    Jugador,
    Partido,
    Campeonato,
};
