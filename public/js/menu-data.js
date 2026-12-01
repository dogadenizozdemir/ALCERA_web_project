// Sample menu data (same items and field names as server/database/seed.sql).
// Temporary: on Dec 9 this file is replaced by the real API (GET /api/menu).
const MENU_ITEMS = [
  
{id: 1, name: "Burrata & Heirloom Tomatoes", description: "Creamy burrata with heirloom tomatoes, basil oil and sourdough crisps.", category: "starters", price: 265.0, image_url: null, is_available: true},
  
{id: 2, name: "Garden Bruschetta", description: "Toasted sourdough with tomato, garlic, fresh basil and olive oil.", category: "starters", price: 165.0, image_url: null, is_available: true},
  
{id: 3, name: "Truffle Mushroom Soup", description: "Velvety wild mushroom soup finished with truffle oil.", category: "starters", price: 185.0, image_url: null, is_available: true},
  
{id: 4, name: "Mediterranean Mezze Plate", description: "Hummus, smoked eggplant dip, marinated olives and warm pita.", category: "starters", price: 245.0, image_url: null, is_available: true},
  
{id: 5, name: "Crispy Calamari", description: "Lightly fried calamari with lemon and garlic aioli.", category: "starters", price: 255.0, image_url: null, is_available: true},
  
{id: 6, name: "Seasonal Garden Salad", description: "Fresh greens, cherry tomatoes, cucumber, feta and pomegranate dressing.", category: "starters", price: 175.0, image_url: null, is_available: true},
  
{id: 7, name: "Grilled Sea Bass", description: "Mediterranean sea bass with lemon butter, capers and seasonal greens.", category: "main-courses", price: 495.0, image_url: null, is_available: true},
  
{id: 8, name: "Citrus-Glazed Salmon", description: "Oven-roasted salmon with orange glaze, wild rice and asparagus.", category: "main-courses", price: 525.0, image_url: null, is_available: true},
  
{id: 9, name: "Seafood Linguine", description: "Linguine with shrimp, mussels and calamari in a light tomato sauce.", category: "main-courses", price: 455.0, image_url: null, is_available: true},
  
{id: 10, name: "Herb-Crusted Lamb", description: "Slow-roasted lamb with rosemary jus and roasted root vegetables.", category: "main-courses", price: 585.0, image_url: null, is_available: true},
  
{id: 11, name: "Beef Tenderloin", description: "Grilled beef tenderloin with red wine sauce and potato gratin.", category: "main-courses", price: 645.0, image_url: null, is_available: true},
  
{id: 12, name: "Lemon Herb Roast Chicken", description: "Roast chicken with lemon, thyme, garlic and crispy potatoes.", category: "main-courses", price: 395.0, image_url: null, is_available: true},
  
{id: 13, name: "Chicken Caesar Bowl", description: "Grilled chicken, romaine, parmesan, croutons and classic Caesar dressing.", category: "main-courses", price: 285.0, image_url: null, is_available: true},
  
{id: 14, name: "Wild Mushroom Risotto", description: "Arborio rice with porcini, parmesan and fresh thyme.", category: "main-courses", price: 385.0, image_url: null, is_available: true},
  
{id: 15, name: "Pesto Linguine", description: "Fresh linguine with basil pesto, pine nuts and parmesan.", category: "main-courses", price: 325.0, image_url: null, is_available: true},
  
{id: 16, name: "Eggplant Parmigiana", description: "Baked layers of eggplant, tomato sauce, mozzarella and basil.", category: "main-courses", price: 345.0, image_url: null, is_available: true},
  
{id: 17, name: "Margherita Flatbread", description: "Stone-baked flatbread with tomato, mozzarella and fresh basil.", category: "main-courses", price: 265.0, image_url: null, is_available: true},
  
{id: 18, name: "ALCÉRA Club Sandwich", description: "Toasted sourdough with chicken, avocado, tomato and herb mayo, served with fries.", category: "main-courses", price: 245.0, image_url: null, is_available: true},
  
{id: 19, name: "Pistachio Crème Brûlée", description: "Classic crème brûlée infused with pistachio.", category: "desserts", price: 210.0, image_url: null, is_available: true},
  
{id: 20, name: "Dark Chocolate Fondant", description: "Warm chocolate fondant with vanilla bean ice cream.", category: "desserts", price: 230.0, image_url: null, is_available: true},
  
{id: 21, name: "Lemon Olive Oil Cake", description: "Light Mediterranean cake with lemon glaze and berries.", category: "desserts", price: 185.0, image_url: null, is_available: true},
  
{id: 22, name: "San Sebastian Cheesecake", description: "Burnt Basque-style cheesecake with a creamy center.", category: "desserts", price: 220.0, image_url: null, is_available: true},
  
{id: 23, name: "Tiramisu", description: "Espresso-soaked ladyfingers layered with mascarpone cream.", category: "desserts", price: 215.0, image_url: null, is_available: true},
  
{id: 24, name: "Butter Croissant", description: "Flaky, freshly baked French butter croissant.", category: "desserts", price: 95.0, image_url: null, is_available: true},
  
{id: 25, name: "Signature Lavender Latte", description: "Espresso with steamed milk and a hint of lavender.", category: "drinks", price: 135.0, image_url: null, is_available: true},
  
{id: 26, name: "Flat White", description: "Double espresso with velvety steamed milk.", category: "drinks", price: 115.0, image_url: null, is_available: true},
  
{id: 27, name: "Iced Matcha Latte", description: "Ceremonial-grade matcha with cold milk over ice.", category: "drinks", price: 140.0, image_url: null, is_available: true},
  
{id: 28, name: "Cold Brew", description: "Slow-steeped for 18 hours, smooth and bold.", category: "drinks", price: 125.0, image_url: null, is_available: true},
  
{id: 29, name: "Turkish Coffee", description: "Traditionally brewed Turkish coffee served with Turkish delight.", category: "drinks", price: 90.0, image_url: null, is_available: true},
  
{id: 30, name: "Fresh Mint Lemonade", description: "House-made lemonade with fresh mint.", category: "drinks", price: 110.0, image_url: null, is_available: true}
];
