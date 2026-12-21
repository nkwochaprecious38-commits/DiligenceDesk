import { fail, json, session } from '@/lib/api';
export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const s = await session(); if (!s) return fail('Not signed in', 401);
  const { id } = await params;
  const { data: d } = await s.sb.from('dd_documents').select('storage_path').eq('id', id).maybeSingle();
  if (!d) return fail('Document not found', 404);
  await s.sb.storage.from('dd_documents').remove([d.storage_path]);
  const { error } = await s.sb.from('dd_documents').delete().eq('id', id);
  if (error) return fail(error.message, 500);
  return json({ ok: true });
}
