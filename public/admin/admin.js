// Shared script for every admin page (except login).
// 1. Checks that the admin is logged in.
// 2. Shows the admin's name and handles the Log Out button.
// 3. Highlights the current page in the sidebar.
async function checkLogin() {
  
try {
    
const response = await fetch('/api/admin/me');
    
// 401 = not logged in, so go to the login page
    
if (response.status === 401) {
      
window.location.href = 'login.html';
      
return;
    
}
    
const data = await response.json();
    
document.getElementById('admin-name').textContent = data.username;
  
} catch (error) {
    
// No server (file opened directly): stay on the page so the design can be checked
    
document.getElementById('admin-name').textContent = 'offline preview';
  
}
}
async function logout() {
  
try {
    
await fetch('/api/admin/logout', { method: 'POST' });
  
} finally {
    
window.location.href = 'login.html';
  
}
}
// Highlight the sidebar link of the page we are on
function highlightCurrentPage() {
  
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
document.querySelectorAll('.sidebar__nav a').forEach((link) => {
    
if (link.getAttribute('href') === currentPage) {
      
link.classList.add('active');
    
}
  
});
}
document.getElementById('logout-button').addEventListener('click', logout);
highlightCurrentPage();
checkLogin();
