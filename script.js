const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuBtn?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuBtn?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll('.section-head, .about-grid, .timeline-item, .skill-card, .project-card, .education-item, .contact-content');
revealTargets.forEach(el => el.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// Project screenshot lightbox: navigation stays inside the project gallery that was opened.
const lightbox = document.getElementById('imageLightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
let activeGalleryButtons = [];
let activeScreenshot = -1;
const showScreenshot = (index) => {
  if (!lightbox || !lightboxImage || !activeGalleryButtons.length) return;
  activeScreenshot = (index + activeGalleryButtons.length) % activeGalleryButtons.length;
  const button = activeGalleryButtons[activeScreenshot];
  const image = button.querySelector('img');
  if (!image) return;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  if (lightboxCaption) lightboxCaption.textContent = button.closest('figure')?.querySelector('figcaption')?.textContent || image.alt;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
};
const closeLightbox = () => {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  if (lightboxImage) lightboxImage.src = '';
  activeScreenshot = -1;
  activeGalleryButtons = [];
};
document.querySelectorAll('.screenshot-button').forEach(button => button.addEventListener('click', () => {
  // Each project is one article; only its own screenshots are included in this carousel.
  const project = button.closest('.project-card, article');
  activeGalleryButtons = [...(project || document).querySelectorAll('.screenshot-button')];
  showScreenshot(activeGalleryButtons.indexOf(button));
}));
lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
lightbox?.querySelector('.lightbox-prev')?.addEventListener('click', () => showScreenshot(activeScreenshot - 1));
lightbox?.querySelector('.lightbox-next')?.addEventListener('click', () => showScreenshot(activeScreenshot + 1));
lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
let touchStartX = 0;
lightbox?.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, {passive:true});
lightbox?.addEventListener('touchend', event => {
  const delta = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) > 45) showScreenshot(activeScreenshot + (delta < 0 ? 1 : -1));
}, {passive:true});
document.addEventListener('keydown', event => {
  if (!lightbox?.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowRight') showScreenshot(activeScreenshot + 1);
  if (event.key === 'ArrowLeft') showScreenshot(activeScreenshot - 1);
});
