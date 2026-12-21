import { appCtx } from '@/lib/appctx';
import { UsageChart } from '@/components/app/UsageChart';
import { COST } from '@/lib/plans';
export const metadata = { title: 'Usage' };
export default async function Page() {
  const c = await appCtx();
  const start = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));
  const { data } = c.dbReady ? await c.sb.from('dd_usage_events').select('kind,credits,created_at,dd_projects(name)').gte('created_at', start.toISOString()).order('created_at', { ascending: false }) : { data: [] as any[] };
  const ev = (data ?? []) as any[];
  const days = Math.min(new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate(), new Date().getUTCDate());
  const byDay = Array.from({ length: days }, (_, i) => ({ day: String(i + 1), credits: 0 })); const byKind: Record<string, number> = {};
  for (const e of ev) { const d = new Date(e.created_at).getUTCDate() - 1; if (byDay[d]) byDay[d].credits += e.credits; byKind[e.kind] = (byKind[e.kind] ?? 0) + e.credits; }
  const pct = Math.min(100, Math.round((c.used / c.plan.credits) * 100)); const L: Record<string, string> = { ask: 'Analyst questions', grid_cell: 'Grid cells', report: 'Reports', refund: 'Adjustments' };
  const reset = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
  return (
    <div className="mx-auto max-w-5xl">
      <p className="eyebrow">Usage</p><h1 className="h-lg mt-1">AI credits</h1>
      <div className="card mt-6 p-5" style={{ background: '#131010', borderColor: '#262220' }}>
        <div className="flex items-end justify-between"><div><span className="serif text-5xl">{c.used.toLocaleString()}</span><span className="ml-2 opacity-60">of {c.plan.credits.toLocaleString()} credits used</span></div><span className="text-sm opacity-60">Resets {reset.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span></div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#262220]"><div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct > 90 ? '#ef4444' : '#465BFF' }} /></div>
        <p className="body-s mt-3">Costs: Analyst question {COST.ask}, Grid cell {COST.gridCell}, Report {COST.report}. Failed AI requests are never charged.</p>
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-[2fr_1fr]">
        <section className="card p-5" style={{ background: '#131010', borderColor: '#262220' }}><h2 className="mb-3 font-medium">Daily usage</h2><UsageChart data={byDay} /></section>
        <section className="card p-5" style={{ background: '#131010', borderColor: '#262220' }}><h2 className="mb-3 font-medium">By feature</h2>{Object.keys(byKind).length === 0 ? <p className="body-s">Nothing yet.</p> : <ul className="space-y-3">{Object.entries(byKind).map(([k, v]) => <li key={k} className="flex justify-between text-sm"><span>{L[k] ?? k}</span><span className="tabular-nums">{v}</span></li>)}</ul>}</section>
      </div>
      <section className="card mt-3 overflow-x-auto" style={{ background: '#131010', borderColor: '#262220' }}><table className="tbl"><thead><tr><th>When</th><th>Feature</th><th>Project</th><th className="text-right">Credits</th></tr></thead><tbody>
        {ev.slice(0, 50).map((e, i) => <tr key={i}><td>{new Date(e.created_at).toLocaleString()}</td><td>{L[e.kind] ?? e.kind}</td><td>{e.dd_projects?.name ?? '—'}</td><td className="text-right tabular-nums">{e.credits}</td></tr>)}
        {!ev.length && <tr><td colSpan={4} className="opacity-60">No usage this month.</td></tr>}</tbody></table></section>
    </div>
  );
}
