// The links stay visible if JavaScript is unavailable.
const toggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
if (toggle && navigation) {
  toggle.hidden = false;
  const mobile = window.matchMedia('(max-width: 760px)');
  function resetMenu() {
    navigation.dataset.collapsed = String(mobile.matches);
    toggle.setAttribute('aria-expanded', String(!mobile.matches));
    toggle.textContent = 'Menu';
  }
  resetMenu();
  mobile.addEventListener('change', resetMenu);
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    navigation.dataset.collapsed = String(expanded);
    toggle.textContent = expanded ? 'Menu' : 'Close';
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
      resetMenu();
      toggle.focus();
    }
  });
}
