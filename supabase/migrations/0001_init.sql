-- DiligenceDesk schema. Every object is prefixed `dd_` / `dd-` so it can coexist with other apps in the same Supabase project
-- (it never alters tables, triggers or buckets it did not create). Run once in Supabase Dashboard > SQL Editor (or `supabase db push`).
-- Safe to re-run: uses IF NOT EXISTS / OR REPLACE / DROP POLICY IF EXISTS.
create extension if not exists pgcrypto;

-- ───────── profiles ─────────
create table if not exists public.dd_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','professional','firm')),
  plan_status text not null default 'active',
  plan_period_end timestamptz,
  stripe_customer_id text, stripe_subscription_id text,
  created_at timestamptz not null default now()
);
alter table public.dd_profiles enable row level security;
drop policy if exists "own profile read" on public.dd_profiles;
create policy "own profile read" on public.dd_profiles for select using (auth.uid() = id);
drop policy if exists "own profile update" on public.dd_profiles;
create policy "own profile update" on public.dd_profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- users may change ONLY name/company. Plan fields are written by the server (service role) after verified payment.
revoke update on public.dd_profiles from authenticated, anon;
grant update (full_name, company) on public.dd_profiles to authenticated;
-- self-heal: a signed-in user may create their own row (free plan only; plan columns are not insertable by clients)
drop policy if exists "own profile insert" on public.dd_profiles;
create policy "own profile insert" on public.dd_profiles for insert with check (auth.uid() = id);
revoke insert on public.dd_profiles from authenticated, anon;
grant insert (id, email, full_name) on public.dd_profiles to authenticated;

create or replace function public.dd_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.dd_profiles (id, email, full_name) values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  insert into public.dd_notifications (user_id, title, body) values (new.id, 'Welcome to DiligenceDesk', 'Create a project, upload a few documents and ask your first question.');
  return new;
end $$;

