const crypto = require('crypto');
const { neon } = require('@neondatabase/serverless');

// Google Apps Script yahan batata hai jab office Calendar mein booking ka
// event MOVE (reschedule) ya DELETE (cancel) karta hai. Isse Neon update hota hai,
// aur website par purana slot apne aap free ho jata hai.
// POST { secret, action: 'rescheduled' | 'cancelled', bookingId, start }
// secret = Vercel ka APPS_SCRIPT_SECRET (Apps Script ki SECRET property jaisa hi).
const SLOT_MIN = 30;

function sameSecret(a, b) {
  const x = Buffer.from(String(a || ''));
  const y = Buffer.from(String(b || ''));
  return x.length > 0 && x.length === y.length && crypto.timingSafeEqual(x, y);
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
  } catch (e) {
    return res.status(400).json({ ok: false, error: 'Bad JSON' });
  }

  if (!sameSecret(body.secret, process.env.APPS_SCRIPT_SECRET)) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  const bookingId = String(body.bookingId || '').slice(0, 64);
  if (!bookingId) return res.status(400).json({ ok: false, error: 'Missing bookingId' });

  const sql = neon(process.env.DATABASE_URL);

  try {
    if (body.action === 'cancelled') {
      const rows = await sql`update bookings
                             set status = 'cancelled', expires_at = null
                             where id::text = ${bookingId} and status in ('confirmed', 'pending')
                             returning id`;
      console.log('calendar-sync cancelled', bookingId, rows.length ? 'updated' : 'not found');
      return res.status(200).json({ ok: true, updated: rows.length });
    }

    if (body.action === 'rescheduled') {
      const startMs = Date.parse(body.start);
      if (!Number.isFinite(startMs)) return res.status(400).json({ ok: false, error: 'Bad start' });
      const startIso = new Date(startMs).toISOString();
      const endIso = new Date(startMs + SLOT_MIN * 60000).toISOString();

      try {
        const rows = await sql`update bookings
                               set start_time = ${startIso}, end_time = ${endIso}
                               where id::text = ${bookingId} and status = 'confirmed'
                               returning id`;
        console.log('calendar-sync rescheduled', bookingId, startIso, rows.length ? 'updated' : 'not found');
        return res.status(200).json({ ok: true, updated: rows.length });
      } catch (err) {
        // Nayi time par website ki koi aur booking pehle se hai
        if (err && (err.code === '23505' || /duplicate key/i.test(err.message || ''))) {
          console.error('calendar-sync: new time already has another booking. Not updated.', bookingId, startIso);
          return res.status(200).json({ ok: true, updated: 0, conflict: true });
        }
        throw err;
      }
    }

    return res.status(400).json({ ok: false, error: 'Unknown action' });
  } catch (err) {
    console.error('calendar-sync error', bookingId, err);
    return res.status(500).json({ ok: false, error: 'Sync failed' });
  }
};
