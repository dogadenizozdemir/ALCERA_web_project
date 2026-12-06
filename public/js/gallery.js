// Gallery lightbox: click a photo to open it large,
// use the arrow keys (or buttons) to move, Esc to close.

document.addEventListener('DOMContentLoaded', function () {
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeButton = document.getElementById('lightbox-close');
  const prevButton = document.getElementById('lightbox-prev');
  const nextButton = document.getElementById('lightbox-next');

  let currentIndex = 0;

  // Only photos that are visible right now (filters will hide some later)
  function visibleItems() {
    return items.filter(function (item) { return !item.hidden; });
  }

  // Show the photo at position "index" in the lightbox
  function showPhoto(index) {
    const list = visibleItems();
    // Wrap around: after the last photo comes the first one again
    currentIndex = (index + list.length) % list.length;
    const img = list[currentIndex].querySelector('img');
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = img.alt + '  ·  ' + (currentIndex + 1) + ' / ' + list.length;
  }

  function openLightbox(item) {
    showPhoto(visibleItems().indexOf(item));
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden'; // stop the page from scrolling behind
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Open when a photo is clicked
  items.forEach(function (item) {
    item.addEventListener('click', function () { openLightbox(item); });
  });

  closeButton.addEventListener('click', closeLightbox);
  prevButton.addEventListener('click', function () { showPhoto(currentIndex - 1); });
  nextButton.addEventListener('click', function () { showPhoto(currentIndex + 1); });

  // Clicking the dark background (not the photo) also closes it
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  // Keyboard: arrows to move, Esc to close
  document.addEventListener('keydown', function (event) {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'ArrowRight') showPhoto(currentIndex + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentIndex - 1);
    if (event.key === 'Escape') closeLightbox();
  });
});