const express = require('express');
const pool = require('../db');
const router = express.Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Returns true if value is a string with min..max characters (after trimming)
function isText(value, min, max) {
  
return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;
}
// Returns an error message, or null if the message is valid
function validateMessage(data) {
  
const { customer_name, email, subject, content } = data;
  
if (!isText(customer_name, 2, 100)) {
    
return 'Name must be between 2 and 100 characters';
  
}
  
if (!isText(email, 5, 150) || !EMAIL_PATTERN.test(email.trim())) {
    
return 'Please enter a valid email address';
  
}
  
if (!isText(subject, 2, 150)) {
    
return 'Subject must be between 2 and 150 characters';
  
}
  
if (!isText(content, 10, 2000)) {
    
return 'Message must be between 10 and 2000 characters';
  
}
  
return null;
}
// POST /api/messages
router.post('/', async (req, res) => {
  
const data = req.body || {};
  
const error = validateMessage(data);
  
if (error) {
    
return res.status(400).json({ error });
  
}
  
const sql = `
    
INSERT INTO messages (customer_name, email, subject, content)
    
VALUES ($1, $2, $3, $4)
    
RETURNING id, customer_name, email, subject, content`;
  
const params = [
    
data.customer_name.trim(),
    
data.email.trim(),
    
data.subject.trim(),
    
data.content.trim(),
  
];
  
try {
    
const result = await pool.query(sql, params);
    
res.status(201).json(result.rows[0]);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not send the message' });
  
}
});
module.exports = router;
