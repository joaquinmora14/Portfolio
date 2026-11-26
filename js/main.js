// Portada: secuencia de entrada + dibujo del boceto del CV al entrar en pantalla.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Sin animaciones para importadores (html.to.design, capturas): ?estatico o navegador automatizado.
  var estatico = /[?&]estatico\b/.test(location.search) || navigator.webdriver;
  if (reduce || estatico) return;
  root.classList.add('js');

  document.querySelectorAll('.plan .room').forEach(function (room, i) {
    room.style.setProperty('--i', i);
  });

  requestAnimationFrame(function () {
    requestAnimationFrame(function () { root.classList.add('is-in'); });
  });

  var cv = document.querySelector('.cv');
  if ('IntersectionObserver' in window && cv) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-seen'); io.disconnect(); }
      });
    }, { threshold: 0.3 });
    io.observe(cv);
  } else if (cv) {
    cv.classList.add('is-seen');
  }
})();
