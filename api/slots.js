const { neon } = require('@neondatabase/serverless');
const { getBusy } = require('./_busy');

// ---- Settings (yahan se hours badal sakte ho) ----
const OFFSET_HOURS = 8;       // Perth = UTC+8, daylight saving nahi hota
const OPEN_HOUR = 11;         // 11:00 AM
const CLOSE_HOUR = 17;        // 5:00 PM
const SLOT_MIN = 30;          // slot ki length (minutes)
const DAYS_AHEAD = 21;        // kitne din aage tak dikhana hai
const MIN_NOTICE_HOURS = 12;  // kam se kam itne ghante pehle booking
// ---------------------------------------------------

function label(hour, min) {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const ampm = hour < 12 ? 'AM' : 'PM';
  return h12 + ':' + String(min).padStart(2, '0') + ' ' + ampm;
}

module.exports = async (req, res) => {
  try {
    const sql = neon(process.env.DATABASE_URL);

    await sql`update bookings set status = 'cancelled'
              where status = 'pending' and expires_at < now()`;

    const taken = await sql`select start_time from bookings
                            where status in ('pending', 'confirmed')`;
    const takenSet = new Set(taken.map(r => new Date(r.start_time).toISOString()));

    const now = Date.now();
    const earliest = now + MIN_NOTICE_HOURS * 3600 * 1000;

    // Calendar ka busy time (fail ho to khali list, slots phir bhi dikhte hain)
    const busy = (await getBusy(now, now + (DAYS_AHEAD + 2) * 86400000)) || [];

    const perthNow = new Date(now + OFFSET_HOURS * 3600 * 1000);
    const y = perthNow.getUTCFullYear();
    const m = perthNow.getUTCMonth();
    const d = perthNow.getUTCDate();

    const days = [];
    for (let i = 0; i <= DAYS_AHEAD; i++) {
      const dayStart = Date.UTC(y, m, d + i);
      const dayObj = new Date(dayStart);
      const dow = dayObj.getUTCDay();
      if (dow === 0 || dow === 6) continue;

      const slots = [];
      for (let t = OPEN_HOUR * 60; t + SLOT_MIN <= CLOSE_HOUR * 60; t += SLOT_MIN) {
        const startMs = dayStart + t * 60000 - OFFSET_HOURS * 3600000;
        const endMs = startMs + SLOT_MIN * 60000;
        const iso = new Date(startMs).toISOString();
        if (startMs < earliest) continue;
        if (takenSet.has(iso)) continue;
        if (busy.some(b => startMs < b.end && endMs > b.start)) continue;
        slots.push({ start: iso, label: label(Math.floor(t / 60), t % 60) });
      }
      if (slots.length) {
        days.push({ date: dayObj.toISOString().slice(0, 10), slots });
      }
    }

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ timezone: 'Australia/Perth', slotMinutes: SLOT_MIN, days });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load slots' });
  }
};
