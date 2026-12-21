'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
type N = { id: string; title: string; body: string | null; read: boolean; created_at: string };
export function NotificationList({ initial }: { initial: N[] }) {
  const [list, setList] = useState(initial); const router = useRouter(); const sb = createClient();
  async function readAll() { await sb.from('dd_notifications').update({ read: true }).eq('read', false); setList(list.map((n) => ({ ...n, read: true }))); router.refresh(); }
  async function del(id: string) { await sb.from('dd_notifications').delete().eq('id', id); setList(list.filter((n) => n.id !== id)); router.refresh(); }
  if (!list.length) return <div className="card p-8 text-center body-s" style={{ background: '#131010', borderColor: '#262220' }}>You are all caught up.</div>;
  return (
    <div>
      <button onClick={readAll} className="btn btn-ghost mb-4 !py-2 text-sm" style={{ color: '#fff' }} disabled={!list.some((n) => !n.read)}>Mark all as read</button>
      <ul className="space-y-2">{list.map((n) => (
        <li key={n.id} className="card flex items-start gap-3 p-4" style={{ background: '#131010', borderColor: n.read ? '#262220' : '#3043E0' }}>
          {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#465BFF]" aria-label="unread" />}
          <div className="min-w-0 flex-1"><p className="font-medium">{n.title}</p>{n.body && <p className="body-s mt-0.5">{n.body}</p>}<p className="mt-1 text-xs opacity-50">{new Date(n.created_at).toLocaleString()}</p></div>
          <button onClick={() => del(n.id)} aria-label="Dismiss" className="rounded p-1 text-xs opacity-60 hover:bg-white/10 hover:opacity-100">Dismiss</button></li>))}</ul>
    </div>
  );
}
