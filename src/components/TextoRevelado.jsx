import useRevelar from '../hooks/useRevelar.js';

/**
 * Divide el texto en palabras y las hace subir desde detrás de una máscara.
 * El espacio va FUERA de la máscara: si queda dentro, overflow:hidden lo recorta
 * y las palabras terminan pegadas.
 */
export default function TextoRevelado({ children, como: Como = 'span', className = '', ...resto }) {
  const ref = useRevelar();
  const palabras = String(children).split(' ');

  return (
    <Como ref={ref} className={`tr ${className}`.trim()} {...resto}>
      {palabras.map((p, i) => (
        <span key={`${p}-${i}`}>
          <span className="tr-mask">
            <span className="tr-palabra" style={{ '--i': i }}>{p}</span>
          </span>
          {i < palabras.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Como>
  );
}
