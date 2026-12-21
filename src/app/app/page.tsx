import Link from 'next/link';
import { FileText, FolderOpen, Sparkles, Plus } from 'lucide-react';
import { appCtx } from '@/lib/appctx';
import { UsageChart } from '@/components/app/UsageChart';
export default async function Dashboard() {
  const c = await appCtx(); const sb = c.sb;
  const start = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));
  const [pj, dc, ev, recent] = c.dbReady ? await Promise.all([
    sb.from('dd_projects').select('id', { head: true, count: 'exact' }),
    sb.from('dd_documents').select('id', { head: true, count: 'exact' }),
    sb.from('dd_usage_events').select('credits,created_at,kind').gte('created_at', start.toISOString()),
    sb.from('dd_projects').select('id,name,description,updated_at').order('updated_at', { ascending: false }).limit(5),
  ]) : [{ count: 0 }, { count: 0 }, { data: [] }, { data: [] }] as any[];
  const days = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate();
  const byDay = Array.from({ length: Math.min(days, new Date().getUTCDate()) }, (_, i) => ({ day: String(i + 1), credits: 0 }));
  for (const e of (ev.data ?? []) as any[]) { const d = new Date(e.created_at).getUTCDate() - 1; if (byDay[d]) byDay[d].credits += e.credits; }
  const first = (c.profile?.full_name || '').split(' ')[0];
  const remaining = Math.max(0, c.plan.credits - c.used);
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Dashboard</p><h1 className="h-lg mt-1">{first ? `Welcome, ${first}` : 'Welcome'}</h1></div>
        <Link href="/app/projects?new=1" className="btn"><Plus size={16} /> New project</Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[[FolderOpen, 'Projects', `${pj.count ?? 0} / ${c.plan.projects}`], [FileText, 'Documents', String(dc.count ?? 0)], [Sparkles, 'Credits left', `${remaining.toLocaleString()}`], [Sparkles, 'Plan', c.plan.name]].map(([I, l, v]: any) => (
          <div key={l} className="card p-5" style={{ background: '#131010', borderColor: '#262220' }}><I size={18} className="mb-5 text-[#8ea1ff]" strokeWidth={1.4} /><div className="serif text-4xl">{v}</div><div className="cap mt-1">{l}</div></div>
        ))}
      </div>
      <div className="mt-3 grid gap-3 lg:grid-cols-[2fr_1fr]">
        <section className="card p-5" style={{ background: '#131010', borderColor: '#262220' }}><h2 className="mb-3 font-medium">AI credits used this month</h2><UsageChart data={byDay} /></section>
        <section className="card p-5" style={{ background: '#131010', borderColor: '#262220' }}>
          <h2 className="mb-3 font-medium">Recent projects</h2>
          {(recent.data ?? []).length === 0 ? <p className="body-s">No projects yet. <Link className="link-u" href="/app/projects?new=1">Create your first</Link> to start uploading documents.</p> :
            <ul className="divide-y" style={{ borderColor: '#262220' }}>{(recent.data as any[]).map((p) => (<li key={p.id}><Link href={`/app/projects/${p.id}`} className="flex items-center justify-between py-3 hover:opacity-80"><span className="truncate">{p.name}</span><span className="ml-3 shrink-0 text-xs opacity-50">{new Date(p.updated_at).toLocaleDateString()}</span></Link></li>))}</ul>}
        </section>
      </div>
      {c.planId === 'free' && <div className="alert info mt-3 flex flex-wrap items-center justify-between gap-3"><span>You are on the free trial: 1 project, 5 documents and {c.plan.credits} credits a month.</span><Link href="/app/billing" className="btn !py-2">See plans</Link></div>}
    </div>
  );
}
