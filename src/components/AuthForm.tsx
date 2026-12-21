'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const safeNext = (n: string | null) => (n && n.startsWith('/') && !n.startsWith('//') ? n : '/app');

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [ok, setOk] = useState('');
  const urlErr = sp.get('error');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setOk(''); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') || '').trim(); const password = String(f.get('password') || '');
    const sb = createClient();
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(safeNext(sp.get('next'))); router.refresh(); return;
      }
      if (mode === 'signup') {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        if (password !== String(f.get('confirm') || '')) throw new Error('Passwords do not match.');
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get('name') || '').trim() }, emailRedirectTo: `${location.origin}/auth/callback` } });
        if (error) throw error;
        if (data.session) { const plan = sp.get('plan'); router.replace(plan && ['starter', 'professional', 'firm'].includes(plan) ? `/app/billing?plan=${plan}` : '/app'); router.refresh(); return; }
        setOk('Account created. Check your email to confirm your address, then sign in.'); return;
      }
      if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error; setOk('If an account exists for that email, a reset link is on its way.'); return;
      }
      if (mode === 'reset') {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        if (password !== String(f.get('confirm') || '')) throw new Error('Passwords do not match.');
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        setOk('Password updated. Redirecting…'); setTimeout(() => { router.replace('/app'); router.refresh(); }, 900); return;
      }
    } catch (e: any) {
      const m = String(e?.message || 'Something went wrong');
      setErr(/invalid login/i.test(m) ? 'Incorrect email or password.' : /already registered/i.test(m) ? 'An account with that email already exists. Try signing in.' : /rate limit/i.test(m) ? 'Too many attempts. Please wait a minute and try again.' : m);
    } finally { setBusy(false); }
  }

  const T = { login: ['Sign in', 'Welcome back to DiligenceDesk.'], signup: ['Get started', 'Create your account. The trial needs no card.'], forgot: ['Reset password', 'We will email you a secure link.'], reset: ['Choose a new password', 'Use at least 8 characters.'] }[mode];
  return (
    <>
      <h1 className="h-md mb-1">{T[0]}</h1><p className="body-s mb-6">{T[1]}</p>
      <form onSubmit={submit} className="grid gap-4" data-testid={`${mode}-form`}>
        {mode === 'signup' && <div><label className="lab" htmlFor="name">Full name</label><input id="name" name="name" required autoComplete="name" className="field" /></div>}
        {mode !== 'reset' && <div><label className="lab" htmlFor="email">Email</label><input id="email" name="email" type="email" required autoComplete="email" className="field" /></div>}
        {mode !== 'forgot' && <div><div className="flex justify-between"><label className="lab" htmlFor="password">{mode === 'reset' ? 'New password' : 'Password'}</label>{mode === 'login' && <Link href="/forgot-password" className="text-xs opacity-70 hover:opacity-100">Forgot password?</Link>}</div><input id="password" name="password" type="password" required minLength={mode === 'login' ? 1 : 8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} className="field" /></div>}
        {(mode === 'signup' || mode === 'reset') && <div><label className="lab" htmlFor="confirm">Confirm password</label><input id="confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" className="field" /></div>}
        {(err || urlErr) && <div className="alert err" role="alert" data-testid="auth-error">{err || urlErr}</div>}
        {ok && <div className="alert ok" role="status" data-testid="auth-ok">{ok}</div>}
        <button className="btn btn-lg" disabled={busy} data-testid="auth-submit">{busy ? 'Please wait…' : T[0]}</button>
      </form>
      <p className="mt-6 text-center text-sm opacity-80">
        {mode === 'login' && <>New here? <Link href="/signup" className="link-u">Get started</Link></>}
        {mode === 'signup' && <>Already have an account? <Link href="/login" className="link-u">Sign in</Link></>}
        {(mode === 'forgot' || mode === 'reset') && <Link href="/login" className="link-u">Back to sign in</Link>}
      </p>
    </>
  );
}