-- ───────── projects & documents ─────────
create table if not exists public.dd_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) between 1 and 120), description text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.dd_documents (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.dd_projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null, mime text, size_bytes bigint not null default 0,
  storage_path text not null, text_content text not null default '', char_count int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists dd_documents_project_idx on public.dd_documents(project_id);

-- ───────── analyst messages ─────────
create table if not exists public.dd_messages (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.dd_projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  role text not null check (role in ('user','assistant')),
  content text not null, citations jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists dd_messages_project_idx on public.dd_messages(project_id, created_at);

-- ───────── grid ─────────
create table if not exists public.dd_grid_columns (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.dd_projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  name text not null check (char_length(name) between 1 and 80), question text not null check (char_length(question) between 3 and 1000),
  position int not null default 0, created_at timestamptz not null default now()
);
create table if not exists public.dd_grid_cells (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.dd_projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  column_id uuid not null references public.dd_grid_columns(id) on delete cascade,
  document_id uuid not null references public.dd_documents(id) on delete cascade,
  answer text, quote text, found boolean not null default false, verified boolean not null default false,
  status text not null default 'done' check (status in ('done','error')), error text,
  created_at timestamptz not null default now(), unique (column_id, document_id)
);

-- ───────── reports ─────────
create table if not exists public.dd_reports (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.dd_projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null, content text not null, citations jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- ───────── usage, notifications ─────────
create table if not exists public.dd_usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  project_id uuid references public.dd_projects(id) on delete set null,
  kind text not null check (kind in ('ask','grid_cell','report')),
  credits int not null, created_at timestamptz not null default now()
);
create index if not exists dd_usage_user_idx on public.dd_usage_events(user_id, created_at);
create table if not exists public.dd_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false, created_at timestamptz not null default now()
);
create index if not exists dd_notif_user_idx on public.dd_notifications(user_id, created_at desc);

-- ───────── public forms & webhook idempotency ─────────
create table if not exists public.dd_contact_messages (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'contact' check (kind in ('contact','partnership','careers')),
  name text not null check (char_length(name) between 1 and 120), email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  company text, message text not null check (char_length(message) between 5 and 4000),
  created_at timestamptz not null default now()
);
create table if not exists public.dd_stripe_events (id text primary key, type text, created_at timestamptz not null default now());

-- ───────── RLS: every user-owned table ─────────
do $$ declare t text; begin
  foreach t in array array['dd_projects','dd_documents','dd_messages','dd_grid_columns','dd_grid_cells','dd_reports'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "owner all" on public.%I', t);
    execute format('create policy "owner all" on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)', t);
  end loop;
end $$;
alter table public.dd_usage_events enable row level security;
drop policy if exists "own usage read" on public.dd_usage_events; create policy "own usage read" on public.dd_usage_events for select using (auth.uid() = user_id);
alter table public.dd_notifications enable row level security;
drop policy if exists "own notif read" on public.dd_notifications; create policy "own notif read" on public.dd_notifications for select using (auth.uid() = user_id);
drop policy if exists "own notif insert" on public.dd_notifications; create policy "own notif insert" on public.dd_notifications for insert with check (auth.uid() = user_id);
drop policy if exists "own notif update" on public.dd_notifications; create policy "own notif update" on public.dd_notifications for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "own notif delete" on public.dd_notifications; create policy "own notif delete" on public.dd_notifications for delete using (auth.uid() = user_id);
alter table public.dd_contact_messages enable row level security;
drop policy if exists "dd anyone can submit" on public.dd_contact_messages; create policy "dd anyone can submit" on public.dd_contact_messages for insert to anon, authenticated with check (true);
alter table public.dd_stripe_events enable row level security; -- no policies: service role only

-- child rows must reference a project the caller owns
create or replace function public.dd_assert_project_owner() returns trigger language plpgsql security invoker as $$
begin
  if not exists (select 1 from public.dd_projects p where p.id = new.project_id and p.user_id = new.user_id) then
    raise exception 'project not found';
  end if;
  return new;
end $$;
do $$ declare t text; begin
  foreach t in array array['dd_documents','dd_messages','dd_grid_columns','dd_grid_cells','dd_reports'] loop
    execute format('drop trigger if exists dd_assert_owner on public.%I', t);
    execute format('create trigger dd_assert_owner before insert on public.%I for each row execute function public.dd_assert_project_owner()', t);
  end loop;
end $$;

-- ───────── credits ─────────
-- Usage rows can only be written through this narrow SECURITY DEFINER function (there is no INSERT policy on dd_usage_events),
-- always for the calling user, always positive and bounded. The app server checks the remaining allowance BEFORE an AI call
-- and charges AFTER it succeeds, so failed AI requests are never billed and no refund function exists to be abused.
create or replace function public.dd_charge(p_kind text, p_amount int, p_project uuid default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_kind not in ('ask','grid_cell','report') or p_amount < 1 or p_amount > 50 then raise exception 'invalid charge'; end if;
  if p_project is not null and not exists (select 1 from public.dd_projects where id = p_project and user_id = auth.uid()) then p_project := null; end if;
  insert into public.dd_usage_events (user_id, project_id, kind, credits) values (auth.uid(), p_project, p_kind, p_amount);
end $$;
revoke all on function public.dd_charge(text,int,uuid) from public, anon;
grant execute on function public.dd_charge(text,int,uuid) to authenticated;

-- ───────── storage: private bucket, per-user folders ─────────
insert into storage.buckets (id, name, public, file_size_limit) values ('dd-documents','dd-documents', false, 26214400)
on conflict (id) do update set public = false, file_size_limit = 26214400;
drop policy if exists "dd docs insert own" on storage.objects;
create policy "dd docs insert own" on storage.objects for insert to authenticated with check (bucket_id = 'dd-documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "dd docs read own" on storage.objects;
create policy "dd docs read own" on storage.objects for select to authenticated using (bucket_id = 'dd-documents' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "dd docs delete own" on storage.objects;
create policy "dd docs delete own" on storage.objects for delete to authenticated using (bucket_id = 'dd-documents' and (storage.foldername(name))[1] = auth.uid()::text);

-- ───────── table privileges (RLS still restricts rows; newer Supabase projects do not auto-grant these) ─────────
grant usage on schema public to anon, authenticated;
grant select on public.dd_profiles to authenticated;
grant select, insert, update, delete on public.dd_projects, public.dd_documents, public.dd_messages, public.dd_grid_columns, public.dd_grid_cells, public.dd_reports to authenticated;
grant select on public.dd_usage_events to authenticated;
grant select, insert, update, delete on public.dd_notifications to authenticated;
grant insert on public.dd_contact_messages to anon, authenticated;

-- trigger on auth.users must be created last (needs notifications table)
drop trigger if exists dd_on_auth_user_created on auth.users;
create trigger dd_on_auth_user_created after insert on auth.users for each row execute function public.dd_handle_new_user();

-- backfill profiles for users created before this migration
insert into public.dd_profiles (id, email) select id, email from auth.users on conflict (id) do nothing;

notify pgrst, 'reload schema';
