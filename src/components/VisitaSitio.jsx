/**
 * Cierre visual de un caso: el nombre del cliente y el enlace a su sitio.
 */
export default function VisitaSitio({ nombre, url, etiqueta = 'Visitar el sitio' }) {
  return (
    <a className="visita" href={url} target="_blank" rel="noreferrer">
      <span className="visita-marca">
        <span className="visita-nombre">{nombre}</span>
      </span>

      <span className="visita-accion">
        <span className="visita-url">{url.replace(/^https?:\/\//, '')}</span>
        <span className="visita-cta">{etiqueta} ↗</span>
      </span>
    </a>
  );
}
