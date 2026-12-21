import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { PLANS, COST } from '@/lib/plans';
import { PlanButton } from '@/components/PlanButton';
import { SecondaryHero, CtaBand } from '@/components/sections';
import { Reveal } from '@/components/Reveal';
export const metadata: Metadata = { title: 'Pricing', description: 'Simple monthly plans for DiligenceDesk: $47, $57 and $97, with a free trial.' };
const FAQ: [string, string][] = [
  ['What is a credit?', `Credits meter AI work. An Analyst question costs ${COST.ask} credit, each Grid cell costs ${COST.gridCell}, and a Report costs ${COST.report}. Your balance is always visible in the app.`],
  ['Do credits roll over?', 'No. Your allowance resets each month.'],
  ['How does billing work?', 'Plans are paid through Stripe Checkout. Your plan is activated once Stripe confirms the payment, usually within moments.'],
  ['Can I cancel?', 'Yes, at any time. You keep access until the end of the period you have paid for.'],
  ['Is my data used for training?', 'No. Your documents, prompts and outputs are never used to train models.'],
  ['What happens if I run out of credits?', 'AI actions pause until the next reset or until you upgrade. Your documents and past results remain available.'],
];
export default function Page() {
  const list = [PLANS.free, PLANS.starter, PLANS.professional, PLANS.firm];
  return (
    <>
      <SecondaryHero theme="blue" cta={false} eyebrow="PRICING" title={<>Simple plans.<br /><em>Serious work.</em></>} lede="Start free. Upgrade when your team is ready. Every plan includes cited answers." />
      <section className="theme-dark sec-tight"><div className="wrap">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 70}><div className="flex h-full flex-col rounded-xl border p-7" style={{ borderColor: p.highlight ? '#465BFF' : '#262220', background: p.highlight ? 'linear-gradient(180deg,#141a3d,#131010)' : '#131010' }}>
              <div className="flex items-center justify-between"><h3 className="text-xl font-medium">{p.name}</h3>{p.highlight && <span className="rounded-full bg-[#465BFF] px-2.5 py-0.5 text-xs">Most popular</span>}</div>
              <p className="body-s mt-2 min-h-[2.8rem]" style={{ color: '#a09b95' }}>{p.blurb}</p>
              <p className="mt-6"><span className="serif text-6xl">${p.price}</span><span className="ml-1 text-sm" style={{ color: '#9a9a9a' }}>{p.price ? '/ month' : 'free'}</span></p>
              <div className="my-6"><PlanButton plan={p.id} highlight={p.highlight} free={p.id === 'free'} /></div>
              <ul className="space-y-3 text-[.92rem]">{p.features.map((f) => <li key={f} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-[#8ea1ff]" />{f}</li>)}</ul>
            </div></Reveal>
          ))}
        </div>
        <p className="body-s mt-6 text-center">Prices in USD, billed monthly. Payments are processed by Stripe.</p>
      </div></section>
      <section className="theme-dark sec"><div className="wrap">
        <h2 className="h-lg mb-10">Compare plans</h2>
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: '#262220' }}><table className="tbl" style={{ minWidth: 640 }}>
          <thead><tr><th></th>{list.map((p) => <th key={p.id}>{p.name}</th>)}</tr></thead>
          <tbody>{([['Price / month', (p: any) => (p.price ? `$${p.price}` : 'Free')], ['AI credits / month', (p: any) => p.credits.toLocaleString()], ['Projects', (p: any) => p.projects], ['Documents per project', (p: any) => p.docsPerProject], ['Max file size', (p: any) => `${p.maxFileMb} MB`], ['Memo reports', (p: any) => (p.id === 'professional' || p.id === 'firm' ? '✓' : '—')]] as const).map(([l, f]) => (
            <tr key={l}><td className="font-medium">{l}</td>{list.map((p) => <td key={p.id}>{f(p)}</td>)}</tr>))}</tbody>
        </table></div>
      </div></section>
      <section className="theme-dark sec" style={{ paddingTop: 0 }}><div className="wrap max-w-4xl">
        <h2 className="h-lg mb-10">Questions</h2>
        {FAQ.map(([q, a]) => (<details key={q} className="group border-t py-5" style={{ borderColor: '#262220' }}><summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">{q}<span className="text-2xl transition group-open:rotate-45">+</span></summary><p className="body-s mt-3 max-w-2xl" style={{ color: '#b7b2ac' }}>{a}</p></details>))}
        <div className="border-t" style={{ borderColor: '#262220' }} />
      </div></section>
      <CtaBand title="Start with a free trial" />
    </>
  );
}
