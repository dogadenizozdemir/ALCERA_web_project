// Reservation page: checks the form before it is sent.
const form = document.getElementById('reservation-form');
const formMessage = document.getElementById('form-message');
const dateInput = document.getElementById('reservation_date');
// Today's date as "YYYY-MM-DD" (the format date inputs use)
function getToday() {
  
const now = new Date();
  
const month = String(now.getMonth() + 1).padStart(2, '0');
  
const day = String(now.getDate()).padStart(2, '0');
  
return `${now.getFullYear()}-${month}-${day}`;
}
// Past days cannot be picked in the calendar
dateInput.min = getToday();
// Shows an error under a field (or clears it when message is empty)
function setError(fieldId, message) {
  
const field = document.getElementById(fieldId);
  
const group = field.closest('.form-group');
  
group.querySelector('.error-text').textContent = message;
  
group.classList.toggle('error', message !== '');
}
// Checks every field. Returns true if the whole form is valid.
function validateForm(data) {
  
let isValid = true;
  
// Each rule: field id, is it wrong?, message to show
  
const rules = [
    
['customer_name', data.customer_name.length < 2, 'Please enter your full name.'],
    
['email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email), 'Please enter a valid email address.'],
    
['phone', !/^[0-9+()\s-]{7,30}$/.test(data.phone), 'Please enter a valid phone number.'],
    
['reservation_date', data.reservation_date === '' || data.reservation_date < getToday(), 'Please choose today or a future date.'],
    
['reservation_time', data.reservation_time === '', 'Please choose a time.'],
    
['guests', data.guests === '', 'Please choose the number of guests.'],
    
['special_requests', data.special_requests.length > 500, 'Special requests can be at most 500 characters.']
  
];
  
rules.forEach(([fieldId, isWrong, message]) => {
    
if (isWrong) {
      
setError(fieldId, message);
      
isValid = false;
    
} else {
      
setError(fieldId, '');
    
}
  
});
  
return isValid;
}
// Shows a green (success) or red (error) box above the form
function showMessage(text, type) {
  
formMessage.className = `alert alert--${type}`;
  
formMessage.textContent = text;
}
form.addEventListener('submit', async (event) => {
  
// Stop the browser from reloading the page
  
event.preventDefault();
  
// Read the values from the form (trim removes extra spaces)
  
const data = {
    
customer_name: form.customer_name.value.trim(),
    
email: form.email.value.trim(),
    
phone: form.phone.value.trim(),
    
reservation_date: form.reservation_date.value,
    
reservation_time: form.reservation_time.value,
    
guests: form.guests.value,
    
special_requests: form.special_requests.value.trim()
  
};
  
if (!validateForm(data)) {
    
showMessage('Please check the highlighted fields.', 'error');
    
return;
  
}
  
// Send the data to the server (Aleyna's API: POST /api/reservations)
  
const submitButton = form.querySelector('button[type="submit"]');
  
submitButton.disabled = true; // stops double clicks while sending
  
try {
    
const response = await fetch('/api/reservations', {
      
method: 'POST',
      
headers: { 'Content-Type': 'application/json' },
      
body: JSON.stringify(data)
    
});
    
if (response.ok) {
      
showMessage(`Thank you, ${data.customer_name}! Your reservation request has been received. We will contact you to confirm.`, 'success');
      
form.reset();
    
} else {
      
// The server checked the data and found a problem (400): show its message
      
const result = await response.json();
      
showMessage(result.error || 'Something went wrong. Please check the form.', 'error');
    
}
  
} catch (error) {
    
// The server could not be reached
    
showMessage('Sorry, your reservation could not be sent. Please try again later.', 'error');
  
} finally {
    
submitButton.disabled = false;
  
}
});
