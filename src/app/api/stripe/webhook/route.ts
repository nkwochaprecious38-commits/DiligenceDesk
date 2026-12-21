import crypto from 'crypto';
import { adminClient } from '@/lib/supabase/admin';
import { planByAmount, PLANS } from '@/lib/plans';
export const runtime = 'nodejs'; export const dynamic = 'force-dynamic';

/** Verifies Stripe's `Stripe-Signature` header (HMAC-SHA256 over `${t}.${rawBody}`), with a 5 minute tolerance. */
function verify(raw: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => { const i = p.indexOf('='); return [p.slice(0, i), p.slice(i + 1)]; }));
  const t = Number(parts.t); const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex');
  return sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}
const iso = (sec: number) => new Date(sec * 1000).toISOString();

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.SUPABASE_SERVICE_ROLE_KEY) return new Response('Webhook not configured', { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get('stripe-signature'), secret)) return new Response('Invalid signature', { status: 400 });
  const event = JSON.parse(raw); const db = adminClient(); const obj = event.data?.object ?? {};

  const seen = await db.from('dd_stripe_events').insert({ id: event.id, type: event.type });
  if (seen.error) return Response.json({ received: true, duplicate: true }); // already processed (unique violation)

  try {
    if (event.type === 'checkout.session.completed') {
      if (obj.payment_status !== 'paid' && obj.payment_status !== 'no_payment_required') return Response.json({ received: true, skipped: 'unpaid' });
      const plan = planByAmount(obj.amount_subtotal ?? obj.amount_total ?? -1);
      if (!plan) { console.warn('stripe webhook: no plan matches amount', obj.amount_total); return Response.json({ received: true, skipped: 'unknown amount' }); }
      let userId: string | null = obj.client_reference_id || null;
      if (!userId) { const email = (obj.customer_details?.email || obj.customer_email || '').toLowerCase(); if (email) { const { data } = await db.from('dd_profiles').select('id').ilike('email', email).maybeSingle(); userId = data?.id ?? null; } }
      if (!userId) return Response.json({ received: true, skipped: 'no matching user' });
      const periodEnd = new Date(Date.now() + 31 * 86400_000).toISOString();
      await db.from('dd_profiles').update({ plan, plan_status: 'active', plan_period_end: periodEnd, stripe_customer_id: obj.customer ?? null, stripe_subscription_id: obj.subscription ?? null }).eq('id', userId);
      await db.from('dd_notifications').insert({ user_id: userId, title: `${PLANS[plan].name} plan activated`, body: `Your payment was confirmed. You now have ${PLANS[plan].credits.toLocaleString()} AI credits per month.` });
    } else if (event.type === 'invoice.paid' && obj.customer) {
      const end = obj.lines?.data?.[0]?.period?.end;
      if (end) await db.from('dd_profiles').update({ plan_status: 'active', plan_period_end: iso(end) }).eq('stripe_customer_id', obj.customer);
    } else if (event.type === 'invoice.payment_failed' && obj.customer) {
      await db.from('dd_profiles').update({ plan_status: 'past_due' }).eq('stripe_customer_id', obj.customer);
    } else if (event.type === 'customer.subscription.deleted' && obj.customer) {
      await db.from('dd_profiles').update({ plan: 'free', plan_status: 'canceled', stripe_subscription_id: null }).eq('stripe_customer_id', obj.customer);
    }
  } catch (e) {
    await db.from('dd_stripe_events').delete().eq('id', event.id); // allow Stripe to retry
    console.error('stripe webhook error', e); return new Response('Handler error', { status: 500 });
  }
  return Response.json({ received: true });
}
