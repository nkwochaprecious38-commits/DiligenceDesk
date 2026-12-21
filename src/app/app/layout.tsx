import type { Metadata } from 'next';
import { appCtx } from '@/lib/appctx';
import { AppShell } from '@/components/app/AppShell';
export const metadata: Metadata = { title: { default: 'Dashboard', template: '%s | DiligenceDesk' }, robots: { index: false } };
export const dynamic = 'force-dynamic';
export default async function Layout({ children }: { children: React.ReactNode }) {
  const c = await appCtx();
  return (
    <AppShell email={c.user.email ?? ''} name={c.profile?.full_name || ''} plan={c.plan.name} used={c.used} limit={c.plan.credits} unread={c.unread}>
      {!c.dbReady && <div className="alert err mb-6" role="alert"><strong>Database setup required.</strong> The DiligenceDesk tables have not been created in this Supabase project yet. Run <code>supabase/migrations/0001_init.sql</code> in the Supabase SQL Editor, then reload.</div>}
      {children}
    </AppShell>
  );
}
