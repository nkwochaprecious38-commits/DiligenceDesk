import { json } from '@/lib/api';
// Non-sensitive readiness report: which integrations are configured (never returns secret values).
export async function GET() {
  return json({
    ok: true,
    supabase: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    ai: Boolean(process.env.GEMINI_API_KEY),
    stripeWebhook: Boolean(process.env.STRIPE_WEBHOOK_SECRET && process.env.SUPABASE_SERVICE_ROLE_KEY),
  });
}
