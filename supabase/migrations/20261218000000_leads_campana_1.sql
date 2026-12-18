-- Campaña 1 "Misión Dorada": captura de leads con trazabilidad Ley 1581.
-- Aplicar en el proyecto Supabase `pizza-dorada`.
-- Acceso: solo el servidor (Server Action con service_role). anon/authenticated sin permisos.

create table if not exists leads_campana_1 (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(btrim(nombre)) between 2 and 80),
  telefono text not null unique check (telefono ~ '^\+57[0-9]{10}$'),
  correo text not null,
  autorizacion_datos boolean not null default true check (autorizacion_datos = true),
  politica_version text,
  autorizado_en timestamptz not null default now(),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  qr_punto text,
  created_at timestamptz not null default now()
);

create index if not exists leads_campana_1_created_at_idx
  on leads_campana_1 (created_at desc);

create index if not exists leads_campana_1_qr_punto_idx
  on leads_campana_1 (qr_punto)
  where qr_punto is not null;

alter table leads_campana_1 enable row level security;

-- Sin políticas públicas: el acceso directo queda denegado para anon/authenticated.
revoke all on leads_campana_1 from public, anon, authenticated;
grant insert, select on leads_campana_1 to service_role;
