import { z } from 'zod';
import { fail, json, session } from '@/lib/api';
export async function POST(req: Request) {
  const s = await session(); if (!s) return fail('Not signed in', 401);
  const body = z.object({ name: z.string().trim().min(1).max(120), description: z.string().trim().max(500).optional() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return fail('Please enter a project name.');
  const { count } = await s.sb.from('dd_projects').select('id', { count: 'exact', head: true }).eq('user_id', s.user.id);
  if ((count ?? 0) >= s.plan.projects) return fail(`Your ${s.plan.name} plan allows ${s.plan.projects} project${s.plan.projects > 1 ? 's' : ''}. Upgrade to add more.`, 403, { code: 'plan_limit' });
  const { data, error } = await s.sb.from('dd_projects').insert({ user_id: s.user.id, name: body.data.name, description: body.data.description || null }).select().single();
  if (error) return fail(error.message.includes('relation') ? 'Database is not set up yet. Apply supabase/migrations/0001_init.sql.' : error.message, 500);
  return json({ project: data });
}
