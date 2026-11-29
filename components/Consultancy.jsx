import {useState} from 'react';
import CaseIllustration from './CaseIllustration';
import {projectData, faq} from '../lib/landing-content';

const services = [
  ['01','Automatización e IA','Facturas, citas y correos que se tramitan solos.','Conectamos correo, WhatsApp y tus programas de gestión. Por ejemplo, una factura recibida por email se lee, se clasifica y queda preparada para revisar en Holded o A3.'],
  ['02','Analítica y Power BI','Ventas, costes y operaciones en un mismo cuadro de mando.','Unificamos las fuentes con Python y procesos ETL. Así puedes cruzar inversión en marketing con ventas y saber cuánto cuesta captar un cliente.'],
  ['03','Software a medida','Aplicaciones, portales de cliente y herramientas internas.','Diseñamos la interfaz y desarrollamos la aplicación completa, desde la base de datos hasta los cobros. ClinicNova reúne agenda, confirmaciones y pagos en un solo flujo.'],
  ['04','CRM e integraciones','Un historial de cliente compartido entre tus equipos.','Migramos datos y conectamos HubSpot o Salesforce con el resto del negocio mediante APIs, para evitar registros duplicados y traspasos manuales.'],
  ['05','Consultoría y CTO externo','Dirección técnica para decidir qué construir primero.','Auditamos código, arquitectura y costes de nube. Priorizamos inversiones y trazamos una hoja de ruta que tu equipo pueda seguir.']
];
const voices = {
  clinicnova:['Redujeron nuestras ausencias un 61% en tres semanas.','María Castillo · Directora de clínica'],
  kontai:['Antes tardábamos 20 minutos por factura.','Javier López · CEO de despacho contable'],
  staysync:['Ahora dedico el tiempo a mis huéspedes, no a pelear con canales de reservas.','Ana Rodríguez · Gerente de hotel']
};
export function Services(){
  return <section id="servicios" className="editorial"><div className="section-kicker">01 / Capacidades</div><div className="split"><div><h2>Qué hacemos<br/>por tu empresa.</h2><p className="lede">Somos una consultora tecnológica de Murcia. Trabajamos en remoto con pymes de España y otros países, desde el diagnóstico hasta el soporte después del lanzamiento.</p></div><div className="service-list">{services.map(([n,name,intro,body])=><details key={n}><summary><small>{n}</small><span><b>{name}</b><span>{intro}</span></span></summary><p>{body}</p></details>)}</div></div></section>
}
export function Cases(){
  const [key,select]=useState('clinicnova');
  const item=projectData[key];
  return <section className="editorial" id="proyectos"><div className="section-kicker">02 / Selección de proyectos</div><h2>Del problema al resultado.</h2><div className="case-tabs" aria-label="Seleccionar proyecto" role="group">{Object.entries(projectData).map(([id,p])=><button key={id} aria-pressed={id===key} onClick={()=>select(id)}>{p.name}</button>)}</div><article className="case-card" key={key}><CaseIllustration id={key} name={item.name}/><div className="case-stat"><small>{item.tag} / {item.name}</small><strong>{item.bigStat}</strong><span>{item.bigLabel}</span></div><div className="case-body"><h3>{item.name}</h3><p>{item.subtitle}</p><details><summary>Ver el caso completo</summary><h4>El problema</h4><p>{item.problem.text}</p><h4>La solución</h4><p>{item.solution.text}</p><ol>{item.steps.map(step=><li key={step.title}><b>{step.title}.</b> {step.desc}</li>)}</ol><h4>Indicadores del proyecto</h4><ul>{item.metrics.map(m=><li key={m.label}>{m.value} · {m.label}</li>)}</ul><h4>Integraciones</h4><p>{item.tech.join(' · ')}</p>{voices[key] && <blockquote>«{voices[key][0]}»<cite>{voices[key][1]}</cite></blockquote>}</details></div></article></section>
}
export function Method(){
  return <section className="editorial" id="proceso"><div className="section-kicker">03 / Método XTech</div><h2>Qué ocurre después de la primera llamada.</h2><ol className="steps">{[['01','Entendemos el trabajo','En una videollamada gratuita de una hora identificamos qué tareas consumen más tiempo y cuáles merece la pena automatizar.'],['02','Cerramos el alcance','Recibes una propuesta con las herramientas, el calendario, el presupuesto cerrado y los resultados que vamos a medir.'],['03','Construimos contigo','Ves el software funcionando en demos quincenales. Lo ponemos en marcha, formamos a tu equipo y damos soporte tras la entrega.']].map(([n,t,p])=><li key={n}><small>{n} /</small><h3>{t}</h3><p>{p}</p></li>)}</ol></section>
}
export function Questions(){
 const [hours,setHours]=useState(20),[cost,setCost]=useState(25);
 return <section className="editorial" id="faq"><div className="section-kicker">04 / Antes de empezar</div><div className="split"><div><h2>Costes, plazos<br/>y otras dudas.</h2><details className="estimator"><summary>Calcula tu ahorro potencial</summary><label>Horas manuales por semana: {hours}<input type="range" min="5" max="80" value={hours} onChange={e=>setHours(+e.target.value)}/></label><label>Coste por hora: {cost} €<input type="range" min="15" max="100" value={cost} onChange={e=>setCost(+e.target.value)}/></label><output>{Math.round(hours*52*cost*.85).toLocaleString('es-ES')} €/año</output><p>Valor estimado del tiempo liberado si automatizas el 85 % de esas horas durante 52 semanas. No descuenta el coste del proyecto.</p></details></div><div className="service-list faq-listing">{faq.map(({q,a})=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
}
