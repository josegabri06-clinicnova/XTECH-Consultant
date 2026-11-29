'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import BookingCalendar from '../components/BookingCalendar';
import LegalContent from '../components/LegalContent';
import WorkflowPreview from '../components/WorkflowPreview';
import {Services, Cases, Method, Questions} from '../components/Consultancy';
import InteractiveSimulator from '../components/InteractiveSimulator';
import './portada.css';
import './stories.css';

const legal = { aviso: 'Aviso legal', privacidad: 'Privacidad', cookies: 'Cookies' };

export default function Home(){
  const [panel,open] = useState(null), [consent,save] = useState(null);
  const dialog = useRef(null);
  useEffect(()=>{try {save(localStorage.getItem('cookie_consent') || 'ask')} catch {save('ask')}},[]);
  useEffect(()=>{if(panel && !dialog.current.open) dialog.current.showModal();},[panel]);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('arrived');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.06 });
    document.querySelectorAll('.scene, .editorial, .lab-chapter, .prism-contact, .evidence').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  function choose(value){save(value);try {localStorage.setItem('cookie_consent',value)} catch {}}
  return <div className="prism">
    <div className="prism-wrap">
      <header className="prism-nav">
        <a className="prism-brand" href="#" aria-label="XTech Consultant, inicio"><img className="brand-symbol" src="/brand/xtech-symbol.png" width="47" height="40" alt=""/><img className="brand-type" src="/brand/xtech-wordmark.png" width="100" height="36" alt="XTech Consultant"/></a>
        <nav aria-label="Principal"><a href="#servicios">Servicios</a><a href="#proyectos">Proyectos</a><a href="#proceso">Método</a><a href="#faq">FAQ</a><button onClick={()=>open('reserva')}>Hablemos ↗</button></nav>
      </header>
      <main>
        <section className="studio-hero">
          <div className="hero-copy"><div className="section-kicker">Consultoría tecnológica para pymes</div>
          <h1>Tecnología a medida<br/><em>de tu negocio.</em></h1>
          <p>Conectamos los datos, las herramientas y las personas de tu empresa. Y construimos el software que falta.</p>
          <div className="prism-actions"><button className="prism-primary" onClick={()=>open('reserva')}>Reservar diagnóstico ↗</button><a href="#proyectos">Ver proyectos ↓</a></div>
          <small className="hero-note">Videollamada gratuita · 60 minutos · Sin compromiso</small></div>
          <figure className="scene brand-scene"><img src="/scenes/connections.svg" alt="" width="1600" height="570"/><figcaption><span>XTECH / ESTUDIO DE SISTEMAS</span><b>Todo empieza con una conexión.</b></figcaption><a href="#laboratorio" aria-label="Descubrir el laboratorio">↓</a></figure>
        </section>
        <section id="laboratorio" className="lab-chapter"><div className="chapter-intro"><div className="section-kicker">Laboratorio interactivo</div><h2>Una tarea entra.<br/>El sistema responde.</h2><p>Elige un sector y prueba qué ocurre con una factura, una cita o una reserva.</p></div><WorkflowPreview/></section>
        <div className="evidence" aria-label="Resultados de proyectos XTech">
          <div><small>ClinicNova / Salud</small><b>−61 %</b><span>ausencias de pacientes</span></div>
          <div><small>KontAI / Finanzas</small><b>4,2 s</b><span>por factura procesada</span></div>
          <div><small>4Stancias / Turismo</small><b>30 min</b><span>de gestión semanal</span></div>
        </div>
        <Services/><Cases/>
        <details className="sim-disclosure"><summary>Prueba el simulador de procesos por sector</summary><InteractiveSimulator/></details>
        <Method/><Questions/>
        <section className="prism-contact" id="contacto"><div><div className="section-kicker">05 / Contacto</div><h2>Cuéntanos dónde se atasca tu equipo.</h2><p>En la primera llamada revisamos tu proceso y te proponemos por dónde empezar.</p><a href="mailto:xtechconsultantit@gmail.com">xtechconsultantit@gmail.com</a></div><button className="prism-primary" onClick={()=>open('reserva')}>Elegir fecha ↗</button></section>
      </main>
      <footer className="prism-footer"><span>© XTech Consultant · Murcia, España</span><div><a href="https://www.linkedin.com/company/xtechconsultant">LinkedIn ↗</a>{Object.entries(legal).map(([id,label])=><button key={id} onClick={()=>open(id)}>{label}</button>)}</div></footer>
      {consent==='ask' && <aside className="prism-consent" aria-label="Preferencias de cookies"><span>¿Nos permites medir las visitas? <button onClick={()=>open('cookies')}>Ver cookies</button></span><div><button onClick={()=>choose('rejected')}>Rechazar</button><button onClick={()=>choose('accepted')}>Aceptar</button></div></aside>}
    </div>
    <dialog ref={dialog} className="prism-dialog" aria-labelledby="panel-title" onClose={()=>open(null)} onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      {panel && <div><div className="dialog-heading"><h2 id="panel-title">{panel==='reserva'?'Reserva tu diagnóstico':legal[panel]}</h2><button aria-label="Cerrar" onClick={()=>dialog.current.close()}>✕</button></div>{panel==='reserva'?<BookingCalendar/>:<LegalContent activeLegalTab={panel}/>}</div>}
    </dialog>
    {consent==='accepted' && <><Script src="https://www.googletagmanager.com/gtag/js?id=G-TW1QF26NPD"/><Script id="ga-init">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-TW1QF26NPD');`}</Script></>}
  </div>
}
