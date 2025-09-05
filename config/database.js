const { Sequelize } = require('sequelize');


const sequelize = new Sequelize("campeonato", "postgres", "jarak200122", {
    host: "localhost",
    dialect: "postgres",
});

module.exports = sequelize;