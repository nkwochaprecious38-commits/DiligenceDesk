import type { Metadata } from 'next';
import Link from 'next/link';
import { Values, CtaBand } from '@/components/sections';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'About', description: 'Why DiligenceDesk exists and what we believe about diligence, evidence and AI.' };
const HIST: [string, string][] = [['1494', 'Double-entry bookkeeping is described in print, giving merchants a ledger they can audit'], ['1934', 'The Securities Exchange Act creates ongoing public filing obligations'], ['1996', 'EDGAR makes company filings available electronically to everyone'], ['2000s', 'Virtual data rooms replace the paper stack in deal processes'], ['Today', 'Language models make it possible to ask questions of every document at once']];
export default function Page() {
  return (
    <>
      <section className="theme-dark relative overflow-hidden" style={{ paddingTop: 'clamp(8rem,14vw,11rem)', background: 'linear-gradient(#000 0%,#0a0a0f 60%,var(--g950))' }}>
        <div className="wrap"><h1 className="h-xl caps mx-auto max-w-5xl text-center">Transforming the <em>way</em> diligence <em>works</em></h1>
          <div className="mt-20 grid gap-px pb-16 md:grid-cols-5">{HIST.map(([y, t], i) => (
            <Reveal key={y} delay={i * 80}><div className="border-t pr-6 pt-5" style={{ borderColor: '#3a3a3a' }}><p className="eyebrow mb-3">({String(i + 1).padStart(2, '0')}) {y}</p><p className="body-s" style={{ color: '#cfcac4' }}>{t}</p></div></Reveal>
          ))}</div>
        </div>
      </section>
      <section className="theme-pale sec"><div className="wrap grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <h2 className="h-lg">Our story</h2>
        <div className="space-y-6 text-[1.0625rem] leading-relaxed">
          <p>In diligence, rigor is everything. A single deal can touch hundreds of documents, dozens of counterparties and a review process that runs through spreadsheets, memos and slides. Being slightly wrong costs the same as being completely wrong, so a tool that is right most of the time is not one a professional can lean on.</p>
          <p>We started DiligenceDesk because the most useful thing an AI system can do for a deal team is read everything and then show its work. Every answer should lead back to a sentence you can open and check.</p>
          <p>The result is a workspace built around evidence: projects for your files, an Analyst that answers with citations, and a Grid that asks every document the same questions.</p>
        </div>
      </div></section>
      <section className="theme-pale" style={{ paddingBottom: 'clamp(3rem,6vw,6rem)' }}><div className="wrap grid grid-cols-2 gap-8 border-t pt-12 md:grid-cols-4" style={{ borderColor: 'var(--bd)' }}>
        {[['5', 'file formats read today'], ['4', 'solution areas served'], ['100%', 'of answers carry a source'], ['0', 'documents used for training']].map(([n, c]) => (<div key={c}><div className="serif text-[clamp(2.6rem,5vw,4.4rem)] leading-none">{n}</div><div className="body-s mt-3" style={{ color: 'var(--soft)' }}>{c}</div></div>))}
      </div></section>
      <Values theme="light" title="Our values" items={[
        { t: 'Evidence first', d: 'Show the source. If the documents do not say, say that.' },
        { t: 'Respect the reviewer', d: 'We speed up reading. The professional keeps the judgment and the accountability.' },
        { t: 'Private by default', d: 'Your documents are yours. We build the isolation into the database, not around it.' },
        { t: 'Honest limits', d: 'What is planned is labeled planned. We would rather under-promise than mislead.' },
        { t: 'Craft', d: 'Dense, serious software deserves care in the details, from a single cell to a whole workflow.' },
      ]} />
      <section className="theme-dark" style={{ padding: 'clamp(5rem,12vw,10rem) var(--gutter)' }}><div className="mx-auto max-w-3xl text-center"><Reveal><h2 className="h-lg">Help build the future of diligence.</h2><div className="mt-8"><Link href="/careers" className="btn btn-lg btn-2">CAREERS</Link></div></Reveal></div></section>
    </>
  );
}
