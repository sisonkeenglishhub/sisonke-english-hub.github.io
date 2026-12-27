document.getElementById("year").innerHTML = `&copy; ${new Date().getFullYear()} Sisonke English Hub. All rights reserved.`

const hambButton = document.querySelector('#hambButton');
const navMenu = document.querySelector('#nav-menu');


hambButton.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hambButton.classList.toggle('open', isOpen);
  hambButton.setAttribute('aria-expanded', String(isOpen));
  hambButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.matchMedia('(max-width: 749px)').matches) {
      navMenu.classList.remove('active');
      hambButton.classList.remove('open');
      hambButton.setAttribute('aria-expanded', 'false');
      hambButton.setAttribute('aria-label', 'Open navigation menu');
    }
  });
});