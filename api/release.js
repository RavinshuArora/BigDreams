const { neon } = require('@neondatabase/serverless');
const { checkHoldToken } = require('./_hold');
const { verifyAndConfirm } = require('./_payment');

// POST { bookingId, holdToken }
// Customer payment ke bina wapas gaya: uska slot free karo.
// Slot SIRF tab free hota hai jab Westpac saaf bataye ki payment nahi hui.
// Error ya "pakka nahi" ki halat mein slot nahi chhodte (hold 20 minute mein khud expire hota hai).
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const bookingId = String(body.bookingId || '').slice(0, 64);
    if (!bookingId || !checkHoldToken(bookingId, body.holdToken)) {
      return res.status(403).json({ error: 'Not allowed' });
    }

    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`select status, paid_at, checkout_id from bookings where id = ${bookingId}`;
    if (!rows.length || rows[0].status !== 'pending' || rows[0].paid_at) {
      return res.status(200).json({ ok: true, released: false });
    }

    // Payment page khula tha: pehle Westpac se pakka karo
    if (rows[0].checkout_id) {
      let r;
      try {
        r = await verifyAndConfirm(bookingId);
      } catch (err) {
        console.error('release: payment check failed, keeping the hold', bookingId, err.message);
        return res.status(200).json({ ok: true, released: false, unsure: true });
      }

      if (r.paid) return res.status(200).json({ ok: true, released: false, paid: true });

      if (!r.definiteNotPaid) {
        console.error('release: not sure about payment, keeping the hold', bookingId, r.status || r.error || '');
        return res.status(200).json({ ok: true, released: false, unsure: true });
      }
    }

    await sql`update bookings set status = 'cancelled'
              where id = ${bookingId} and status = 'pending' and paid_at is null`;
    console.log('release: slot freed for booking', bookingId);
    return res.status(200).json({ ok: true, released: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Could not release' });
  }
};
