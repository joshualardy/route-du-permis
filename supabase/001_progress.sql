-- Route du permis : table de progression, une ligne par utilisateur.
-- À exécuter une seule fois dans Supabase : SQL Editor > New query > coller > Run.

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  -- Validation côté serveur : un objet JSON, de taille raisonnable.
  constraint progress_is_object check (jsonb_typeof(data) = 'object'),
  constraint progress_size check (pg_column_size(data) < 500000)
);

-- Sécurité au niveau des lignes : chacun ne voit et ne modifie que sa propre ligne.
alter table public.progress enable row level security;
alter table public.progress force row level security;

drop policy if exists "lire sa progression" on public.progress;
drop policy if exists "créer sa progression" on public.progress;
drop policy if exists "modifier sa progression" on public.progress;
drop policy if exists "supprimer sa progression" on public.progress;

create policy "lire sa progression" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "créer sa progression" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "modifier sa progression" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "supprimer sa progression" on public.progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Aucun accès sans connexion.
revoke all on public.progress from anon;
grant select, insert, update, delete on public.progress to authenticated;
