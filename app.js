(function () {
  var dropdown = document.querySelector('[data-dropdown]');
  if (!dropdown) return;

  var btn = dropdown.querySelector('.nav-dd-btn');
  var menu = dropdown.querySelector('.nav-dd-menu');
  if (!btn || !menu) return;

  function setOpen(open) {
    dropdown.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!dropdown.classList.contains('open'));
  });

  document.addEventListener('click', function (e) {
    if (!dropdown.contains(e.target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      setOpen(false);
    }
  });
})();
