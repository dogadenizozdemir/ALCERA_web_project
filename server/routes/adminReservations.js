const express = require('express');
const pool = require('../db');
const requireAdmin = require('../middleware/requireAdmin');
const router = express.Router();
// Every route in this file is for logged-in admins only
router.use(requireAdmin);
const STATUSES = ['approved', 'rejected'];
const COLUMNS = `
  
id, customer_name, email, phone,
  
to_char(reservation_date, 'YYYY-MM-DD') AS reservation_date,
  
to_char(reservation_time, 'HH24:MI') AS reservation_time,
  
guests, special_requests, status, created_at`;
// GET /api/admin/reservations
router.get('/', async (req, res) => {
  
try {
    
const result = await pool.query(
      
`SELECT ${COLUMNS} FROM reservations ORDER BY reservation_date, reservation_time`
    
);
    
res.json(result.rows);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not load reservations' });
  
}
});
// PATCH /api/admin/reservations/:id   body: { "status": "approved" | "rejected" }
router.patch('/:id', async (req, res) => {
  
const id = Number(req.params.id);
  
const { status } = req.body || {};
  
if (!Number.isInteger(id) || id < 1) {
    
return res.status(400).json({ error: 'Invalid reservation id' });
  
}
  
if (!STATUSES.includes(status)) {
    
return res.status(400).json({ error: 'Status must be approved or rejected' });
  
}
  
try {
    
const result = await pool.query(
      
`UPDATE reservations SET status = $1 WHERE id = $2 RETURNING ${COLUMNS}`,
      
[status, id]
    
);
    
if (result.rows.length === 0) {
      
return res.status(404).json({ error: 'Reservation not found' });
    
}
    
res.json(result.rows[0]);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not update the reservation' });
  
}
});
module.exports = router;
