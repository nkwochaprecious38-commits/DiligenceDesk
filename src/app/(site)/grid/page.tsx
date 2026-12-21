import type { Metadata } from 'next';
import { Layers, FileSearch, FileOutput, Workflow, ListChecks, Table2, Quote, Download, RefreshCw, Columns3, Landmark, Scale, Building2, TrendingUp } from 'lucide-react';
import { SecondaryHero, ListModule, Feature, UseCases, Compliance, CtaBand } from '@/components/sections';
import { GridSkeleton, BarField } from '@/components/art';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Grid', description: 'Grid runs the same questions across every document in a project and returns one cited answer per cell.' };
const m = (n: React.ReactNode, bg: string) => <div className="absolute inset-0" style={{ background: bg }}>{n}</div>;
export default function Page() {
  return (
    <>
      <SecondaryHero theme="dark" title={<>Grid<br /><em>Ask every document</em></>} lede="Define the questions once, then run them across the whole project and read the answers side by side." extra={<div className="mx-auto mt-10 flex max-w-xl flex-wrap justify-center gap-2 text-sm">{['Investing', 'Banking', 'Legal', 'Corporate'].map((t) => <span key={t} className="rounded-full border px-4 py-1.5" style={{ borderColor: '#333' }}>{t}</span>)}</div>} />
      <ListModule items={[
        { t: 'Context is finite', d: 'No reader, human or machine, can hold a whole deal in mind. Grid reads each document on its own and keeps the answers apart.' },
        { t: 'Diligence is data-heavy', d: 'Hundreds of files and the same dozen questions. That shape of work is what a grid is for.' },
        { t: 'Every process is different', d: 'Your columns are your own. Rename, reword and rerun them as the deal and your understanding change.' },
      ]} />
      <section className="theme-dark" style={{ padding: 'clamp(3rem,7vw,6rem) var(--gutter) 1rem' }}><Reveal><h2 className="h-lg text-center">Scale the work,<br />keep the judgment</h2></Reveal></section>
      <Feature title="Ask once, answer everywhere" body="Add a question as a column and Grid answers it for every document in the project, one cell at a time." media={m(<GridSkeleton rows={5} />, '#5E6E8C')} />
      <Feature reverse title="Every cell is cited" body="Each answer carries the supporting quote from its source file. If the document does not say, the cell says so." media={m(<div className="absolute inset-0 p-8"><BarField variant={2} /></div>, '#0d1830')} />
      <Feature title="Shape the columns" body="Add, edit and delete columns as your thinking evolves. Reword a question and rerun it for a clean comparison." media={m(<GridSkeleton cols={3} rows={4} />, '#8E93AE')} />
      <Feature reverse title="Take it with you" body="Export the whole grid, answers and citations included, as CSV for your own models and trackers." media={m(<div className="absolute inset-0 p-8"><BarField variant={0} /></div>, '#8E93AE')} />
      <Feature title="Control every step" body="Check the work as you go. Open a cell, read the quote, and correct the question if it missed the point." media={m(<GridSkeleton cols={4} rows={3} />, '#3a4766')} />
      <UseCases title="How teams use Grid" items={[
        { t: 'Credit', d: 'Extract covenants and capital structure terms from agreements, and flag where documentation is unusual.', icon: Landmark },
        { t: 'Private equity', d: 'Screen a data room against investment criteria and carry the results into an IC memo draft.', icon: TrendingUp },
        { t: 'Banking', d: 'Compare companies on the same facts pulled from their own filings and presentations.', icon: Table2 },
        { t: 'Legal', d: 'Find the same clause across every contract and see where the language differs.', icon: Scale },
        { t: 'Consulting', d: 'Break a document set into sections and pull each one into a structured summary.', icon: Layers },
        { t: 'Corporate development', d: 'Screen a market against your criteria, and build a target list from the answers.', icon: Building2 },
      ]} />
      <Compliance />
      <CtaBand title="Build your first grid" />
    </>
  );
}
