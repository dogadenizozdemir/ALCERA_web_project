// Promotions page: lists the student offers and lets the admin add, edit and delete them.
const tableBody = document.getElementById('promotions-body');
const pageMessage = document.getElementById('page-message');
const form = document.getElementById('promotion-form');
const formTitle = document.getElementById('form-title');
const addButton = document.getElementById('add-button');
const cancelButton = document.getElementById('cancel-button');
let editingId = null; // null = adding a new promotion, a number = editing that promotion
function showMessage(text, type) {
  
pageMessage.className = `alert alert--${type}`;
  
pageMessage.textContent = text;
}
// Shows an error under a field (or clears it when message is empty)
function setError(fieldId, message) {
  
const group = document.getElementById(fieldId).closest('.form-group');
  
group.querySelector('.error-text').textContent = message;
  
group.classList.toggle('error', message !== '');
}
// If the server says "not logged in", go to the login page
function checkLoggedIn(response) {
  
if (response.status === 401) {
    
window.location.href = 'login.html';
    
return false;
  
}
  
return true;
}
// Today's date as "YYYY-MM-DD", to see if an offer has ended
function getToday() {
  
const now = new Date();
  
const month = String(now.getMonth() + 1).padStart(2, '0');
  
const day = String(now.getDate()).padStart(2, '0');
  
return `${now.getFullYear()}-${month}-${day}`;
}
// ---------- Table ----------
function createCell(text, smallText) {
  
const cell = document.createElement('td');
  
cell.textContent = text;
  
if (smallText) {
    
const small = document.createElement('small');
    
small.textContent = smallText;
    
cell.appendChild(small);
  
}
  
return cell;
}
function createButton(label, extraClass, onClick) {
  
const button = document.createElement('button');
  
button.type = 'button';
  
button.className = `btn btn--small ${extraClass}`;
  
button.textContent = label;
  
button.addEventListener('click', onClick);
  
return button;
}
function createRow(promotion) {
  
const row = document.createElement('tr');
  
row.appendChild(createCell(promotion.title, promotion.description));
  
row.appendChild(createCell(promotion.valid_until || 'No end date'));
  
// An offer is "Expired" when its end date is before today
  
const isExpired = promotion.valid_until && promotion.valid_until < getToday();
  
const statusCell = document.createElement('td');
  
const badge = document.createElement('span');
  
badge.className = isExpired ? 'badge badge--expired' : 'badge badge--active';
  
badge.textContent = isExpired ? 'Expired' : 'Active';
  
statusCell.appendChild(badge);
  
row.appendChild(statusCell);
  
const actionsCell = document.createElement('td');
  
actionsCell.appendChild(createButton('Edit', '', () => openForm(promotion)));
  
actionsCell.appendChild(createButton('Delete', 'btn--danger', () => deletePromotion(promotion)));
  
row.appendChild(actionsCell);
  
return row;
}
async function loadPromotions() {
  
try {
    
const response = await fetch('/api/promotions');
    
if (!response.ok) throw new Error();
    
const promotions = await response.json();
    
tableBody.innerHTML = '';
    
if (promotions.length === 0) {
      
tableBody.innerHTML = '<tr><td colspan="4" class="admin-table__empty">There are no promotions yet.</td></tr>';
      
return;
    
}
    
promotions.forEach((promotion) => tableBody.appendChild(createRow(promotion)));
  
} catch (error) {
    
tableBody.innerHTML = '<tr><td colspan="4" class="admin-table__empty">Promotions could not be loaded.</td></tr>';
  
}
}
// ---------- Form (add and edit) ----------
function openForm(promotion) {
  
form.reset();
  
['title', 'valid_until', 'description', 'image_url'].forEach((id) => setError(id, ''));
  
if (promotion) {
    
editingId = promotion.id;
    
formTitle.textContent = `Edit "${promotion.title}"`;
    
form.title.value = promotion.title;
    
form.valid_until.value = promotion.valid_until || '';
    
form.description.value = promotion.description || '';
    
form.image_url.value = promotion.image_url || '';
  
} else {
    
editingId = null;
    
formTitle.textContent = 'Add a New Promotion';
  
}
  
form.hidden = false;
  
form.scrollIntoView({ behavior: 'smooth' });
}
function closeForm() {
  
form.hidden = true;
  
editingId = null;
}
function validateForm(data) {
  
let isValid = true;
  
const rules = [
    
['title', data.title.length < 2 || data.title.length > 100, 'Please enter a title (2-100 characters).'],
    
['image_url', data.image_url !== null && data.image_url.length > 255, 'The image path is too long.']
  
];
  
rules.forEach(([fieldId, isWrong, message]) => {
    
setError(fieldId, isWrong ? message : '');
    
if (isWrong) isValid = false;
  
});
  
return isValid;
}
form.addEventListener('submit', async (event) => {
  
event.preventDefault();
  
// Empty optional fields are sent as null
  
const data = {
    
title: form.title.value.trim(),
    
description: form.description.value.trim(),
    
image_url: form.image_url.value.trim() || null,
    
valid_until: form.valid_until.value || null
  
};
  
if (!validateForm(data)) return;
  
// New promotion = POST, existing promotion = PUT with its id
  
const url = editingId ? `/api/admin/promotions/${editingId}` : '/api/admin/promotions';
  
const method = editingId ? 'PUT' : 'POST';
  
try {
    
const response = await fetch(url, {
      
method,
      
headers: { 'Content-Type': 'application/json' },
      
body: JSON.stringify(data)
    
});
    
if (!checkLoggedIn(response)) return;
    
if (!response.ok) {
      
const result = await response.json();
      
showMessage(result.error || 'The promotion could not be saved.', 'error');
      
return;
    
}
    
showMessage(editingId ? `"${data.title}" was updated.` : `"${data.title}" was added.`, 'success');
    
closeForm();
    
loadPromotions();
  
} catch (error) {
    
showMessage('The promotion could not be saved. Please try again.', 'error');
  
}
});
// ---------- Delete ----------
async function deletePromotion(promotion) {
  
// Ask first, because deleting cannot be undone
  
if (!confirm(`Delete "${promotion.title}"?`)) return;
  
try {
    
const response = await fetch(`/api/admin/promotions/${promotion.id}`, { method: 'DELETE' });
    
if (!checkLoggedIn(response)) return;
    
if (!response.ok) throw new Error();
    
showMessage(`"${promotion.title}" was deleted.`, 'success');
    
loadPromotions();
  
} catch (error) {
    
showMessage('The promotion could not be deleted. Please try again.', 'error');
  
}
}
addButton.addEventListener('click', () => openForm());
cancelButton.addEventListener('click', closeForm);
loadPromotions();
