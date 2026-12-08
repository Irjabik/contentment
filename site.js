const navigationButton = document.querySelector('.nav-toggle');
const navigationLinks = document.querySelector('.nav-links');

if (navigationButton && navigationLinks) {
  document.documentElement.classList.add('has-menu');

  function setMenu(open) {
    navigationButton.setAttribute('aria-expanded', String(open));
    navigationButton.textContent = open ? 'Close' : 'Menu';
    navigationLinks.classList.toggle('is-open', open);
  }

  navigationButton.addEventListener('click', () => {
    setMenu(navigationButton.getAttribute('aria-expanded') !== 'true');
  });
  navigationLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-shell')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigationButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      navigationButton.focus();
    }
  });
  window.matchMedia('(min-width: 701px)').addEventListener('change', () => setMenu(false));
  window.addEventListener('pageshow', () => setMenu(false));
}
