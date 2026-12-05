const { neon } = require('@neondatabase/serverless');
const { getBusy } = require('./_busy');
const { holdToken } = require('./_hold');

// slots.js wali settings, dono jagah same rakhna
const OFFSET_HOURS = 8;        // Perth = UTC+8
const OPEN_HOUR = 11;
const CLOSE_HOUR = 17;
const SLOT_MIN = 30;
const DAYS_AHEAD = 21;
const MIN_NOTICE_HOURS = 12;

const HOLD_MINUTES = 20;       // payment ke liye slot kitni der hold rahe
const MAX_PENDING_PER_EMAIL = 3;

function clean(value, max) {
  return String(value == null ? '' : value).trim().slice(0, max);
}

function isValidSlot(startMs) {
  if (!Number.isFinite(startMs) || startMs % 60000 !== 0) return false;

  const now = Date.now();
  if (startMs < now + MIN_NOTICE_HOURS * 3600000) return false;
  if (startMs > now + (DAYS_AHEAD + 1) * 86400000) return false;

  const perth = new Date(startMs + OFFSET_HOURS * 3600000);
  const dow = perth.getUTCDay();
  if (dow === 0 || dow === 6) return false;

  const mins = perth.getUTCHours() * 60 + perth.getUTCMinutes();
  if (mins % SLOT_MIN !== 0) return false;
  if (mins < OPEN_HOUR * 60 || mins + SLOT_MIN > CLOSE_HOUR * 60) return false;

  return true;
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const c = body.customer || {};

    const startMs = Date.parse(body.start);
    if (!isValidSlot(startMs)) {
      return res.status(400).json({ error: 'That time is not available.' });
    }

    const firstName = clean(c.firstName, 80);
    const lastName = clean(c.lastName, 80);
    const email = clean(c.email, 200).toLowerCase();
    const phone = clean(c.phone, 40);

    if (!firstName || !lastName) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email.' });
    }
    if (!phone) {
      return res.status(400).json({ error: 'Please enter your phone number.' });
    }
    if (c.consumerGuide !== true) {
      return res.status(400).json({ error: 'Please read and accept the Consumer Guide.' });
    }

    const type = body.consultationType === 'inperson' ? 'inperson' : 'online';
    const startIso = new Date(startMs).toISOString();
    const endIso = new Date(startMs + SLOT_MIN * 60000).toISOString();

    const details = {
      firstName: firstName,
      lastName: lastName,
      addressLine1: clean(c.addressLine1, 200),
      addressLine2: clean(c.addressLine2, 200),
      city: clean(c.city, 100),
      state: clean(c.state, 100),
      country: clean(c.country, 100),
      postcode: clean(c.postcode, 20),
      hearAboutUs: clean(c.hearAboutUs, 100),
      message: clean(c.message, 2000),
      customerTimezone: clean(body.timezone, 60),
      consumerGuideAccepted: c.consumerGuide === true,
      consumerGuideAcceptedAt: c.consumerGuide === true ? new Date().toISOString() : null
    };

    const sql = neon(process.env.DATABASE_URL);

    // Purane expire hue holds free karo
    await sql`update bookings set status = 'cancelled'
              where status = 'pending' and expires_at < now()`;

    // Ek email se bahut saare holds nahi
    const pending = await sql`select count(*)::int as n from bookings
                              where status = 'pending' and email = ${email}`;
    if (pending[0].n >= MAX_PENDING_PER_EMAIL) {
      return res.status(429).json({ error: 'Too many pending bookings. Please try again in a few minutes.' });
    }

        // Booking se thik pehle calendar dobara check
    const endMsCheck = startMs + SLOT_MIN * 60000;
    const busyNow = await getBusy(startMs, endMsCheck, true);
    if (busyNow && busyNow.some(b => startMs < b.end && endMsCheck > b.start)) {
      return res.status(409).json({ error: 'That time has just been taken.' });
    }
    
    const rows = await sql`
      insert into bookings
        (start_time, end_time, name, email, phone, visa_type, status,
         expires_at, consultation_type, details)
      values
        (${startIso}, ${endIso}, ${firstName + ' ' + lastName}, ${email}, ${phone},
         ${clean(c.visaType, 200)}, 'pending',
         now() + (${HOLD_MINUTES} * interval '1 minute'),
         ${type}, ${JSON.stringify(details)}::jsonb)
      returning id`;

    return res.status(200).json({ ok: true, bookingId: rows[0].id, holdToken: holdToken(rows[0].id) });

  } catch (err) {
    // Unique index: slot pehle se kisi ne le liya
    if (err && (err.code === '23505' || /duplicate key/i.test(err.message || ''))) {
      return res.status(409).json({ error: 'That time has just been taken.' });
    }
    console.error(err);
    return res.status(500).json({ error: 'Could not create booking.' });
  }
};
