// Overview page: shows how many items there are in each part of the site.
// Gets a list from the API and writes its length into the card.
// "filter" is optional: it decides which items to count.
async function showCount(url, elementId, filter) {
  
try {
    
const response = await fetch(url);
    
if (!response.ok) return; // keep the "–" if the list is not available yet
    
let items = await response.json();
    
if (filter) items = items.filter(filter);
    
document.getElementById(elementId).textContent = items.length;
  
} catch (error) {
    
// No server: keep the "–"
  
}
}
showCount('/api/admin/reservations', 'count-reservations', (r) => r.status === 'pending');
showCount('/api/admin/messages', 'count-messages');
showCount('/api/menu', 'count-menu');
showCount('/api/promotions', 'count-promotions');
