// Reservations page: lists reservation requests and lets the admin
// approve or reject them.
const tableBody = document.getElementById('reservations-body');
const pageMessage = document.getElementById('page-message');
const filterButtons = document.querySelectorAll('.filters .btn');
let allReservations = []; // every reservation from the server
let currentFilter = 'all'; // which status is shown
function showMessage(text, type) {
  
pageMessage.className = `alert alert--${type}`;
  
pageMessage.textContent = text;
}
// Creates a table cell. textContent is used (not innerHTML) so that
// text typed by visitors can never run as code on the admin page.
function createCell(text, smallText, className) {
  
const cell = document.createElement('td');
  
if (className) cell.className = className;
  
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
// Builds one table row for one reservation
function createRow(reservation) {
  
const row = document.createElement('tr');
  
row.appendChild(createCell(reservation.reservation_date, '', 'nowrap'));
  
row.appendChild(createCell(reservation.reservation_time, '', 'nowrap'));
  
row.appendChild(createCell(reservation.customer_name, `${reservation.email} · ${reservation.phone}`));
  
row.appendChild(createCell(reservation.guests));
  
row.appendChild(createCell(reservation.special_requests || '–'));
  
// Coloured status label
  
const statusCell = document.createElement('td');
  
const badge = document.createElement('span');
  
badge.className = `badge badge--${reservation.status}`;
  
badge.textContent = reservation.status;
  
statusCell.appendChild(badge);
  
row.appendChild(statusCell);
  
// Approve / Reject buttons (only the ones that would change something)
  
const actionsCell = document.createElement('td');
  
if (reservation.status !== 'approved') {
    
actionsCell.appendChild(createButton('Approve', 'btn--primary', () => changeStatus(reservation, 'approved')));
  
}
  
if (reservation.status !== 'rejected') {
    
actionsCell.appendChild(createButton('Reject', 'btn--danger', () => changeStatus(reservation, 'rejected')));
  
}
  
row.appendChild(actionsCell);
  
return row;
}
// Shows the reservations that match the chosen filter
function renderTable() {
  
const visible = currentFilter === 'all'
    
? allReservations
    
: allReservations.filter((r) => r.status === currentFilter);
  
tableBody.innerHTML = '';
  
if (visible.length === 0) {
    
tableBody.innerHTML = '<tr><td colspan="7" class="admin-table__empty">No reservations here.</td></tr>';
    
return;
  
}
  
visible.forEach((reservation) => tableBody.appendChild(createRow(reservation)));
}
// Gets the list from the server (Aleyna's API)
async function loadReservations() {
  
try {
    
const response = await fetch('/api/admin/reservations');
    
if (response.status === 401) {
      
window.location.href = 'login.html';
      
return;
    
}
    
if (!response.ok) throw new Error();
    
allReservations = await response.json();
    
renderTable();
  
} catch (error) {
    
tableBody.innerHTML = '<tr><td colspan="7" class="admin-table__empty">Reservations could not be loaded.</td></tr>';
  
}
}
// Sends the new status ("approved" or "rejected") to the server
async function changeStatus(reservation, newStatus) {
  
try {
    
const response = await fetch(`/api/admin/reservations/${reservation.id}`, {
      
method: 'PATCH',
      
headers: { 'Content-Type': 'application/json' },
      
body: JSON.stringify({ status: newStatus })
    
});
    
if (response.status === 401) {
      
window.location.href = 'login.html';
      
return;
    
}
    
if (!response.ok) throw new Error();
    
// Update our copy and draw the table again
    
reservation.status = newStatus;
    
renderTable();
    
showMessage(`The reservation for ${reservation.customer_name} is now ${newStatus}.`, 'success');
  
} catch (error) {
    
showMessage('The status could not be changed. Please try again.', 'error');
  
}
}
// Filter buttons
filterButtons.forEach((button) => {
  
button.addEventListener('click', () => {
    
filterButtons.forEach((b) => b.classList.remove('btn--primary'));
    
button.classList.add('btn--primary');
    
currentFilter = button.dataset.status;
    
renderTable();
  
});
});
loadReservations();
