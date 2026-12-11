// Correos de las reservas del calendario de la web.
//
// Se envían por SMTP. Con Gmail: crea una "contraseña de aplicación" en la cuenta de Google
// (Seguridad → Verificación en dos pasos → Contraseñas de aplicaciones) y pon en Vercel:
//   SMTP_USER   = xtechconsultantit@gmail.com
//   SMTP_PASS   = la contraseña de aplicación (16 letras)
// Opcionales: SMTP_HOST (smtp.gmail.com), SMTP_PORT (465), BOOKING_EMAIL_TO (a quién avisar;
// por defecto el correo de la empresa; admite varios separados por comas).

import nodemailer from 'nodemailer';
import { empresa } from './empresa';

const REVENUE_LABEL = {
  '': 'No indicada',
  '<100k': 'Menos de 100.000 €',
  '100k-500k': '100.000 – 500.000 €',
  '500k-2M': '500.000 – 2 M€',
  '>2M': 'Más de 2 M€',
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Día de la cita en Madrid a partir de la fecha que envía el calendario.
function madridDay(iso) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date(iso))
    .reduce((a, p) => ((a[p.type] = p.value), a), {});
  return `${parts.year}${parts.month}${parts.day}`;
}

function longDate(iso) {
  return new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(iso)
  );
}

// Invitación de calendario (.ics) para que la cita se añada con un clic.
function icsFor(d) {
  const day = madridDay(d.date);
  const [from, to] = d.slot.split(' - ').map((t) => t.replace(':', '') + '00');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const fold = (t) => t.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//XTech Consultant//Reservas//ES',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${day}-${from}-${Math.random().toString(36).slice(2)}@xtechconsultant.com`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Europe/Madrid:${day}T${from}`,
    `DTEND;TZID=Europe/Madrid:${day}T${to}`,
    `SUMMARY:${fold(`Diagnóstico XTech · ${d.company}`)}`,
    `DESCRIPTION:${fold(`Videollamada de diagnóstico con ${d.name} (${d.company}).\n\n${d.bottleneck}`)}`,
    `ORGANIZER;CN=XTech Consultant:mailto:${empresa.email}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

function transport() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) {
    const e = new Error('Faltan SMTP_USER o SMTP_PASS');
    e.code = 'NO_CONFIG';
    throw e;
  }
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465,
    auth: { user, pass },
    connectionTimeout: 10000,
    socketTimeout: 15000,
  });
}

const shell = (inner) => `<!doctype html><html><body style="margin:0;background:#f4f4f1;padding:24px;font-family:Arial,Helvetica,sans-serif;color:#121b2a">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e4e4de">
<div style="background:#121b2a;padding:20px 28px;color:#fff;font-size:18px;font-weight:bold">XTech <span style="color:#8c8bff">Consultant</span></div>
<div style="padding:28px">${inner}</div></div></body></html>`;

const row = (k, v) =>
  `<tr><td style="padding:8px 0;color:#5b6375;width:150px;vertical-align:top">${k}</td><td style="padding:8px 0;font-weight:bold">${v}</td></tr>`;

export async function sendBookingEmails(d) {
  const t = transport();
  const from = `"XTech Consultant" <${process.env.SMTP_USER}>`;
  const to = process.env.BOOKING_EMAIL_TO || empresa.email;
  const when = `${longDate(d.date)}, de ${d.slot.replace(' - ', ' a ')}`;
  const ics = { filename: 'diagnostico-xtech.ics', content: icsFor(d), contentType: 'text/calendar; charset=utf-8; method=PUBLISH' };

  // Aviso interno: es lo importante. Responder al correo contesta directamente a la persona.
  await t.sendMail({
    from,
    to,
    replyTo: `"${d.name.replace(/"/g, '')}" <${d.email}>`,
    subject: `Nueva reserva: ${d.name} (${d.company}) · ${d.dateFormatted} ${d.slot}`,
    text: [
      'Nueva llamada de diagnóstico reservada desde la web.',
      '',
      `Cuándo: ${when}`,
      `Nombre: ${d.name}`,
      `Email: ${d.email}`,
      `Empresa: ${d.company}`,
      `Facturación: ${REVENUE_LABEL[d.revenue] || d.revenue}`,
      '',
      'Dónde se atasca su equipo:',
      d.bottleneck,
    ].join('\n'),
    html: shell(`
      <p style="margin:0 0 6px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#4b4ae4;font-weight:bold">Nueva reserva</p>
      <h1 style="margin:0 0 18px;font-size:22px">${esc(when)}</h1>
      <table style="width:100%;border-collapse:collapse;font-size:15px">
        ${row('Nombre', esc(d.name))}
        ${row('Email', `<a href="mailto:${esc(d.email)}" style="color:#4b4ae4">${esc(d.email)}</a>`)}
        ${row('Empresa', esc(d.company))}
        ${row('Facturación', esc(REVENUE_LABEL[d.revenue] || d.revenue))}
      </table>
      <p style="margin:20px 0 6px;color:#5b6375">Dónde se atasca su equipo</p>
      <p style="margin:0;padding:14px 16px;background:#f4f4f1;border-radius:10px;white-space:pre-wrap;font-size:15px">${esc(d.bottleneck)}</p>
      <p style="margin:22px 0 0;font-size:13px;color:#5b6375">Responde a este correo para escribirle directamente. El archivo adjunto añade la cita a tu calendario.</p>`),
    attachments: [ics],
  });

  // Confirmación a la persona. Si falla, la reserva ya nos ha llegado: solo se registra.
  try {
    await t.sendMail({
      from,
      to: d.email,
      replyTo: empresa.email,
      subject: `Tu llamada con XTech: ${d.dateFormatted}, ${d.slot}`,
      text: [
        `Hola, ${d.name}:`,
        '',
        `Tienes reservada la videollamada de diagnóstico con XTech Consultant el ${when} (hora de España).`,
        'Antes de la llamada te enviaremos el enlace. Si necesitas cambiarla, responde a este correo.',
        '',
        'Un saludo,',
        'XTech Consultant',
        empresa.web,
      ].join('\n'),
      html: shell(`
        <h1 style="margin:0 0 14px;font-size:22px">Llamada reservada</h1>
        <p style="margin:0 0 14px;font-size:15px;line-height:1.6">Hola, ${esc(d.name)}. Tienes reservada la videollamada de diagnóstico con XTech Consultant:</p>
        <p style="margin:0 0 18px;padding:14px 16px;background:#eeeefd;border-radius:10px;font-size:16px;font-weight:bold;color:#121b2a">${esc(when)} <span style="font-weight:normal;color:#5b6375">(hora de España)</span></p>
        <p style="margin:0 0 14px;font-size:15px;line-height:1.6">Antes de la llamada te enviaremos el enlace. Si necesitas cambiarla, responde a este correo.</p>
        <p style="margin:0;font-size:15px">Un saludo,<br>XTech Consultant</p>`),
      attachments: [ics],
    });
  } catch (err) {
    console.warn('[book] No se ha podido enviar la confirmación a la persona:', err?.code || err?.name || 'desconocido');
  }
}
