// Dos versiones de la portada:
//   full: ordenador. La escena 3D se dibuja en vivo.
//   lite: móvil, tableta y pantallas táctiles (y ordenadores que no pueden con el 3D). Las mismas
//         escenas, pero grabadas en vídeo: el teléfono solo reproduce, no calcula nada.
// La clase se pone en <html> antes de pintar la página (ver app/layout.js).
export const LITE_QUERY = '(max-width: 960px), (hover: none), (pointer: coarse)';

export const MODE_SCRIPT = `document.documentElement.classList.add(matchMedia('${LITE_QUERY}').matches?'lite':'full')`;

export function isLite() {
  return !document.documentElement.classList.contains('full');
}

// Un ordenador sin tarjeta gráfica suficiente pasa a la versión en vídeo.
export function goLite() {
  const c = document.documentElement.classList;
  c.remove('full', 'js-3d', 'world-ready');
  c.add('lite');
}
