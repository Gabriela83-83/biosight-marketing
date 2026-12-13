(function () {
  'use strict';
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.mobile-menu');
  if (!toggle || !menu) return;
  var mobile = window.matchMedia('(max-width: 1100px)');
  menu.hidden = true;

  function closeMenu(restoreFocus) {
    var wasOpen = toggle.getAttribute('aria-expanded') === 'true';
    menu.classList.remove('open');
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    if (wasOpen && restoreFocus) toggle.focus();
  }
  function positionMenu() {
    menu.style.top = Math.round(toggle.getBoundingClientRect().bottom + 10) + 'px';
    menu.style.right = '8px';
  }
  toggle.addEventListener('click', function () {
    if (toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
      return;
    }
    document.dispatchEvent(new CustomEvent('biosight:panel-open', { detail: 'navigation' }));
    positionMenu();
    menu.hidden = false;
    menu.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    var firstLink = menu.querySelector('a');
    if (firstLink) firstLink.focus();
  });
  menu.addEventListener('click', function (event) {
    if (event.target.closest('a')) closeMenu(false);
  });
  document.addEventListener('click', function (event) {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) closeMenu(false);
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });
  document.addEventListener('biosight:panel-open', function (event) {
    if (event.detail !== 'navigation') closeMenu(false);
  });
  menu.addEventListener('focusout', function () {
    window.setTimeout(function () {
      if (!menu.contains(document.activeElement) && document.activeElement !== toggle) closeMenu(false);
    }, 0);
  });
  window.addEventListener('resize', function () {
    if (!mobile.matches) closeMenu(false);
    else if (!menu.hidden) positionMenu();
  });
})();
