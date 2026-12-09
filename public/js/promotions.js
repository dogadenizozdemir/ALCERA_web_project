
// Promotions page: load the offers from the database through the API.
// If the server is not running, the cards already written in the HTML stay on the page.

// Extra details the database does not store: a photo and a small tag for each offer
const PROMO_EXTRAS = {
  'Student Lunch Set': { image: 'images/promo-lunch.jpg', tag: 'Students' },
  'Study Break Coffee': { image: 'images/promo-coffee.jpg', tag: 'Weekdays' },
  'Winter Garden Evenings': { image: 'images/promo-winter.jpg', tag: 'Seasonal' }
};

// "2027-06-30" -> "June 30, 2027"
function formatDate(isoDate) {
  if (!isoDate) return 'Ongoing offer';
  const date = new Date(isoDate + 'T00:00:00Z');
  return 'Valid until ' + date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

// Build one offer card. textContent is used for all text, so nothing from the database runs as HTML.
function createOfferCard(promo) {
  const extras = PROMO_EXTRAS[promo.title] || {};

  const article = document.createElement('article');
  article.className = 'offer';

  const img = document.createElement('img');
  img.className = 'offer__image';
  img.src = promo.image_url || extras.image || 'images/promotions-hero.jpg';
  img.alt = promo.title;

  const body = document.createElement('div');
  body.className = 'offer__body';

  const tag = document.createElement('p');
  tag.className = 'offer__tag';
  tag.textContent = extras.tag || 'Offer';

  const title = document.createElement('h3');
  title.textContent = promo.title;

  const text = document.createElement('p');
  text.className = 'offer__text';
  text.textContent = promo.description;

  const valid = document.createElement('p');
  valid.className = 'offer__valid';
  valid.textContent = formatDate(promo.valid_until);

  body.append(tag, title, text, valid);
  article.append(img, body);
  return article;
}

async function loadPromotions() {
  const container = document.getElementById('offers');
  try {
    const response = await fetch('/api/promotions');
    if (!response.ok) return; // keep the cards from the HTML

    const promotions = await response.json();
    if (promotions.length === 0) return;

    container.innerHTML = ''; // remove the example cards
    promotions.forEach(function (promo) {
      container.appendChild(createOfferCard(promo));
    });
  } catch (error) {
    // Server not running (for example the page was opened as a file): keep the HTML cards
    console.log('Promotions API not available, showing the default offers.');
  }
}

document.addEventListener('DOMContentLoaded', loadPromotions);
