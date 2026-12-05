const mobileMenu = document.querySelector('.mobile-menu');
const closeBtn = document.querySelector('.close-btn');
const openBtn = document.querySelector('.open-btn');

openBtn.addEventListener('click', () => {
  mobileMenu.classList.add('is-open');
});

closeBtn.addEventListener('click', () => {
  mobileMenu.classList.remove('is-open');
});

const mobileMenuLinks = mobileMenu.querySelectorAll('a');

mobileMenuLinks.forEach(link => {
  link.addEventListener('click', () => {
    setTimeout(() => {
      mobileMenu.classList.remove('is-open');
    }, 100);
  });
});