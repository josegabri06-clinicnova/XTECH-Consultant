// Ilustraciones de cada sector: el día de trabajo en papel y en un sistema a medida.
// Los nombres y datos son de ejemplo; no representan a clientes reales.

export function HotelPaper() {
  return (
    <div className="paper-sheet">
      <p className="hand hand-title">Reservas diciembre</p>
      <ul className="hand-lines">
        <li>101 Martínez, 12 al 15, Booking</li>
        <li>102 Ruiz, 13 al 14, llamó por teléfono</li>
        <li><s>103 Hernández, 12 al 16, Expedia</s></li>
        <li className="red-ink">¡duplicada con la 104!</li>
        <li>104 Hernández, 12 al 16, web</li>
        <li>¿cobrado el depósito de Ruiz?</li>
      </ul>
      <p className="hand sticky">avisar limpieza 104 antes de las 2</p>
    </div>
  );
}

const days = [12, 13, 14, 15, 16, 17, 18];
const stays = [
  { room: '101', from: 12, to: 15, guest: 'Martínez', ch: 'booking' },
  { room: '102', from: 13, to: 14, guest: 'Ruiz', ch: 'directa' },
  { room: '103', from: 15, to: 18, guest: 'Ortega', ch: 'expedia' },
  { room: '104', from: 12, to: 16, guest: 'Hernández', ch: 'directa' },
  { room: '105', from: 14, to: 17, guest: 'Silva', ch: 'booking' },
];

export function HotelScreen() {
  return (
    <div className="ui">
      <div className="ui-bar">
        <span className="ui-title">Calendario de reservas</span>
        <span className="ui-meta">12 – 18 dic</span>
      </div>
      <div className="cal" role="img" aria-label="Calendario con cinco habitaciones y sus reservas por canal">
        <span className="cal-corner" />
        {days.map((d) => (
          <span key={d} className="cal-day">{d}</span>
        ))}
        {['101', '102', '103', '104', '105'].map((room, r) => (
          <div key={room} className="cal-row" style={{ gridRow: r + 2 }}>
            <span className="cal-room">{room}</span>
          </div>
        ))}
        {stays.map((s) => (
          <span
            key={s.room}
            className={`cal-stay ch-${s.ch}`}
            style={{ gridRow: Number(s.room) - 99, gridColumn: `${s.from - 10} / ${s.to - 10}` }}
          >
            {s.guest}
          </span>
        ))}
      </div>
      <div className="ui-foot">
        <span className="legend"><i className="ch-booking" />Booking</span>
        <span className="legend"><i className="ch-expedia" />Expedia</span>
        <span className="legend"><i className="ch-directa" />Directa</span>
        <span className="chip chip-ok">Hab. 104 limpia</span>
      </div>
    </div>
  );
}

export function ClinicPaper() {
  return (
    <div className="paper-sheet">
      <p className="hand hand-title">Martes 14</p>
      <ul className="hand-lines">
        <li>9:30 Carmen López, llamar para confirmar</li>
        <li><s>10:00 Jorge Pérez</s> <span className="red-ink">no vino</span></li>
        <li>10:30 ¿hueco?</li>
        <li>11:00 Luis Martín (pasa al jueves)</li>
        <li>11:30 Ana Gil, primera visita</li>
      </ul>
      <p className="hand sticky">devolver 3 llamadas</p>
    </div>
  );
}

const agenda = [
  { t: '9:30', who: 'Carmen López', st: 'Confirmada', k: 'ok' },
  { t: '10:30', who: 'Hueco libre', st: 'Reservable online', k: 'free' },
  { t: '11:00', who: 'Luis Martín', st: 'Movida al jueves', k: 'moved' },
  { t: '11:30', who: 'Ana Gil', st: 'Sin respuesta aún', k: 'wait' },
];

export function ClinicScreen() {
  return (
    <div className="ui">
      <div className="ui-bar">
        <span className="ui-title">Agenda</span>
        <span className="ui-meta">Martes 14</span>
      </div>
      <ul className="agenda">
        {agenda.map((a) => (
          <li key={a.t} className={`agenda-row k-${a.k}`}>
            <span className="agenda-time">{a.t}</span>
            <span className="agenda-who">{a.who}</span>
            <span className="agenda-st">{a.st}</span>
          </li>
        ))}
      </ul>
      <div className="wa">
        <p className="wa-in">Hola Carmen, te recordamos tu cita de mañana a las 9:30. Responde 1 para confirmar o 2 para cambiarla.</p>
        <p className="wa-out">1</p>
      </div>
    </div>
  );
}

export function RestaurantPaper() {
  return (
    <div className="paper-sheet ticket">
      <p className="hand hand-title">Mesa 6, 4 personas</p>
      <ul className="hand-lines">
        <li>2 croquetas</li>
        <li>1 arroz negro</li>
        <li>1 ensalada <span className="red-ink circled">¿sin gluten?</span></li>
        <li>2 cañas, 1 agua</li>
        <li>postres después</li>
      </ul>
    </div>
  );
}

const orders = [
  { table: 'Mesa 6', min: 2, items: ['2 croquetas', '1 arroz negro', '1 ensalada'], tag: 'Sin gluten: ensalada' },
  { table: 'Mesa 2', min: 11, items: ['1 pulpo', '2 entrecot al punto'], late: true },
  { table: 'Terraza 3', min: 1, items: ['3 tostas', '1 bravas'] },
];

export function RestaurantScreen() {
  return (
    <div className="ui">
      <div className="ui-bar">
        <span className="ui-title">Pantalla de cocina</span>
        <span className="ui-meta">3 comandas abiertas</span>
      </div>
      <div className="kds">
        {orders.map((o) => (
          <div key={o.table} className={`kds-order${o.late ? ' is-late' : ''}`}>
            <p className="kds-head">
              <span>{o.table}</span>
              <span className="kds-min">{o.min} min</span>
            </p>
            <ul>
              {o.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            {o.tag && <p className="kds-tag">{o.tag}</p>}
          </div>
        ))}
      </div>
      <div className="ui-foot">
        <span className="legend"><i style={{ background: 'var(--accent)' }} />En preparación</span>
        <span className="legend"><i style={{ background: '#d16a1e' }} />Más de 10 minutos</span>
      </div>
    </div>
  );
}
