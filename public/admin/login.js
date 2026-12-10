// Admin login page: sends the username and password to the server.
const form = document.getElementById('login-form');
const formMessage = document.getElementById('form-message');
function showError(text) {
  
formMessage.className = 'alert alert--error';
  
formMessage.textContent = text;
}
form.addEventListener('submit', async (event) => {
  
// Stop the browser from reloading the page
  
event.preventDefault();
  
const username = form.username.value.trim();
  
const password = form.password.value;
  
if (username === '' || password === '') {
    
showError('Please enter your username and password.');
    
return;
  
}
  
try {
    
// Ask the server to check the login (Aleyna's API)
    
const response = await fetch('/api/admin/login', {
      
method: 'POST',
      
headers: { 'Content-Type': 'application/json' },
      
body: JSON.stringify({ username, password })
    
});
    
if (response.ok) {
      
// Logged in: the server set a session cookie, go to the panel
      
window.location.href = 'index.html';
    
} else {
      
const data = await response.json();
      
showError(data.error || 'Could not log in.');
    
}
  
} catch (error) {
    
// The server is not running (for example when the file is opened directly)
    
showError('Cannot reach the server. Please start it with npm run dev.');
  
}
});
