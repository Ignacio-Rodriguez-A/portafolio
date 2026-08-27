import { Link } from 'react-router-dom';
import { Section, Tags, Rich } from '../components/Section.jsx';
import Marca from '../components/Marca.jsx';
import Revelar from '../components/Revelar.jsx';
import Desplegable from '../components/Desplegable.jsx';
import FondoWebGL from '../components/FondoWebGL.jsx';
import HoraLocal from '../components/HoraLocal.jsx';
import { profile, about, experience, projects, skills, education } from '../data/content.js';
import { BASE } from '../lib/movimiento.js';


function Hero() {
  return (
    <section className="wrap hero">
      <FondoWebGL />
      <div className="hero-main">
        <p className="mono status"><span className="dot" aria-hidden="true" />{profile.status}</p>
        <h1 className="display">
          {profile.headline.split('\n').map((l, i, todas) => (
            <span key={i} className={i === todas.length - 1 ? 'accent' : undefined} style={{ display: 'block' }}>
              {l}
            </span>
          ))}
        </h1>
        <p className="lede">{profile.lede}</p>
        <div className="hero-cta">
          <a className="cta-link" href="#trabajo">Ver trabajo ↓</a>
          <a className="cta-link" href={BASE + 'CV-Ignacio-Rodriguez.pdf'} target="_blank" rel="noreferrer">Descargar CV ↓</a>
        </div>
      </div>

      <aside className="hero-meta" aria-label="Datos de contacto y disponibilidad">
        <dl>
          {profile.facts.map((f) => (
            <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>
          ))}
          <div><dt>Hora local</dt><dd><HoraLocal /></dd></div>
        </dl>
        <ul className="hero-meta-links">
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
          <li><a href={`mailto:${profile.email}`}>Email ↗</a></li>
        </ul>
      </aside>
    </section>
  );
}

function Work() {
  return (
    <Section id="trabajo" num="01" title="Trabajo">
      <Revelar className="proyectos" escalonar>
        {projects.map((p) => {
          const Wrap = p.to ? Link : 'div';
          const wrapProps = p.to ? { to: p.to } : {};
          return (
            <article className="proyecto" key={p.title}>
              <Wrap {...wrapProps} className="proyecto-marca">
                <Marca wordmark={p.wordmark} />
              </Wrap>
              <div className="proyecto-cuerpo">
                <span className="mono-sm accent">{p.status}</span>
                <h3 className="h-card">{p.title}</h3>
                <div className="work-meta">
                  <span className="mono-sm">{p.year}</span>
                  <span className="mono-sm">{p.kind}</span>
                </div>
                <p>{p.description}</p>
                <Tags items={p.tags} on={!!p.to} />
                {p.locked && <p className="locked">{p.locked}</p>}
                {p.to && <Link className="cta-link" to={p.to}>{p.linkLabel} →</Link>}
              </div>
            </article>
          );
        })}
      </Revelar>

    </Section>
  );
}

function Experience() {
  return (
    <Section id="experiencia" num="02" title="Experiencia">
      <Revelar className="exp" escalonar>
        {experience.map((e) => (
          <div className="exp-row" key={e.role + e.when}>
            <div>
              <p className="yr">{e.when}</p>
              <p className="org">{e.org}</p>
            </div>
            <h3 className="h-card">{e.role}</h3>
            <div>
              <p className="exp-resumen">{e.resumen}</p>
              <Desplegable>
                <ul className="exp-bullets">
                  {e.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
                <Tags items={e.tags} />
                {e.caseStudy && <Link className="cta-link" to={e.caseStudy}>Ver el caso →</Link>}
              </Desplegable>
            </div>
          </div>
        ))}
      </Revelar>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Section id="sobre" num="00" title="Cómo trabajo">
        <Revelar className="prose" escalonar>{about.map((t, i) => <Rich key={i} text={t} />)}</Revelar>
      </Section>
      <Work />
      <Experience />
      <Section id="stack" num="03" title="Stack">
        <Revelar className="stack" escalonar>
          {skills.map((s) => (
            <div className="stack-row" key={s.group}>
              <div className="stack-id">
                <span className="mono-sm accent">{s.n}</span>
                <h3>{s.group}</h3>
                <p className="mono-sm">{s.note}</p>
              </div>
              <div className="stack-body">
                <p className="stack-lead">
                  {s.lead.map((i, k) => (
                    <span key={i}>{i}{k < s.lead.length - 1 && <b> · </b>}</span>
                  ))}
                </p>
                <p className="stack-rest">{s.rest.join(' · ')}</p>
              </div>
            </div>
          ))}
        </Revelar>
      </Section>
      <Section id="formacion" num="04" title="Formación">
        <Revelar escalonar>
          {education.map((e) => (
            <div className="edu-row" key={e.what}>
              <div>
                <p className="w">{e.what}</p>
                <p className="where">{e.where}</p>
              </div>
              <p className="mono-sm">{e.when}</p>
            </div>
          ))}
        </Revelar>
      </Section>
      <Section id="contacto" num="05" title="Hablemos">
        <Revelar className="contacto" escalonar>
          <p className="lede">
            Busco un rol donde el diseño y la implementación no estén en equipos separados.
          </p>

          <a className="contacto-mail" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>

          <ul className="contacto-links">
            <li>
              <span className="mono-sm">LinkedIn</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">Ver perfil ↗</a>
            </li>
            <li>
              <span className="mono-sm">GitHub</span>
              <a href={profile.github} target="_blank" rel="noreferrer">Ver repositorios ↗</a>
            </li>
            <li>
              <span className="mono-sm">Currículum</span>
              <a href={BASE + 'CV-Ignacio-Rodriguez.pdf'} target="_blank" rel="noreferrer">Descargar PDF ↓</a>
            </li>
            <li>
              <span className="mono-sm">Ubicación</span>
              <span className="v">{profile.location}</span>
            </li>
          </ul>
        </Revelar>
      </Section>
    </>
  );
}
