import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const enlaces = [
  { href: '#trabajo',     label: 'Trabajo' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#stack',       label: 'Stack' },
  { href: '#formacion',   label: 'Formación' },
  { href: '#contacto',    label: 'Contacto' },
];

export default function Header() {
  const { pathname } = useLocation();
  const enPortada = pathname === '/';
  const [abierto, setAbierto] = useState(false);
  const botonRef = useRef(null);

  useEffect(() => { setAbierto(false); }, [pathname]);

  useEffect(() => {
    if (!abierto) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const alTeclado = (e) => {
      if (e.key === 'Escape') {
        setAbierto(false);
        botonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', alTeclado);
    return () => {
      document.body.style.overflow = previo;
      document.removeEventListener('keydown', alTeclado);
    };
  }, [abierto]);

  const cerrar = () => setAbierto(false);

  return (
    <>
      <header className="site-header">
        <div className="wrap bar">
          <Link to="/" className="brand" onClick={cerrar}>Ignacio Rodríguez<em>.</em></Link>

          <nav className="nav nav-escritorio" aria-label="Navegación principal">
            {enPortada
              ? enlaces.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)
              : <Link to="/">← Inicio</Link>}
          </nav>

          <button
            ref={botonRef}
            type="button"
            className={`hamburguesa${abierto ? ' es-x' : ''}`}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setAbierto((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/*
        Este panel va FUERA del <header> a propósito.
        .site-header usa backdrop-filter, y eso lo convierte en el bloque
        contenedor de cualquier descendiente con position: fixed: el panel
        quedaría encajonado en los 60px de la barra en vez de cubrir la ventana.
      */}
      <div
        id="menu-movil"
        className={`menu-movil${abierto ? ' abierto' : ''}`}
        hidden={!abierto}
      >
        <nav aria-label="Navegación móvil">
          <ul>
            {enPortada
              ? enlaces.map((l, i) => (
                  <li key={l.href} style={{ '--i': i }}>
                    <a href={l.href} onClick={cerrar}>
                      <span className="menu-num">0{i + 1}</span>
                      {l.label}
                    </a>
                  </li>
                ))
              : (
                <li style={{ '--i': 0 }}>
                  <Link to="/" onClick={cerrar}>
                    <span className="menu-num">01</span>Inicio
                  </Link>
                </li>
              )}
          </ul>
        </nav>

        <div className="menu-pie">
          <a href="mailto:rignacio871@gmail.com">rignacio871@gmail.com</a>
          <span className="mono-sm">Santiago, Chile</span>
        </div>
      </div>
    </>
  );
}
