require('./models');
const express = require('express');
const app = express();
require('dotenv').config();

app.use(express.json());

const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('Employee Management System API Running on Raspberry Pi 🚀');
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

