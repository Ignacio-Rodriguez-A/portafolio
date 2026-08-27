import { Link } from 'react-router-dom';
import { Tags } from '../components/Section.jsx';
import VisitaSitio from '../components/VisitaSitio.jsx';
import Revelar from '../components/Revelar.jsx';


const meta = [
  { k: 'Cliente', v: 'GCV — Gestión de Calidad de Vida Laboral' },
  { k: 'Año', v: 'Mayo 2025' },
  { k: 'Rol', v: 'Diseño e implementación' },
  { k: 'Equipo', v: 'Trabajo individual' },
  { k: 'Estado', v: 'En línea' },
];

const decisions = [
  { h: 'Una página, navegación por anclas', p: 'GCV tiene un mensaje corto: quiénes son, qué entregan y quién los elige. Repartirlo en cinco páginas habría creado navegación sin contenido que la justifique. Una página con anclas mantiene el recorrido completo a un scroll y deja el menú como atajo, no como requisito.' },
  { h: 'Secciones nombradas desde el visitante', p: 'En vez de Nosotros, Servicios y Clientes, la navegación dice Conócenos, Te Entregamos y Nos Eligen. Mismo contenido, nombrado desde quien llega buscando una consultora. Refuerza el tono cercano que la empresa usa en su propio discurso sobre bienestar.' },
  { h: 'La paleta salió del logotipo', p: 'El logotipo y la identidad ya existían y no eran parte del encargo. El morado, el magenta y el naranjo del isotipo pasaron a ser el sistema del sitio: morado para titulares, magenta para la acción del encabezado, naranjo para la del menú. Trabajar dentro de una identidad dada era parte del problema.' },
  { h: 'Dos niveles de llamado a la acción', p: 'El botón naranjo del menú está siempre visible y es el camino permanente. El magenta del encabezado aparece una sola vez, al final del mensaje de apertura. Distinguirlos por color evita que compitan y deja claro cuál es el paso natural en cada momento.' },
  { h: 'Servicios en grilla, no en lista', p: 'Son seis servicios de peso parecido y ninguno domina. Una grilla de tres por dos, con tarjetas de igual altura y un icono por categoría, permite compararlos de un vistazo. Una lista vertical habría sugerido una jerarquía que no existe.' },
  { h: 'Cifras como prueba social', p: '13.250 personas impactadas y 13 organizaciones, en un bloque naranjo a contraluz del resto de la página. Para una consultora sin logos de clientes que pueda publicar, los números son la evidencia disponible, y merecían el único bloque de color sólido del sitio.' },
  { h: 'Formulario breve y código QR', p: 'Tres campos: nombre, correo y mensaje. Nada de teléfono, cargo o tamaño de empresa, que son fricción en un primer contacto. El QR al lado deriva a WhatsApp para quien prefiere hablar en vez de escribir, y el pie repite todos los canales directos.' },
  { h: 'WordPress por mantenibilidad', p: 'El cliente necesitaba editar textos sin depender de mí. Eso fijó la plataforma, así que el trabajo fue construir la maquetación dentro de esa restricción, cuidando jerarquía tipográfica y comportamiento en móvil, en vez de entregar algo más limpio pero imposible de mantener para ellos.' },
];

const steps = [
  { h: 'Entender el negocio', p: 'GCV lleva más de 18 años diseñando programas de bienestar organizacional. El primer trabajo fue separar qué vende —fortalecimiento de liderazgo y cultura— de cómo lo describía internamente.' },
  { h: 'Ordenar el contenido', p: 'Definí qué secciones existen, en qué orden y qué pregunta responde cada una. Ese orden es el que hoy sigue la navegación.' },
  { h: 'Diseñar la interfaz', p: 'Jerarquía tipográfica, sistema de color derivado del logotipo, tratamiento de imágenes de fondo con superposición para sostener la legibilidad, y estilos de botón por nivel de acción.' },
  { h: 'Maquetar y montar', p: 'Implementación sobre WordPress, con revisión del comportamiento responsive y del contraste del texto sobre las fotografías.' },
  { h: 'Publicar y entregar', p: 'Puesta en línea en el dominio del cliente, conexión del formulario y entrega del sitio en condiciones de ser editado por ellos.' },
];

