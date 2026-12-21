import type { Metadata } from 'next';
import Link from 'next/link';
import { SecondaryHero, Values, Compliance } from '@/components/sections';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Security & Privacy', description: 'How DiligenceDesk protects your documents: isolation, encryption, access control and no model training on your data.' };
export default function Page() {
  return (
    <>
      <SecondaryHero theme="pale" cta={false} eyebrow="SECURITY AND PRIVACY" title={<>Move <em>Fast.</em><br />Stay <em>Safe.</em></>} lede="DiligenceDesk is designed around one assumption: the documents you upload are confidential." />
      <Values theme="pale" title="Secure, private and verifiable" items={[
        { t: 'Never trained on your data', d: 'Your documents, prompts and outputs are not used by DiligenceDesk to train any model. Documents are sent to the model provider only to answer your request.' },
        { t: 'Private data stays private', d: 'Every record and file is tied to your user id and protected by row-level security in the database. Other customers cannot query yours.' },
        { t: 'Authenticated access only', d: 'All application routes require a signed-in session. Passwords are handled by Supabase Auth and are never stored by our application code.' },
        { t: 'Encrypted in transit and at rest', d: 'Traffic is protected with TLS 1.2+. Database and file storage are encrypted at rest with AES-256 by our infrastructure provider.' },
        { t: 'Full control of your files', d: 'Delete a document or a whole project at any time. Files live in a private bucket that is never publicly listed.' },
      ]} />
      <Compliance title="Security practices we build on" />
      <section className="theme-dark sec-tight"><div className="wrap">
        <Reveal><h2 className="h-md mb-8">Learn more</h2></Reveal>
        {[['Privacy Policy', '/privacy'], ['Data Processing Agreement', '/dpa'], ['Fair Use Policy', '/fair-use'], ['Terms of Service', '/terms-of-service']].map(([t, h]) => (
          <Link key={h} href={h} className="flex items-center justify-between border-t py-6 text-xl transition hover:pl-2" style={{ borderColor: '#262220' }}>{t}<span>→</span></Link>
        ))}<div className="border-t" style={{ borderColor: '#262220' }} />
        <p className="body-s mt-8 max-w-2xl">We do not currently hold third-party compliance certifications such as SOC 2 or ISO 27001 and do not claim them. Our infrastructure providers publish their own attestations. Questions? <Link className="link-u" href="/contact">Contact us</Link>.</p>
      </div></section>
    </>
  );
}
