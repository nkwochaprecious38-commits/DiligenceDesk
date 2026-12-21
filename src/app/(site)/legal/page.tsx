import type { Metadata } from 'next';
import { Landmark, ShieldCheck, Gavel, Handshake, Archive, Wand2 } from 'lucide-react';
import { SolutionPage } from '@/components/SolutionPage';
export const metadata: Metadata = { title: 'For Lawyers', description: 'AI for legal teams: accelerate due diligence and contract review with clause-level citations.' };
export default function Page() {
  return <SolutionPage d={{
    theme: 'sand', eyebrow: 'FOR LAWYERS',
    title: <>Win Clients.<br /><em>Keep Clients.</em></>,
    lede: 'Built for legal teams that need to answer faster, advise better and become the adviser clients rely on, with every point traceable to the clause.',
    list: [
      { t: 'Close deals faster', d: 'Speed up diligence and contract review so every client deadline is met without cutting corners.' },
      { t: 'Grow your practice', d: 'Free your people from repetitive document work so they can do the work that earns repeat instructions.' },
      { t: 'Go deeper on every matter', d: 'Spend your hours where your thinking shapes the outcome, not on locating the clause.' },
    ],
    useTitle: <>How lawyers<br />use DiligenceDesk</>,
    uses: [
      { t: 'Banking & finance', d: 'Pull covenants, definitions and baskets from credit agreements into a comparable grid.', icon: Landmark },
      { t: 'Due diligence', d: 'Run buy-side and sell-side review across contracts, with flagged risks and source quotes.', icon: ShieldCheck },
      { t: 'Capital markets', d: 'Turn filings and offering documents into a searchable base for drafting.', icon: Gavel },
      { t: 'Fund & investor terms', d: 'Compare side letters and fund documents for terms that deviate from your standard.', icon: Handshake },
      { t: 'Matter libraries', d: 'Keep prior work in a project your team can question and reuse on future matters.', icon: Archive },
      { t: 'Firm-specific questions', d: 'Define the columns and questions your practice asks every time, and rerun them on each deal.', icon: Wand2 },
    ],
    quote: 'Cite the clause. Quote the page. Let the lawyer decide.', quoteBy: 'DiligenceDesk design principle',
  }} />;
}
