import useRevelar from '../hooks/useRevelar.js';

/**
 * Envuelve contenido para que aparezca al entrar en pantalla.
 * como="div" | "section" | ... ; escalonar=true reparte el retardo entre los hijos.
 */
export default function Revelar({
  children,
  como: Como = 'div',
  variante = 'subir',
  retardo = 0,
  escalonar = false,
  className = '',
  ...resto
}) {
  const ref = useRevelar();
  const clases = ['revelar', `revelar-${variante}`, escalonar ? 'revelar-escalonado' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Como ref={ref} className={clases} style={{ '--retardo': `${retardo}ms` }} {...resto}>
      {children}
    </Como>
  );
}
