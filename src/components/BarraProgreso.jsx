import { useEffect, useState } from 'react';
import { sinMovimiento, porFrame } from '../lib/movimiento.js';

export default function BarraProgreso() {
  const [avance, setAvance] = useState(0);

  useEffect(() => {
    if (sinMovimiento()) return;

    const calcular = () => {
      const alcanzable = document.documentElement.scrollHeight - window.innerHeight;
      setAvance(alcanzable > 0 ? window.scrollY / alcanzable : 0);
    };

    const [alScroll, cancelar] = porFrame(calcular);

    calcular();
    window.addEventListener('scroll', alScroll, { passive: true });
    window.addEventListener('resize', alScroll, { passive: true });
    return () => {
      cancelar();
      window.removeEventListener('scroll', alScroll);
      window.removeEventListener('resize', alScroll);
    };
  }, []);

  return (
    <div className="progreso" aria-hidden="true">
      <span style={{ transform: `scaleX(${avance})` }} />
    </div>
  );
}
