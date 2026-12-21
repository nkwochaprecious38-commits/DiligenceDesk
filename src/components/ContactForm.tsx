'use client';
import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function ContactForm({ kind = 'contact', cta = 'Send message', placeholder = 'How can we help?', showCompany = true }: { kind?: 'contact' | 'partnership' | 'careers'; cta?: string; placeholder?: string; showCompany?: boolean }) {
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle'); const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('busy'); setMsg('');
    const f = new FormData(e.currentTarget);
    if (String(f.get('website') || '')) { setState('ok'); return; } // honeypot
    const row = { kind, name: String(f.get('name') || '').trim(), email: String(f.get('email') || '').trim(), company: String(f.get('company') || '').trim() || null, message: String(f.get('message') || '').trim() };
    if (row.message.length < 5) { setState('err'); setMsg('Please add a short message.'); return; }
    const { error } = await createClient().from('dd_contact_messages').insert(row);
    if (error) { setState('err'); setMsg(error.message.includes('contact_messages') ? 'Messaging is not set up yet. Please apply the database migration.' : 'We could not send that. Please try again.'); return; }
    setState('ok'); (e.target as HTMLFormElement).reset();
  }
  if (state === 'ok') return <div className="alert ok" role="status" data-testid="contact-ok">Thank you. Your message has been received and we will reply by email.</div>;
  return (
    <form onSubmit={submit} className="grid gap-4" data-testid="contact-form">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="lab" htmlFor="cf-name">Name</label><input id="cf-name" name="name" required maxLength={120} className="field" /></div>
        <div><label className="lab" htmlFor="cf-email">Work email</label><input id="cf-email" name="email" type="email" required maxLength={200} className="field" /></div>
      </div>
      {showCompany && <div><label className="lab" htmlFor="cf-co">Company</label><input id="cf-co" name="company" maxLength={160} className="field" /></div>}
      <div><label className="lab" htmlFor="cf-msg">Message</label><textarea id="cf-msg" name="message" required rows={5} maxLength={4000} className="field" placeholder={placeholder} /></div>
      {state === 'err' && <div className="alert err" role="alert">{msg}</div>}
      <button className="btn btn-lg w-fit" disabled={state === 'busy'}>{state === 'busy' ? 'Sending…' : cta}</button>
      <p className="text-xs" style={{ color: 'var(--soft)' }}>By submitting, you consent to DiligenceDesk contacting you about your request and acknowledge your data is handled per our <a className="link-u" href="/privacy">Privacy Policy</a>.</p>
    </form>
  );
}
