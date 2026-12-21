import { z } from 'zod';

export class AiNotConfigured extends Error { constructor() { super('AI is not configured on this server. Set GEMINI_API_KEY.'); } }
export class AiFailure extends Error {}

type Schema = Record<string, unknown>;
const MODEL = () => process.env.GEMINI_MODEL || 'gemini-2.5-flash';

/** Calls Gemini with a JSON response schema, validates the result with zod, retries once on malformed output. */
export async function generateStructured<T>(opts: { system: string; prompt: string; schema: Schema; parser: z.ZodType<T>; temperature?: number }): Promise<T> {
  const key = process.env.GEMINI_API_KEY; if (!key) throw new AiNotConfigured();
  const url = `${process.env.GEMINI_API_BASE || 'https://generativelanguage.googleapis.com'}/v1beta/models/${MODEL()}:generateContent`;
  let lastErr = 'unknown';
  for (let attempt = 0; attempt < 2; attempt++) {
    const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 110_000);
    try {
      const res = await fetch(url, {
        method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: opts.system }] },
          contents: [{ role: 'user', parts: [{ text: opts.prompt }] }],
          generationConfig: { temperature: opts.temperature ?? 0.1, responseMimeType: 'application/json', responseSchema: opts.schema },
        }),
      });
      if (!res.ok) {
        const t = await res.text().catch(() => ''); lastErr = `Gemini ${res.status}: ${t.slice(0, 200)}`;
        if (res.status === 429 || res.status >= 500) { await new Promise((r) => setTimeout(r, 800 * (attempt + 1))); continue; }
        throw new AiFailure(lastErr);
      }
      const data: any = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? '').join('') ?? '';
      if (!text) { lastErr = data?.promptFeedback?.blockReason ? `Blocked: ${data.promptFeedback.blockReason}` : 'Empty model response'; continue; }
      const parsed = opts.parser.safeParse(JSON.parse(text));
      if (parsed.success) return parsed.data;
      lastErr = 'Model output failed validation';
    } catch (e: any) {
      if (e instanceof AiFailure) throw e;
      lastErr = e?.name === 'AbortError' ? 'The model timed out' : e?.message || 'Request failed';
    } finally { clearTimeout(timer); }
  }
  throw new AiFailure(lastErr);
}

export const S = {
  str: (description?: string) => ({ type: 'STRING', ...(description ? { description } : {}) }),
  bool: () => ({ type: 'BOOLEAN' }),
  arr: (items: Schema) => ({ type: 'ARRAY', items }),
  obj: (properties: Record<string, Schema>, required = Object.keys(properties)) => ({ type: 'OBJECT', properties, required }),
};
