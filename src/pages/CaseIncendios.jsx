import { Link } from 'react-router-dom';
import { Tags } from '../components/Section.jsx';
import Revelar from '../components/Revelar.jsx';
import DiagramaIncendios from '../components/DiagramaIncendios.jsx';

const meta = [
  { k: 'Tipo', v: 'Proyecto personal' },
  { k: 'Año', v: '2025 — en operación' },
  { k: 'Rol', v: 'Diseño y construcción, de punta a punta' },
  { k: 'Equipo', v: 'Trabajo individual' },
  { k: 'Nube', v: 'Google Cloud Platform' },
];

const decisiones = [
  {
    h: 'Pub/Sub entre la extracción y la carga',
    p: 'La API meteorológica y la carga a BigQuery fallan por motivos distintos y a ritmos distintos. Meterlas en el mismo proceso significaba perder datos cada vez que una de las dos se cayera. Pub/Sub las desacopla: el productor publica y se desentiende, y si el consumidor falla los mensajes quedan en la suscripción hasta que vuelva.',
  },
  {
    h: 'Capa cruda inmutable antes de transformar',
    p: 'Todo lo que entra se guarda tal como llegó, sin limpiar. Si más adelante descubro que una regla de transformación estaba mal, puedo reprocesar desde el origen en vez de volver a pedirle 18 años de datos a CONAF. Cuesta algo de almacenamiento y compra la capacidad de corregir el pasado.',
  },
  {
    h: 'Esquema estrella sobre las tablas crudas',
    p: 'Hechos de incendios y de mediciones meteorológicas, dimensiones de tiempo, comuna y establecimiento de salud. Es más trabajo por adelantado que consultar las tablas crudas directamente, pero deja las consultas del dashboard legibles y evita repetir la misma lógica de negocio en cada gráfico.',
  },
  {
    h: 'Particionado por fecha para controlar el costo',
    p: 'BigQuery cobra por volumen escaneado, no por consulta. Sin partición, cualquier gráfico filtrado por mes leía la tabla completa. Particionar por fecha convirtió consultas de gigabytes en consultas de megabytes.',
  },
  {
    h: 'Cloud Run en vez de un servidor permanente',
    p: 'Los productores corren unos segundos por ejecución. Un contenedor que se levanta cuando Cloud Scheduler lo llama y se apaga al terminar cuesta prácticamente cero. Una máquina virtual encendida para hacer lo mismo habría costado un orden de magnitud más.',
  },
  {
    h: 'BigQuery ML en vez de un servicio aparte',
    p: 'El modelo de riesgo por comuna se entrena y se consulta con SQL, dentro del mismo almacén donde ya viven los datos. Evita mover información fuera de BigQuery, montar un servicio de inferencia y mantener otra pieza de infraestructura para un modelo que se reentrena cada cierto tiempo.',
  },
];

const fuentes = [
  { n: 'CONAF', d: '18 años de registros históricos de incendios forestales' },
  { n: 'API meteorológica', d: 'Mediciones vía REST, ingestadas de forma continua' },
  { n: 'MINSAL', d: 'Catastro de establecimientos de salud, para cruzar riesgo con capacidad de respuesta' },
];

export default function CaseIncendios() {
  return (
    <article>
      <section className="wrap case-hero">
        <Link to="/" className="back">← Volver</Link>
        <p className="mono accent">Caso técnico</p>
        <h1 className="display-md" style={{ marginBlock: '1rem 1.5rem' }}>
          Plataforma de datos<br />Riesgo de incendios
        </h1>
        <p className="lede">
          Ingesta batch y streaming en Google Cloud, con un almacén dimensional en BigQuery
          y un modelo que estima riesgo por comuna.
        </p>
        <dl className="case-meta">
          {meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
        </dl>
      </section>

      <Revelar como="figure" className="bleed" variante="cortina">
        <DiagramaIncendios />
        <figcaption>Arquitectura completa, de la orquestación al dashboard</figcaption>
      </Revelar>

      <div className="wrap">
        <Revelar como="section" className="case-block" style={{ borderTop: 0 }}>
          <h2 className="h-sec">El problema</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            <p>
              Chile publica mucha información sobre incendios forestales, pero repartida entre
              organismos y en formatos que no conversan. Los registros históricos de CONAF viven
              aparte de los datos meteorológicos, y ambos aparte del catastro de salud. Responder
              algo tan concreto como <strong>qué comunas concentran más riesgo y qué capacidad de
              respuesta tienen cerca</strong> exige unirlos a mano cada vez.
            </p>
            <p>
              Quise resolverlo como se resuelve en producción: una plataforma que ingesta sola,
              guarda con trazabilidad y deja los datos listos para consultar, en vez de un
              cuaderno con pasos manuales.
            </p>
          </div>
        </Revelar>

        <Revelar como="section" className="case-block">
          <h2 className="h-sec">Fuentes</h2>
          <dl className="case-meta" style={{ borderBottom: 0 }}>
            {fuentes.map((f) => <div key={f.n}><dt>{f.n}</dt><dd>{f.d}</dd></div>)}
          </dl>
        </Revelar>

        <Revelar como="section" className="case-block">
          <h2 className="h-sec">Decisiones</h2>
          <Revelar className="dec" escalonar>
            {decisiones.map((d, i) => (
              <div key={d.h}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h4>{d.h}</h4>
                <p>{d.p}</p>
              </div>
            ))}
          </Revelar>
        </Revelar>

        <Revelar como="section" className="case-block">
          <h2 className="h-sec">Lo que me costó aprender</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            <p>
              Dejé un servicio de Cloud Run corriendo de forma permanente en vez de configurarlo
              para escalar a cero. Estuvo levantado varios días sin recibir tráfico y me llegó un
              cobro de <strong>CLP 30.730</strong> por tiempo de cómputo que no usé.
            </p>
            <p>
              La lección no fue solo apagarlo. Fue entender que en la nube el costo es parte del
              diseño, no algo que se revisa a fin de mes: distinguir servicios que escalan a cero
              de los que no, particionar para no escanear de más, y dejar alertas de presupuesto
              configuradas antes de encender nada.
            </p>
          </div>
          <div className="note">
            <p>
              Es el error más útil que he cometido en un proyecto propio. Hoy es lo primero que
              reviso cuando levanto infraestructura.
            </p>
          </div>
        </Revelar>

        <Revelar como="section" className="case-block">
          <h2 className="h-sec">Estado y límites</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            <p>
              La plataforma está operativa y la ingesta corre de forma programada. El modelo de
              BigQuery ML entrega una estimación de riesgo por comuna que sirve para comparar y
              priorizar, no para pronosticar eventos: se apoya en histórico y condiciones
              meteorológicas, sin variables de vegetación ni de actividad humana.
            </p>
            <p>
              Tampoco hay orquestador. Las dependencias entre tareas se resuelven con Cloud
              Scheduler y reintentos, que alcanza para este alcance pero no reemplaza a Airflow
              cuando el pipeline crece.
            </p>
          </div>
          <Tags items={['GCP', 'BigQuery', 'Cloud Run', 'Pub/Sub', 'Cloud Scheduler', 'BigQuery ML', 'Python', 'SQL']} on />
        </Revelar>

        <Revelar como="section" className="case-block" style={{ borderBottom: 0 }}>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <Link className="cta-link" to="/">← Volver al portafolio</Link>
            <Link className="cta-link" to="/caso/gcv">Ver el caso de GCV →</Link>
          </div>
        </Revelar>
      </div>
    </article>
  );
}
