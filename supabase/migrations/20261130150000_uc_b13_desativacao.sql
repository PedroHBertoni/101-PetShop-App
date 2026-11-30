create function public.exigir_pet_ativo_para_solicitacao()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  pet_ativo boolean;
begin
  -- Compartilha a linha bloqueada pela desativação e mantém o lock até o commit.
  select ativo into pet_ativo
    from public.pets
    where id = new.pet_id
    for share;

  if pet_ativo is distinct from true then
    raise exception using
      errcode = '23514',
      message = 'Uma solicitação ativa exige um pet ativo.';
  end if;

  return new;
end;
$$;

revoke all on function public.exigir_pet_ativo_para_solicitacao()
  from public, anon, authenticated;

create trigger solicitacoes_servico_exigir_pet_ativo
  before insert or update of pet_id, estado on public.solicitacoes_servico
  for each row
  when (new.estado in ('aguardando_aceite', 'aguardando_deslocamento', 'aguardando_pagamento', 'agendado'))
  execute function public.exigir_pet_ativo_para_solicitacao();
