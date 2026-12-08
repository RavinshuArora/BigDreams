const { neon } = require('@neondatabase/serverless');
const { PRICE_CENTS, isLive, getCheckout, getTransaction } = require('./_onlinepay');
const { confirmBooking } = require('./_confirm');

// Westpac status kai baar do shabd mein aata hai, jaise "SALE AUTHORISED".
// normalizeStatus() usse "AUTHORISED" bana deta hai, phir in lists se milate hain.
const SUCCESS_STATES = new Set([
  'APPROVED', 'AUTHORISED', 'AUTHORIZED', 'COMPLETED', 'CAPTURED',
  'SETTLEMENT_REQUESTED', 'SETTLEMENT_COMPLETED', 'SETTLED'
]);

// In states mein Westpac saaf bata raha hai ki payment nahi hui
const FAILED_STATES = new Set([
  'DECLINED', 'FAILED', 'CANCELLED', 'CANCELED', 'REJECTED',
  'VOIDED', 'VOID', 'EXPIRED', 'ERROR', 'ABORTED'
]);

function normalizeStatus(value) {
  return String(value || '').trim().toUpperCase()
    .replace(/[\s-]+/g, '_').replace(/^SALE_/, '');
}

// Amount cents (11000) ya dollars (110.00) dono mein aa sakta hai
function sameAmount(value, expectedCents) {
  const n = Number(value);
  if (!Number.isFinite(n)) return false;
  return n === expectedCents || Math.round(n * 100) === expectedCents;
}

// Westpac se payment khud verify karta hai (browser ya webhook par bharosa nahi),
// phir booking ko paid mark karke confirm karta hai.
// Return: { paid, confirmed, definiteNotPaid, status, error }
// definiteNotPaid = true tabhi, jab Westpac saaf bataye ki payment nahi hui.
async function verifyAndConfirm(bookingId) {
  const sql = neon(process.env.DATABASE_URL);

  const rows = await sql`select * from bookings where id = ${bookingId}`;
  if (!rows.length) return { paid: false, confirmed: false, error: 'Booking not found' };
  const b = rows[0];

  if (b.status === 'confirmed') return { paid: true, confirmed: true, already: true };

  // Refund ho chuki booking dobara kabhi confirm nahi hogi
  if (b.status === 'refunded') {
    return { paid: false, confirmed: false, error: 'Booking was refunded' };
  }

  // 1. Westpac se checkout aur transaction padho
  if (!b.paid_at) {
    if (!b.checkout_id) {
      return { paid: false, confirmed: false, definiteNotPaid: true, error: 'No payment started' };
    }
    const co = await getCheckout(b.checkout_id);
    if (!isLive()) console.log('OnlinePay checkout', JSON.stringify(co));

    if (String(co.merchant_reference || '') !== String(b.id)) {
      console.error('Checkout reference mismatch', b.id, co.merchant_reference);
      return { paid: false, confirmed: false, error: 'Reference mismatch' };
    }
    if (!co.transaction_id) {
      return { paid: false, confirmed: false, definiteNotPaid: true, status: co.status || 'NO_TRANSACTION' };
    }

    const tx = await getTransaction(co.transaction_id);
    if (!isLive()) console.log('OnlinePay transaction', JSON.stringify(tx));

    const rawStatus = String(tx.status || tx.transaction_status || '').toUpperCase();
    const status = normalizeStatus(rawStatus);
    const expected = b.amount_cents || PRICE_CENTS;
    const coAmount = Number(co.amount);
    const txAmount = tx.amount == null ? coAmount : Number(tx.amount);
    const currency = String(tx.currency_code || co.currency_code || 'AUD').toUpperCase();

    // Live mein bhi sirf ye safe values log hoti hain (card ya customer ka data nahi)
    console.log('OnlinePay verify', JSON.stringify({
      bookingId: b.id, status: rawStatus, expected: expected,
      coAmount: coAmount, txAmount: txAmount, currency: currency
    }));

    if (!SUCCESS_STATES.has(status)) {
      return {
        paid: false, confirmed: false,
        definiteNotPaid: FAILED_STATES.has(status),
        status: rawStatus || 'UNKNOWN'
      };
    }
    if (!sameAmount(coAmount, expected) || !sameAmount(txAmount, expected) || currency !== 'AUD') {
      console.error('Amount mismatch', { bookingId: b.id, expected, coAmount, txAmount, currency });
      return { paid: false, confirmed: false, error: 'Amount mismatch' };
    }

    // 2. Paid mark karo, hold expire na ho
    await sql`update bookings
              set paid_at = coalesce(paid_at, now()),
                  transaction_id = ${tx.id || co.transaction_id},
                  expires_at = null
              where id = ${b.id}`;

    // Hold expire ho chuka tha: slot wapas lene ki koshish
    if (b.status === 'cancelled') {
      try {
        await sql`update bookings set status = 'pending'
                  where id = ${b.id} and status = 'cancelled'`;
      } catch (err) {
        console.error('PAID BUT SLOT TAKEN - refund or rebook needed. Booking', b.id, err.message);
        return { paid: true, confirmed: false, error: 'Slot no longer available' };
      }
    }
  }

  // 3. Ek hi baar confirm ho (return page aur webhook saath aa sakte hain)
  const claim = await sql`update bookings set confirming_at = now()
                          where id = ${b.id} and status = 'pending'
                            and (confirming_at is null or confirming_at < now() - interval '2 minutes')
                          returning id`;
  if (!claim.length) {
    const again = await sql`select status from bookings where id = ${b.id}`;
    const done = again.length && again[0].status === 'confirmed';
    return { paid: true, confirmed: !!done, processing: !done };
  }

  try {
    const result = await confirmBooking(b.id);
    if (!result.ok) {
      console.error('PAID BUT CALENDAR CONFIRM FAILED. Booking', b.id, result.error);
      await sql`update bookings set confirming_at = null where id = ${b.id}`;
      return { paid: true, confirmed: false, error: result.error };
    }
    return { paid: true, confirmed: true };
  } catch (err) {
    await sql`update bookings set confirming_at = null where id = ${b.id}`;
    throw err;
  }
}

module.exports = { verifyAndConfirm };
