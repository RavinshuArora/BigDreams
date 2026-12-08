const { verifyAndConfirm } = require('./_payment');

// Westpac payment ke baad customer yahan aata hai.
// Query params par bharosa nahi: server khud Westpac se verify karta hai.
// result=failed tabhi jab Westpac saaf bataye ki payment nahi hui.
module.exports = async (req, res) => {
  const q = req.query || {};
  const bookingId = String(q.booking || '').slice(0, 64);
  const back = (result) => {
    res.setHeader('Cache-Control', 'no-store');
    res.statusCode = 303;
    res.setHeader('Location', '/test-booking/?booking=' + encodeURIComponent(bookingId) + '&result=' + result);
    res.end();
  };

  if (!bookingId) return back('failed');

  try {
    const r = await verifyAndConfirm(bookingId);
    console.log('pay-return', bookingId, JSON.stringify({
      paid: r.paid, confirmed: r.confirmed, definiteNotPaid: !!r.definiteNotPaid,
      status: r.status || null, error: r.error || null
    }));

    if (r.confirmed) return back('paid');
    if (r.paid) return back('processing'); // paisa aa gaya, confirmation baaki
    if (r.definiteNotPaid) return back('failed');
    return back('processing'); // pakka nahi: webhook baad mein confirm kar dega
  } catch (err) {
    console.error('pay-return error', err);
    return back('processing');
  }
};
