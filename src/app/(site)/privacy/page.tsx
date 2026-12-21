import type { Metadata } from 'next'; import { LegalDoc } from '@/components/LegalDoc';
export const metadata: Metadata = { title: 'Privacy Policy' };
export default function Page() { return <LegalDoc title="Privacy Policy" sections={[
  ['What we collect', ['Account data: your email address, name and password credentials (handled by our authentication provider).', 'Content you provide: documents you upload, questions you ask, grid definitions and generated reports.', 'Usage data: credits consumed, feature usage and basic technical logs needed to run and secure the service.']],
  ['How we use it', ['To provide the service, including sending relevant document text to an AI model provider to answer your request; to bill you; to secure the service; and to respond to your messages.', 'We do not use your documents, prompts or outputs to train models, and we do not sell your data.']],
  ['Where it is stored', ['Data is stored with our infrastructure provider (Supabase) with encryption at rest and in transit, and protected by row-level security so that records are only accessible to the account that owns them.']],
  ['Sub-processors', ['Supabase (authentication, database, file storage), Google (Gemini API for AI processing), and Stripe (payments). Stripe handles card details; we never see or store them.']],
  ['Your choices', ['You can delete documents and projects at any time from the app. To request deletion of your account or a copy of your data, contact us.']],
  ['Contact', ['Questions about this policy? Use the contact page on this website.']],
]} />; }
