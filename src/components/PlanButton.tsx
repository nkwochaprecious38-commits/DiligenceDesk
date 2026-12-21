'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { checkoutUrl, type PlanId } from '@/lib/plans';
export function PlanButton({ plan, highlight, free }: { plan: PlanId; highlight?: boolean; free?: boolean }) {
  const [u, setU] = useState<{ id: string; email: string } | null>(null);
  useEffect(() => { createClient().auth.getSession().then(({ data }) => { const s = data.session; if (s) setU({ id: s.user.id, email: s.user.email! }); }); }, []);
  const cls = `btn btn-lg w-full ${highlight ? '' : 'btn-2'}`;
  if (free) return <Link href={u ? '/app' : '/signup'} className={cls}>{u ? 'Open dashboard' : 'Start free'}</Link>;
  if (u) return <a href={checkoutUrl(plan, u.id, u.email)} className={cls} data-testid={`checkout-${plan}`}>Upgrade to {plan[0].toUpperCase() + plan.slice(1)}</a>;
  return <Link href={`/signup?plan=${plan}`} className={cls} data-testid={`signup-${plan}`}>Get started</Link>;
}
