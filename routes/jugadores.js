const express = require('express');
const router = express.Router();
const { Jugador } = require('../models');

// Listar jugadores con su equipo
router.get('/', async (req, res) => {
  try {
    const jugadores = await Jugador.findAll({ include: "equipo" });
    res.json(jugadores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear jugador
router.post('/', async (req, res) => {
  try {
    const jugador = await Jugador.create(req.body);
    res.json(jugador);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
