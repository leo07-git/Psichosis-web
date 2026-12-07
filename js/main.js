(function () {
  var playBtn = document.getElementById('playBtn');
  var poster = document.getElementById('poster');
  var game = document.getElementById('game');
  var player = document.getElementById('player');
  var fsBtn = document.getElementById('fsBtn');

  // El juego (pesado) solo se carga cuando el visitante pulsa el botón.
  function startGame() {
    if (!game.getAttribute('src')) game.setAttribute('src', 'play/index.html');
    poster.hidden = true;
    game.hidden = false;
    game.focus();
  }
  playBtn.addEventListener('click', startGame);

  fsBtn.addEventListener('click', function () {
    startGame();
    var el = player;
    var req = el.requestFullscreen || el.webkitRequestFullscreen;
    if (req) req.call(el);
  });

  // Si el tráiler no está subido todavía, se avisa en vez de mostrar un reproductor roto.
  var video = document.getElementById('trailerVideo');
  var missing = document.getElementById('videoMissing');
  var source = video.querySelector('source');
  function showMissing() { video.hidden = true; missing.hidden = false; }
  source.addEventListener('error', showMissing);
  video.addEventListener('error', showMissing);
})();
