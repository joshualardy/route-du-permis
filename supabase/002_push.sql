-- Route du permis : abonnements aux rappels de révision.
-- À exécuter une seule fois dans Supabase : SQL Editor > New query > coller > Run.

create table if not exists public.push_subs (
  id         bigint generated always as identity primary key,
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  endpoint   text not null unique check (endpoint like 'https://%' and length(endpoint) < 1000),
  p256dh     text not null check (length(p256dh) between 40 and 200),
  auth       text not null check (length(auth) between 10 and 100),
  hour       smallint not null check (hour between 0 and 23),
  tz         text not null check (length(tz) < 64),
  created_at timestamptz not null default now()
);

alter table public.push_subs enable row level security;
alter table public.push_subs force row level security;

drop policy if exists "lire ses rappels" on public.push_subs;
drop policy if exists "créer ses rappels" on public.push_subs;
drop policy if exists "modifier ses rappels" on public.push_subs;
drop policy if exists "supprimer ses rappels" on public.push_subs;

create policy "lire ses rappels" on public.push_subs for select to authenticated using ((select auth.uid()) = user_id);
create policy "créer ses rappels" on public.push_subs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "modifier ses rappels" on public.push_subs for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "supprimer ses rappels" on public.push_subs for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.push_subs from anon;
grant select, insert, update, delete on public.push_subs to authenticated;
