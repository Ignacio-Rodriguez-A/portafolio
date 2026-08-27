import { useEffect, useState } from 'react';

const TZ = 'America/Santiago';

function leer() {
  const partes = new Intl.DateTimeFormat('es-CL', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: TZ,
    timeZoneName: 'shortOffset',
  }).formatToParts(new Date());

  const get = (t) => partes.find((p) => p.type === t)?.value ?? '';
  return { hora: `${get('hour')}:${get('minute')}`, zona: get('timeZoneName') };
}

export default function HoraLocal() {
  const [t, setT] = useState(null);

  useEffect(() => {
    const tick = () => setT(leer());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  if (!t) return <span>Santiago</span>;
  return <span><time>{t.hora}</time> · {t.zona}</span>;
}
