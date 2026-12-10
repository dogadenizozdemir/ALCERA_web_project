// Menu page: gets the menu from the server and shows it grouped by category.
// Category values (from the database) and the titles shown on the page
const CATEGORY_TITLES = {
  
'starters': 'Starters',
  
'main-courses': 'Main Courses',
  
'desserts': 'Desserts',
  
'drinks': 'Drinks'
};
const menuList = document.getElementById('menu-list');
let menuItems = []; // filled with the items from the server
// Makes text from the database safe to put inside HTML
// (so a name like "<b>Soup</b>" is shown as text, not run as code)
function escapeHtml(text) {
  
return String(text ?? '')
    
.replace(/&/g, '&amp;')
    
.replace(/</g, '&lt;')
    
.replace(/>/g, '&gt;')
    
.replace(/"/g, '&quot;')
    
.replace(/'/g, '&#39;');
}
// Builds the HTML for one menu item
function createMenuItem(item) {
  
const name = escapeHtml(item.name);
  
// Show the image only if the item has one
  
const image = item.image_url
    
? `<img src="${escapeHtml(item.image_url)}" alt="${name}" class="menu-item__image">`
    
: '';
  
// Show a "Sold out" label if the item is not available
  
const soldOut = item.is_available ? '' : '<span class="menu-item__badge">Sold out</span>';
  
return `
    
<article class="menu-item${item.is_available ? '' : ' menu-item--unavailable'}">
      
${image}
      
<div class="menu-item__text">
        
<div class="menu-item__header">
          
<h3 class="menu-item__name">${name}</h3>
          
<span class="menu-item__line"></span>
          
<span class="menu-item__price">₺${Number(item.price).toFixed(0)}</span>
        
</div>
        
<p class="menu-item__description">${escapeHtml(item.description)}</p>
        
${soldOut}
      
</div>
    
</article>
  
`;
}
// Shows the given items on the page, one block per category
function renderMenu(items) {
  
let html = '';
  
for (const category in CATEGORY_TITLES) {
    
const categoryItems = items.filter(item => item.category === category);
    
if (categoryItems.length === 0) continue;
    
html += `
      
<section class="menu-category" data-category="${category}">
        
<h2 class="menu-category__title">${CATEGORY_TITLES[category]}</h2>
        
${categoryItems.map(createMenuItem).join('')}
      
</section>
    
`;
  
}
  
menuList.innerHTML = html || '<p class="menu-message">No items in this category yet.</p>';
}
// Gets the menu from the server (Aleyna's API: GET /api/menu)
async function loadMenu() {
  
menuList.innerHTML = '<p class="menu-message">Loading the menu...</p>';
  
try {
    
const response = await fetch('/api/menu');
    
if (!response.ok) throw new Error();
    
menuItems = await response.json();
    
renderMenu(menuItems);
  
} catch (error) {
    
menuList.innerHTML = '<p class="menu-message">Sorry, the menu could not be loaded. Please try again later.</p>';
  
}
}
// Category filter: show only the items of the clicked category
const categoryButtons = document.querySelectorAll('.menu-categories .btn');
categoryButtons.forEach(button => {
  
button.addEventListener('click', () => {
    
const selected = button.dataset.category;
    
// Highlight the clicked button, remove highlight from the others
    
categoryButtons.forEach(b => b.classList.remove('btn--primary'));
    
button.classList.add('btn--primary');
    
// "all" shows every item, otherwise only the matching category
    
const items = selected === 'all'
      
? menuItems
      
: menuItems.filter(item => item.category === selected);
    
renderMenu(items);
  
});
});
loadMenu();
