// Menu page: lists all menu items and lets the admin add, edit and delete them.
const tableBody = document.getElementById('menu-body');
const pageMessage = document.getElementById('page-message');
const form = document.getElementById('item-form');
const formTitle = document.getElementById('form-title');
const addButton = document.getElementById('add-button');
const cancelButton = document.getElementById('cancel-button');
const CATEGORY_NAMES = {
  
'starters': 'Starters',
  
'main-courses': 'Main Courses',
  
'desserts': 'Desserts',
  
'drinks': 'Drinks'
};
let editingId = null; // null = adding a new item, a number = editing that item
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
function createRow(item) {
  
const row = document.createElement('tr');
  
row.appendChild(createCell(item.name, item.description));
  
row.appendChild(createCell(CATEGORY_NAMES[item.category] || item.category));
  
row.appendChild(createCell(`₺${Number(item.price).toFixed(2)}`));
  
const statusCell = document.createElement('td');
  
const badge = document.createElement('span');
  
badge.className = item.is_available ? 'badge badge--available' : 'badge badge--sold-out';
  
badge.textContent = item.is_available ? 'Available' : 'Sold out';
  
statusCell.appendChild(badge);
  
row.appendChild(statusCell);
  
const actionsCell = document.createElement('td');
  
actionsCell.appendChild(createButton('Edit', '', () => openForm(item)));
  
actionsCell.appendChild(createButton('Delete', 'btn--danger', () => deleteItem(item)));
  
row.appendChild(actionsCell);
  
return row;
}
async function loadMenu() {
  
try {
    
const response = await fetch('/api/menu');
    
if (!response.ok) throw new Error();
    
const items = await response.json();
    
tableBody.innerHTML = '';
    
if (items.length === 0) {
      
tableBody.innerHTML = '<tr><td colspan="5" class="admin-table__empty">The menu is empty.</td></tr>';
      
return;
    
}
    
items.forEach((item) => tableBody.appendChild(createRow(item)));
  
} catch (error) {
    
tableBody.innerHTML = '<tr><td colspan="5" class="admin-table__empty">The menu could not be loaded.</td></tr>';
  
}
}
// ---------- Form (add and edit) ----------
// item = undefined: empty form for a new item. item = object: fill the form to edit it.
function openForm(item) {
  
form.reset();
  
['name', 'category', 'price', 'description', 'image_url'].forEach((id) => setError(id, ''));
  
if (item) {
    
editingId = item.id;
    
formTitle.textContent = `Edit "${item.name}"`;
    
form.name.value = item.name;
    
form.category.value = item.category;
    
form.price.value = item.price;
    
form.description.value = item.description || '';
    
form.image_url.value = item.image_url || '';
    
form.is_available.checked = item.is_available;
  
} else {
    
editingId = null;
    
formTitle.textContent = 'Add a New Item';
  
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
    
['name', data.name.length < 2 || data.name.length > 100, 'Please enter a name (2-100 characters).'],
    
['category', data.category === '', 'Please choose a category.'],
    
['price', form.price.value === '' || isNaN(data.price) || data.price < 0, 'Please enter a price of 0 or more.'],
    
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
  
const data = {
    
name: form.name.value.trim(),
    
category: form.category.value,
    
price: Number(form.price.value),
    
description: form.description.value.trim(),
    
image_url: form.image_url.value.trim() || null,
    
is_available: form.is_available.checked
  
};
  
if (!validateForm(data)) return;
  
// New item = POST, existing item = PUT with its id
  
const url = editingId ? `/api/admin/menu/${editingId}` : '/api/admin/menu';
  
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
      
showMessage(result.error || 'The item could not be saved.', 'error');
      
return;
    
}
    
showMessage(editingId ? `"${data.name}" was updated.` : `"${data.name}" was added to the menu.`, 'success');
    
closeForm();
    
loadMenu();
  
} catch (error) {
    
showMessage('The item could not be saved. Please try again.', 'error');
  
}
});
// ---------- Delete ----------
async function deleteItem(item) {
  
// Ask first, because deleting cannot be undone
  
if (!confirm(`Delete "${item.name}" from the menu?`)) return;
  
try {
    
const response = await fetch(`/api/admin/menu/${item.id}`, { method: 'DELETE' });
    
if (!checkLoggedIn(response)) return;
    
if (!response.ok) throw new Error();
    
showMessage(`"${item.name}" was deleted.`, 'success');
    
loadMenu();
  
} catch (error) {
    
showMessage('The item could not be deleted. Please try again.', 'error');
  
}
}
addButton.addEventListener('click', () => openForm());
cancelButton.addEventListener('click', closeForm);
loadMenu();
