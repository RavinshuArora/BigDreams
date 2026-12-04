const { neon } = require('@neondatabase/serverless');
const { verifyAndConfirm } = require('./_payment');

// Westpac notification (backup, agar customer tab band kar de).
// Webhook signed nahi hota, isliye ise sirf "check karo" signal maante hain:
// verifyAndConfirm khud Westpac API se payment verify karta hai.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.ONLINEPAY_WEBHOOK_KEY;
  if (key && (req.query || {}).key !== key) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const content = body.content || {};
    const sql = neon(process.env.DATABASE_URL);

    let bookingId = null;
    const ref = content.merchant_reference;
    if (ref) {
      const r = await sql`select id from bookings where id::text = ${String(ref)}`;
      if (r.length) bookingId = r[0].id;
    }
    if (!bookingId) {
      const ids = [body.recordId, body.eventId, body.itemId, content.checkout_id, content.id]
        .filter(Boolean).map(String);
      for (const cid of ids) {
        const r = await sql`select id from bookings where checkout_id = ${cid}`;
        if (r.length) { bookingId = r[0].id; break; }
      }
    }

    if (!bookingId) {
      console.log('Webhook: no matching booking', body.eventType, body.recordId);
      return res.status(200).json({ ok: true, ignored: true });
    }

    const result = await verifyAndConfirm(bookingId);
    console.log('Webhook', body.eventType, bookingId, JSON.stringify(result));
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Webhook error', err);
    return res.status(500).json({ error: 'Webhook failed' });
  }
};
