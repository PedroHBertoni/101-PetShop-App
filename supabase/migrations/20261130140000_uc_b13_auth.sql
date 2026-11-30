create table public.credenciais (
  usuario_id bigint primary key references public.usuarios (id) on delete cascade,
  email text not null unique check (email = lower(btrim(email)) and email <> ''),
  senha_hash bytea not null check (octet_length(senha_hash) = 64),
  senha_salt bytea not null check (octet_length(senha_salt) = 16)
);

create table public.sessoes (
  token_hash bytea primary key check (octet_length(token_hash) = 32),
  usuario_id bigint not null references public.usuarios (id) on delete cascade,
  expira_em timestamptz not null
);

create index sessoes_expira_em_idx on public.sessoes (expira_em);
create index sessoes_usuario_idx on public.sessoes (usuario_id);

create table public.limites_login (
  chave text primary key,
  tentativas integer not null check (tentativas > 0),
  expira_em timestamptz not null
);

create index limites_login_expira_em_idx on public.limites_login (expira_em);

alter table public.credenciais enable row level security;
alter table public.sessoes enable row level security;
alter table public.limites_login enable row level security;

revoke all privileges on table public.credenciais, public.sessoes, public.limites_login
  from public, anon, authenticated;
