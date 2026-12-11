import { NextResponse } from 'next/server';
import { sendBookingEmails } from '../../../lib/booking-mail';
import { saveSlot } from '../../../lib/booking-store';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs'; // el envío por SMTP necesita Node, no Edge

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SLOTS = new Set(['09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '12:00 - 13:00', '15:00 - 16:00', '16:00 - 17:00', '17:00 - 18:00']);
const REVENUES = new Set(['', '<100k', '100k-500k', '500k-2M', '>2M']);

// Límite básico contra envíos masivos: 5 reservas por IP cada 10 minutos.
// En Vercel cada instancia lleva su propio contador, así que es una primera barrera, no una garantía.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(request) {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Demasiados intentos. Espera unos minutos o escríbenos por email.' }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Petición no válida.' }, { status: 400 });
  }

  // Campo trampa: si viene relleno es un bot. Respondemos como si todo fuera bien y no enviamos nada.
  if (clean(body.website, 200)) return NextResponse.json({ success: true });

  const data = {
    date: clean(body.date, 40),
    dateFormatted: clean(body.dateFormatted, 20),
    slot: clean(body.slot, 20),
    name: clean(body.name, 100),
    email: clean(body.email, 150),
    company: clean(body.company, 120),
    revenue: clean(body.revenue, 20),
    bottleneck: clean(body.bottleneck, 1500),
    submittedAt: new Date().toISOString(),
  };

  const date = new Date(data.date);
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const valid =
    body.privacyAccepted === true &&
    data.name &&
    EMAIL_RE.test(data.email) &&
    data.company &&
    data.bottleneck &&
    SLOTS.has(data.slot) &&
    REVENUES.has(data.revenue) &&
    !Number.isNaN(date.getTime()) &&
    date.getTime() >= startOfToday.getTime() - 24 * 60 * 60 * 1000; // margen por zonas horarias

  if (!valid) {
    return NextResponse.json({ error: 'Revisa los campos del formulario y vuelve a enviarlo.' }, { status: 400 });
  }

  // 1) Aviso a XTech (imprescindible) y confirmación a la persona (si falla, no se pierde la reserva).
  try {
    await sendBookingEmails(data);
  } catch (err) {
    console.error('[book] No se ha podido enviar el correo:', err?.code || err?.name || 'desconocido');
    return NextResponse.json(
      { error: 'No se ha podido enviar la reserva. Inténtalo otra vez o escríbenos por email.' },
      { status: err?.code === 'NO_CONFIG' ? 503 : 502 }
    );
  }

  // 2) Marcar la hora como ocupada en el calendario de la web (si Supabase está configurado).
  await saveSlot(data).catch((err) => console.warn('[book] No se ha guardado la hora en Supabase:', err?.message || err));

  return NextResponse.json({ success: true });
}
