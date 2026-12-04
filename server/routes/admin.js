const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../db');
const requireAdmin = require('../middleware/requireAdmin');
const router = express.Router();
// POST /api/admin/login
router.post('/login', async (req, res) => {
  
const { username, password } = req.body || {};
  
if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
    
return res.status(400).json({ error: 'Username and password are required' });
  
}
  
try {
    
const result = await pool.query(
      
'SELECT id, username, password_hash FROM admins WHERE username = $1',
      
[username.trim()]
    
);
    
const admin = result.rows[0];
    
// Compare the typed password with the stored bcrypt hash
    
const passwordMatches = admin && (await bcrypt.compare(password, admin.password_hash));
    
if (!passwordMatches) {
      
return res.status(401).json({ error: 'Invalid username or password' });
    
}
    
// Start a fresh session for the logged-in admin
    
req.session.regenerate((err) => {
      
if (err) {
        
console.error(err);
        
return res.status(500).json({ error: 'Could not log in' });
      
}
      
req.session.adminId = admin.id;
      
req.session.username = admin.username;
      
res.json({ username: admin.username });
    
});
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not log in' });
  
}
});
// POST /api/admin/logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Could not log out' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
});

// GET /api/admin/me  (who is logged in?)
router.get('/me', requireAdmin, (req, res) => {
  res.json({ username: req.session.username });
});

module.exports = router;
