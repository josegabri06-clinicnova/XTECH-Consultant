import { faq } from '../lib/content';
import { JsonLd, faqPage } from '../lib/seo';

// Preguntas frecuentes: solo se ven las preguntas; la respuesta se abre al tocar.
export default function Faq() {
  return (
    <section className="fq" aria-labelledby="faq-titulo">
      <div className="wrap">
        <h2 id="faq-titulo">Precio, plazos y dudas</h2>
        <div className="fq-list">
          {faq.map((f) => (
            <details key={f.q} name="faq">
              <summary>
                <h3>{f.q}</h3>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqPage(faq)} />
    </section>
  );
}
