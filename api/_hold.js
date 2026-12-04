const crypto = require('crypto');

// Har booking ke liye ek secret token: sirf jisne slot hold kiya,
// wahi use release kar sakta hai (booking id guess karke koi aur nahi).
function holdToken(bookingId) {
  const key = process.env.HOLD_SECRET || process.env.DATABASE_URL || '';
  return crypto.createHmac('sha256', key).update('hold:' + String(bookingId)).digest('hex').slice(0, 40);
}

function checkHoldToken(bookingId, token) {
  const expected = Buffer.from(holdToken(bookingId));
  const given = Buffer.from(String(token || ''));
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}

module.exports = { holdToken, checkHoldToken };
