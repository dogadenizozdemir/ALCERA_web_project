require('dotenv').config();
const express = require('express');
const path = require('path');
const menuRoutes = require('./routes/menu');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/menu', menuRoutes);

app.listen(PORT, () => {
  console.log(`ALCERA server running at http://localhost:${PORT}`);
});