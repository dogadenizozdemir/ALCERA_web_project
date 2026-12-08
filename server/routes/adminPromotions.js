const express = require('express');
const pool = require('../db');
const requireAdmin = require('../middleware/requireAdmin');
const router = express.Router();
// Every route in this file is for logged-in admins only
router.use(requireAdmin);
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const COLUMNS = `id, title, description, image_url,
  
to_char(valid_until, 'YYYY-MM-DD') AS valid_until`;
// Returns true if value is a string with min..max characters (after trimming)
function isText(value, min, max) {
  
return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;
}
// Empty text becomes null, other text is trimmed
function cleanOptional(value) {
  
return typeof value === 'string' && value.trim() ? value.trim() : null;
}
// Returns true if value is a real date in YYYY-MM-DD format
function isRealDate(value) {
  
if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    
return false;
  
}
  
const date = new Date(`${value}T00:00:00Z`);
  
return !isNaN(date) && date.toISOString().slice(0, 10) === value;
}
// Returns an error message, or null if the promotion is valid
function validatePromotion(data) {
  
const { title, description, image_url, valid_until } = data;
  
if (!isText(title, 2, 100)) {
    
return 'Title must be between 2 and 100 characters';
  
}
  
if (description !== undefined && description !== null && !isText(description, 0, 1000)) {
    
return 'Description can be at most 1000 characters';
  
}
  
if (image_url !== undefined && image_url !== null && !isText(image_url, 0, 255)) {
    
return 'Image URL can be at most 255 characters';
  
}
  
// valid_until is optional; a past date is allowed (the page shows it as "Expired")
  
if (valid_until !== undefined && valid_until !== null && valid_until !== '' && !isRealDate(valid_until)) {
    
return 'Valid until must be a real date in YYYY-MM-DD format';
  
}
  
return null;
}
// Turns the request body into the 4 values for the SQL query
function promotionParams(data) {
  
return [
    
data.title.trim(),
    
cleanOptional(data.description),
    
cleanOptional(data.image_url),
    
data.valid_until ? data.valid_until : null,
  
];
}
// Returns the id from the URL as a number, or null if it is not a valid id
function readId(req) {
  
const id = Number(req.params.id);
  
return Number.isInteger(id) && id > 0 ? id : null;
}
// POST /api/admin/promotions  (add a new promotion)
router.post('/', async (req, res) => {
  
const data = req.body || {};
  
const error = validatePromotion(data);
  
if (error) {
    
return res.status(400).json({ error });
  
}
  
try {
    
const result = await pool.query(
      
`INSERT INTO promotions (title, description, image_url, valid_until)
       
VALUES ($1, $2, $3, $4)
       
RETURNING ${COLUMNS}`,
      
promotionParams(data)
    
);
    
res.status(201).json(result.rows[0]);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not add the promotion' });
  
}
});
// PUT /api/admin/promotions/:id  (replace all fields of a promotion)
router.put('/:id', async (req, res) => {
  
const id = readId(req);
  
if (!id) {
    
return res.status(400).json({ error: 'Invalid promotion id' });
  
}
  
const data = req.body || {};
  
const error = validatePromotion(data);
  
if (error) {
    
return res.status(400).json({ error });
  
}
  
try {
    
const result = await pool.query(
      
`UPDATE promotions
       
SET title = $1, description = $2, image_url = $3, valid_until = $4
       
WHERE id = $5
       
RETURNING ${COLUMNS}`,
      
[...promotionParams(data), id]
    
);
    
if (result.rows.length === 0) {
      
return res.status(404).json({ error: 'Promotion not found' });
    
}
    
res.json(result.rows[0]);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not update the promotion' });
  
}
});
// DELETE /api/admin/promotions/:id
router.delete('/:id', async (req, res) => {
  
const id = readId(req);
  
if (!id) {
    
return res.status(400).json({ error: 'Invalid promotion id' });
  
}
  
try {
    
const result = await pool.query('DELETE FROM promotions WHERE id = $1 RETURNING id', [id]);
    
if (result.rows.length === 0) {
      
return res.status(404).json({ error: 'Promotion not found' });
    
}
    
res.json({ message: 'Promotion deleted' });
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not delete the promotion' });
  
}
});
module.exports = router;
