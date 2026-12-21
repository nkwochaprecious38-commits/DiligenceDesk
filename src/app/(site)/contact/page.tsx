import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Contact', description: 'Contact the DiligenceDesk team.' };
export default function Page() {
  return (
    <section className="theme-pale" style={{ padding: 'clamp(8rem,13vw,11rem) 0 6rem' }}><div className="wrap grid gap-12 md:grid-cols-2">
      <Reveal><div><h1 className="h-xl">Talk to us.</h1><p className="lede mt-6 max-w-md" style={{ color: 'var(--soft)' }}>Questions about the product, pricing, security or your account? Send a note and we will reply by email.</p></div></Reveal>
      <Reveal delay={100}><div className="card p-6"><ContactForm kind="contact" /></div></Reveal>
    </div></section>
  );
}
