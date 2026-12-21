import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Partnerships', description: 'Partner with DiligenceDesk as a data, research or technology provider.' };
export default function Page() {
  return (
    <section className="theme-pale" style={{ padding: 'clamp(8rem,13vw,11rem) 0 6rem' }}><div className="wrap grid gap-12 md:grid-cols-2">
      <Reveal><div><h1 className="h-xl">Built for serious work.</h1><p className="lede mt-6 max-w-md" style={{ color: 'var(--soft)' }}>If you provide data, research or technology that finance and legal teams rely on, we would like to hear how our products could work together.</p></div></Reveal>
      <Reveal delay={100}><div className="card p-6"><h2 className="mb-5 text-xl font-medium">Partnerships inquiry</h2><ContactForm kind="partnership" cta="Submit inquiry" /></div></Reveal>
    </div></section>
  );
}
