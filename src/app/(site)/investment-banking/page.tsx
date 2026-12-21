import type { Metadata } from 'next';
import { FileText, FolderSearch, BarChart3, Scale, Radar, Users } from 'lucide-react';
import { SolutionPage } from '@/components/SolutionPage';
export const metadata: Metadata = { title: 'For Bankers', description: 'Domain-focused AI for M&A, coverage, leveraged finance and capital markets teams.' };
export default function Page() {
  return <SolutionPage d={{
    theme: 'light', eyebrow: 'FOR BANKERS',
    title: <>Drafts Done.<br /><em>Deals Won.</em></>,
    lede: 'AI for M&A, coverage, leveraged finance and capital markets teams who need to turn documents into answers before the next call.',
    list: [
      { t: 'Focus on the work that wins', d: 'Pull the numbers and the facts out of the files fast, so the hours go to judgment and the pitch.' },
      { t: 'Find your next mandate', d: 'Scan filings, transcripts and notes across your coverage universe for the ideas worth taking to a client.' },
      { t: 'Get more from your team', d: 'Give associates the capacity to pitch more, go deeper on each situation and arrive better prepared.' },
    ],
    useTitle: 'How bankers use DiligenceDesk',
    uses: [
      { t: 'CIM drafting support', d: 'Synthesize filings, transcripts and management notes into the facts a CIM needs, each with a source.', icon: FileText },
      { t: 'Data room Q&A', d: 'Answer buyer questions fast, with every answer pulled from the documents in the room.', icon: FolderSearch },
      { t: 'Valuation inputs', d: 'Extract the same financial metrics from every company file and export them to your comps model.', icon: BarChart3 },
      { t: 'Precedent benchmarking', d: 'Compare deal terms, fee language and conditions across precedent agreements in one grid.', icon: Scale },
      { t: 'Origination signals', d: 'Read new filings and notes in bulk to spot the events and changes worth a call.', icon: Radar },
      { t: 'Buyer & investor mapping', d: 'Summarize mandates and transaction history from the files you have into target lists.', icon: Users },
    ],
    quote: 'Raise the quality floor of every deliverable without adding a single head.', quoteBy: 'DiligenceDesk design principle',
  }} />;
}
