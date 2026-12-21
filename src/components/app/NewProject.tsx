'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
export function NewProject({ autoOpen, atLimit, planName }: { autoOpen?: boolean; atLimit: boolean; planName: string }) {
  const router = useRouter(); const [open, setOpen] = useState(!!autoOpen && !atLimit); const [busy, setBusy] = useState(false); const [err, setErr] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(''); const f = new FormData(e.currentTarget);
    const res = await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: f.get('name'), description: f.get('description') || undefined }) });
    const j = await res.json().catch(() => ({})); setBusy(false);
    if (!res.ok) { setErr(j.error || 'Could not create the project.'); return; }
    router.push(`/app/projects/${j.project.id}`); router.refresh();
  }
  if (atLimit) return <div className="alert info flex flex-wrap items-center justify-between gap-3"><span>Your {planName} plan’s project limit has been reached.</span><Link href="/app/billing" className="btn !py-2">Upgrade</Link></div>;
  if (!open) return <button className="btn" onClick={() => setOpen(true)} data-testid="new-project"><Plus size={16} /> New project</button>;
  return (
    <form onSubmit={submit} className="card grid gap-4 p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-end" style={{ background: '#131010', borderColor: '#262220' }} data-testid="new-project-form">
      <div><label className="lab" htmlFor="pn">Project name</label><input id="pn" name="name" required maxLength={120} autoFocus className="field" placeholder="e.g. Project Meridian" /></div>
      <div><label className="lab" htmlFor="pd">Description (optional)</label><input id="pd" name="description" maxLength={500} className="field" placeholder="Sell-side process, credit review…" /></div>
      <div className="flex gap-2"><button className="btn" disabled={busy}>{busy ? 'Creating…' : 'Create'}</button><button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button></div>
      {err && <div className="alert err sm:col-span-3" role="alert">{err}</div>}
    </form>
  );
}
