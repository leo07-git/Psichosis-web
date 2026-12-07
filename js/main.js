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

  // Si el tráiler no carga, se reintenta una vez saltándose la copia guardada del navegador;
  // solo si vuelve a fallar se muestra el aviso.
  var video = document.getElementById('trailerVideo');
  var missing = document.getElementById('videoMissing');
  var source = video.querySelector('source');
  var retried = false;
  function showMissing() { video.hidden = true; missing.hidden = false; }
  function onVideoError() {
    if (!retried) {
      retried = true;
      source.setAttribute('src', 'trailer/trailer.mp4?r=' + Date.now());
      video.load();
      return;
    }
    showMissing();
  }
  source.addEventListener('error', onVideoError);
  video.addEventListener('error', onVideoError);
})();
