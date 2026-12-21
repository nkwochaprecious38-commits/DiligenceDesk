import Link from 'next/link';
import { FolderOpen } from 'lucide-react';
import { appCtx } from '@/lib/appctx';
import { NewProject } from '@/components/app/NewProject';
export const metadata = { title: 'Projects' };
export default async function Page({ searchParams }: { searchParams: Promise<{ new?: string }> }) {
  const c = await appCtx(); const sp = await searchParams;
  const { data } = c.dbReady ? await c.sb.from('dd_projects').select('id,name,description,updated_at,dd_documents(count)').order('updated_at', { ascending: false }) : { data: [] as any[] };
  const list = (data ?? []) as any[];
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="eyebrow">Projects</p><h1 className="h-lg mt-1">Your deals</h1></div><span className="text-sm opacity-60">{list.length} of {c.plan.projects} used</span></div>
      <NewProject autoOpen={sp.new === '1'} atLimit={list.length >= c.plan.projects} planName={c.plan.name} />
      {list.length === 0 ? <div className="card mt-6 grid place-items-center p-12 text-center" style={{ background: '#131010', borderColor: '#262220' }}><FolderOpen size={32} strokeWidth={1.2} className="mb-4 opacity-60" /><p className="font-medium">No projects yet</p><p className="body-s mt-1 max-w-sm">A project holds the documents, questions and outputs for one deal or matter.</p></div> :
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => (
          <Link key={p.id} href={`/app/projects/${p.id}`} className="card flex min-h-[150px] flex-col justify-between p-5 transition hover:border-[#4a443f]" style={{ background: '#131010', borderColor: '#262220' }} data-testid="project-card">
            <div><h2 className="text-lg font-medium leading-tight">{p.name}</h2>{p.description && <p className="body-s mt-1 line-clamp-2">{p.description}</p>}</div>
            <p className="mt-4 text-xs opacity-60">{p.dd_documents?.[0]?.count ?? 0} documents · updated {new Date(p.updated_at).toLocaleDateString()}</p>
          </Link>))}</div>}
    </div>
  );
}
