'use client';

import { useMemo, useState } from 'react';
import { faq } from '../lib/content';
import { empresa } from '../lib/empresa';

const CATS = ['Todas', ...Array.from(new Set(faq.map((f) => f.cat)))];

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

// Resalta en el texto lo que la persona ha buscado.
function Mark({ text, q }) {
  if (!q) return text;
  const n = norm(text);
  const i = n.indexOf(norm(q));
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

// Preguntas frecuentes con buscador, categorías y respuestas que se despliegan.
// Todas las respuestas están en el HTML (también para buscadores); solo se ocultan visualmente.
export default function Faq() {
  const [cat, setCat] = useState('Todas');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(0);

  const list = useMemo(
    () =>
      faq
        .map((f, i) => ({ ...f, i }))
        .filter((f) => (cat === 'Todas' || f.cat === cat) && (!q || norm(f.q + ' ' + f.a).includes(norm(q)))),
    [cat, q]
  );

  return (
    <section id="faq" className="faq faq2" aria-labelledby="faq-titulo">
      <div className="wrap faq2-grid">
        <div className="faq2-side">
          <p className="eyebrow eyebrow-dark">Preguntas</p>
          <h2 id="faq-titulo">Costes, plazos y otras dudas.</h2>

          <label className="faq2-search">
            <span className="sr-only">Busca tu duda</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              placeholder="Busca tu duda: precio, plazos, soporte…"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(-1);
              }}
            />
          </label>

          <div className="faq2-cats" role="tablist" aria-label="Filtrar por tema">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                className="faq2-cat"
                onClick={() => {
                  setCat(c);
                  setOpen(-1);
                }}
              >
                {c}
                <span>{c === 'Todas' ? faq.length : faq.filter((f) => f.cat === c).length}</span>
              </button>
            ))}
          </div>

          <div className="faq2-ask">
            <p className="faq2-ask-title">¿No está tu duda?</p>
            <p>Escríbenos y te contestamos nosotros, no un formulario automático.</p>
            <div className="faq2-ask-actions">
              <a href="#contacto" className="btn btn-glow btn-small">Reservar llamada</a>
              <a href={`tel:${empresa.telefono}`} className="text-link">Llamar al {empresa.telefonoVisible}</a>
              <a href={`mailto:${empresa.email}`} className="text-link">Escribir un correo</a>
            </div>
          </div>
        </div>

        <div className="faq2-list">
          {list.map((f, k) => {
            const isOpen = open === f.i;
            return (
              <div key={f.q} className={`faq2-item${isOpen ? ' is-open' : ''}`} style={{ '--k': k }}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${f.i}`}
                    id={`faq-q-${f.i}`}
                    onClick={() => setOpen(isOpen ? -1 : f.i)}
                  >
                    <span className="faq2-n">{String(f.i + 1).padStart(2, '0')}</span>
                    <span className="faq2-q">
                      <Mark text={f.q} q={q} />
                    </span>
                    <span className="faq2-tag">{f.cat}</span>
                    <i className="faq2-icon" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq2-a" id={`faq-a-${f.i}`} role="region" aria-labelledby={`faq-q-${f.i}`}>
                  <div>
                    <p>
                      <Mark text={f.a} q={q} />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          {list.length === 0 && (
            <div className="faq2-empty">
              <p className="faq2-empty-title">No tenemos esa pregunta todavía.</p>
              <p>
                Cuéntanos tu duda en una llamada gratuita o escríbenos a{' '}
                <a href={`mailto:${empresa.email}`}>{empresa.email}</a>.
              </p>
              <button type="button" className="text-link" onClick={() => { setQ(''); setCat('Todas'); }}>
                Ver todas las preguntas
              </button>
            </div>
          )}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          }),
        }}
      />
    </section>
  );
}
