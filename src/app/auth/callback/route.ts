import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
export async function GET(req: Request) {
  const url = new URL(req.url); const code = url.searchParams.get('code'); const next = url.searchParams.get('next') || '/app';
  const safe = next.startsWith('/') && !next.startsWith('//') ? next : '/app';
  if (code) {
    const sb = await createClient(); const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safe, url.origin));
  }
  return NextResponse.redirect(new URL('/login?error=' + encodeURIComponent('That link is invalid or has expired. Please request a new one.'), url.origin));
}
