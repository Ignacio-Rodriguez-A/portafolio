import Revelar from './Revelar.jsx';
import TextoRevelado from './TextoRevelado.jsx';

export function Section({ id, num, title, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <Revelar className="sec-head" variante="subir">
          <span className="num">{num}</span>
          <TextoRevelado como="h2" className="h-sec">{title}</TextoRevelado>
        </Revelar>
        {children}
      </div>
    </section>
  );
}

export function Tags({ items, on = false }) {
  return (
    <ul className="tags">
      {items.map((t, i) => <li key={t} className={`tag${on && i === 0 ? ' tag-on' : ''}`}>{t}</li>)}
    </ul>
  );
}

export function Rich({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return <p>{parts.map((p, i) => p.startsWith('**') && p.endsWith('**')
    ? <strong key={i}>{p.slice(2, -2)}</strong>
    : <span key={i}>{p}</span>)}</p>;
}
