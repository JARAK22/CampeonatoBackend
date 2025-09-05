const express = require('express');
const router = express.Router();
const { Equipo } = require('../models');

// Listar todos los equipos con sus jugadores
router.get('/', async (req, res) => {
  try {
    const equipos = await Equipo.findAll({ include: "jugadores" });
    res.json(equipos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear un nuevo equipo
router.post('/', async (req, res) => {
  try {
    const equipo = await Equipo.create(req.body);
    res.json(equipo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
