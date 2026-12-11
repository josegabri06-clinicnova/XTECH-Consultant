'use client';

import { useEffect, useMemo, useState } from 'react';

const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const dayNames = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const weekHeader = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

const workingHours = ['09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '12:00 - 13:00', '15:00 - 16:00', '16:00 - 17:00', '17:00 - 18:00'];

function isSameDay(a, b) {
  return !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

// Próximos 12 días laborables, empezando mañana.
function nextWorkingDays(count = 12) {
  const list = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (list.length < count) {
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) list.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return list;
}

export default function BookingCalendar() {
  const [mounted, setMounted] = useState(false);
  const [days, setDays] = useState([]);
  const [view, setView] = useState({ month: 0, year: 2026 });
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', company: '', revenue: '', bottleneck: '', website: '' });
  const [privacy, setPrivacy] = useState(false);
  const [status, setStatus] = useState({ sending: false, error: '' });

  useEffect(() => {
    const list = nextWorkingDays();
    setDays(list);
    // Abrimos el mes con más días disponibles (a final de mes suele ser el siguiente).
    const counts = {};
    list.forEach((d) => {
      const k = `${d.getFullYear()}-${d.getMonth()}`;
      counts[k] = (counts[k] || 0) + 1;
    });
    const [y, m] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0].split('-').map(Number);
    setView({ month: m, year: y });
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selectedDate) return;
    let cancelled = false;
    const y = selectedDate.getFullYear();
    const m = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const d = String(selectedDate.getDate()).padStart(2, '0');
    setLoadingSlots(true);
    fetch(`/api/slots?date=${y}-${m}-${d}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((slots) => !cancelled && setBookedSlots(Array.isArray(slots) ? slots : []))
      .catch(() => !cancelled && setBookedSlots([]))
      .finally(() => !cancelled && setLoadingSlots(false));
    return () => {
      cancelled = true;
    };
  }, [selectedDate]);

  const cells = useMemo(() => {
    if (!mounted) return [];
    const first = new Date(view.year, view.month, 1);
    const offset = (first.getDay() + 6) % 7;
    const total = new Date(view.year, view.month + 1, 0).getDate();
    const out = Array.from({ length: offset }, (_, i) => ({ key: `s${i}` }));
    for (let day = 1; day <= total; day++) {
      const date = new Date(view.year, view.month, day);
      out.push({ key: `d${day}`, day, date, available: days.some((x) => isSameDay(x, date)) });
    }
    return out;
  }, [mounted, view, days]);

  const minView = days[0];
  const maxView = days[days.length - 1];
  const canPrev = minView && (view.year > minView.getFullYear() || view.month > minView.getMonth());
  const canNext = maxView && (view.year < maxView.getFullYear() || view.month < maxView.getMonth());

  const moveMonth = (dir) => {
    const m = view.month + dir;
    setView({ month: (m + 12) % 12, year: view.year + (m < 0 ? -1 : m > 11 ? 1 : 0) });
  };

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot || !privacy) return;
    setStatus({ sending: true, error: '' });
    const dd = String(selectedDate.getDate()).padStart(2, '0');
    const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
    const payload = {
      // `date` sirve para la invitación de calendario y para marcar la hora como ocupada; `dateFormatted` va en los correos.
      date: selectedDate.toISOString(),
      dateFormatted: `${dd}/${mm}/${selectedDate.getFullYear()}`,
      slot: selectedSlot,
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      revenue: form.revenue,
      bottleneck: form.bottleneck.trim(),
      website: form.website, // campo trampa contra bots: las personas no lo ven
      privacyAccepted: true,
      submittedAt: new Date().toISOString(),
    };
    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStep(3);
        setStatus({ sending: false, error: '' });
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus({
          sending: false,
          error: data.error || 'No se ha podido guardar la reserva. Inténtalo otra vez o escríbenos por email.',
        });
      }
    } catch {
      setStatus({ sending: false, error: 'Sin conexión. Comprueba tu internet e inténtalo otra vez.' });
    }
  };

  const reset = () => {
    setStep(1);
    setSelectedDate(null);
    setSelectedSlot(null);
    setForm({ name: '', email: '', company: '', revenue: '', bottleneck: '', website: '' });
    setPrivacy(false);
  };

  if (!mounted) {
    return <div className="booking booking-loading" aria-busy="true">Cargando calendario</div>;
  }

  const dateLabel = selectedDate
    ? `${dayNames[selectedDate.getDay()]} ${selectedDate.getDate()} de ${monthNames[selectedDate.getMonth()]}`
    : '';

  return (
    <div className="booking">
      <ol className="booking-steps" aria-label="Pasos de la reserva">
        <li aria-current={step === 1 ? 'step' : undefined}>Día y hora</li>
        <li aria-current={step === 2 ? 'step' : undefined}>Tus datos</li>
        <li aria-current={step === 3 ? 'step' : undefined}>Confirmación</li>
      </ol>

      {step === 1 && (
        <div className="booking-body">
          <div className="month-bar">
            <button type="button" className="month-btn" onClick={() => moveMonth(-1)} disabled={!canPrev} aria-label="Mes anterior">
              ‹
            </button>
            <p className="month-name">
              {monthNames[view.month]} {view.year}
            </p>
            <button type="button" className="month-btn" onClick={() => moveMonth(1)} disabled={!canNext} aria-label="Mes siguiente">
              ›
            </button>
          </div>

          <div className="month-grid">
            {weekHeader.map((d) => (
              <span key={d} className="wd" aria-hidden="true">{d}</span>
            ))}
            {cells.map((c) =>
              c.day ? (
                <button
                  key={c.key}
                  type="button"
                  className="day"
                  disabled={!c.available}
                  aria-pressed={isSameDay(c.date, selectedDate)}
                  aria-label={`${dayNames[c.date.getDay()]} ${c.day}${c.available ? '' : ', no disponible'}`}
                  onClick={() => {
                    setSelectedDate(c.date);
                    setSelectedSlot(null);
                  }}
                >
                  {c.day}
                </button>
              ) : (
                <span key={c.key} />
              )
            )}
          </div>

          <div className="slots" aria-live="polite">
            {!selectedDate && <p className="hint">Elige un día para ver las horas libres.</p>}
            {selectedDate && loadingSlots && <p className="hint">Buscando horas libres…</p>}
            {selectedDate && !loadingSlots && (
              <>
                <p className="slots-title">Horas libres el {dateLabel}</p>
                <div className="slot-grid">
                  {workingHours.map((h) => {
                    const taken = bookedSlots.includes(h);
                    return (
                      <button
                        key={h}
                        type="button"
                        className="slot"
                        disabled={taken}
                        aria-pressed={selectedSlot === h}
                        onClick={() => setSelectedSlot(h)}
                      >
                        {h.replace(' - ', '–')}
                        {taken && <span className="sr-only"> (ocupada)</span>}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          <button type="button" className="btn btn-solid btn-full" disabled={!selectedSlot} onClick={() => setStep(2)}>
            Continuar
          </button>
        </div>
      )}

      {step === 2 && (
        <form className="booking-body" onSubmit={submit}>
          <p className="picked">
            {dateLabel}, de {selectedSlot.replace(' - ', ' a ')} (hora de Madrid){' '}
            <button type="button" className="link-button" onClick={() => setStep(1)}>Cambiar</button>
          </p>

          <div className="field-row">
            <label className="field">
              <span>Nombre</span>
              <input type="text" required maxLength={100} autoComplete="name" value={form.name} onChange={update('name')} />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" required maxLength={150} autoComplete="email" value={form.email} onChange={update('email')} />
            </label>
          </div>
          <div className="field-row">
            <label className="field">
              <span>Empresa o negocio</span>
              <input type="text" required maxLength={120} autoComplete="organization" value={form.company} onChange={update('company')} />
            </label>
            <label className="field">
              <span>Facturación anual <em>(opcional)</em></span>
              <select value={form.revenue} onChange={update('revenue')}>
                <option value="">Prefiero no decirlo</option>
                <option value="<100k">Menos de 100.000 €</option>
                <option value="100k-500k">100.000 € – 500.000 €</option>
                <option value="500k-2M">500.000 € – 2 M€</option>
                <option value=">2M">Más de 2 M€</option>
              </select>
            </label>
          </div>
          <label className="field">
            <span>¿Qué tarea os quita más tiempo hoy?</span>
            <textarea
              rows={3}
              required
              maxLength={1500}
              value={form.bottleneck}
              onChange={update('bottleneck')}
              placeholder="Por ejemplo: confirmamos las citas llamando uno a uno."
            />
          </label>

          <label className="hp" aria-hidden="true">
            Web
            <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
          </label>

          <label className="check">
            <input type="checkbox" checked={privacy} onChange={(e) => setPrivacy(e.target.checked)} required />
            <span>
              He leído la <a href="/privacidad" target="_blank">política de privacidad</a> y acepto que XTech Consultant use mis
              datos para gestionar esta llamada.
            </span>
          </label>
          <p className="legal-note">
            Responsable: XTech Consultant. Finalidad: organizar la llamada y responderte. No cedemos tus datos a terceros salvo
            a los proveedores que nos prestan el servicio. Puedes acceder, rectificar o suprimir tus datos escribiendo a
            xtechconsultantit@gmail.com.
          </p>

          {status.error && <p className="form-error" role="alert">{status.error}</p>}

          <button type="submit" className="btn btn-solid btn-full" disabled={status.sending || !privacy}>
            {status.sending ? 'Reservando…' : 'Reservar llamada'}
          </button>
        </form>
      )}

      {step === 3 && (
        <div className="booking-body booking-done">
          <p className="done-title">Llamada reservada</p>
          <p>
            Te esperamos el {dateLabel}, de {selectedSlot.replace(' - ', ' a ')}. Te enviamos la confirmación a{' '}
            <strong>{form.email}</strong>.
          </p>
          <button type="button" className="btn btn-outline" onClick={reset}>Reservar otra llamada</button>
        </div>
      )}
    </div>
  );
}
