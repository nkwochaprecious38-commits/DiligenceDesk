import { Check } from 'lucide-react';
import { appCtx } from '@/lib/appctx';
import { PLANS, PAID_PLANS, checkoutUrl } from '@/lib/plans';
export const metadata = { title: 'Billing' };
export default async function Page({ searchParams }: { searchParams: Promise<{ checkout?: string; plan?: string }> }) {
  const c = await appCtx(); const sp = await searchParams; const cur = c.plan;
  const end = c.profile?.plan_period_end ? new Date(c.profile.plan_period_end) : null;
  return (
    <div className="mx-auto max-w-5xl">
      <p className="eyebrow">Billing</p><h1 className="h-lg mt-1 mb-6">Plan & billing</h1>
      {sp.checkout === 'success' && c.planId === 'free' && <div className="alert info mb-4" role="status">Thanks! We are waiting for Stripe to confirm your payment. Your plan activates automatically once it is verified — refresh in a moment. If it does not update within a few minutes, contact us.</div>}
      {sp.checkout === 'success' && c.planId !== 'free' && <div className="alert ok mb-4" role="status">Payment confirmed. Your {cur.name} plan is active.</div>}
      {c.profile?.plan_status === 'past_due' && <div className="alert err mb-4">Your last payment failed. Update your payment method in Stripe or contact us.</div>}
      <section className="card p-5" style={{ background: '#131010', borderColor: '#262220' }}>
        <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="eyebrow">Current plan</p><p className="serif mt-1 text-4xl" data-testid="current-plan">{cur.name}</p></div>
          <div className="text-right text-sm opacity-80">{cur.price ? `$${cur.price} / month` : 'Free'}{end && c.planId !== 'free' && <div className="opacity-60">Paid through {end.toLocaleDateString()}</div>}</div></div>
        <p className="body-s mt-3">{c.used.toLocaleString()} of {cur.credits.toLocaleString()} AI credits used this month · {cur.projects} projects · {cur.docsPerProject} documents per project</p>
      </section>
      <h2 className="mb-3 mt-8 font-medium">{c.planId === 'free' ? 'Upgrade' : 'Change plan'}</h2>
      <div className="grid gap-3 md:grid-cols-3">
        {PAID_PLANS.map((id) => { const p = PLANS[id]; const isCur = id === c.planId; return (
          <div key={id} className="card flex flex-col p-5" style={{ background: '#131010', borderColor: sp.plan === id ? '#465BFF' : p.highlight ? '#3043E0' : '#262220' }}>
            <div className="flex justify-between"><h3 className="text-lg font-medium">{p.name}</h3>{p.highlight && <span className="rounded-full bg-[#465BFF] px-2 py-0.5 text-xs">Popular</span>}</div>
            <p className="mt-3"><span className="serif text-5xl">${p.price}</span><span className="ml-1 text-sm opacity-60">/ month</span></p>
            <ul className="my-4 flex-1 space-y-2 text-sm">{p.features.slice(0, 5).map((f) => <li key={f} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#8ea1ff]" />{f}</li>)}</ul>
            {isCur ? <span className="btn btn-ghost pointer-events-none w-full" style={{ color: '#fff' }}>Current plan</span> : <a href={checkoutUrl(id, c.user.id, c.user.email ?? undefined)} className="btn w-full" data-testid={`checkout-${id}`}>{c.planId === 'free' ? 'Upgrade' : 'Switch'} to {p.name}</a>}
          </div>); })}
      </div>
      <p className="body-s mt-4">Checkout opens on Stripe. Your plan is activated only after Stripe confirms the payment to our server — returning from checkout alone does not change your plan. To cancel or change payment details, <a className="link-u" href="/contact">contact us</a>.</p>
    </div>
  );
}
