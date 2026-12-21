'use client';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
export function DeleteProject({ id }: { id: string }) {
  const router = useRouter();
  async function del() {
    if (!confirm('Delete this project, its documents, conversations, grid and reports? This cannot be undone.')) return;
    const r = await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    if (r.ok) { router.replace('/app/projects'); router.refresh(); } else alert((await r.json().catch(() => ({}))).error || 'Could not delete the project.');
  }
  return <button onClick={del} className="btn btn-ghost !py-2 text-sm" style={{ color: '#fca5a5' }} data-testid="delete-project"><Trash2 size={14} /> Delete project</button>;
}
