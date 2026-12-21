import { notFound } from 'next/navigation';
import Link from 'next/link';
import { appCtx } from '@/lib/appctx';
import { Workspace } from '@/components/app/Workspace';
import { DeleteProject } from '@/components/app/DeleteProject';
export const metadata = { title: 'Project' };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const c = await appCtx(); const sb = c.sb;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data: project } = await sb.from('dd_projects').select('id,name,description').eq('id', id).maybeSingle();
  if (!project) notFound();
  const [docs, msgs, cols, cells, reports] = await Promise.all([
    sb.from('dd_documents').select('id,name,size_bytes,char_count,created_at').eq('project_id', id).order('created_at'),
    sb.from('dd_messages').select('id,role,content,citations,created_at').eq('project_id', id).order('created_at'),
    sb.from('dd_grid_columns').select('id,name,question,position').eq('project_id', id).order('position').order('created_at'),
    sb.from('dd_grid_cells').select('id,column_id,document_id,answer,quote,found,verified,status,error').eq('project_id', id),
    sb.from('dd_reports').select('id,title,content,citations,created_at').eq('project_id', id).order('created_at', { ascending: false }),
  ]);
  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow"><Link href="/app/projects" className="hover:opacity-70">Projects</Link> / </p>
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h1 className="h-lg mt-1">{project.name}</h1>{project.description && <p className="body-s mt-1">{project.description}</p>}</div><DeleteProject id={id} /></div>
      <Workspace projectId={id} documents={docs.data ?? []} messages={msgs.data ?? []} columns={cols.data ?? []} cells={cells.data ?? []} reports={reports.data ?? []}
        limits={{ maxFileMb: c.plan.maxFileMb, docs: c.plan.docsPerProject, canReport: c.planId === 'professional' || c.planId === 'firm', creditsLeft: Math.max(0, c.plan.credits - c.used), planName: c.plan.name }} aiReady={Boolean(process.env.GEMINI_API_KEY)} />
    </div>
  );
}
