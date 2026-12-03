// Calendar ke busy time Apps Script se leta hai.
// Lookup fail ho to null deta hai (site band nahi hogi).
let cache = { key: '', at: 0, data: null };

async function getBusy(fromMs, toMs, fresh) {
  if (!process.env.APPS_SCRIPT_URL || !process.env.APPS_SCRIPT_SECRET) return null;

  const from = Math.floor(fromMs / 3600000) * 3600000;
  const to = Math.ceil(toMs / 3600000) * 3600000;
  const key = from + '-' + to;

  if (!fresh && cache.key === key && Date.now() - cache.at < 60000) {
    return cache.data;
  }

  try {
    const resp = await fetch(process.env.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        secret: process.env.APPS_SCRIPT_SECRET,
        action: 'busy',
        from: new Date(from).toISOString(),
        to: new Date(to).toISOString()
      }),
      redirect: 'follow'
    });

    const result = JSON.parse(await resp.text());
    if (!result.ok) throw new Error(result.error || 'busy lookup failed');

    const data = (result.busy || []).map(b => ({
      start: Date.parse(b.start),
      end: Date.parse(b.end)
    }));
    cache = { key: key, at: Date.now(), data: data };
    return data;
  } catch (err) {
    console.error('Busy lookup failed:', err.message);
    return null;
  }
}

module.exports = { getBusy };
