const { PRICE_CENTS } = require('./_onlinepay');
const { applyCoupon } = require('./_coupons');

// POST { code } -> coupon sahi hai to naya amount batata hai (sirf dikhane ke liye).
// Asli amount pay.js server par dobara calculate karta hai.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const result = applyCoupon(body.code);
  res.setHeader('Cache-Control', 'no-store');
  if (!result) {
    return res.status(200).json({ valid: false, baseCents: PRICE_CENTS, error: 'This coupon code is not valid.' });
  }
  return res.status(200).json(Object.assign({ valid: true }, result));
};
