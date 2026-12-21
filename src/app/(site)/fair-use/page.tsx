import type { Metadata } from 'next'; import { LegalDoc } from '@/components/LegalDoc';
export const metadata: Metadata = { title: 'Fair Use Policy' };
export default function Page() { return <LegalDoc title="Fair Use Policy" sections={[
  ['Purpose', ['Plans include a monthly allowance of AI credits and defined limits on projects and documents. This policy keeps the service reliable for everyone.']],
  ['Do not', ['Upload content you do not have the right to use; attempt to access another account’s data; probe, overload or reverse engineer the service; use the service to build a competing model; or automate usage in a way that circumvents plan limits.']],
  ['Enforcement', ['We may rate-limit, suspend or close accounts that breach this policy, with notice where practical.']],
]} />; }
