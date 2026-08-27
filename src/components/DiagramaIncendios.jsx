const NODES = [
  { n: '01', kind: 'Orquestación',    t: 'Cloud Scheduler',  s: 'Disparo horario',       on: true  },
  { n: '02', kind: 'Extracción',      t: 'Cloud Run',        s: 'Productores en Python', on: false },
  { n: '03', kind: 'Desacople',       t: 'Pub/Sub',          s: 'Tópico y suscripción',  on: true  },
  { n: '04', kind: 'Carga',           t: 'Cloud Run',        s: 'Consumidor streaming',  on: false },
  { n: '05', kind: 'Almacenamiento',  t: 'BigQuery',         s: 'Capa cruda inmutable',  on: true  },
  { n: '06', kind: 'Modelo',          t: 'Esquema estrella', s: 'Hechos y dimensiones',  on: false },
  { n: '07', kind: 'Predicción',      t: 'BigQuery ML',      s: 'Riesgo por comuna',     on: true  },
  { n: '08', kind: 'Consumo',         t: 'Power BI',         s: 'Dashboard',             on: false },
];

const W = 270, H = 104, GAP = 28, X0 = 40, Y1 = 122, Y2 = 336;
const col = (i) => X0 + i * (W + GAP);

function Box({ d, x, y }) {
  return (
    <g>
      <text x={x} y={y - 14} className="d-lbl">{d.n} · {d.kind.toUpperCase()}</text>
      <rect x={x} y={y} width={W} height={H} fill="#131313" stroke={d.on ? '#FF4D8D' : '#232323'} />
      <text x={x + 20} y={y + 46} className="d-ttl">{d.t}</text>
      <text x={x + 20} y={y + 74} className="d-sub">{d.s}</text>
    </g>
  );
}

export default function DiagramaIncendios() {
  const top = NODES.slice(0, 4);
  const bottom = NODES.slice(4);
  const arrow = (i, y) => (
    <line key={`${y}-${i}`} x1={col(i) + W} y1={y + H / 2} x2={col(i + 1) - 9} y2={y + H / 2}
          stroke="#FF4D8D" strokeWidth="1.4" markerEnd="url(#ar)" />
  );

  return (
    <svg viewBox="0 0 1280 536" width="100%" role="img" aria-labelledby="dt dd"
         style={{ display: 'block', background: '#0A0A0A' }}>
      <title id="dt">Arquitectura de la plataforma de datos de riesgo de incendios forestales</title>
      <desc id="dd">
        Cloud Scheduler dispara productores en Cloud Run que publican en Pub/Sub. Un consumidor de
        streaming escribe en la capa cruda de BigQuery, que alimenta un modelo dimensional en esquema
        estrella, un modelo de BigQuery ML de riesgo por comuna y un dashboard en Power BI.
      </desc>
      <defs>
        <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#FF4D8D" />
        </marker>
      </defs>
      <style>{`
        .d-ttl { font-family:'Sofia Sans Condensed','Oswald','Arial Narrow',sans-serif; font-weight:800; font-size:27px; fill:#FFFFFF; text-transform:uppercase; }
        .d-sub { font-family:'Spline Sans Mono',ui-monospace,monospace; font-size:13px; fill:#A5A5A5; }
        .d-lbl { font-family:'Spline Sans Mono',ui-monospace,monospace; font-size:11.5px; fill:#7D7D7D; letter-spacing:.12em; }
        .d-tag { font-family:'Spline Sans Mono',ui-monospace,monospace; font-size:12px; fill:#FF4D8D; letter-spacing:.18em; }
      `}</style>

      <text x={X0} y="44" className="d-tag">ARQUITECTURA · INGESTA BATCH Y STREAMING EN GOOGLE CLOUD</text>

      {top.map((d, i) => <Box key={d.n} d={d} x={col(i)} y={Y1} />)}
      {[0, 1, 2].map((i) => arrow(i, Y1))}

      <path
        d={`M${col(3) + W / 2} ${Y1 + H} L${col(3) + W / 2} ${Y1 + H + 52} L${col(0) + W / 2} ${Y1 + H + 52} L${col(0) + W / 2} ${Y2 - 9}`}
        fill="none" stroke="#FF4D8D" strokeWidth="1.4" markerEnd="url(#ar)"
      />

      {bottom.map((d, i) => <Box key={d.n} d={d} x={col(i)} y={Y2} />)}
      {[0, 1, 2].map((i) => arrow(i, Y2))}

      <line x1={X0} y1="486" x2="1240" y2="486" stroke="#232323" strokeWidth="1" />
      <text x={X0} y="512" className="d-lbl">FUENTES</text>
      <text x={X0 + 100} y="512" className="d-sub">
        CONAF · 18 años de registros · API meteorológica REST · MINSAL · establecimientos de salud
      </text>
    </svg>
  );
}
