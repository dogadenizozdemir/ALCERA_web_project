const express = require('express');
const pool = require('../db');

const router = express.Router();

const CATEGORIES = ['starters', 'main-courses', 'desserts', 'drinks'];

// GET /api/menu  or  GET /api/menu?category=desserts
router.get('/', async (req, res) => {
  const { category } = req.query;

  if (category && !CATEGORIES.includes(category)) {
    return res.status(400).json({ error: 'Invalid category' });
  }

  let sql = `
    SELECT id, name, description, category, price::float AS price, image_url, is_available
    FROM menu_items`;
  const params = [];

  if (category) {
    sql += ' WHERE category = $1';
    params.push(category);
  }
  sql += ' ORDER BY id';

  try {
    const result = await pool.query(sql, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load the menu' });
  }
});

module.exports = router;