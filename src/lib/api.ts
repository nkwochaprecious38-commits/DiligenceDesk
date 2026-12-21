import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { PLANS, type PlanId } from '@/lib/plans';

export const json = (data: unknown, status = 200) => NextResponse.json(data, { status });
export const fail = (message: string, status = 400, extra: Record<string, unknown> = {}) => NextResponse.json({ error: message, ...extra }, { status });

/** Resolves the signed-in user, their profile and effective plan (expired paid plans fall back to free). */
export async function session() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return null;
  const { data: profile } = await sb.from('dd_profiles').select('*').eq('id', user.id).maybeSingle();
  let planId = ((profile?.plan as PlanId) || 'free');
  const end = profile?.plan_period_end ? new Date(profile.plan_period_end) : null;
  if (planId !== 'free' && (profile?.plan_status !== 'active' || (end && end.getTime() < Date.now()))) planId = 'free';
  return { sb, user, profile, planId, plan: PLANS[planId] };
}
export type Session = NonNullable<Awaited<ReturnType<typeof session>>>;

export async function monthUsed(sb: Session['sb'], userId: string): Promise<number> {
  const start = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1)).toISOString();
  const { data } = await sb.from('dd_usage_events').select('credits').eq('user_id', userId).gte('created_at', start);
  return (data ?? []).reduce((n, r) => n + (r.credits as number), 0);
}

/** True when the user's remaining monthly allowance covers `amount`. Checked BEFORE an AI call. */
export async function hasCredits(s: Session, amount: number) { return (await monthUsed(s.sb, s.user.id)) + amount <= s.plan.credits; }
/** Records usage AFTER a successful AI result (failed requests are never billed). */
export async function charge(s: Session, kind: 'ask' | 'grid_cell' | 'report', amount: number, projectId: string) {
  const { error } = await s.sb.rpc('dd_charge', { p_kind: kind, p_amount: amount, p_project: projectId });
  if (error) throw new Error(error.message);
}

export async function notify(s: Session, title: string, body: string) {
  await s.sb.from('dd_notifications').insert({ user_id: s.user.id, title, body });
}
