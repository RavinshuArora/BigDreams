const { neon } = require('@neondatabase/serverless');

// Booking ko confirm karta hai: Apps Script ko call karke calendar event
// aur emails banwata hai, phir Neon mein status 'confirmed' karta hai.
async function confirmBooking(bookingId) {
  const sql = neon(process.env.DATABASE_URL);

  const rows = await sql`select * from bookings where id = ${bookingId}`;
  if (!rows.length) return { ok: false, error: 'Booking not found' };

  const b = rows[0];
  if (b.status === 'confirmed') {
    return { ok: true, already: true, meetLink: b.meet_link };
  }
  if (b.status !== 'pending') {
    return { ok: false, error: 'Booking is ' + b.status };
  }

  const d = b.details || {};
  const nameParts = String(b.name || '').split(' ');

  const payload = {
    secret: process.env.APPS_SCRIPT_SECRET,
    bookingId: b.id,
    start: new Date(b.start_time).toISOString(),
    type: b.consultation_type,
    customerTimezone: d.customerTimezone || 'Australia/Perth',
    customer: {
      firstName: d.firstName || nameParts[0] || '',
      lastName: d.lastName || nameParts.slice(1).join(' '),
      email: b.email,
      phone: b.phone,
      visaType: b.visa_type
    },
    details: d,
    // Email mein dikhane ke liye (Apps Script mein use karo)
    amountPaid: b.amount_cents == null ? 'A$101.00' : 'A$' + (b.amount_cents / 100).toFixed(2),
    couponCode: b.coupon_code || ''
  };

  const resp = await fetch(process.env.APPS_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow'
  });

  const text = await resp.text();
  let result;
  try {
    result = JSON.parse(text);
  } catch (e) {
    return { ok: false, error: 'Calendar service returned an unexpected response' };
  }
  if (!result.ok) {
    return { ok: false, error: result.error || 'Calendar service error' };
  }

  await sql`update bookings
            set status = 'confirmed',
                calendar_event_id = ${result.eventId || null},
                meet_link = ${result.meetLink || null},
                expires_at = null
            where id = ${bookingId}`;

  return { ok: true, meetLink: result.meetLink || '', emailErrors: result.emailErrors || [] };
}

module.exports = { confirmBooking };