export default function CaseGCV() {
  return (
    <article>
      <section className="wrap case-hero">
        <Link to="/" className="back">← Volver</Link>
        <p className="mono accent">Caso de diseño</p>
        <h1 className="display-md" style={{ marginBlock: '1rem 1.5rem' }}>
          GCV<br />Sitio corporativo
        </h1>
        <p className="lede">
          Diseño e implementación completos del sitio de una consultora de bienestar
          organizacional: definir qué se dice, en qué orden, y después construirlo.
        </p>
        <a className="cta-link" href="https://gcv.cl" target="_blank" rel="noreferrer">Ver gcv.cl ↗</a>
        <dl className="case-meta">
          {meta.map((m) => <div key={m.k}><dt>{m.k}</dt><dd>{m.v}</dd></div>)}
        </dl>
      </section>

      <div className="wrap">
        <VisitaSitio nombre="GCV" url="https://gcv.cl" />

        <Revelar como="section" className="case-block" style={{ borderTop: 0 }}>
          <h2 className="h-sec">El encargo</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            <p>GCV llevaba más de 18 años trabajando con empresas en programas de bienestar laboral, pero no tenía un sitio que explicara con claridad qué hacía. Llegué al proyecto por recomendación y el encargo fue amplio: dejar a la consultora con una presencia digital propia.</p>
            <p>Existían un logotipo y una identidad corporativa. Todo lo demás —estructura, contenido, interfaz, maquetación y publicación— quedó bajo mi responsabilidad.</p>
          </div>
          <div className="note">
            <p><strong>El problema no era estético.</strong> El nombre de la empresa no comunica su servicio, y su discurso interno estaba lleno de lenguaje de consultoría. Quien llegara al sitio tenía que entender en segundos qué se le ofrece y por qué confiar.</p>
          </div>
        </Revelar>
      </div>

      <div className="wrap">
        <Revelar como="section" className="case-block" style={{ borderTop: 0 }}>
          <h2 className="h-sec">Decisiones</h2>
          <Revelar className="dec" escalonar>
            {decisions.map((d, i) => (
              <div key={d.h}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <h4>{d.h}</h4>
                <p>{d.p}</p>
              </div>
            ))}
          </Revelar>
        </Revelar>
      </div>

      <div className="wrap">
        <Revelar como="section" className="case-block" style={{ borderTop: 0 }}>
          <h2 className="h-sec">Proceso</h2>
          <Revelar className="steps" escalonar>
            {steps.map((s) => (
              <div className="step" key={s.h}>
                <div><h4>{s.h}</h4><p>{s.p}</p></div>
              </div>
            ))}
          </Revelar>
        </Revelar>
      </div>

      <div className="wrap">
        <Revelar como="section" className="case-block" style={{ borderTop: 0 }}>
          <h2 className="h-sec">Resultado</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            <p>Sitio completo entregado por una sola persona, salvo logotipo e identidad. En línea y operativo desde 2025, sin rediseños posteriores. El cliente edita su propio contenido sin intervención técnica.</p>
          </div>
          <Tags items={['Arquitectura de información', 'Diseño de interfaz', 'Sistema de color', 'Maquetación responsive', 'WordPress']} on />
        </Revelar>

        <Revelar como="section" className="case-block">
          <h2 className="h-sec">Qué haría distinto</h2>
          <div className="prose" style={{ marginTop: '1.25rem' }}>
            <p>Dos cosas. El sitio se entregó sin analítica, así que no hay datos sobre qué secciones se leen ni dónde se abandona. Hoy dejaría una medición básica instalada desde el primer día.</p>
            <p>Y el contraste del texto sobre las fotografías se resolvió a ojo con una superposición, no contra los umbrales de WCAG. Es una revisión que hoy haría antes de publicar.</p>
          </div>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <Link className="cta-link" to="/">← Volver al portafolio</Link>
            <a className="cta-link" href="https://gcv.cl" target="_blank" rel="noreferrer">Ver gcv.cl ↗</a>
          </div>
        </Revelar>
      </div>
    </article>
  );
}
