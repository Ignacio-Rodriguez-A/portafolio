import { useEffect, useRef } from 'react';
import { sinMovimiento } from '../lib/movimiento.js';

const RESERVA_MS = 2500;

/**
 * Marca el elemento con data-visible al entrar en pantalla y deja de observarlo.
 *
 * Tres capas, en orden:
 *   1. si ya está dentro de la ventana al montarse, se revela de inmediato
 *   2. si no, lo observa con IntersectionObserver
 *   3. si por lo que sea nada se dispara, una reserva lo revela igual
 *
 * El punto 3 existe porque un contenido invisible es mucho peor que un
 * contenido sin animación: cualquier fallo del observador dejaría partes
 * del sitio en blanco.
 */
export default function useRevelar({ umbral = 0, margen = '200px 0px 100px 0px' } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const revelar = () => { el.dataset.visible = 'true'; };

    if (sinMovimiento() || !('IntersectionObserver' in window)) {
      revelar();
      return;
    }

    // ¿ya está a la vista, o muy cerca?
    const caja = el.getBoundingClientRect();
    const alto = window.innerHeight || document.documentElement.clientHeight;
    if (caja.top < alto + 200 && caja.bottom > -200) {
      revelar();
      return;
    }

    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          revelar();
          obs.unobserve(e.target);
        });
      },
      { threshold: umbral, rootMargin: margen }
    );
    obs.observe(el);

    const reserva = setTimeout(() => {
      if (el.dataset.visible !== 'true') revelar();
      obs.disconnect();
    }, RESERVA_MS);

    return () => {
      clearTimeout(reserva);
      obs.disconnect();
    };
  }, [umbral, margen]);

  return ref;
}
