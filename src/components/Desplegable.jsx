import { useId, useState } from 'react';

/**
 * Desplegable con animación en ambos sentidos.
 * Usa la técnica de grid-template-rows 0fr → 1fr, que permite animar
 * hacia una altura desconocida sin medir nada con JavaScript.
 */
export default function Desplegable({
  children,
  etiquetaAbrir = 'Ver detalle',
  etiquetaCerrar = 'Ocultar detalle',
}) {
  const [abierto, setAbierto] = useState(false);
  const id = useId();

  return (
    <div className="desplegable">
      <button
        type="button"
        className="desplegable-boton"
        aria-expanded={abierto}
        aria-controls={id}
        onClick={() => setAbierto((v) => !v)}
      >
        {abierto ? etiquetaCerrar : etiquetaAbrir}
        <span className="desplegable-flecha" aria-hidden="true">↓</span>
      </button>

      <div id={id} className={`desplegable-caja${abierto ? ' abierto' : ''}`}>
        <div className="desplegable-recorte">
          <div className="desplegable-cuerpo" inert={abierto ? undefined : ''}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
