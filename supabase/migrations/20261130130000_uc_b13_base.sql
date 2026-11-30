create type public.estado_solicitacao as enum (
  'aguardando_aceite',
  'aguardando_deslocamento',
  'aguardando_pagamento',
  'agendado',
  'concluido',
  'recusado',
  'expirado',
  'cancelado'
);

create table public.usuarios (
  id bigint generated always as identity primary key,
  nome text not null check (nome ~ '[^[:space:]]'),
  perfil text not null check (perfil ~ '[^[:space:]]'),
  ativo boolean not null default false
);

create table public.pets (
  id bigint generated always as identity primary key,
  responsavel_id bigint not null references public.usuarios (id) on delete restrict,
  nome text not null check (nome ~ '[^[:space:]]'),
  especie text not null check (especie ~ '[^[:space:]]'),
  porte text not null check (porte ~ '[^[:space:]]'),
  observacoes text,
  ativo boolean not null default true
);

create table public.solicitacoes_servico (
  id bigint generated always as identity primary key,
  pet_id bigint not null references public.pets (id) on delete restrict,
  estado public.estado_solicitacao not null
);

create index pets_responsavel_idx on public.pets (responsavel_id);
create index solicitacoes_servico_pet_estado_idx
  on public.solicitacoes_servico (pet_id, estado);

alter table public.usuarios enable row level security;
alter table public.pets enable row level security;
alter table public.solicitacoes_servico enable row level security;

revoke all privileges on table public.usuarios, public.pets, public.solicitacoes_servico
  from public, anon, authenticated;
