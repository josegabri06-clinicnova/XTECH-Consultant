// Guarda la hora reservada en Supabase (tabla xtech_booked_slots) para que el calendario de la
// web la muestre como ocupada. Antes lo hacía n8n.
// Necesita SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY (solo en el servidor, nunca en el navegador).
// Si no están, la reserva se envía igual por correo y solo se omite este paso.

export async function saveSlot(d) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  const res = await fetch(`${url}/rest/v1/xtech_booked_slots`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ booking_date: d.date, booking_slot: d.slot }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Supabase respondió ${res.status}`);
}
