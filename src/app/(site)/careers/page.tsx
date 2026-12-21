import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Careers', description: 'Join DiligenceDesk. No open roles are listed today; tell us how you could help.' };
export default function Page() {
  return (
    <>
      <section className="theme-light" style={{ padding: 'clamp(8rem,14vw,12rem) var(--gutter) clamp(3rem,6vw,5rem)' }}>
        <div className="wrap text-center"><h1 className="h-xl"><span className="uppercase">Come</span> <em>build</em><br />the <em>new</em> <span className="uppercase">standard</span></h1>
          <p className="eyebrow mt-10" style={{ letterSpacing: '.14em' }}>[ 0 open positions ]</p>
          <p className="lede mx-auto mt-5 max-w-xl" style={{ color: 'var(--soft)' }}>We are a small team and are not advertising roles right now. If you are great at something we need, we would still like to hear from you.</p>
        </div>
      </section>
      <section className="theme-pale sec"><div className="wrap grid gap-12 md:grid-cols-2">
        <Reveal><div><h2 className="h-lg">Great work happens when people care.</h2><p className="lede mt-5 max-w-md" style={{ color: 'var(--soft)' }}>The problems here are hard: dense documents, high stakes and users who cannot afford a wrong answer. We are looking for people who want ownership of difficult things done properly.</p>
          <ul className="mt-8 space-y-3 text-[1rem]">{['Engineers who like data, search and careful systems', 'Finance and legal practitioners who want to shape a product', 'Designers who care about dense, serious interfaces'].map((x) => <li key={x} className="border-t pt-3" style={{ borderColor: 'var(--bd)' }}>{x}</li>)}</ul></div></Reveal>
        <Reveal delay={100}><div className="card p-6"><h3 className="mb-5 text-xl font-medium">Introduce yourself</h3><ContactForm kind="careers" cta="Send introduction" showCompany={false} placeholder="What would you work on, and what have you built or done that shows it?" /></div></Reveal>
      </div></section>
    </>
  );
}
