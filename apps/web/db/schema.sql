-- Recruitment datastore schema (Neon Postgres).
-- Applied idempotently by scripts/migrate.mjs.

create table if not exists recruitment_vacancies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  unit text not null default 'Focus Group Limited',
  location text,
  type text,
  level text,
  qualification text,
  summary text,
  screening jsonb not null default '{}'::jsonb,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists recruitment_applications (
  id uuid primary key default gen_random_uuid(),
  vacancy_slug text not null,
  full_name text not null,
  email text not null,
  phone text,
  location text,
  degree_held boolean not null default false,
  experience_years integer not null default 0,
  extra_answers jsonb not null default '{}'::jsonb,
  screening_result jsonb not null default '{}'::jsonb,
  cv_filename text,
  cv_mime text,
  cv_size_bytes integer,
  cv_data_b64 text,
  consent boolean not null default false,
  ip_hash text,
  status text not null default 'received',
  created_at timestamptz not null default now()
);

create index if not exists idx_recruitment_app_vacancy on recruitment_applications (vacancy_slug);
create index if not exists idx_recruitment_app_created on recruitment_applications (created_at desc);

create table if not exists recruitment_audit (
  id bigserial primary key,
  actor text not null default 'admin',
  action text not null,
  target text,
  detail jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
