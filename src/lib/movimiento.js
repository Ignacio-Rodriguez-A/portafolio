/** Utilidades compartidas de movimiento y scroll. */

export const BASE = import.meta.env.BASE_URL;

/** ¿El sistema pidió reducir el movimiento? Seguro fuera del navegador. */
export function sinMovimiento() {
  return typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Agrupa llamadas dentro de un mismo frame.
 * Devuelve el manejador y una función para cancelar el frame pendiente,
 * necesaria para no dejar un rAF vivo al desmontar.
 */
export function porFrame(fn) {
  let id = null;
  const manejador = () => {
    if (id !== null) return;
    id = requestAnimationFrame(() => { id = null; fn(); });
  };
  const cancelar = () => {
    if (id !== null) { cancelAnimationFrame(id); id = null; }
  };
  return [manejador, cancelar];
}
