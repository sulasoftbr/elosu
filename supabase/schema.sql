-- Ejecutar una vez en Supabase → SQL Editor.
-- RLS sin políticas: solo el servidor (clave secreta / service_role) puede leer o escribir.

create table public.migrantes (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null unique,
  senha text not null,
  telefone text not null,
  nacionalidade text not null,
  cidade text not null,
  idiomas text[] not null,
  area text not null,
  experiencia text not null,
  curriculo text,
  mensagem text,
  consentimento boolean not null,
  created_at timestamptz not null default now()
);

create table public.empresas (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  cnpj text unique,
  email text not null unique,
  senha text not null,
  responsavel text not null,
  telefone text not null,
  cidade text not null,
  created_at timestamptz not null default now()
);

alter table public.migrantes enable row level security;
alter table public.empresas enable row level security;

-- Currículos: bucket privado, máximo 4 MB.
insert into storage.buckets (id, name, public, file_size_limit)
values ('curriculos', 'curriculos', false, 4194304);
