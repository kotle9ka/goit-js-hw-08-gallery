
const refs = {
  gallery: document.querySelector('.js-gallery'),
  lightbox: document.querySelector('.js-lightbox'),
  lightboxImage: document.querySelector('.lightbox__image'),
  closeBtn: document.querySelector('[data-action="close-lightbox"]'),
  overlay: document.querySelector('.lightbox__overlay'),
};

refs.gallery.addEventListener('click', onGalleryClick);
refs.closeBtn.addEventListener('click', closeModal);
refs.overlay.addEventListener('click', closeModal);

function onGalleryClick(e) {
  e.preventDefault();

  if (e.target.nodeName !== 'IMG') return;

  openModal(e.target.dataset.source, e.target.alt);
}

function openModal(src, alt) {
  refs.lightbox.classList.add('is-open');
  refs.lightboxImage.src = src;
  refs.lightboxImage.alt = alt;

  window.addEventListener('keydown', onEscKey);
}

function closeModal() {
  refs.lightbox.classList.remove('is-open');
  refs.lightboxImage.src = '';
  refs.lightboxImage.alt = '';

  window.removeEventListener('keydown', onEscKey);
}

function onEscKey(e) {
  if (e.code === 'Escape') {
    closeModal();
  }
}
