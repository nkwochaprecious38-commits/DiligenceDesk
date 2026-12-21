import { appCtx } from '@/lib/appctx';
import { SettingsForms } from '@/components/app/SettingsForms';
export const metadata = { title: 'Settings' };
export default async function Page() {
  const c = await appCtx();
  return <div className="mx-auto max-w-2xl"><p className="eyebrow">Settings</p><h1 className="h-lg mt-1 mb-6">Account</h1><SettingsForms email={c.user.email ?? ''} name={c.profile?.full_name ?? ''} company={c.profile?.company ?? ''} /></div>;
}
