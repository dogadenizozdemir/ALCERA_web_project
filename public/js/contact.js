// Contact page: checks the message form before it is sent.
const form = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
// Shows an error under a field (or clears it when message is empty)
function setError(fieldId, message) {
  
const field = document.getElementById(fieldId);
  
const group = field.closest('.form-group');
  
group.querySelector('.error-text').textContent = message;
  
group.classList.toggle('error', message !== '');
}
// Checks every field. Returns true if the whole form is valid.
// The limits are the same as the server's rules for POST /api/messages.
function validateForm(data) {
  
let isValid = true;
  
// Each rule: field id, is it wrong?, message to show
  
const rules = [
    
['customer_name', data.customer_name.length < 2 || data.customer_name.length > 100, 'Please enter your full name (2-100 characters).'],
    
['email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > 150, 'Please enter a valid email address.'],
    
['subject', data.subject.length < 2 || data.subject.length > 150, 'Please enter a subject (2-150 characters).'],
    
['content', data.content.length < 10 || data.content.length > 2000, 'Your message should be 10-2000 characters.']
  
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
form.addEventListener('submit', (event) => {
  
// Stop the browser from reloading the page
  
event.preventDefault();
  
// Read the values from the form (trim removes extra spaces)
  
const data = {
    
customer_name: form.customer_name.value.trim(),
    
email: form.email.value.trim(),
    
subject: form.subject.value.trim(),
    
content: form.content.value.trim()
  
};
  
if (!validateForm(data)) {
    
showMessage('Please check the highlighted fields.', 'error');
    
return;
  
}
  
// For now we only show a message. On Dec 9 the data will be sent
  
// to the backend with fetch('/api/messages', { method: 'POST', ... }).
  
showMessage(`Thank you, ${data.customer_name}! Your message has been received. We will get back to you soon.`, 'success');
  
form.reset();
});
