-- Para un proyecto donde las tablas YA existen. No borra ni cambia filas; se puede repetir.

alter table public.migrantes enable row level security;
alter table public.empresas enable row level security;

-- Quita las políticas de estas dos tablas: solo el servidor (clave secreta) debe acceder.
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public' and tablename in ('migrantes', 'empresas')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

-- Un e-mail por cuenta.
create unique index if not exists migrantes_email_key on public.migrantes (email);
create unique index if not exists empresas_email_key on public.empresas (email);

-- Currículos: bucket privado, máximo 4 MB.
insert into storage.buckets (id, name, public, file_size_limit)
values ('curriculos', 'curriculos', false, 4194304)
on conflict (id) do update set public = false, file_size_limit = 4194304;
