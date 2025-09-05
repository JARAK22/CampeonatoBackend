const express = require('express');
const router = express.Router();
const { Campeonato } = require('../models');

// Listar campeonatos con sus partidos
router.get('/', async (req, res) => {
  try {
    const campeonatos = await Campeonato.findAll({ include: "partidos" });
    res.json(campeonatos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Crear campeonato
router.post('/', async (req, res) => {
  try {
    const campeonato = await Campeonato.create(req.body);
    res.json(campeonato);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
