'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, BadgeCheck, Download, FileText, Loader2, Plus, Play, Send, Trash2, Upload, X } from 'lucide-react';
import { Md } from './Md';
import { createClient } from '@/lib/supabase/client';

type Doc = { id: string; name: string; size_bytes: number; char_count: number; created_at: string };
type Cite = { document_id: string; document_name: string; quote: string; verified: boolean; n?: number };
type Msg = { id: string; role: 'user' | 'assistant'; content: string; citations: Cite[] };
type Col = { id: string; name: string; question: string };
type Cell = { id: string; column_id: string; document_id: string; answer: string | null; quote: string | null; found: boolean; verified: boolean; status: string; error: string | null };
type Report = { id: string; title: string; content: string; citations: Cite[]; created_at: string };
interface Props { projectId: string; documents: Doc[]; messages: Msg[]; columns: Col[]; cells: Cell[]; reports: Report[]; aiReady: boolean; limits: { maxFileMb: number; docs: number; canReport: boolean; creditsLeft: number; planName: string } }

const kb = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);
const card = { background: '#131010', borderColor: '#262220' } as const;
const NoAI = () => <div className="alert err mb-4" role="alert">AI is not configured on this server yet (no <code>GEMINI_API_KEY</code>). Uploading and organizing documents works; AI answers will start working once the key is set.</div>;

