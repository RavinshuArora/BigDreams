const { PRICE_CENTS } = require('./_onlinepay');

// Coupons Vercel variable COUPONS se aate hain, comma se alag:
//   COUPONS = WELCOME10=10%, SAVE20=20, FREECONSULT=100%
//   "10%" = 10 percent off,  "20" = A$20 off
// Code case-insensitive hai. Coupon band karna ho to list se hata ke redeploy karo.
function parseCoupons() {
  const map = {};
  String(process.env.COUPONS || '').split(',').forEach(part => {
    const [rawCode, rawValue] = part.split('=');
    const code = String(rawCode || '').trim().toUpperCase();
    const value = String(rawValue || '').trim();
    if (!code || !value) return;
    if (value.endsWith('%')) {
      const pct = parseFloat(value);
      if (pct > 0 && pct <= 100) map[code] = { percent: pct };
    } else {
      const dollars = parseFloat(value.replace('$', ''));
      if (dollars > 0) map[code] = { cents: Math.round(dollars * 100) };
    }
  });
  return map;
}

// Return: null (galat code) ya { code, baseCents, discountCents, amountCents }
function applyCoupon(code) {
  const clean = String(code || '').trim().toUpperCase().slice(0, 40);
  if (!clean) return null;
  const c = parseCoupons()[clean];
  if (!c) return null;

  const base = PRICE_CENTS;
  let discount = c.percent ? Math.round(base * c.percent / 100) : c.cents;
  discount = Math.min(discount, base);
  let amount = base - discount;
  // Westpac A$1 se kam charge nahi karta: ya to free (0) ya kam se kam A$1
  if (amount > 0 && amount < 100) { amount = 100; discount = base - amount; }

  return { code: clean, baseCents: base, discountCents: discount, amountCents: amount };
}

module.exports = { applyCoupon };
