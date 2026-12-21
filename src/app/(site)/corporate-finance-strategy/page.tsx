import type { Metadata } from 'next';
import { Presentation, Globe2, Eye, FileCheck2, Files, LockKeyhole } from 'lucide-react';
import { SolutionPage } from '@/components/SolutionPage';
export const metadata: Metadata = { title: 'For Corporate Teams', description: 'AI for corporate strategy and finance teams: board prep, market intelligence and contract review at scale.' };
export default function Page() {
  return <SolutionPage d={{
    theme: 'blue', eyebrow: 'FOR CORPORATE TEAMS',
    title: <>Join More<br /><em>Dots.</em></>,
    lede: 'Designed for corporate strategy and finance teams who need to out-prepare the room.',
    list: [
      { t: 'Create more impact', d: 'Give teams the tools to move faster and deliver high-quality work without starting from a blank page.' },
      { t: 'Make it efficient', d: 'Remove the busywork so the hours go to strategic analysis.' },
      { t: 'Deliver with confidence', d: 'Support deals, risk reviews and investor prep with analysis grounded in real documents.' },
    ],
    useTitle: 'How corporate teams use DiligenceDesk',
    uses: [
      { t: 'Board & investor prep', d: 'Digest transcripts, peer filings and analyst notes before calls, board meetings and roadshows.', icon: Presentation },
      { t: 'Market intelligence', d: 'Gather what competitors and industry reports say, and keep it in one questionable place.', icon: Globe2 },
      { t: 'Shareholder monitoring', d: 'Keep IR and legal aligned by reading holder correspondence and notes in bulk.', icon: Eye },
      { t: 'Contract review', d: 'Review contracts at scale for key terms, obligations and deviations from standard forms.', icon: FileCheck2 },
      { t: 'Document analysis at scale', d: 'Extract data from many files into a single grid for regulatory and program work.', icon: Files },
      { t: 'Never trained on your data', d: 'Your documents, prompts and outputs are not used by DiligenceDesk to train any model.', icon: LockKeyhole },
    ],
    quote: 'Strategy is better when every slide can point to its source.', quoteBy: 'DiligenceDesk design principle',
  }} />;
}
