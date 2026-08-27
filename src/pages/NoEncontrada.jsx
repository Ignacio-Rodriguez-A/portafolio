import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <section className="wrap hero">
      <div className="hero-main">
        <p className="mono accent">Error 404</p>
        <h1 className="display" style={{ marginBlock: '1.25rem 1.75rem' }}>
          <span style={{ display: 'block' }}>Esta página</span>
          <span style={{ display: 'block' }} className="accent">no existe.</span>
        </h1>
        <p className="lede">
          El enlace que seguiste apunta a algo que no está aquí. Puede que la dirección
          esté mal escrita o que el contenido haya cambiado de lugar.
        </p>
        <div className="hero-cta">
          <Link className="cta-link" to="/">Volver al inicio →</Link>
          <Link className="cta-link" to="/caso/gcv">Ver el caso de GCV →</Link>
        </div>
      </div>
    </section>
  );
}
