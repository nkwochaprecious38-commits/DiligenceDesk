import type { Metadata } from 'next';
import { SecondaryHero, Feature, Compliance, CtaBand } from '@/components/sections';
import { SlatRing, GridSkeleton, BarField, StackCards } from '@/components/art';
import { Reveal } from '@/components/Reveal';
import { FileUp, Quote } from 'lucide-react';
export const metadata: Metadata = { title: 'Product', description: 'The DiligenceDesk product suite: Analyst, Grid, Projects and Reports, built to keep every answer tied to its source.' };

const lightMedia = (n: React.ReactNode, bg = '#EDEFF5') => <div className="absolute inset-0" style={{ background: bg }}>{n}</div>;
export default function Page() {
  return (
    <>
      <SecondaryHero theme="light" caps title={<>Built <em>for</em> the<br />Rigor <em>of</em> Diligence</>} lede="Turn the way your team reviews deals into a repeatable system, so every process starts a step ahead of the last." />
      <Feature theme="light" title="Analyst" body="Ask a question in plain language and the Analyst reads the files in your project to answer it, with the supporting quote beside every claim." cta
        media={lightMedia(<div className="grid h-full place-items-center"><div className="h-[85%] w-full"><SlatRing className="h-full w-full" /></div></div>, 'linear-gradient(180deg,#f4f6fb,#c9d5ee)')} />
      <Feature theme="light" reverse title="Grid" body="Define the questions once. Grid runs them across every document in the project and returns one cited answer per cell, ready to export." cta
        media={lightMedia(<GridSkeleton rows={5} />, '#5E6E8C')} />
      <Feature theme="light" title="Projects" body="One project per deal, matter or position. Files, questions, saved conversations and reports stay together, private to your account." cta
        media={lightMedia(<><StackCards labels={['Reports', 'Grid', 'Analyst', 'Files']} /></>, '#A5AEC3')} />
      <Feature theme="light" reverse title="Reports" body="Turn your project into a written memo. The draft is built from your documents and carries its sources, so review is a read, not a hunt." cta
        media={lightMedia(<div className="absolute inset-0 p-6"><BarField variant={1} /></div>, '#0d1830')} />
      <section className="theme-light sec-tight">
        <div className="wrap grid gap-8 md:grid-cols-3">
          {[[FileUp, 'Upload', 'PDF, DOCX, TXT, CSV and Markdown files are parsed on upload and stored privately.'], [Quote, 'Ask with sources', 'Every answer returns the quote it relied on, so you can verify it in seconds.'], [FileUp, 'Export', 'Take Grid results to your own models as CSV, and keep memos for review.']].map(([I, t, d]: any, i) => (
            <Reveal key={t} delay={i * 80}><div><I size={26} strokeWidth={1.2} /><h3 className="h-md mt-5">{t}</h3><p className="body-s mt-3 max-w-sm" style={{ color: 'var(--soft)' }}>{d}</p></div></Reveal>
          ))}
        </div>
      </section>
      <section className="theme-dark" style={{ padding: 'clamp(3rem,7vw,6rem) var(--gutter)' }}>
        <Reveal><figure className="mx-auto max-w-4xl text-center"><blockquote className="h-quote">“ Precision is not a feature. It is the reason the tool exists. ”</blockquote><figcaption className="mt-8 text-sm" style={{ color: '#a0a0a0' }}>DiligenceDesk design principle</figcaption></figure></Reveal>
      </section>
      <Compliance />
      <CtaBand title="Feel institutional intelligence at work" />
    </>
  );
}
