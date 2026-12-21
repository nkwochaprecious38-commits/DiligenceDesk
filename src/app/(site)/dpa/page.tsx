import type { Metadata } from 'next'; import { LegalDoc } from '@/components/LegalDoc';
export const metadata: Metadata = { title: 'Data Processing' };
export default function Page() { return <LegalDoc title="Data Processing" sections={[
  ['Roles', ['For content you upload, you are the controller and DiligenceDesk is the processor. We process that content only on your instructions, to provide the service.']],
  ['Security measures', ['Encryption in transit (TLS 1.2+) and at rest (AES-256); per-account isolation through row-level security; private storage buckets; authenticated access to all application routes.']],
  ['Sub-processors', ['Supabase (hosting, database, storage, authentication), Google (AI processing via the Gemini API), Stripe (payments). We will update this list when it changes.']],
  ['Deletion and return', ['You can delete your content at any time. On account closure we delete your content within a reasonable period, except where retention is required by law.']],
  ['Requests', ['Contact us to request a signed data processing agreement or to exercise data subject rights.']],
]} />; }
