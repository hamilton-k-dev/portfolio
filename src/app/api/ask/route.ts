// Live AI endpoint for the "Ask Hamilton AI" chatbot (public/js/ai.js via ai-shim.js).
// Gemini answers first; if — and only if — it reports a quota or rate-limit
// error, the same request goes to Groq. Any other failure (bad key, unknown
// model) is returned as-is, so a misconfiguration is never hidden behind the
// fallback. Both providers are used on their free tiers.
type ChatMessage = { role: string; content: string };
type Provider = 'gemini' | 'groq';

const GEMINI_MODEL = process.env.GEMINI_MODEL ?? 'gemini-3.6-flash';
const GROQ_MODEL = process.env.GROQ_MODEL ?? 'openai/gpt-oss-120b';
const MAX_OUTPUT_TOKENS = 600;

class ProviderError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

const isQuotaError = (e: unknown) =>
  e instanceof ProviderError &&
  (e.status === 429 || /RESOURCE_EXHAUSTED|quota|rate.?limit|too many requests/i.test(e.message));

// Gemini renamed the reasoning switch: `thinkingBudget` up to 2.x, rejected
// from 3.5 on, where `thinkingLevel` replaces it. Reasoning is billed and adds
// nothing to short grounded answers, so it is kept to the minimum.
function thinkingConfig(model: string) {
  const major = Number(/gemini-(\d+)/.exec(model)?.[1]);
  return Number.isFinite(major) && major <= 2 ? { thinkingBudget: 0 } : { thinkingLevel: 'MINIMAL' };
}

async function askGemini(messages: ChatMessage[]): Promise<string> {
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': process.env.GEMINI_API_KEY! },
      body: JSON.stringify({
        contents: messages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        generationConfig: { maxOutputTokens: MAX_OUTPUT_TOKENS, thinkingConfig: thinkingConfig(GEMINI_MODEL) },
      }),
    },
  );
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new ProviderError(r.status, data?.error?.status ?? data?.error?.message ?? `gemini ${r.status}`);
  return (data?.candidates?.[0]?.content?.parts ?? [])
    .map((p: { text?: string }) => p.text ?? '')
    .join('');
}

async function askGroq(messages: ChatMessage[]): Promise<string> {
  const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: messages.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.content })),
      max_tokens: MAX_OUTPUT_TOKENS,
      ...(GROQ_MODEL.includes('gpt-oss') ? { reasoning_effort: 'low' } : {}),
    }),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new ProviderError(r.status, data?.error?.message ?? `groq ${r.status}`);
  return data?.choices?.[0]?.message?.content ?? '';
}

const ASK: Record<Provider, (m: ChatMessage[]) => Promise<string>> = { gemini: askGemini, groq: askGroq };

export async function POST(req: Request) {
  const providers = ([
    process.env.GEMINI_API_KEY && 'gemini',
    process.env.GROQ_API_KEY && 'groq',
  ].filter(Boolean) as Provider[]);
  if (!providers.length) {
    return Response.json({
      text: 'The AI assistant is not configured yet. Add GEMINI_API_KEY and/or GROQ_API_KEY to enable live answers.',
    });
  }

  const body = (await req.json().catch(() => ({}))) as { messages?: ChatMessage[] };
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m) => m && typeof m.content === 'string' && m.content.trim())
    .slice(-12);
  if (!messages.length) return Response.json({ text: '' });

  for (const [i, provider] of providers.entries()) {
    try {
      const text = await ASK[provider](messages);
      return Response.json({ text, provider });
    } catch (error) {
      const canFallback = isQuotaError(error) && i < providers.length - 1;
      if (canFallback) continue;
      console.error(`[ask] ${provider} failed:`, error instanceof Error ? error.message : error);
      return new Response('upstream error', { status: 502 });
    }
  }
  return new Response('upstream error', { status: 502 });
}
