// Estado compartido entre el HTML y la escena 3D. Es un objeto mutable (no estado de React):
// el director de scroll lo escribe en cada fotograma y la escena lo lee en su bucle.

export const store = {
  hero: 0, // 0 = caos, 1 = logo montado
  heroExit: 0, // cuánto ha salido la portada de la pantalla (0..1)
  story: 0, // progreso de la historia (0..1)
  chapter: 0, // 0 hotel, 1 clínica, 2 restaurante
  activeService: 0,
  activeProject: 'stayra',
  pointer: { x: 0, y: 0 },
  paused: false, // una sección opaca tapa toda la pantalla
  reduced: false, // prefers-reduced-motion
  loading: false, // la escena 3D se está descargando (tras el primer gesto)
  ready: false, // la escena ya ha pintado el primer fotograma
  anchors: {}, // nombre -> elemento del DOM donde se coloca un objeto 3D
};

const listeners = new Set();
export function emit(type) {
  listeners.forEach((fn) => fn(type));
}
export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// Registra un elemento del DOM como ancla de la escena 3D.
export function anchorRef(name) {
  return (el) => {
    if (el) store.anchors[name] = el;
    else delete store.anchors[name];
  };
}
