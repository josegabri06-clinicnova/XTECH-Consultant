// Modo ligero: móviles, tabletas y pantallas táctiles. Ahí no se carga ni el 3D ni el scroll
// suave (era lo que hacía que la web fuera a tirones); en su lugar se ven capturas reales.
// Si cambias esta condición, cambia también la misma @media de app/home.css.
export const LITE_QUERY = '(max-width: 960px), (hover: none), (pointer: coarse)';

export function isLite() {
  return typeof window !== 'undefined' && window.matchMedia(LITE_QUERY).matches;
}
