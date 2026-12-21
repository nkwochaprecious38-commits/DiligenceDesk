import type { Metadata } from 'next';
import { SecondaryHero } from '@/components/sections';
import { SourceDirectory } from '@/components/SourceDirectory';
import { ContactForm } from '@/components/ContactForm';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Sources & Integrations', description: 'The file formats DiligenceDesk reads today and the sources on the roadmap.' };
export default function Page() {
  return (
    <>
      <SecondaryHero theme="dark" cta={false} title={<>Sources<br />and <em>Formats</em></>} lede="Bring your firm’s documents into one workspace. Uploads work today; direct connections are on the roadmap and labeled as such." />
      <section className="theme-dark sec-tight"><div className="wrap">
        <Reveal><h2 className="h-lg mb-10">One workspace,<br />every document</h2></Reveal>
        <SourceDirectory />
      </div></section>
      <section className="theme-light sec"><div className="wrap grid gap-12 md:grid-cols-2">
        <Reveal><div><h2 className="h-lg">Become a data, research or technology partner</h2><p className="lede mt-5 max-w-md" style={{ color: 'var(--soft)' }}>Tell us what you provide and how your customers use it. We will be in touch about the best way to connect.</p></div></Reveal>
        <Reveal delay={100}><ContactForm kind="partnership" cta="Submit inquiry" /></Reveal>
      </div></section>
    </>
  );
}
