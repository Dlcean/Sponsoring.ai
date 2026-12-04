-- =====================================================================
--  Dossiers de sponsoring — schéma initial
--  À exécuter dans Supabase (SQL Editor) ou via `npx supabase db push`.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Dossiers (un athlète peut en avoir plusieurs, et plusieurs versions)
-- ---------------------------------------------------------------------
create table if not exists public.dossiers (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title         text not null default 'Mon dossier de sponsoring',
  version       integer not null default 1,
  parent_id     uuid references public.dossiers (id) on delete set null,
  status        text not null default 'draft' check (status in ('draft', 'generated', 'exported')),
  current_step  smallint not null default 0,
  data          jsonb not null,          -- saisies du wizard (DossierData)
  generated     jsonb,                   -- textes IA éditables (GeneratedContent)
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists dossiers_user_updated_idx on public.dossiers (user_id, updated_at desc);

-- ---------------------------------------------------------------------
-- Fichiers uploadés (photos + documents de contexte)
-- ---------------------------------------------------------------------
create table if not exists public.dossier_files (
  id              uuid primary key default gen_random_uuid(),
  dossier_id      uuid not null references public.dossiers (id) on delete cascade,
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind            text not null check (kind in ('photo', 'document')),
  category        text not null,
  name            text not null,
  mime_type       text not null,
  size            bigint not null,
  storage_path    text not null unique,   -- {user_id}/{dossier_id}/{uuid}-{nom}
  extracted_text  text,                   -- rempli lors de l'analyse IA
  created_at      timestamptz not null default now()
);

create index if not exists dossier_files_dossier_idx on public.dossier_files (dossier_id);

-- ---------------------------------------------------------------------
-- updated_at automatique
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists dossiers_set_updated_at on public.dossiers;
create trigger dossiers_set_updated_at
  before update on public.dossiers
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- Row Level Security : chaque athlète ne voit que ses données
-- ---------------------------------------------------------------------
alter table public.dossiers enable row level security;
alter table public.dossier_files enable row level security;

drop policy if exists "dossiers_owner_all" on public.dossiers;
create policy "dossiers_owner_all" on public.dossiers
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "dossier_files_owner_all" on public.dossier_files;
create policy "dossier_files_owner_all" on public.dossier_files
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.dossiers d where d.id = dossier_id and d.user_id = (select auth.uid()))
  );

-- ---------------------------------------------------------------------
-- Storage : bucket privé, 15 Mo max, images + documents
-- Chaque fichier est rangé sous {user_id}/… ; l'accès se fait par URL signée.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'athlete-files',
  'athlete-files',
  false,
  15728640,
  array[
    'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/svg+xml',
    'application/pdf', 'text/plain', 'text/markdown', 'text/csv',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword'
  ]
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "athlete_files_select_own" on storage.objects;
create policy "athlete_files_select_own" on storage.objects
  for select to authenticated
  using (bucket_id = 'athlete-files' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "athlete_files_insert_own" on storage.objects;
create policy "athlete_files_insert_own" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'athlete-files' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "athlete_files_update_own" on storage.objects;
create policy "athlete_files_update_own" on storage.objects
  for update to authenticated
  using (bucket_id = 'athlete-files' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "athlete_files_delete_own" on storage.objects;
create policy "athlete_files_delete_own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'athlete-files' and (storage.foldername(name))[1] = (select auth.uid())::text);
