const { confirmBooking } = require('./_confirm');

module.exports = async (req, res) => {
  const q = req.query || {};
  const key = process.env.TEST_KEY;

  if (!key || q.key !== key) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  if (!q.id) {
    return res.status(400).json({ error: 'Missing id' });
  }

  try {
    const result = await confirmBooking(q.id);
    return res.status(200).json(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: String((err && err.message) || err) });
  }
};
