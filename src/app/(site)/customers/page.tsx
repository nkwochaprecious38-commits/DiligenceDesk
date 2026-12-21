import type { Metadata } from 'next';
import { SecondaryHero, CtaBand } from '@/components/sections';
import { Reveal } from '@/components/Reveal';
import { BarField } from '@/components/art';
export const metadata: Metadata = { title: 'Customers', description: 'Who DiligenceDesk is built for, and the workflows teams run on it.' };
const STORIES: [string, string, string][] = [
  ['Private credit', 'From agreement library to covenant table', 'Upload a library of credit agreements, define columns for leverage tests, baskets and change-of-control terms, and read the whole portfolio in one grid.'],
  ['Private equity', 'Screening a data room against criteria', 'Turn your investment criteria into questions, run them across every CIM and data room file, and carry the answers into a memo draft.'],
  ['Investment banking', 'Answering buyer questions on deadline', 'Keep the room in one project and answer each question with the passage that supports it.'],
  ['Law', 'Clause comparison across a contract set', 'Find the same provision in every contract and see precisely where the language departs from your standard.'],
  ['Corporate development', 'Board prep from public documents', 'Gather peer filings and call transcripts into a project and ask what changed since last quarter.'],
];
export default function Page() {
  return (
    <>
      <SecondaryHero theme="dark" cta={false} title={<>Made for teams<br />driving <em>High-Stakes</em><br />Decisions</>} />
      <section className="theme-dark sec-tight"><div className="wrap">
        <Reveal><h2 className="h-lg mb-6">Workflows teams run</h2><p className="body-s mb-12 max-w-xl">DiligenceDesk is new. These are illustrative workflows based on how the product works, not customer case studies or endorsements.</p></Reveal>
        <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
          {STORIES.map(([a, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 70}><div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-lg border p-6" style={{ borderColor: '#262220', background: '#0b1428' }}>
              <div className="absolute inset-0 opacity-40"><BarField variant={(i % 3) + 1} /></div>
              <div className="relative"><p className="eyebrow mb-3" style={{ color: '#8ea1ff' }}>{a}</p><h3 className="text-2xl font-medium leading-tight">{t}</h3><p className="body-s mt-3" style={{ color: '#b7b2ac' }}>{d}</p></div>
            </div></Reveal>
          ))}
        </div>
      </div></section>
      <section className="theme-dark sec-tight"><div className="wrap grid gap-3 md:grid-cols-3">
        {[['Early-access pricing', 'Plans start at $47 per month, with a free trial that needs no card.'], ['Direct line to the team', 'Questions and feature requests go straight to the people building the product.'], ['Honest roadmap', 'Anything not built yet is labeled as planned, never presented as live.']].map(([t, d]) => (
          <div key={t} className="rounded-lg border p-6" style={{ borderColor: '#262220' }}><h3 className="h-md">{t}</h3><p className="body-s mt-3" style={{ color: '#a09b95' }}>{d}</p></div>
        ))}
      </div></section>
      <CtaBand title="See DiligenceDesk on your own work." />
    </>
  );
}
