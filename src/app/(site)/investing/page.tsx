import type { Metadata } from 'next';
import { FileSearch, Mic, Library, ClipboardList, Presentation, Calculator } from 'lucide-react';
import { SolutionPage } from '@/components/SolutionPage';
export const metadata: Metadata = { title: 'For Investors', description: 'AI for public and private market investors: screen CIMs and data rooms, synthesize expert calls, and prepare IC memos with cited answers.' };
export default function Page() {
  return <SolutionPage d={{
    theme: 'blue', eyebrow: 'FOR INVESTORS',
    title: <>Cut Risk.<br /><em>Sharpen Returns.</em></>,
    lede: 'AI built for the rigor of public and private market investors who want to read more, find what matters sooner, and underwrite with conviction.',
    list: [
      { t: 'Move faster', d: 'Hand the reading and first-pass synthesis to the Analyst so your team can act while the window is still open.' },
      { t: 'Find your edge', d: 'Surface the clause, the footnote and the buried KPI that change the price, with the source quote attached.' },
      { t: 'Widen your capacity', d: 'Cover more situations, track more covenants and support more partners without growing headcount.' },
    ],
    useTitle: 'How investors use DiligenceDesk',
    uses: [
      { t: 'CIM & data room screening', d: 'Run a structured first pass over CIMs and data room files and find the deal drivers sooner.', icon: FileSearch },
      { t: 'Expert call synthesis', d: 'Upload transcripts and notes, then pull out the themes and contradictions across every call.', icon: Mic },
      { t: 'Company & portfolio libraries', d: 'Keep a searchable project per company or position that your whole team can question.', icon: Library },
      { t: 'IC memo preparation', d: 'Assemble positioning, risks and open questions from filings and call notes into a cited draft memo.', icon: ClipboardList },
      { t: 'Reports & summaries', d: 'Turn analysis into clean written summaries you can edit, export and share.', icon: Presentation },
      { t: 'Metric extraction', d: 'Pull the same metrics from every document into a grid and export it for your own models.', icon: Calculator },
    ],
    quote: 'Being slightly wrong costs the same as being completely wrong. Show the source.', quoteBy: 'DiligenceDesk design principle',
  }} />;
}
