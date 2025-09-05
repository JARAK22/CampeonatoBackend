const express = require('express');
const router = express.Router();
const { Partido } = require('../models');

// Listar partidos con local, visitante y campeonato
router.get('/', async (req, res) => {
  try {
    const partidos = await Partido.findAll({
      include: ["local", "visitante", "campeonato"],
    });
    res.json(partidos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
