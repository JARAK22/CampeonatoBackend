const express = require('express');
const sequelize = require('./config/database');

// Importar modelos y relaciones
const { Equipo, Jugador, Partido, Campeonato } = require('./models');

// Importar rutas
const equiposRoutes = require('./routes/equipos');
const jugadoresRoutes = require('./routes/jugadores');
const partidosRoutes = require('./routes/partidos');
const campeonatosRoutes = require('./routes/campeonatos');

const app = express();
app.use(express.json());

// Rutas
app.use('/equipos', equiposRoutes);
app.use('/jugadores', jugadoresRoutes);
app.use('/partidos', partidosRoutes);
app.use('/campeonatos', campeonatosRoutes);

// Conexión y sincronización de la BD
sequelize.sync({ alter: true })
    .then(() => {
        console.log('✅ Base de datos sincronizada');
        app.listen(3000, () => console.log('🚀 Servidor corriendo en http://localhost:3000'));
    })
    .catch(err => console.error('❌ Error al conectar con la BD:', err));
