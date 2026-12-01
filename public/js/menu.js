// Menu page: shows menu items grouped by category.
// Category values (from the database) and the titles shown on the page
const CATEGORY_TITLES = {
  
'starters': 'Starters',
  
'main-courses': 'Main Courses',
  
'desserts': 'Desserts',
  
'drinks': 'Drinks'
};
const menuList = document.getElementById('menu-list');
// Builds the HTML for one menu item
function createMenuItem(item) {
  
// Show the image only if the item has one
  
const image = item.image_url
    
? `<img src="${item.image_url}" alt="${item.name}" class="menu-item__image">`
    
: '';
  
// Show a "Sold out" label if the item is not available
  
const soldOut = item.is_available ? '' : '<span class="menu-item__badge">Sold out</span>';
  
return `
    
<article class="menu-item${item.is_available ? '' : ' menu-item--unavailable'}">
      
${image}
      
<div class="menu-item__text">
        
<div class="menu-item__header">
          
<h3 class="menu-item__name">${item.name}</h3>
          
<span class="menu-item__line"></span>
          
<span class="menu-item__price">₺${Number(item.price).toFixed(0)}</span>
        
</div>
        
<p class="menu-item__description">${item.description}</p>
        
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
  
menuList.innerHTML = html;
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
      
? MENU_ITEMS
      
: MENU_ITEMS.filter(item => item.category === selected);
    
renderMenu(items);
  
});
});
renderMenu(MENU_ITEMS);
