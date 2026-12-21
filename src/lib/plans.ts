// Single source of truth for plans, limits and credit costs.
// Prices come from the product owner: $47 / $57 / $97 (billed monthly — see docs/ASSUMPTIONS.md).
export type PlanId = 'free' | 'starter' | 'professional' | 'firm';

export interface Plan {
  id: PlanId; name: string; price: number; blurb: string;
  credits: number; projects: number; docsPerProject: number; maxFileMb: number;
  features: string[]; link?: string; amountCents?: number; highlight?: boolean;
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: 'free', name: 'Trial', price: 0, blurb: 'Try the full workflow on one deal.',
    credits: 25, projects: 1, docsPerProject: 5, maxFileMb: 5,
    features: ['1 project', '5 documents per project', '25 AI credits / month', 'Cited answers in Analyst', 'Grid with CSV export'],
  },
  starter: {
    id: 'starter', name: 'Starter', price: 47, blurb: 'For an individual analyst or associate.',
    credits: 400, projects: 5, docsPerProject: 25, maxFileMb: 10, amountCents: 4700,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || 'https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00',
    features: ['5 projects', '25 documents per project', '400 AI credits / month', 'Analyst with citations', 'Grid + CSV export', 'Email support'],
  },
  professional: {
    id: 'professional', name: 'Professional', price: 57, blurb: 'For deal teams running several processes.',
    credits: 1000, projects: 20, docsPerProject: 75, maxFileMb: 15, amountCents: 5700, highlight: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_PROFESSIONAL || 'https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01',
    features: ['20 projects', '75 documents per project', '1,000 AI credits / month', 'Analyst with citations', 'Grid + CSV export', 'Memo reports', 'Priority support'],
  },
  firm: {
    id: 'firm', name: 'Firm', price: 97, blurb: 'For firms that run diligence at volume.',
    credits: 3000, projects: 100, docsPerProject: 200, maxFileMb: 25, amountCents: 9700,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_FIRM || 'https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02',
    features: ['100 projects', '200 documents per project', '3,000 AI credits / month', 'Analyst with citations', 'Grid + CSV export', 'Memo reports', 'Priority support'],
  },
};
export const PAID_PLANS: PlanId[] = ['starter', 'professional', 'firm'];

// Credit cost per AI operation (deterministic, enforced server-side).
export const COST = { ask: 1, gridCell: 1, report: 5 } as const;

export const planByAmount = (cents: number): PlanId | null =>
  PAID_PLANS.find((p) => PLANS[p].amountCents === cents) ?? null;

export function checkoutUrl(plan: PlanId, userId?: string, email?: string) {
  const base = PLANS[plan].link; if (!base) return '#';
  const u = new URL(base);
  if (userId) u.searchParams.set('client_reference_id', userId);
  if (email) u.searchParams.set('prefilled_email', email);
  return u.toString();
}
