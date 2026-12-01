const express = require('express');
const pool = require('../db');
const router = express.Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9+()\s-]{7,30}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
// Returns true if value is a string with min..max characters (after trimming)
function isText(value, min, max) {
  
return typeof value === 'string' && value.trim().length >= min && value.trim().length <= max;
}
// Today's date as "YYYY-MM-DD" in the server's local time
function todayString() {
  
const now = new Date();
  
const month = String(now.getMonth() + 1).padStart(2, '0');
  
const day = String(now.getDate()).padStart(2, '0');
  
return `${now.getFullYear()}-${month}-${day}`;
}
// Returns an error message, or null if the reservation is valid
function validateReservation(data) {
  
const { customer_name, email, phone, reservation_date, reservation_time, guests, special_requests } = data;
  
if (!isText(customer_name, 2, 100)) {
    
return 'Name must be between 2 and 100 characters';
  
}
  
if (!isText(email, 5, 150) || !EMAIL_PATTERN.test(email.trim())) {
    
return 'Please enter a valid email address';
  
}
  
if (typeof phone !== 'string' || !PHONE_PATTERN.test(phone.trim())) {
    
return 'Please enter a valid phone number';
  
}
  
if (typeof reservation_date !== 'string' || !DATE_PATTERN.test(reservation_date)) {
    
return 'Date must be in YYYY-MM-DD format';
  
}
  
const date = new Date(`${reservation_date}T00:00:00Z`);
  
if (isNaN(date) || date.toISOString().slice(0, 10) !== reservation_date) {
    
return 'Please enter a real date';
  
}
  
if (reservation_date < todayString()) {
    
return 'Reservation date cannot be in the past';
  
}
  
if (typeof reservation_time !== 'string' || !TIME_PATTERN.test(reservation_time)) {
    
return 'Time must be in HH:MM format';
  
}
  
const guestCount = Number(guests);
  
if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
    
return 'Number of guests must be between 1 and 20';
  
}
  
if (special_requests !== undefined && special_requests !== null && !isText(special_requests, 0, 500)) {
    
return 'Special requests can be at most 500 characters';
  
}
  
return null;
}
// POST /api/reservations
router.post('/', async (req, res) => {
  
const data = req.body || {};
  
const error = validateReservation(data);
  
if (error) {
    
return res.status(400).json({ error });
  
}
  
const sql = `
    
INSERT INTO reservations
      
(customer_name, email, phone, reservation_date, reservation_time, guests, special_requests)
    
VALUES ($1, $2, $3, $4, $5, $6, $7)
    
RETURNING id, customer_name, email, phone,
              
to_char(reservation_date, 'YYYY-MM-DD') AS reservation_date,
              
to_char(reservation_time, 'HH24:MI') AS reservation_time,
              
guests, special_requests, status`;
  
const params = [
    
data.customer_name.trim(),
    
data.email.trim(),
    
data.phone.trim(),
    
data.reservation_date,
    
data.reservation_time,
    
Number(data.guests),
    
data.special_requests && data.special_requests.trim() ? data.special_requests.trim() : null,
  
];
  
try {
    
const result = await pool.query(sql, params);
    
res.status(201).json(result.rows[0]);
  
} catch (err) {
    
console.error(err);
    
res.status(500).json({ error: 'Could not save the reservation' });
  
}
});
module.exports = router;
