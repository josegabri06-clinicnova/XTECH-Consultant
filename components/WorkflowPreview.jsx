import { useState } from 'react';

const demos = [
  { sector: 'Salud', product: 'ClinicNova', input: 'Cita cancelada', action: 'Ofrecer el hueco', output: 'Agenda actualizada', detail: 'El siguiente paciente de la lista recibe la cita por WhatsApp y puede confirmarla.' },
  { sector: 'Finanzas', product: 'KontAI', input: 'Factura en PDF', action: 'Leer la factura', output: 'Datos extraídos', detail: 'Emisor, base imponible e IVA quedan preparados para revisar y exportar a la gestoría.' },
  { sector: 'Turismo', product: 'StaySync', input: 'Nueva reserva', action: 'Sincronizar canales', output: 'Inventario al día', detail: 'La habitación deja de aparecer como disponible en los demás portales de reservas.' },
];

export default function WorkflowPreview() {
  const [current, select] = useState(0);
  const [complete, finish] = useState(false);
  const demo = demos[current];
  return <section className="lab" aria-label="Demostración de automatizaciones por sector">
    <header><span><i/> Laboratorio XTech</span><small>DEMO / 0{current + 1}</small></header>
    <div className="lab-tabs" role="group" aria-label="Sector de la demostración">
      {demos.map((d,i)=><button key={d.sector} aria-pressed={current===i} onClick={()=>{select(i);finish(false)}}>{d.sector}</button>)}
    </div>
    <div className={'lab-stage'+(complete?' done':'')} key={current}>
      <div className="orbit o1"/><div className="orbit o2"/><div className="orbit o3"/>
      <div className="lab-source"><small>01 / ENTRADA</small><b>{demo.input}</b></div>
      <div className="lab-engine"><img src="/brand/xtech-symbol.png" width="75" height="64" alt="XTech"/></div>
      <div className="lab-output"><small>02 / SALIDA</small><b>{complete?demo.output:'En espera'}</b></div>
    </div>
    <div className="lab-console"><div><small>{demo.product} / SIMULACIÓN</small><p aria-live="polite">{complete?demo.detail:'Ejecuta el ejemplo para ver qué ocurre.'}</p></div><button onClick={()=>finish(!complete)}>{complete?'Reiniciar ↺':demo.action+' →'}</button></div>
  </section>
}
