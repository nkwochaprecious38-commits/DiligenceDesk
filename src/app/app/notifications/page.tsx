import { appCtx } from '@/lib/appctx';
import { NotificationList } from '@/components/app/NotificationList';
export const metadata = { title: 'Notifications' };
export default async function Page() {
  const c = await appCtx();
  const { data } = c.dbReady ? await c.sb.from('dd_notifications').select('id,title,body,read,created_at').order('created_at', { ascending: false }).limit(50) : { data: [] as any[] };
  return <div className="mx-auto max-w-3xl"><p className="eyebrow">Notifications</p><h1 className="h-lg mt-1 mb-6">Activity</h1><NotificationList initial={(data ?? []) as any[]} /></div>;
}
