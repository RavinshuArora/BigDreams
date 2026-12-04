// Westpac OnlinePay (Verifone) API helper.
// Saari secret values sirf Vercel environment variables se aati hain.
const BASES = {
  test: 'https://cst.test-gsc.vfims.com',
  live: 'https://au.gsc.verifone.cloud'
};

// Price sirf server par decide hota hai. Default A$101.00 (10100 cents).
// Testing ke liye Vercel mein ONLINEPAY_AMOUNT_CENTS = 100 (A$1) rakh sakte ho.
// 0 mat rakhna: Westpac 0 ko payment nahi, sirf card check maanta hai.
const envAmount = parseInt(process.env.ONLINEPAY_AMOUNT_CENTS, 10);
const PRICE_CENTS = Number.isInteger(envAmount) && envAmount >= 100 ? envAmount : 10100;

function isLive() {
  return process.env.ONLINEPAY_ENV === 'live';
}

function baseUrl() {
  return isLive() ? BASES.live : BASES.test;
}

function authHeader() {
  const uid = process.env.ONLINEPAY_USER_UID;
  const key = process.env.ONLINEPAY_API_KEY;
  if (!uid || !key) throw new Error('OnlinePay credentials are not set');
  return 'Basic ' + Buffer.from(uid + ':' + key).toString('base64');
}

async function call(method, path, body) {
  const resp = await fetch(baseUrl() + path, {
    method: method,
    headers: {
      Authorization: authHeader(),
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const text = await resp.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = null; }

  if (!resp.ok) {
    let msg = (data && (data.message || data.error)) || text.slice(0, 300);
    if (typeof msg !== 'string') msg = JSON.stringify(msg);
    // Westpac "details" mein batata hai kaunsa field galat hai
    if (data && data.details) {
      msg = msg.split('. Examine')[0] + ' | DETAILS: ' + JSON.stringify(data.details).slice(0, 800);
    }
    const err = new Error('OnlinePay ' + method + ' ' + path + ' failed (' + resp.status + '): ' + msg);
    err.status = resp.status;
    throw err;
  }
  return data || {};
}

function createCheckout(payload) {
  return call('POST', '/oidc/checkout-service/v2/checkout', payload);
}

function getCheckout(id) {
  return call('GET', '/oidc/checkout-service/v2/checkout/' + encodeURIComponent(id));
}

function getTransaction(id) {
  return call('GET', '/oidc/api/v2/transaction/' + encodeURIComponent(id));
}

// Customer country text ("Australia", "india", "UK") ko 2-letter code mein badalta hai.
// 3D Secure ko ISO code chahiye. Na mile to 'AU'.
const ALIASES = {
  'uk': 'GB', 'united kingdom': 'GB', 'england': 'GB', 'great britain': 'GB',
  'usa': 'US', 'us': 'US', 'america': 'US', 'united states of america': 'US',
  'uae': 'AE', 'south korea': 'KR', 'korea': 'KR', 'vietnam': 'VN', 'russia': 'RU'
};
let countryMap = null;

function toCountryCode(value) {
  const v = String(value || '').trim().toLowerCase();
  if (!v) return 'AU';
  if (ALIASES[v]) return ALIASES[v];
  if (/^[a-z]{2}$/.test(v)) return v.toUpperCase();

  if (!countryMap) {
    countryMap = {};
    try {
      const names = new Intl.DisplayNames(['en'], { type: 'region' });
      const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (const a of A) for (const b of A) {
        const code = a + b;
        const name = names.of(code);
        if (name && name !== code) countryMap[name.toLowerCase()] = code;
      }
    } catch (e) { /* Intl na ho to sirf aliases */ }
  }
  return countryMap[v] || 'AU';
}

module.exports = {
  PRICE_CENTS, isLive, createCheckout, getCheckout, getTransaction, toCountryCode
};
