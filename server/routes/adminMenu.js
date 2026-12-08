const express = require('express');
const pool = require('../db');
const requireAdmin = require('../middleware/requireAdmin');
const router = express.Router();
// Every route in this file is for logged-in admins only
router.use(requireAdmin);
const CATEGORIES = ['starters', 'main-courses', 'desserts', 'drinks'];
const COLUMNS = 'id, name, description, category, price::float AS price, image_url, is_available';
// Returns true if value is a string with min..max characters (after trimming)
function isText(value, min, max) {
  
return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;
}
// Empty text becomes null, other text is trimmed
function cleanOptional(value) {
  
return typeof value === 'string' && value.trim() ? value.trim() : null;
}
// Returns an error message, or null if the menu item is valid
function validateMenuItem(data) {
  
const { name, description, category, price, image_url, is_available } = data;
  
if (!isText(name, 2, 100)) {
    
return 'Name must be between 2 and 100 characters';
  
}
  
if (description !== undefined && description !== null && !isText(description, 0, 1000)) {
    
return 'Description can be at most 1000 characters';
  
}
  
if (!CATEGORIES.includes(category)) {
    
return 'Category must be starters, main-courses, desserts or drinks';
  
}
  
if (typeof price !== 'number' || !Number.isFinite(price) || price < 0 || price > 99999) {
    
return 'Price must be a number between 0 and 99999';
  
}
  
if (image_url !== undefined && image_url !== null && !isText(image_url, 0, 255)) {
    
return 'Image URL can be at most 255 characters';
  
}
  
if (is_available !== undefined && typeof is_available !== 'boolean') {
    
return 'is_available must be true or false';
  
}
  
return null;
}
// Turns the request body into the 6 values for the SQL query
function menuParams(data) {
  
return [
    
data.name.trim(),
    
cleanOptional(data.description),
    
data.category,
    
data.price,
    
cleanOptional(data.image_url),
    
data.is_available !== false,
  
];
}
// Returns the id from the URL as a number, or null if it is not a valid id
function readId(req) {
  
const id = Number(req.params.id);
  
return Number.isInteger(id) && id > 0 ? id : null;
}
// POST /api/admin/menu  (add a new item)
router.post('/', async (req, res) => {
  
const data = req.body || {};
  
const error = validateMenuItem(data);
  
if (error) {
    
return res.status(400).json({ error });
  
}
  
try {
    
const result = await pool.query(
      
`INSERT INTO menu_items (name, description, category, price, image_url, is_available)
       
VALUES ($1, $2, $3, $4, $5, $6)
       
RETURNING ${COLUMNS}`,
      
menuParams(data)
    
);
    
res.status(201).json(result.rows[0]);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not add the menu item' });
  
}
});
// PUT /api/admin/menu/:id  (replace all fields of an item)
router.put('/:id', async (req, res) => {
  
const id = readId(req);
  
if (!id) {
    
return res.status(400).json({ error: 'Invalid menu item id' });
  
}
  
const data = req.body || {};
  
const error = validateMenuItem(data);
  
if (error) {
    
return res.status(400).json({ error });
  
}
  
try {
    
const result = await pool.query(
      
`UPDATE menu_items
       
SET name = $1, description = $2, category = $3, price = $4, image_url = $5, is_available = $6
       
WHERE id = $7
       
RETURNING ${COLUMNS}`,
      
[...menuParams(data), id]
    
);
    
if (result.rows.length === 0) {
      
return res.status(404).json({ error: 'Menu item not found' });
    
}
    
res.json(result.rows[0]);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not update the menu item' });
  
}
});
// DELETE /api/admin/menu/:id
router.delete('/:id', async (req, res) => {
  
const id = readId(req);
  
if (!id) {
    
return res.status(400).json({ error: 'Invalid menu item id' });
  
}
  
try {
    
const result = await pool.query('DELETE FROM menu_items WHERE id = $1 RETURNING id', [id]);
    
if (result.rows.length === 0) {
      
return res.status(404).json({ error: 'Menu item not found' });
    
}
    
res.json({ message: 'Menu item deleted' });
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not delete the menu item' });
  
}
});
module.exports = router;
