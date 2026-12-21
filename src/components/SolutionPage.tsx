import { type LucideIcon } from 'lucide-react';
import { SecondaryHero, ListModule, UseCases, Compliance, CtaBand } from './sections';
import { Reveal } from './Reveal';

export interface SolutionData {
  theme: 'blue' | 'light' | 'sand'; eyebrow: string; title: React.ReactNode; lede: string;
  list: { t: string; d: string }[]; useTitle: React.ReactNode; uses: { t: string; d: string; icon: LucideIcon }[];
  quote: string; quoteBy: string;
}
export function SolutionPage({ d }: { d: SolutionData }) {
  return (
    <>
      <SecondaryHero theme={d.theme} eyebrow={d.eyebrow} title={d.title} lede={d.lede} />
      <ListModule items={d.list} />
      <UseCases title={d.useTitle} items={d.uses} />
      <section className="theme-dark" style={{ padding: 'clamp(3rem,7vw,6rem) var(--gutter)' }}>
        <Reveal><figure className="mx-auto max-w-4xl text-center">
          <blockquote className="h-quote">“ {d.quote} ”</blockquote>
          <figcaption className="mt-8 text-sm" style={{ color: '#a0a0a0' }}>{d.quoteBy}</figcaption>
        </figure></Reveal>
      </section>
      <Compliance />
      <CtaBand title="Feel institutional intelligence at work" />
    </>
  );
}
