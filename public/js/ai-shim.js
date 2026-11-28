/* Routes window.hkAI.complete() to the /api/ask Next route (Gemini, then Groq).
   Load this BEFORE ai.js in the page's scripts array. */
window.hkAI = window.hkAI || {};
window.hkAI.complete = async function (arg) {
  const body = typeof arg === 'string' ? { messages: [{ role: 'user', content: arg }] } : (arg || {});
  const r = await fetch('/api/ask', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error('api');
  const d = await r.json();
  return d.text || '';
};