export function Workspace(p: Props) {
  const [tab, setTab] = useState<'files' | 'analyst' | 'grid' | 'reports'>('files');
  const router = useRouter();
  const tabs = [['files', `Files (${p.documents.length})`], ['analyst', 'Analyst'], ['grid', 'Grid'], ['reports', 'Reports']] as const;
  return (
    <div className="mt-6">
      <div className="mb-5 flex gap-1 overflow-x-auto border-b" style={{ borderColor: '#262220' }} role="tablist">
        {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} data-testid={`tab-${k}`} onClick={() => setTab(k)} className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm transition ${tab === k ? 'border-[#465BFF] text-white' : 'border-transparent text-[#9a9a9a] hover:text-white'}`}>{l}</button>)}
      </div>
      {!p.aiReady && tab !== 'files' && <NoAI />}
      {tab === 'files' && <Files {...p} refresh={() => router.refresh()} />}
      {tab === 'analyst' && <Analyst {...p} refresh={() => router.refresh()} />}
      {tab === 'grid' && <Grid {...p} refresh={() => router.refresh()} />}
      {tab === 'reports' && <Reports {...p} refresh={() => router.refresh()} />}
    </div>
  );
}

/* ───────────── Files ───────────── */
function Files({ projectId, documents, limits, refresh }: Props & { refresh: () => void }) {
  const [busy, setBusy] = useState<string[]>([]); const [errs, setErrs] = useState<string[]>([]); const [drag, setDrag] = useState(false); const input = useRef<HTMLInputElement>(null);
  async function upload(files: FileList | File[]) {
    const list = Array.from(files); setErrs([]);
    for (const f of list) {
      setBusy((b) => [...b, f.name]);
      const fd = new FormData(); fd.append('file', f);
      try {
        const res = await fetch(`/api/projects/${projectId}/documents`, { method: 'POST', body: fd }); const j = await res.json().catch(() => ({}));
        if (!res.ok) setErrs((e) => [...e, `${f.name}: ${j.error || 'upload failed'}`]);
      } catch { setErrs((e) => [...e, `${f.name}: network error`]); }
      setBusy((b) => b.filter((x) => x !== f.name)); refresh();
    }
  }
  async function del(id: string) { if (!confirm('Delete this document and its grid answers?')) return; const r = await fetch(`/api/documents/${id}`, { method: 'DELETE' }); if (r.ok) refresh(); else setErrs([`Could not delete: ${(await r.json().catch(() => ({}))).error || r.status}`]); }
  return (
    <div>
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
        className="card grid place-items-center gap-2 border-dashed p-10 text-center transition" style={{ ...card, borderColor: drag ? '#465BFF' : '#3a3532', background: drag ? '#161a33' : '#131010' }}>
        <Upload size={26} strokeWidth={1.3} className="opacity-70" />
        <p className="font-medium">Drop files here or <button className="link-u" onClick={() => input.current?.click()} data-testid="choose-files">choose files</button></p>
        <p className="body-s">PDF, DOCX, TXT, MD or CSV · up to {limits.maxFileMb} MB each · {documents.length}/{limits.docs} documents</p>
        <input ref={input} type="file" multiple hidden data-testid="file-input" accept=".pdf,.docx,.txt,.md,.csv" onChange={(e) => e.target.files && upload(e.target.files)} />
      </div>
      {busy.map((n) => <div key={n} className="alert info mt-3 flex items-center gap-2"><Loader2 size={15} className="spin" />Reading {n}…</div>)}
      {errs.map((e, i) => <div key={i} className="alert err mt-3" role="alert">{e}</div>)}
      <div className="card mt-4 overflow-x-auto" style={card}>
        {documents.length === 0 ? <p className="body-s p-6">No documents yet.</p> : <table className="tbl"><thead><tr><th>Name</th><th>Size</th><th>Text</th><th>Added</th><th></th></tr></thead><tbody>
          {documents.map((d) => <tr key={d.id} data-testid="doc-row"><td><span className="flex items-center gap-2"><FileText size={15} className="opacity-60" />{d.name}</span></td><td>{kb(d.size_bytes)}</td><td>{d.char_count.toLocaleString()} chars</td><td>{new Date(d.created_at).toLocaleDateString()}</td><td className="text-right"><button onClick={() => del(d.id)} aria-label={`Delete ${d.name}`} className="rounded p-1.5 hover:bg-white/10"><Trash2 size={15} /></button></td></tr>)}
        </tbody></table>}
      </div>
    </div>
  );
}

/* ───────────── Citations ───────────── */
function Citations({ items }: { items: Cite[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-4 space-y-2 border-t pt-3" style={{ borderColor: '#262220' }}>
      <p className="eyebrow">Sources</p>
      {items.map((c, i) => (
        <blockquote key={i} className="rounded border-l-2 bg-white/[.03] px-3 py-2 text-[.85rem]" style={{ borderColor: c.verified ? '#22c55e' : '#f59e0b' }}>
          <div className="mb-1 flex flex-wrap items-center gap-2 text-xs opacity-80"><FileText size={12} />{c.n ? `[${c.n}] ` : ''}{c.document_name}
            {c.verified ? <span className="inline-flex items-center gap-1 text-[#86efac]"><BadgeCheck size={12} />quote found in document</span> : <span className="inline-flex items-center gap-1 text-[#fcd34d]"><AlertTriangle size={12} />not matched verbatim — check the document</span>}</div>
          “{c.quote}”
        </blockquote>
      ))}
    </div>
  );
}

/* ───────────── Analyst ───────────── */
function Analyst({ projectId, messages, documents, aiReady, limits }: Props & { refresh: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>(messages); const [q, setQ] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const end = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const SUG = ['Summarize this project in five bullet points.', 'What are the key risks or red flags in these documents?', 'List every date, deadline and defined term of note.'];
  async function ask(text: string) {
    if (!text.trim() || busy) return; setBusy(true); setErr(''); setQ('');
    setMsgs((m) => [...m, { id: 'tmp', role: 'user', content: text, citations: [] }]);
    const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId, question: text }) }); const j = await res.json().catch(() => ({}));
    if (!res.ok) { setErr(j.error || 'Something went wrong.'); setMsgs((m) => m.filter((x) => x.id !== 'tmp')); setQ(text); }
    else { setMsgs((m) => [...m.filter((x) => x.id !== 'tmp'), { id: `u${Date.now()}`, role: 'user', content: text, citations: [] }, { id: `a${Date.now()}`, role: 'assistant', content: j.answer, citations: j.citations }]); router.refresh(); }
    setBusy(false); setTimeout(() => end.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  }
  if (!documents.length) return <div className="alert info">Upload at least one document in the Files tab, then ask questions here.</div>;
  return (
    <div className="card flex min-h-[28rem] flex-col" style={card}>
      <div className="flex-1 space-y-5 overflow-y-auto p-5" data-testid="chat-log">
        {msgs.length === 0 && <div className="py-8 text-center"><p className="serif text-3xl">Ask anything about this project</p><p className="body-s mt-2">Answers are drawn only from your {documents.length} document{documents.length > 1 ? 's' : ''}, with the supporting quote. Each question uses 1 credit ({limits.creditsLeft.toLocaleString()} left).</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">{SUG.map((s) => <button key={s} onClick={() => ask(s)} disabled={!aiReady} className="rounded-full border px-3 py-1.5 text-sm hover:bg-white/10 disabled:opacity-50" style={{ borderColor: '#333' }}>{s}</button>)}</div></div>}
        {msgs.map((m) => m.role === 'user' ? <div key={m.id} className="ml-auto max-w-[85%] rounded-lg bg-[#1d2447] px-4 py-2.5 text-[.95rem]">{m.content}</div> :
          <div key={m.id} className="max-w-[92%]" data-testid="assistant-msg"><Md text={m.content} /><Citations items={m.citations} /></div>)}
        {busy && <div className="flex items-center gap-2 text-sm opacity-70"><Loader2 size={15} className="spin" />Reading your documents…</div>}
        <div ref={end} />
      </div>
      {err && <div className="alert err mx-4 mb-2" role="alert">{err}</div>}
      <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex gap-2 border-t p-3" style={{ borderColor: '#262220' }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={2000} placeholder="Ask a question about these documents…" aria-label="Question" className="field" data-testid="ask-input" />
        <button className="btn" disabled={busy || !q.trim()} aria-label="Send" data-testid="ask-send"><Send size={16} /></button>
      </form>
    </div>
  );
}

/* ───────────── Grid ───────────── */
function Grid({ projectId, documents, columns, cells, refresh }: Props & { refresh: () => void }) {
  const [cols, setCols] = useState<Col[]>(columns); const [cs, setCs] = useState<Cell[]>(cells);
  const [name, setName] = useState(''); const [question, setQuestion] = useState(''); const [err, setErr] = useState(''); const [prog, setProg] = useState<{ done: number; total: number } | null>(null); const [open, setOpen] = useState<string | null>(null);
  const cellOf = (c: string, d: string) => cs.find((x) => x.column_id === c && x.document_id === d);
  const sb = createClient();
  async function addCol(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    if (cols.length >= 12) { setErr('A grid can have up to 12 columns.'); return; }
    const { data, error } = await sb.from('dd_grid_columns').insert({ project_id: projectId, name: name.trim(), question: question.trim(), position: cols.length }).select('id,name,question').single();
    if (error) { setErr(error.message); return; } setCols([...cols, data]); setName(''); setQuestion('');
  }
  async function delCol(id: string) { if (!confirm('Delete this column and its answers?')) return; const { error } = await sb.from('dd_grid_columns').delete().eq('id', id); if (error) { setErr(error.message); return; } setCols(cols.filter((c) => c.id !== id)); setCs(cs.filter((c) => c.column_id !== id)); }
  async function run(targets: { c: string; d: string }[]) {
    if (!targets.length || prog) return; setErr(''); let done = 0, stop = false; setProg({ done: 0, total: targets.length });
    const queue = [...targets];
    const worker = async () => {
      while (queue.length && !stop) {
        const t = queue.shift()!;
        const res = await fetch('/api/grid/cell', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ columnId: t.c, documentId: t.d }) }); const j = await res.json().catch(() => ({}));
        if (res.ok) setCs((p) => [...p.filter((x) => !(x.column_id === t.c && x.document_id === t.d)), j.cell]);
        else { setCs((p) => [...p.filter((x) => !(x.column_id === t.c && x.document_id === t.d)), { id: `e${t.c}${t.d}`, column_id: t.c, document_id: t.d, answer: null, quote: null, found: false, verified: false, status: 'error', error: j.error }]); if (res.status === 402 || res.status === 503) { stop = true; setErr(j.error); } }
        setProg({ done: ++done, total: targets.length });
      }
    };
    await Promise.all([worker(), worker(), worker()]); setProg(null); refresh();
  }
  const missing = (c?: string) => documents.flatMap((d) => cols.filter((x) => !c || x.id === c).filter((x) => cellOf(x.id, d.id)?.status !== 'done').map((x) => ({ c: x.id, d: d.id })));
  function csv() {
    const esc = (s: string) => `"${(s ?? '').replace(/"/g, '""')}"`;
    const rows = [['Document', ...cols.flatMap((c) => [c.name, `${c.name} (source quote)`])].map(esc).join(',')];
    for (const d of documents) rows.push([esc(d.name), ...cols.flatMap((c) => { const x = cellOf(c.id, d.id); return [esc(x?.answer ?? ''), esc(x?.quote ?? '')]; })].join(','));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv' })); a.download = 'grid.csv'; a.click(); URL.revokeObjectURL(a.href);
  }
  if (!documents.length) return <div className="alert info">Upload documents in the Files tab first. Grid asks every document the same questions.</div>;
  return (
    <div>
      <form onSubmit={addCol} className="card mb-4 grid gap-3 p-4 md:grid-cols-[1fr_2fr_auto] md:items-end" style={card} data-testid="add-column-form">
        <div><label className="lab" htmlFor="gc-n">Column name</label><input id="gc-n" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} className="field" placeholder="e.g. Governing law" /></div>
        <div><label className="lab" htmlFor="gc-q">Question to ask each document</label><input id="gc-q" value={question} onChange={(e) => setQuestion(e.target.value)} required minLength={3} maxLength={1000} className="field" placeholder="Which law governs this agreement?" /></div>
        <button className="btn"><Plus size={15} /> Add column</button>
      </form>
      {err && <div className="alert err mb-3" role="alert">{err}</div>}
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button className="btn" disabled={!!prog || !cols.length || !missing().length} onClick={() => run(missing())} data-testid="run-all"><Play size={14} /> Run {missing().length ? `${missing().length} cell${missing().length > 1 ? 's' : ''}` : 'all'}</button>
        <button className="btn btn-ghost" disabled={!cols.length} onClick={csv} style={{ color: '#fff' }}><Download size={14} /> Export CSV</button>
        {prog && <span className="flex items-center gap-2 text-sm opacity-80"><Loader2 size={14} className="spin" />{prog.done}/{prog.total}</span>}
        <span className="ml-auto text-xs opacity-60">1 credit per cell</span>
      </div>
      {!cols.length ? <div className="alert info">Add your first column above. Each column is one question asked of every document.</div> :
        <div className="card overflow-auto" style={{ ...card, maxHeight: '70vh' }}><table className="tbl" style={{ minWidth: 520 + cols.length * 220 }}>
          <thead><tr><th style={{ minWidth: 200 }}>Document</th>{cols.map((c) => <th key={c.id} style={{ minWidth: 220 }} title={c.question}><div className="flex items-center justify-between gap-2"><span>{c.name}</span><span className="flex"><button onClick={() => run(missing(c.id))} disabled={!!prog} aria-label={`Run ${c.name}`} className="rounded p-1 hover:bg-white/10"><Play size={12} /></button><button onClick={() => delCol(c.id)} aria-label={`Delete ${c.name}`} className="rounded p-1 hover:bg-white/10"><X size={12} /></button></span></div></th>)}</tr></thead>
          <tbody>{documents.map((d) => <tr key={d.id}><td className="font-medium">{d.name}</td>{cols.map((c) => {
            const x = cellOf(c.id, d.id); const k = `${c.id}${d.id}`;
            return <td key={c.id} onClick={() => x && setOpen(open === k ? null : k)} className={x ? 'cursor-pointer' : ''} data-testid="grid-cell">
              {!x ? <span className="opacity-30">—</span> : x.status === 'error' ? <span className="text-[#fca5a5]">Error</span> : <div><span className={x.found ? '' : 'opacity-50'}>{x.answer}</span>
                {open === k && <div className="mt-2 rounded border-l-2 bg-white/[.04] px-2 py-1.5 text-xs" style={{ borderColor: x.verified ? '#22c55e' : '#f59e0b' }}>{x.quote ? <>“{x.quote}”<div className="mt-1 opacity-70">{x.verified ? '✓ quote found in document' : '⚠ not matched verbatim'}</div></> : 'No supporting quote.'}</div>}
                {open === k && x.error && <div className="mt-1 text-xs text-[#fca5a5]">{x.error}</div>}</div>}
            </td>; })}</tr>)}</tbody></table></div>}
    </div>
  );
}

