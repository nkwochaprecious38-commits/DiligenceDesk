import Link from 'next/link';
import Image from 'next/image';
import { TrendingUp, Landmark, Scale, Building2, ArrowUpRight } from 'lucide-react';
import { HeroArt, SlatRing, BarField, StackCards, GridSkeleton } from '@/components/art';
import { Cta, Compliance, CtaBand } from '@/components/sections';
import { Reveal } from '@/components/Reveal';

const SOURCES = ['Credit agreements', 'CIMs & teasers', '10-K & 10-Q filings', 'Data room indexes', 'Board decks', 'Expert call notes', 'Term sheets', 'Lease abstracts'];
const PILLS: [string, string][] = [['PDF', '#c0392b'], ['DOCX', '#2f6fdb'], ['TXT', '#6b7280'], ['CSV', '#16a34a'], ['MD', '#8b5cf6'], ['Credit agreements', '#0ea5e9'], ['CIMs', '#f59e0b'], ['10-Ks', '#ef4444'], ['Term sheets', '#14b8a6'], ['Board decks', '#6366f1'], ['Call notes', '#ec4899'], ['Leases', '#84cc16']];

export default function Home() {
  return (
    <>
      <section className="hero theme-dark">
        <div className="hero-art"><HeroArt /></div>
        <Reveal><h1 className="h-hero">Institutional diligence</h1>
          <p className="lede mx-auto mt-3 max-w-[27rem] text-[1.0625rem] leading-snug">Purpose-built AI for investors, bankers, lawyers and corporate teams who need every answer traced to the page it came from.</p>
          <div className="mt-6"><Cta>Get started</Cta></div></Reveal>
      </section>

      <section className="theme-dark" style={{ paddingBlock: 'clamp(3rem,6vw,5rem)' }}>
        <div className="wrap"><div className="wall">{SOURCES.map((s) => <div key={s}>{s}</div>)}</div></div>
      </section>

      <section className="theme-dark sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg mb-12 text-center md:mb-24">Your firm’s knowledge at work</h2></Reveal>
          <div className="bento">
            <div className="bcard b-a">
              <h3>Analyst</h3><p>Your new top-bucket analyst.</p>
              <SlatRing className="absolute inset-x-0 bottom-0 h-[78%] w-full" />
            </div>
            <div className="bcard b-b">
              <h3>Organize every deal</h3><p style={{ opacity: .6 }}>One project per process — files, questions, outputs.</p>
              <StackCards labels={['Reports', 'Grid', 'Analyst', 'Files']} />
            </div>
            <div className="bcard b-c">
              <h3>Context for better decisions</h3><p style={{ opacity: .6 }}>Documents and notes, all in one place.</p>
              <div className="absolute inset-x-0 bottom-8 flex flex-col gap-2 overflow-hidden">
                {[0, 1, 2, 3, 4].map((row) => {
                  const list = [...PILLS.slice(row * 2), ...PILLS.slice(0, row * 2)];
                  return (<div key={row} className={`marq ${row % 2 ? 'rev' : ''}`} style={{ marginLeft: row * -40 }}>
                    {[...list, ...list].map(([t, c], i) => <span key={i} className="pill"><i style={{ background: c }}>{t.slice(0, 2).toUpperCase()}</i>{t}</span>)}
                  </div>);
                })}
              </div>
            </div>
            <div className="bcard b-d">
              <h3>Grid</h3><p style={{ opacity: .65 }}>Ask every document the same questions.</p>
              <GridSkeleton />
            </div>
          </div>
        </div>
      </section>

      <section className="theme-dark sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal><h2 className="h-lg mb-12 text-center md:mb-16">Diligence,<br />without friction</h2></Reveal>
          <div className="statgrid">
            {[['100', '%', 'Answers cited to source text', 0], ['5', '', 'File formats: PDF, DOCX, TXT, CSV, MD', 1], ['0', '', 'Documents used to train models', 2]].map(([n, s, c, v]) => (
              <Reveal key={String(c)}><div className="statcell">
                <div className="art"><BarField variant={Number(v)} /></div>
                <div className="px-5 pb-6"><div className="num">{n}<span className="text-[.5em]">{s}</span></div><div className="cap">{c}</div></div>
              </div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="theme-dark" style={{ padding: 'clamp(3rem,8vw,7rem) var(--gutter)' }}>
        <Reveal><figure className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="mb-14 grid h-[min(400px,60vw)] w-[min(300px,70vw)] place-items-center rounded-sm" style={{ border: '1px solid rgba(255,255,255,.5)', background: 'linear-gradient(180deg,#0b1020,#0e0b0b)' }}>
            <Image src="/logo-mark-dark.png" alt="DiligenceDesk mark" width={150} height={174} />
          </div>
          <blockquote className="h-quote">“ Every answer should trace back to the exact sentence it came from. ”</blockquote>
          <figcaption className="mt-10 text-[.95rem]"><div className="font-medium">DiligenceDesk</div><div style={{ color: '#a0a0a0' }}>Product principle</div></figcaption>
        </figure></Reveal>
      </section>

      <section className="theme-dark sec">
        <div className="wrap">
          <Reveal><h2 className="h-lg mb-12 max-w-2xl">How deal teams are using DiligenceDesk</h2></Reveal>
          <div className="hscroll">
            {[[TrendingUp, 'Investing', 'Public and private markets', '/investing'], [Landmark, 'Banking', 'M&A, coverage, and capital markets', '/investment-banking'], [Scale, 'Legal', 'Transaction advisory', '/legal'], [Building2, 'Corporate', 'In-house finance & strategy teams', '/corporate-finance-strategy']].map(([I, t, d, h]: any, i) => (
              <Link key={t} href={h} className="ucard" style={{ background: `linear-gradient(180deg,#00203f 0%,#001a35 ${55 + i * 5}%,#02142b 100%)` }}>
                <div className="bars"><BarField variant={(i % 3) + 1} /></div>
                <I size={26} strokeWidth={1.2} className="ic text-white/80" /><div className="relative"><h4>{t}</h4><p>{d}</p></div>
                <ArrowUpRight className="absolute right-4 top-4 text-white/60" size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Compliance />
      <CtaBand title="Feel institutional intelligence at work" sub="Create a free account, upload a deal folder, and ask your first question in minutes." />
    </>
  );
}
