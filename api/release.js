const { neon } = require('@neondatabase/serverless');
const { checkHoldToken } = require('./_hold');
const { verifyAndConfirm } = require('./_payment');

// POST { bookingId, holdToken }
// Customer payment ke bina wapas gaya: uska slot turant free karo.
// Pehle Westpac se check karte hain ki payment sach mein nahi hui.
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

    // Payment page khula tha: confirm karo ki paisa nahi aaya
    if (rows[0].checkout_id) {
      try {
        const r = await verifyAndConfirm(bookingId);
        if (r.paid) return res.status(200).json({ ok: true, released: false, paid: true });
      } catch (err) {
        // Check fail hua to bhi slot chhod do. Agar baad mein payment aayi,
        // to pay-return / webhook booking ko wapas le lete hain.
        console.error('release: payment check failed, releasing anyway', bookingId, err.message);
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
