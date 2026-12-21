'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { NAV } from '@/lib/site';
import { createClient } from '@/lib/supabase/client';

const LIGHT_HERO = ['/investment-banking', '/security', '/pricing', '/contact', '/partnerships', '/privacy', '/terms-of-service', '/dpa', '/fair-use', '/product', '/careers', '/resources', '/blog', '/legal', '/investing', '/corporate-finance-strategy'];

export function Nav() {
  const path = usePathname(); const router = useRouter();
  const [scrolled, setScrolled] = useState(false); const [open, setOpen] = useState(false);
  const [email, setEmail] = useState<string | null>(null);
  const onLightTop = LIGHT_HERO.some((p) => path === p || path.startsWith(p + '/'));
  const light = onLightTop && !scrolled;
  const lightTheme = onLightTop; // pages whose hero is light-coloured
  useEffect(() => { const f = () => setScrolled(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const sb = createClient();
    sb.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? null));
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setEmail(s?.user.email ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);
  async function signOut() { await createClient().auth.signOut(); setEmail(null); setOpen(false); router.push('/'); router.refresh(); }

  // light hero pages: dark text until scrolled over dark sections is unknowable, so keep a solid bar after scroll
  const cls = `nav ${scrolled ? 'scrolled' : ''} ${lightTheme ? 'on-light' : ''}`;
  return (
    <>
      <header className={cls} data-light={light ? '1' : '0'}>
        <div className="wrap nav-in">
          <div><Logo dark={!lightTheme} size={36} /></div>
          <nav className="nav-links" aria-label="Primary">
            {NAV.map((n) => 'items' in n ? (
              <div key={n.label}>
                <button className="nav-link" aria-haspopup="true">{n.label}<ChevronDown size={13} /></button>
                <div className="nav-drop">{n.items.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}</div>
              </div>
            ) : <div key={n.label}><Link className="nav-link" href={n.href}>{n.label}</Link></div>)}
          </nav>
          <div className="nav-cta flex items-center justify-end gap-3 text-sm font-medium">
            {email ? (
              <>
                <button onClick={signOut} className="hide-m opacity-90 hover:opacity-60" data-testid="nav-signout">Sign out</button>
                <Link href="/app" className="btn nav-btn-w" data-testid="nav-app">Dashboard</Link>
              </>
            ) : (
              <>
                <Link href="/login" className="hide-m opacity-90 hover:opacity-60" data-testid="nav-signin">Sign in</Link>
                <Link href="/signup" className="btn nav-btn-w" data-testid="nav-getstarted">Get started</Link>
              </>
            )}
            <button className="burger p-1" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
      </header>
      <div className={`mnav ${open ? 'open' : ''}`}>
        {NAV.map((n) => 'items' in n ? (
          <details key={n.label}><summary>{n.label}<ChevronDown size={18} /></summary>{n.items.map((i) => <Link key={i.href} href={i.href}>{i.label}</Link>)}</details>
        ) : <Link key={n.label} className="mlink" href={n.href}>{n.label}</Link>)}
        <div className="mt-8 flex flex-col gap-3">
          {email ? (<><Link href="/app" className="btn btn-lg">Open dashboard</Link><button onClick={signOut} className="btn btn-lg btn-ghost" style={{ color: '#fff', borderColor: '#333' }}>Sign out</button></>)
            : (<><Link href="/signup" className="btn btn-lg">Get started</Link><Link href="/login" className="btn btn-lg btn-ghost" style={{ color: '#fff', borderColor: '#333' }}>Sign in</Link></>)}
        </div>
      </div>
    </>
  );
}
