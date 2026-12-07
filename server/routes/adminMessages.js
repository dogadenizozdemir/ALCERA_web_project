const express = require('express');
const pool = require('../db');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();

// Every route in this file is for logged-in admins only
router.use(requireAdmin);

// GET /api/admin/messages  (newest first)
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, customer_name, email, subject, content, created_at
       FROM messages
       ORDER BY created_at DESC`
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load messages' });
  }
});

module.exports = router;