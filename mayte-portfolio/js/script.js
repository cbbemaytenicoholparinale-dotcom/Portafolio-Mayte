document.addEventListener('DOMContentLoaded', function () {

  /* Mobile nav */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('is-open');
    });
    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
      });
    });
  }

  /* Active nav link on scroll */
  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.nav__link');
  window.addEventListener('scroll', function () {
    var scrollPos = window.scrollY + 120;
    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + section.id);
        });
      }
    });
  });

  /* Flip skill cards */
  document.querySelectorAll('[data-flip]').forEach(function (card) {
    card.addEventListener('click', function () {
      card.classList.toggle('is-flipped');
    });
  });

  /* Carruseles independientes (Illustrator, Photoshop, Blender) */
  function initCarousel(trackId, prevId, nextId) {
    var track = document.getElementById(trackId);
    var prevBtn = document.getElementById(prevId);
    var nextBtn = document.getElementById(nextId);

    if (!track || !prevBtn || !nextBtn) return;

    // Función para calcular cuánto desplazar según el ancho de una tarjeta + el gap aproximado
    function getScrollAmount() {
      var card = track.querySelector('.work-card');
      if (!card) return 300;
      var style = window.getComputedStyle(track);
      var gap = parseInt(style.gap) || 20;
      return card.getBoundingClientRect().width + gap;
    }

    nextBtn.addEventListener('click', function () {
      track.scrollBy({ left: getScrollAmount() * 2, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', function () {
      track.scrollBy({ left: -getScrollAmount() * 2, behavior: 'smooth' });
    });
  }

  // Inicializamos los tres carruseles
  initCarousel('trackIllustrator', 'prevIllustrator', 'nextIllustrator');
  initCarousel('trackPhotoshop', 'prevPhotoshop', 'nextPhotoshop');
  initCarousel('trackBlender', 'prevBlender', 'nextBlender');

});