import { useEffect, useRef, useState } from 'react';
import { sinMovimiento } from '../lib/movimiento.js';

/* ----- ajustes ----- */
const MIN_MS = 2000;        // el telón nunca dura menos que esto
const LIMITE_MS = 15000;    // red de seguridad: si algo nunca carga, igual abre
const UNA_VEZ_POR_SESION = true;
/* ------------------- */

const CLAVE = 'portafolio:cargado';

const yaVisto = () => {
  if (!UNA_VEZ_POR_SESION) return false;
  try { return sessionStorage.getItem(CLAVE) === '1'; } catch { return false; }
};
const marcarVisto = () => {
  try { sessionStorage.setItem(CLAVE, '1'); } catch { /* modo privado */ }
};
const listo = () => document.documentElement.setAttribute('data-cargado', '');

export default function Cargador() {
  const [activo, setActivo] = useState(false);
  const [pct, setPct] = useState(0);
  const [saliendo, setSaliendo] = useState(false);
  const raf = useRef(null);

  useEffect(() => {
    if (yaVisto() || sinMovimiento()) { listo(); return; }
    setActivo(true);
  }, []);

  useEffect(() => {
    if (!activo) return;

    document.body.style.overflow = 'hidden';
    const inicio = performance.now();
    let recursosOk = false;
    let salida = null;

    // se guarda para poder retirarlo si el componente se desmonta antes del load
    let alCargar = null;
    const ventanaLista = new Promise((r) => {
      if (document.readyState === 'complete') { r(); return; }
      alCargar = () => r();
      window.addEventListener('load', alCargar, { once: true });
    });

    Promise.all([document.fonts?.ready ?? Promise.resolve(), ventanaLista])
      .then(() => { recursosOk = true; });

    const tick = (t) => {
      const ms = t - inicio;

      // 0 → 95 durante los primeros 2 s; después avanza a paso lento
      // hasta 99 mientras sigue esperando, para que no parezca congelado.
      let objetivo;
      if (recursosOk && ms >= MIN_MS) {
        objetivo = 100;
      } else {
        const base = Math.min(95, (ms / MIN_MS) * 95);
        const arrastre = ms > MIN_MS ? Math.min(4, (ms - MIN_MS) / 1500) : 0;
        objetivo = Math.min(99, base + arrastre);
      }
      setPct((p) => Math.max(p, Math.floor(objetivo)));

      const puedeSalir = (recursosOk && ms >= MIN_MS) || ms >= LIMITE_MS;
      if (puedeSalir) {
        setPct(100);
        setSaliendo(true);
        marcarVisto();
        salida = setTimeout(() => {
          setActivo(false);
          document.body.style.overflow = '';
          listo();
        }, 800);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };

    raf.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf.current);
      if (salida) clearTimeout(salida);
      if (alCargar) window.removeEventListener('load', alCargar);
      document.body.style.overflow = '';
    };
  }, [activo]);

  if (!activo) return null;

  const t = pct / 100;
  const suave = 1 - Math.pow(1 - t, 3);

  return (
    <div
      className={`cargador${saliendo ? ' cargador-sale' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Cargando, ${pct} por ciento`}
      style={{ '--t': suave, '--inv': 1 - suave }}
    >
      <div className="cargador-escena" aria-hidden="true">
        <div className="cargador-orbita">
          <span className="cargador-palabra cargador-a">
            Diseño
            <b className="cargador-nota">interfaz · figma · maquetación</b>
          </span>
          <span className="cargador-palabra cargador-b">
            Código
            <b className="cargador-nota">react · javascript · css</b>
          </span>
        </div>
      </div>

      <div className="cargador-pie">
        <span className="cargador-nombre">Ignacio Rodríguez<em>.</em></span>
        <span className="cargador-cifra">{String(pct).padStart(3, '0')}</span>
      </div>

      <div className="cargador-barra" aria-hidden="true">
        <span style={{ transform: `scaleX(${pct / 100})` }} />
      </div>
    </div>
  );
}
