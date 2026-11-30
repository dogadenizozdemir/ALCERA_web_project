const express = require('express');
const pool = require('../db');

const router = express.Router();

// GET /api/promotions
router.get('/', async (req, res) => {
  const sql = `
    SELECT id, title, description, image_url,
           to_char(valid_until, 'YYYY-MM-DD') AS valid_until
    FROM promotions
    ORDER BY valid_until NULLS LAST, id`;

  try {
    const result = await pool.query(sql);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load promotions' });
  }
});

module.exports = router;