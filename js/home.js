/* Nieuwe stijl koppelen en de naam PEINTURE CHEF tonen (alle pagina's) */
(function () {
  'use strict';
  function css(href) {
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    document.head.appendChild(l);
  }
  css('https://fonts.googleapis.com/css2?family=Marcellus&family=Manrope:wght@400;500;600&display=swap');
  css('css/premium.css?v=202612231300');

  var old = /Peinture & Chef/g, name = 'PEINTURE CHEF';
  var title = document.querySelector('.pc-hero__title');
  if (title) title.innerHTML = '<span class="pc-word">PEINTURE</span> <span class="pc-word pc-word--gold">CHEF</span>';
  var home = document.querySelector('.pc-homelink');
  if (home) home.innerHTML = 'PEINTURE <b>CHEF</b>';

  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var node;
  while ((node = walker.nextNode())) {
    if (node.nodeValue.indexOf('Peinture & Chef') > -1) node.nodeValue = node.nodeValue.replace(old, name);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[alt], [aria-label], input[name="_subject"]'), function (el) {
    ['alt', 'aria-label', 'value'].forEach(function (a) {
      var v = el.getAttribute(a);
      if (v) el.setAttribute(a, v.replace(old, name));
    });
  });
  document.title = document.title.replace(old, name);
  Array.prototype.forEach.call(document.querySelectorAll('.navigation-item'), function (a) {
    a.textContent = a.getAttribute('href') === 'projects.html' ? 'Galerij' : 'Contact';
  });
})();

/* Menubalk wordt wit zodra je scrolt of het menu opent */
(function () {
  'use strict';
  var nav = document.getElementById('pc-nav');
  if (!nav) return;
  var btn = nav.querySelector('.menu-button');
  function update() {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
    document.documentElement.style.setProperty('--pc-nav-h', nav.offsetHeight + 'px');
    nav.classList.toggle('is-open', !!(btn && btn.classList.contains('w--open')));
  }
  update();
  nav.addEventListener('transitionend', update);
  window.addEventListener('resize', update);
  window.addEventListener('scroll', update, { passive: true });
  if (btn && 'MutationObserver' in window) {
    new MutationObserver(update).observe(btn, { attributes: true, attributeFilter: ['class'] });
  }
})();
