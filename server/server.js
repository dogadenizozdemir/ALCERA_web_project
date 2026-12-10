require('dotenv').config();

if (!process.env.SESSION_SECRET || !process.env.DB_PASSWORD) {
  console.error("Missing settings: copy .env.example to .env and fill in DB_PASSWORD and SESSION_SECRET.");
  process.exit(1);
}
const express = require('express');
const path = require('path');
const session = require('express-session');
const menuRoutes = require('./routes/menu');
const promotionsRoutes = require('./routes/promotions');
const reservationsRoutes = require('./routes/reservations');
const messagesRoutes = require('./routes/messages');
const adminRoutes = require('./routes/admin');
const adminReservationsRoutes = require('./routes/adminReservations');
const adminMessagesRoutes = require('./routes/adminMessages');
const adminMenuRoutes = require('./routes/adminMenu');
const adminPromotionsRoutes = require('./routes/adminPromotions');
const protectAdminPages = require('./middleware/protectAdminPages');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(
  
session({
    
secret: process.env.SESSION_SECRET,
    
resave: false,
    
saveUninitialized: false,
    
cookie: {
      
httpOnly: true,
      
sameSite: 'lax',
      
maxAge: 1000 * 60 * 60 * 2, // 2 hours
    
},
  
})
);
app.use('/admin', protectAdminPages);
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('/api/health', (req, res) => {
  
res.json({ status: 'ok' });
});
app.use('/api/menu', menuRoutes);
app.use('/api/promotions', promotionsRoutes);
app.use('/api/reservations', reservationsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/admin/reservations', adminReservationsRoutes);
app.use('/api/admin/messages', adminMessagesRoutes);
app.use('/api/admin/menu', adminMenuRoutes);
app.use('/api/admin/promotions', adminPromotionsRoutes);
app.use('/api/admin', adminRoutes);
app.listen(PORT, () => {
  
console.log(`ALCERA server running at http://localhost:${PORT}`);
});