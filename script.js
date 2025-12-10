document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');

  if (!btn || !nav) return;

  btn.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('show');
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close menu on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('show')) {
      nav.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });

  // Optional: Close menu when clicking outside
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target) && !btn.contains(e.target) && nav.classList.contains('show')) {
      nav.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
});