import { randomUUID } from 'crypto';
import { fail, json, notify, session } from '@/lib/api';
import { extOf, extractText, ALLOWED } from '@/lib/extract';
export const runtime = 'nodejs'; export const maxDuration = 60;

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const s = await session(); if (!s) return fail('Not signed in', 401);
  const { id } = await params;
  const { data: project } = await s.sb.from('dd_projects').select('id').eq('id', id).maybeSingle();
  if (!project) return fail('Project not found', 404);
  const form = await req.formData().catch(() => null); const file = form?.get('file');
  if (!(file instanceof File)) return fail('No file received.');
  const ext = extOf(file.name);
  if (!(ext in ALLOWED)) return fail('Unsupported file type. Use PDF, DOCX, TXT, MD or CSV.', 415);
  if (file.size === 0) return fail('That file is empty.');
  if (file.size > s.plan.maxFileMb * 1024 * 1024) return fail(`Files on the ${s.plan.name} plan can be up to ${s.plan.maxFileMb} MB.`, 413, { code: 'plan_limit' });
  const { count } = await s.sb.from('dd_documents').select('id', { count: 'exact', head: true }).eq('project_id', id);
  if ((count ?? 0) >= s.plan.docsPerProject) return fail(`Your ${s.plan.name} plan allows ${s.plan.docsPerProject} documents per project. Upgrade for more.`, 403, { code: 'plan_limit' });

  const buf = Buffer.from(await file.arrayBuffer());
  let text: string;
  try { text = await extractText(buf, file.name); } catch (e: any) { return fail(`We could not read that file: ${e?.message || 'parse error'}`, 422); }
  if (text.length < 20) return fail('No readable text was found. Scanned images need OCR, which is not supported yet.', 422);
  if (text.length > 4_000_000) text = text.slice(0, 4_000_000);

  const safe = file.name.replace(/[^\w.\- ]+/g, '_').slice(0, 120);
  const path = `${s.user.id}/${id}/${randomUUID()}-${safe}`;
  const up = await s.sb.storage.from('dd_documents').upload(path, buf, { contentType: ALLOWED[ext], upsert: false });
  if (up.error) return fail(up.error.message.toLowerCase().includes('bucket') ? 'Storage is not set up yet. Apply the database migration.' : `Upload failed: ${up.error.message}`, 500);
  const { data, error } = await s.sb.from('dd_documents').insert({ project_id: id, user_id: s.user.id, name: file.name, mime: ALLOWED[ext], size_bytes: file.size, storage_path: path, text_content: text, char_count: text.length }).select('id,name,mime,size_bytes,char_count,created_at,project_id').single();
  if (error) { await s.sb.storage.from('dd_documents').remove([path]); return fail(error.message, 500); }
  await s.sb.from('dd_projects').update({ updated_at: new Date().toISOString() }).eq('id', id);
  return json({ document: data });
}
