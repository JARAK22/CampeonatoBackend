const sequelize = require('../config/database');
const { Equipo, Jugador, Partido, Campeonato } = require('../models');

async function seed() {
  try {
    await sequelize.sync({ force: true }); // limpia y recrea la BD

    // Crear equipos
    const barcelona = await Equipo.create({ nombre: "FC Barcelona", ciudad: "Barcelona" });
    const madrid = await Equipo.create({ nombre: "Real Madrid", ciudad: "Madrid" });

    // Crear jugadores
    await Jugador.create({ nombre: "Lionel Messi", edad: 36, equipoId: barcelona.id });
    await Jugador.create({ nombre: "Pedri", edad: 21, equipoId: barcelona.id });
    await Jugador.create({ nombre: "Karim Benzema", edad: 35, equipoId: madrid.id });
    await Jugador.create({ nombre: "Vinícius Jr.", edad: 24, equipoId: madrid.id });

    // Crear campeonato
    const liga = await Campeonato.create({
      nombre: "LaLiga Santander",
      fechaInicio: new Date("2025-08-01"),
      fechaFin: new Date("2026-05-20"),
    });

    // Crear partidos
    await Partido.create({
      campeonatoId: liga.id,
      equipoLocalId: barcelona.id,
      equipoVisitanteId: madrid.id,
      fecha: new Date("2025-09-10"),
      resultado: "2-1",
    });

    await Partido.create({
      campeonatoId: liga.id,
      equipoLocalId: madrid.id,
      equipoVisitanteId: barcelona.id,
      fecha: new Date("2026-01-15"),
      resultado: "3-2",
    });

    console.log("✅ Datos de prueba insertados correctamente");
    process.exit();
  } catch (err) {
    console.error("❌ Error insertando datos:", err);
    process.exit(1);
  }
}

seed();
