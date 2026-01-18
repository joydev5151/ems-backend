const sequelize = require('../config/db');
const User = require('./User');

sequelize.sync({ alter: true })
  .then(() => console.log('Database connected'))
  .catch(err => console.log(err));

module.exports = { User };

