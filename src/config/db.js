const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('ems', 'ems_user', 'ems123', {
  host: 'localhost',
  dialect: 'postgres'
});

module.exports = sequelize;

