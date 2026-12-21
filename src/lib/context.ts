// Deterministic context builder: includes whole documents when they fit, otherwise selects the best-matching chunks.
export interface Doc { id: string; name: string; text_content: string }
export interface Packed { prompt: string; index: Map<string, Doc>; truncated: boolean }

const STOP = new Set('the a an and or of to in on for with is are was were be by as at from that this it its what which who how when where why do does did not any all can will'.split(' '));
const tok = (s: string) => s.toLowerCase().match(/[a-z0-9$%.]{2,}/g)?.filter((w) => !STOP.has(w)) ?? [];

export function buildContext(docs: Doc[], question: string, budget = 380_000): Packed {
  const index = new Map(docs.map((d) => [d.id, d]));
  const total = docs.reduce((n, d) => n + d.text_content.length, 0);
  const label = (d: Doc) => `<document id="${d.id}" name="${d.name.replace(/"/g, "'")}">`;
  if (total <= budget) return { prompt: docs.map((d) => `${label(d)}\n${d.text_content}\n</document>`).join('\n\n'), index, truncated: false };

  const q = new Set(tok(question)); const CH = 3000;
  const chunks: { d: Doc; i: number; text: string; score: number }[] = [];
  for (const d of docs) for (let i = 0, n = 0; i < d.text_content.length; i += CH, n++) {
    const text = d.text_content.slice(i, i + CH); const w = tok(text); let score = 0;
    for (const t of w) if (q.has(t)) score++;
    chunks.push({ d, i: n, text, score: score / Math.sqrt(w.length + 20) + (n === 0 ? 0.05 : 0) });
  }
  chunks.sort((a, b) => b.score - a.score);
  let used = 0; const keep: typeof chunks = [];
  for (const c of chunks) { if (used + c.text.length > budget) continue; keep.push(c); used += c.text.length; }
  keep.sort((a, b) => (a.d.id === b.d.id ? a.i - b.i : docs.indexOf(a.d) - docs.indexOf(b.d)));
  const parts = new Map<string, string[]>();
  for (const c of keep) (parts.get(c.d.id) ?? parts.set(c.d.id, []).get(c.d.id)!).push(c.text);
  return { prompt: docs.filter((d) => parts.has(d.id)).map((d) => `${label(d)}\n${parts.get(d.id)!.join('\n[…]\n')}\n</document>`).join('\n\n'), index, truncated: true };
}

const norm = (s: string) => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\s+/g, ' ').trim();
/** True if the quote (after whitespace/case/quote normalisation) really occurs in the document text. */
export function quoteVerified(quote: string | null | undefined, text: string): boolean {
  if (!quote) return false; const q = norm(quote).replace(/^[.…\s]+|[.…\s]+$/g, '');
  if (q.length < 8) return false; const t = norm(text);
  if (t.includes(q)) return true;
  // tolerate model ellipses between fragments: every fragment must be present
  const frags = q.split(/\s*(?:\.\.\.|…)\s*/).filter((f) => f.length >= 8);
  return frags.length > 1 && frags.every((f) => t.includes(f));
}
