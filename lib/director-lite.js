// Portada en móvil: decide qué vídeo se carga y cuál se reproduce. El scroll es el del propio
// teléfono; aquí solo se mira la posición de las cinco escenas, una vez por fotograma.
export function start() {
  const scenes = Array.from(document.querySelectorAll('[data-loop]'));
  const header = document.querySelector('.site-header');
  const opaque = document.querySelector('[data-after-scenes]');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
  const wide = window.matchMedia('(min-aspect-ratio: 1/1)');

  const load = (v) => {
    const src = `/video/${v.dataset.loop}-${wide.matches ? 'h' : 'v'}.mp4`;
    if (v.getAttribute('src') === src) return;
    v.classList.remove('is-on'); // vuelve la foto fija hasta que arranque
    v.src = src;
    v.addEventListener('playing', () => v.classList.add('is-on'), { once: true });
  };
  // Al girar el móvil o la tableta, cada escena cambia a su vídeo vertical u horizontal.
  const onTurn = () => {
    scenes.forEach((v) => v.getAttribute('src') && load(v));
    onScroll();
  };

  let queued = false;
  const check = () => {
    queued = false;
    const vh = window.innerHeight;
    const tops = scenes.map((v) => v.closest('[data-scene]').getBoundingClientRect());
    const end = opaque ? opaque.getBoundingClientRect().top : Infinity;
    let tone = null;
    scenes.forEach((v, i) => {
      const r = tops[i];
      const next = i + 1 < tops.length ? tops[i + 1].top : end;
      if (r.top <= 40 && next > 40) tone = v.dataset.loop;
      if (still) return;
      if (r.top < vh * 1.5) load(v);
      // Se mueve solo la escena que ocupa la mayor parte de la pantalla: un vídeo cada vez.
      const seen = Math.min(vh, r.bottom, next) - Math.max(0, r.top) > vh * 0.5;
      if (seen && v.paused) v.play().catch(() => {}); // con ahorro de batería se queda la foto fija
      else if (!seen && !v.paused) v.pause();
    });
    if (header) {
      header.dataset.tone = tone || '';
      header.classList.toggle('is-solid', !tone);
    }
  };
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(check);
  };
  const onTouch = () => check(); // iOS a veces exige un toque para el primer play()
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('touchend', onTouch, { passive: true, once: true });
  document.addEventListener('visibilitychange', onScroll);
  wide.addEventListener('change', onTurn);
  check();

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    window.removeEventListener('touchend', onTouch);
    document.removeEventListener('visibilitychange', onScroll);
    wide.removeEventListener('change', onTurn);
    scenes.forEach((v) => v.pause());
  };
}
