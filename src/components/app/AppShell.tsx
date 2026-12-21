'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Bell, CreditCard, FolderOpen, LayoutDashboard, LogOut, Menu, Settings, BarChart3, X } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { createClient } from '@/lib/supabase/client';

const LINKS = [['/app', 'Dashboard', LayoutDashboard], ['/app/projects', 'Projects', FolderOpen], ['/app/usage', 'Usage', BarChart3], ['/app/notifications', 'Notifications', Bell], ['/app/billing', 'Billing', CreditCard], ['/app/settings', 'Settings', Settings]] as const;

export function AppShell({ children, email, name, plan, used, limit, unread }: { children: React.ReactNode; email: string; name: string; plan: string; used: number; limit: number; unread: number }) {
  const path = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  const pct = Math.min(100, Math.round((used / limit) * 100));
  async function out() { await createClient().auth.signOut(); router.replace('/'); router.refresh(); }
  return (
    <div className="theme-dark appshell" style={{ background: '#0E0B0B' }}>
      <aside className={`side ${open ? 'open' : ''}`}>
        <div className="mb-4 flex items-center justify-between px-2 py-1"><Logo size={32} /><button className="lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X size={18} /></button></div>
        <nav className="flex flex-1 flex-col gap-0.5" aria-label="App">
          {LINKS.map(([h, l, I]) => {
            const act = h === '/app' ? path === '/app' : path.startsWith(h);
            return <Link key={h} href={h} onClick={() => setOpen(false)} className={`nl ${act ? 'act' : ''}`}><I size={17} strokeWidth={1.5} />{l}{l === 'Notifications' && unread > 0 && <span className="ml-auto rounded-full bg-[#465BFF] px-1.5 text-[.7rem]">{unread}</span>}</Link>;
          })}
        </nav>
        <div className="rounded-lg border p-3 text-xs" style={{ borderColor: '#262220' }}>
          <div className="mb-1.5 flex justify-between"><span>{plan} plan</span><span>{used}/{limit.toLocaleString()}</span></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#262220]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Credits used"><div className="h-full rounded-full" style={{ width: `${pct}%`, background: pct > 90 ? '#ef4444' : '#465BFF' }} /></div>
          <p className="mt-1.5 opacity-60">AI credits this month</p>
          {plan === 'Trial' && <Link href="/app/billing" className="btn mt-3 w-full !py-2 text-xs">Upgrade</Link>}
        </div>
        <div className="mt-2 flex items-center gap-2 px-1 pt-2 text-xs">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#26303f] text-[.8rem] uppercase">{(name || email)[0]}</div>
          <div className="min-w-0 flex-1"><div className="truncate">{name || 'Account'}</div><div className="truncate opacity-60">{email}</div></div>
          <button onClick={out} aria-label="Sign out" title="Sign out" data-testid="app-signout" className="rounded p-2 hover:bg-[#1a1716]"><LogOut size={16} /></button>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b px-4 lg:hidden" style={{ borderColor: '#262220', background: 'rgba(14,11,11,.9)', backdropFilter: 'blur(10px)' }}>
          <button onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={22} /></button><Logo size={28} word={false} /><Link href="/app/notifications" aria-label="Notifications" className="relative"><Bell size={20} />{unread > 0 && <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#465BFF]" />}</Link>
        </div>
        <main className="appmain">{children}</main>
      </div>
    </div>
  );
}
