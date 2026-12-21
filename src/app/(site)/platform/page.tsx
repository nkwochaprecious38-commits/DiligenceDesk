import type { Metadata } from 'next';
import Link from 'next/link';
import { Database, Cpu, FileOutput, Plug, Bot, FileSpreadsheet } from 'lucide-react';
import { Cta } from '@/components/sections';
import { Reveal } from '@/components/Reveal';
import { HeroArt } from '@/components/art';
export const metadata: Metadata = { title: 'Platform', description: 'The DiligenceDesk platform: projects and storage, a cited AI engine, exports, and what is on the roadmap.' };
const WAYS = [
  [Database, 'Workspace', 'Projects, private file storage and saved history, all scoped to your account with row-level security.'],
  [Cpu, 'Engine', 'Document-grounded answers with structured, validated output. Every claim carries a quote from the source.'],
  [FileOutput, 'Exports', 'Grid results leave as CSV; reports are plain, editable text. Nothing is locked in.'],
] as const;
const ROAD = [[Plug, 'API', 'Start analyses from your backend and stream results and citations into your own tools.'], [Bot, 'MCP connector', 'Expose your projects to AI assistants as a tool, with answers cited to your documents.'], [FileSpreadsheet, 'Office add-ins', 'Use DiligenceDesk inside Excel, PowerPoint and Word.']] as const;
export default function Page() {
  return (
    <>
      <section className="hero theme-dark" style={{ minHeight: 'max(92vh,640px)' }}>
        <div className="hero-art" style={{ opacity: .6 }}><HeroArt /></div>
        <Reveal><h1 className="h-xl">Your firm,<br />powered by DiligenceDesk</h1>
          <div className="mt-8 flex justify-center gap-3"><Cta variant="btn-lg">Get started</Cta><Link href="#ways" className="btn btn-lg btn-ghost" style={{ color: '#fff', borderColor: '#444' }}>Learn more</Link></div></Reveal>
      </section>
      <section id="ways" className="theme-dark sec"><div className="wrap">
        <Reveal><h2 className="h-lg mb-14 max-w-xl">One platform, three layers</h2></Reveal>
        <div className="grid gap-3 md:grid-cols-3">{WAYS.map(([I, t, d], i) => (
          <Reveal key={t} delay={i * 80}><div className="flex min-h-[320px] flex-col justify-between rounded-lg border p-7" style={{ borderColor: '#262220', background: '#131010' }}><I size={34} strokeWidth={1.1} className="text-[#8ea1ff]" /><div><h3 className="h-md mb-3">{t}</h3><p className="body-s" style={{ color: '#a09b95' }}>{d}</p></div></div></Reveal>
        ))}</div>
      </div></section>
      <section className="theme-dark sec" style={{ paddingTop: 0 }}><div className="wrap">
        <Reveal><div className="mb-10 flex items-end justify-between gap-4"><h2 className="h-lg">On the roadmap</h2><span className="rounded-full px-3 py-1 text-xs" style={{ background: '#26303f', color: '#a8c0ff' }}>Planned — not yet available</span></div></Reveal>
        <div className="grid gap-3 md:grid-cols-3">{ROAD.map(([I, t, d]) => (
          <div key={t} className="rounded-lg border p-6" style={{ borderColor: '#262220' }}><I size={26} strokeWidth={1.2} className="mb-8 opacity-70" /><h3 className="text-xl font-medium">{t}</h3><p className="body-s mt-2" style={{ color: '#a09b95' }}>{d}</p></div>
        ))}</div>
      </div></section>
      <section className="theme-dark" style={{ padding: 'clamp(5rem,12vw,11rem) var(--gutter)' }}><div className="mx-auto max-w-3xl text-center"><Reveal><h2 className="h-xl">The intelligence layer for your firm’s work</h2><div className="mt-9"><Cta variant="btn-lg">Get started</Cta></div></Reveal></div></section>
    </>
  );
}