/* ───────────── Reports ───────────── */
function Reports({ projectId, reports, documents, limits, aiReady }: Props & { refresh: () => void }) {
  const router = useRouter(); const [list, setList] = useState<Report[]>(reports); const [ins, setIns] = useState(''); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  async function gen() {
    setBusy(true); setErr(''); const res = await fetch('/api/reports', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projectId, instruction: ins || undefined }) }); const j = await res.json().catch(() => ({}));
    setBusy(false); if (!res.ok) { setErr(j.error || 'Could not generate the report.'); return; } setList([j.report, ...list]); setIns(''); router.refresh();
  }
  const dl = (r: Report) => { const refs = (r.citations || []).map((c) => `[${c.n}] ${c.document_name}: “${c.quote}”`).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([`# ${r.title}\n\n${r.content}\n\n---\nSources\n${refs}\n`], { type: 'text/markdown' })); a.download = `${r.title.replace(/[^\w]+/g, '-')}.md`; a.click(); URL.revokeObjectURL(a.href); };
  async function del(id: string) { if (!confirm('Delete this report?')) return; const { error } = await createClient().from('dd_reports').delete().eq('id', id); if (!error) setList(list.filter((r) => r.id !== id)); }
  return (
    <div>
      {!limits.canReport ? <div className="alert info mb-4 flex flex-wrap items-center justify-between gap-3"><span>Memo reports are included with the Professional and Firm plans (you are on {limits.planName}).</span><Link href="/app/billing" className="btn !py-2">See plans</Link></div> :
        <div className="card mb-4 p-4" style={card}><label className="lab" htmlFor="rep">What should the report cover? (optional)</label>
          <textarea id="rep" value={ins} onChange={(e) => setIns(e.target.value)} rows={2} maxLength={1500} className="field" placeholder="e.g. IC memo focusing on customer concentration and covenant headroom" />
          <div className="mt-3 flex items-center gap-3"><button className="btn" disabled={busy || !documents.length || !aiReady} onClick={gen} data-testid="gen-report">{busy ? <><Loader2 size={14} className="spin" /> Writing…</> : 'Generate report'}</button><span className="text-xs opacity-60">5 credits</span></div>
          {err && <div className="alert err mt-3" role="alert">{err}</div>}</div>}
      {list.length === 0 ? <p className="body-s">No reports yet.</p> : list.map((r) => (
        <details key={r.id} className="card mb-3 p-5" style={card}><summary className="flex cursor-pointer items-center justify-between gap-3 font-medium"><span>{r.title}<span className="ml-3 text-xs font-normal opacity-50">{new Date(r.created_at).toLocaleDateString()}</span></span></summary>
          <div className="mt-4"><Md text={r.content} /><Citations items={r.citations} />
            <div className="mt-4 flex gap-2"><button className="btn btn-ghost !py-2" style={{ color: '#fff' }} onClick={() => dl(r)}><Download size={14} /> Download .md</button><button className="btn btn-ghost !py-2" style={{ color: '#fca5a5' }} onClick={() => del(r.id)}><Trash2 size={14} /> Delete</button></div></div></details>))}
    </div>
  );
}
