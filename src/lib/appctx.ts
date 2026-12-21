import { cache } from 'react';
import { redirect } from 'next/navigation';
import { session, monthUsed } from '@/lib/api';

/** Shared loader for /app pages. Redirects unauthenticated users; reports whether the DB migration is applied. */
export const appCtx = cache(async () => {
  const s = await session(); if (!s) redirect('/login');
  const probe = await s.sb.from('dd_profiles').select('id', { head: true, count: 'exact' }).limit(1);
  const dbReady = !probe.error;
  if (dbReady && !s.profile) await s.sb.from('dd_profiles').insert({ id: s.user.id, email: s.user.email, full_name: (s.user.user_metadata?.full_name as string) || '' });
  const used = dbReady ? await monthUsed(s.sb, s.user.id) : 0;
  let unread = 0;
  if (dbReady) { const r = await s.sb.from('dd_notifications').select('id', { head: true, count: 'exact' }).eq('read', false); unread = r.count ?? 0; }
  return { ...s, dbReady, used, unread };
});
