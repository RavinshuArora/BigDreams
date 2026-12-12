const { neon } = require('@neondatabase/serverless');
const { PRICE_CENTS, isLive, createCheckout, toCountryCode } = require('./_onlinepay');
const { applyCoupon } = require('./_coupons');
const { verifyAndConfirm } = require('./_payment');

// POST { bookingId } -> Westpac checkout banata hai, { url } deta hai.
// Card details kabhi is server par nahi aati: customer Westpac ke page par pay karta hai.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const bookingId = String(body.bookingId || '').slice(0, 64);
    if (!bookingId) return res.status(400).json({ error: 'Missing booking.' });

    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`select * from bookings where id = ${bookingId}`;
    if (!rows.length) return res.status(404).json({ error: 'Booking not found.' });
    const b = rows[0];

    if (b.status === 'confirmed' || b.paid_at) {
      return res.status(409).json({ error: 'This booking is already paid.' });
    }
    if (b.status !== 'pending' || !b.expires_at ||
        new Date(b.expires_at).getTime() < Date.now() + 60000) {
      return res.status(410).json({ error: 'Your time slot hold has expired. Please choose a time again.' });
    }

    // Amount server par hi decide hota hai (coupon bhi yahin check hota hai)
    let amount = PRICE_CENTS;
    let couponCode = null;
    if (body.coupon) {
      const c = applyCoupon(body.coupon);
      if (!c) return res.status(400).json({ error: 'This coupon code is not valid.' });
      amount = c.amountCents;
      couponCode = c.code;
    }

    // 100% coupon: Westpac ki zaroorat nahi, seedha confirm
    if (amount === 0) {
      await sql`update bookings
                set paid_at = now(), amount_cents = 0, coupon_code = ${couponCode},
                    transaction_id = 'COUPON', expires_at = null
                where id = ${b.id} and status = 'pending'`;
      const r = await verifyAndConfirm(b.id);
      console.log('Free booking with coupon', couponCode, b.id, JSON.stringify(r));
      return res.status(200).json({ ok: true, free: true, result: r.confirmed ? 'paid' : 'processing' });
    }

    const d = b.details || {};
    const site = (process.env.SITE_URL || 'https://www.bigdreamvisa.com.au').replace(/\/$/, '');
    const id = encodeURIComponent(String(b.id));

    // Westpac ki length limits ke hisaab se kaato
    const cut = (v, n) => String(v || '').trim().slice(0, n);
    const billing = {
      first_name: cut(d.firstName, 22),
      last_name: cut(d.lastName, 22),
      address_1: cut(d.addressLine1 || d.city, 40),
      city: cut(d.city, 28),
      state: cut(d.state, 35),
      postal_code: cut(d.postcode, 10),
      country_code: toCountryCode(d.country)
    };
    if (d.addressLine2) billing.address_2 = cut(d.addressLine2, 40);
    Object.keys(billing).forEach(k => { if (!billing[k]) delete billing[k]; });

    const payload = {
      entity_id: process.env.ONLINEPAY_ENTITY_ID,
      currency_code: 'AUD',
      amount: amount,
      merchant_reference: String(b.id),
      sales_description: 'Big Dream Visa consultation',
      interaction_type: 'HPP',
      return_url: site + '/api/pay-return/?booking=' + id,
      shop_url: site + '/book-a-consultation/?booking=' + id + '&result=cancelled',
      redirect_method: 'HEADER_REDIRECT',
      customer_details: {
        entity_id: process.env.ONLINEPAY_ENTITY_ID,
        email_address: b.email,
        billing: billing
      },
      configurations: {
        card: {
          mode: '3DS_PAYMENT',
          shopper_interaction: 'ECOMMERCE',
          payment_contract_id: process.env.ONLINEPAY_PPC_ID,
          capture_now: true,
          dynamic_descriptor: 'BIG DREAM VISA',
          threed_secure: {
            enabled: true,
            threeds_contract_id: process.env.ONLINEPAY_3DS_ID,
            transaction_mode: 'S',
            total_items: '01'   // Westpac ko 2-digit text chahiye
          }
        }
      }
    };

    const co = await createCheckout(payload);
    if (!co.id || !co.url) throw new Error('Checkout response missing id or url');

    // Checkout 15 min mein expire hota hai, isliye hold 20 min tak badhao
    await sql`update bookings
              set checkout_id = ${co.id}, amount_cents = ${amount}, coupon_code = ${couponCode},
                  expires_at = now() + interval '20 minutes'
              where id = ${b.id} and status = 'pending'`;

    return res.status(200).json({ ok: true, url: co.url });
  } catch (err) {
    console.error('PAY ERROR:', (err && err.message) || err);
    // Test mode mein, ya ONLINEPAY_DEBUG=1 ho to, asli wajah browser alert mein dikhegi
    const showDetail = !isLive() || process.env.ONLINEPAY_DEBUG === '1';
    const detail = showDetail && err && err.message ? ' [' + err.message + ']' : '';
    return res.status(500).json({ error: 'Could not start payment' + detail });
  }
};
