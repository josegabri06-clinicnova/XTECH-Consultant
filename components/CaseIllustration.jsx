const screens = {
  clinicnova: ['Agenda de clínica', 'Consultas de hoy', ['09:00', 'Revisión', 'Confirmada'], ['10:30', 'Primera visita', 'Confirmada'], ['12:00', 'Seguimiento', 'Reasignada']],
  kontai: ['Bandeja contable', 'Facturas recibidas', ['PDF', 'Servicios', 'Leída'], ['PDF', 'Suministros', 'Revisada'], ['PDF', 'Material', 'Exportada']],
  '4stancias': ['Gestión de estancias', 'Próximas llegadas', ['01', 'Apartamento Norte', 'Listo'], ['02', 'Apartamento Sur', 'Limpieza'], ['03', 'Apartamento Mar', 'Listo']],
  staysync: ['Panel de reservas', 'Canales conectados', ['01', 'Web propia', 'Al día'], ['02', 'Booking', 'Al día'], ['03', 'Expedia', 'Al día']],
};
export default function CaseIllustration({id,name}){
  const [label,title,...rows]=screens[id];
  return <figure className={'device-scene device-'+id} aria-label={'Ilustración de '+label}>
    <div className="device"><div className="device-bar"><span>● ● ●</span>{name}</div><div className="device-content"><small>{label}</small><b>{title}</b>{rows.map(([n,t,s])=><div className="device-row" key={t}><i>{n}</i><span>{t}</span><em>{s}</em></div>)}</div></div>
    <figcaption>Vista ilustrativa · {name}</figcaption>
  </figure>;
}
