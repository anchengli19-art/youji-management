const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const userRoutes = require('./routes/users');
const addressRoutes = require('./routes/addresses');
const mailRoutes = require('./routes/mailings');

app.use('/api/users', userRoutes);
app.use('/api/addresses', addressRoutes);
app.use('/api/mailings', mailRoutes);

app.get('/student', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/student/index.html'));
});

app.get('/printshop', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/printshop/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});