// triggerTest.js
// Usage: node triggerTest.js https://your-backend.onrender.com YOUR_TEST_SECRET
const fetch = global.fetch || require('node-fetch');
const argv = process.argv.slice(2);
const server = argv[0] || process.env.SERVER;
const secret = argv[1] || process.env.TEST_SECRET;
if (!server || !secret) {
  console.error('Usage: node triggerTest.js <server-url> <TEST_SECRET>');
  process.exit(1);
}

(async () => {
  console.log('Triggering remote load test on', server);
  try {
    const res = await fetch(`${server}/admin/run-test`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ concurrent: 500, stock: 10, secret }),
    });
    const ctype = res.headers.get('content-type') || '';
    let body;
    if (ctype.includes('application/json')) {
      try { body = await res.json(); }
      catch (e) { body = await res.text().catch(() => null); }
    } else {
      body = await res.text().catch(() => null);
    }
    console.log('Response status:', res.status);
    console.log('Response body:', body);
  } catch (e) {
    console.error('Request failed:', e && e.message ? e.message : e);
  }
})();
