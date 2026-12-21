import Link from 'next/link';
import { ArrowRight, Shield, Lock, KeyRound, EyeOff, Database, Fingerprint, type LucideIcon } from 'lucide-react';
import { Reveal } from './Reveal';

export function Cta({ href = '/signup', children = 'Get started', variant = '', arrow = false }: { href?: string; children?: React.ReactNode; variant?: string; arrow?: boolean }) {
  return <Link href={href} className={`btn ${variant}`}>{children}{arrow && <ArrowRight size={15} className="arr" />}</Link>;
}

/** Secondary hero used by the product/solution/company pages. `title` may contain <em> for the italic swash words. */
export function SecondaryHero({ theme, eyebrow, title, lede, cta = true, extra, caps }: { caps?: boolean; theme: 'dark' | 'light' | 'pale' | 'blue' | 'sand'; eyebrow?: string; title: React.ReactNode; lede?: string; cta?: boolean; extra?: React.ReactNode }) {
  return (
    <section className={`theme-${theme} shero`}>
      {eyebrow && <p className="eyebrow mb-7">{eyebrow}</p>}
      <h1 className={`h-xl mx-auto max-w-5xl ${caps ? "caps" : ""}`}>{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {cta && <div className="mt-9 flex justify-center gap-3"><Cta variant="btn-2">Get started</Cta></div>}
      {extra}
    </section>
  );
}

export function ListModule({ items }: { items: { t: string; d: string }[] }) {
  return (
    <section className="theme-dark sec-tight">
      <div className="wrap"><div className="lm">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={i * 80}><div>
            <span className="idx">(0{i + 1})</span>
            <h3>{it.t}</h3><p className="body-s max-w-xs" style={{ color: '#c9c5c0' }}>{it.d}</p>
          </div></Reveal>
        ))}
      </div></div>
    </section>
  );
}

export function UseCases({ title, items, theme = 'dark' }: { title: React.ReactNode; items: { t: string; d: string; icon: LucideIcon }[]; theme?: 'dark' }) {
  return (
    <section className={`theme-${theme} sec`}>
      <div className="wrap">
        <Reveal><h2 className="h-md text-center mb-12 md:mb-16">{title}</h2></Reveal>
        <div className="ugrid">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={(i % 3) * 70}><div className="uc">
              <it.icon className="ico" strokeWidth={1.2} />
              <h3>{it.t}</h3><p>{it.d}</p>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const SEC: [LucideIcon, string][] = [
  [Shield, 'Row Level Security'], [Lock, 'Private storage buckets'], [KeyRound, 'Per-user data isolation'],
  [EyeOff, 'Never trained on your data'], [Database, 'Encrypted at rest & in transit'], [Fingerprint, 'Authenticated access only'],
];
export function Compliance({ theme = 'dark', title = 'Built with security at the core' }: { theme?: 'dark' | 'light'; title?: string }) {
  return (
    <section className={`theme-${theme} sec`}>
      <div className="wrap">
        <Reveal><h2 className="h-md text-center mx-auto max-w-xl mb-12">{title}</h2></Reveal>
        <div className="compl">{SEC.map(([I, t]) => <div key={t}><I strokeWidth={1} />{t}</div>)}</div>
        <p className="mt-8 text-center text-sm">Data encrypted at rest with AES-256 and in transit with TLS 1.2+</p>
      </div>
    </section>
  );
}

export function CtaBand({ title = 'Put your own documents to work.', sub }: { title?: string; sub?: string }) {
  return (
    <section className="theme-dark" style={{ padding: 'clamp(5rem,14vw,13rem) var(--gutter)' }}>
      <div className="mx-auto max-w-3xl text-center">
        <Reveal><h2 className="h-lg">{title}</h2>
          {sub && <p className="lede mt-5 opacity-70">{sub}</p>}
          <div className="mt-9 flex justify-center gap-3"><Cta variant="btn-lg" arrow>Get started</Cta><Cta href="/login" variant="btn-lg btn-ghost">Sign in</Cta></div>
        </Reveal>
      </div>
    </section>
  );
}

export function Values({ title, items, theme = 'pale' }: { title: string; items: { t: string; d: string }[]; theme?: 'pale' | 'light' | 'dark' }) {
  return (
    <section className={`theme-${theme} sec`}>
      <div className="wrap">
        <Reveal><h2 className="h-md max-w-xs mb-14 md:mb-20">{title}</h2></Reveal>
        <div>{items.map((v, i) => (
          <Reveal key={v.t}><div className="vrow">
            <span className="text-xs" style={{ color: 'var(--soft)' }}>(0{i + 1})</span>
            <h3>{v.t}</h3><p className="body-s" style={{ color: 'var(--soft2)', maxWidth: '30rem' }}>{v.d}</p>
          </div></Reveal>
        ))}<div style={{ borderTop: '1px solid var(--bd)' }} /></div>
      </div>
    </section>
  );
}

export function Feature({ title, body, media, reverse, theme = 'dark', cta }: { title: string; body: string; media: React.ReactNode; reverse?: boolean; theme?: 'dark' | 'light'; cta?: boolean }) {
  return (
    <section className={`theme-${theme}`} style={{ paddingBlock: 'clamp(2.5rem,5vw,4.5rem)' }}>
      <div className="wrap"><div className={`feat ${reverse ? 'rev' : ''}`}>
        <Reveal><div className="max-w-md">
          <h3 className="h-md">{title}</h3><p className="lede mt-4 opacity-75">{body}</p>
          {cta && <div className="mt-7"><Cta variant="btn-2">Get started</Cta></div>}
        </div></Reveal>
        <Reveal delay={100}><div className="media">{media}</div></Reveal>
      </div></div>
    </section>
  );
}

export function SolutionRelated() {
  return null;
}
