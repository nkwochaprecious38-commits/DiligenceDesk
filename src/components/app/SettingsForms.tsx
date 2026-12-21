'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
const card = { background: '#131010', borderColor: '#262220' } as const;
export function SettingsForms({ email, name, company }: { email: string; name: string; company: string }) {
  const router = useRouter(); const sb = createClient();
  const [p, setP] = useState<{ t: 'ok' | 'err'; m: string } | null>(null); const [w, setW] = useState<{ t: 'ok' | 'err'; m: string } | null>(null);
  async function profile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = new FormData(e.currentTarget); const { data: { user } } = await sb.auth.getUser(); if (!user) return;
    const { error } = await sb.from('dd_profiles').update({ full_name: String(f.get('name')).trim(), company: String(f.get('company')).trim() || null }).eq('id', user.id);
    setP(error ? { t: 'err', m: error.message } : { t: 'ok', m: 'Profile saved.' }); if (!error) router.refresh();
  }
  async function password(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const f = new FormData(form); const pw = String(f.get('password'));
    if (pw.length < 8) return setW({ t: 'err', m: 'Use at least 8 characters.' }); if (pw !== f.get('confirm')) return setW({ t: 'err', m: 'Passwords do not match.' });
    const { error } = await sb.auth.updateUser({ password: pw }); setW(error ? { t: 'err', m: error.message } : { t: 'ok', m: 'Password updated.' }); if (!error) form.reset();
  }
  async function out() { await sb.auth.signOut(); router.replace('/'); router.refresh(); }
  return (
    <div className="space-y-4">
      <form onSubmit={profile} className="card grid gap-4 p-5" style={card}><h2 className="font-medium">Profile</h2>
        <div><label className="lab">Email</label><input className="field" value={email} disabled /></div>
        <div className="grid gap-4 sm:grid-cols-2"><div><label className="lab" htmlFor="s-n">Full name</label><input id="s-n" name="name" defaultValue={name} maxLength={120} className="field" /></div><div><label className="lab" htmlFor="s-c">Company</label><input id="s-c" name="company" defaultValue={company} maxLength={160} className="field" /></div></div>
        {p && <div className={`alert ${p.t}`} role="status">{p.m}</div>}<button className="btn w-fit">Save profile</button></form>
      <form onSubmit={password} className="card grid gap-4 p-5" style={card}><h2 className="font-medium">Change password</h2>
        <div className="grid gap-4 sm:grid-cols-2"><div><label className="lab" htmlFor="s-p">New password</label><input id="s-p" name="password" type="password" autoComplete="new-password" className="field" /></div><div><label className="lab" htmlFor="s-pc">Confirm</label><input id="s-pc" name="confirm" type="password" autoComplete="new-password" className="field" /></div></div>
        {w && <div className={`alert ${w.t}`} role="status">{w.m}</div>}<button className="btn w-fit">Update password</button></form>
      <div className="card flex flex-wrap items-center justify-between gap-3 p-5" style={card}><div><h2 className="font-medium">Session</h2><p className="body-s">Sign out of DiligenceDesk on this device.</p></div><button className="btn btn-ghost" style={{ color: '#fff' }} onClick={out}>Sign out</button></div>
      <p className="body-s">To delete your account and all associated data, <a className="link-u" href="/contact">contact us</a>.</p>
    </div>
  );
}
