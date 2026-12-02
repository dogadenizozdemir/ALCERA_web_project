require('dotenv').config();
const express = require('express');
const path = require('path');
const menuRoutes = require('./routes/menu');
const promotionsRoutes = require('./routes/promotions');
const reservationsRoutes = require('./routes/reservations');
const messagesRoutes = require('./routes/messages');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/menu', menuRoutes);
app.use('/api/promotions', promotionsRoutes);
app.use('/api/reservations', reservationsRoutes);
app.use('/api/messages', messagesRoutes);

app.listen(PORT, () => {
  console.log(`ALCERA server running at http://localhost:${PORT}`);
});