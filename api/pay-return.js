const { verifyAndConfirm } = require('./_payment');

// Westpac payment ke baad customer yahan aata hai.
// Query params par bharosa nahi: server khud Westpac se verify karta hai.
module.exports = async (req, res) => {
  const q = req.query || {};
  const bookingId = String(q.booking || '').slice(0, 64);
  const back = (result) => {
    res.setHeader('Cache-Control', 'no-store');
    res.statusCode = 303;
    res.setHeader('Location', '/book-a-consultation/?booking=' + encodeURIComponent(bookingId) + '&result=' + result);
    res.end();
  };

  if (!bookingId) return back('failed');

  try {
    const r = await verifyAndConfirm(bookingId);
    if (r.confirmed) return back('paid');
    if (r.paid) return back('processing'); // paisa aa gaya, confirmation baaki
    if (r.uncertain) return back('processing'); // pakka fail nahi: customer dobara pay na kare
    return back('failed');
  } catch (err) {
    console.error('pay-return error', err);
    return back('processing');
  }
};
