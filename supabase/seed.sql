with contas as (
  insert into public.usuarios (nome, perfil, ativo)
  values
    ('Ana Exemplo', 'dono_pet', true),
    ('Bruno Exemplo', 'dono_pet', true),
    ('Carla Exemplo', 'dono_pet', false),
    ('Diego Exemplo', 'cuidador', true)
  returning id, nome
), pets as (
  insert into public.pets (responsavel_id, nome, especie, porte, observacoes, ativo)
  select contas.id, dados.nome, dados.especie, dados.porte, dados.observacoes, dados.ativo
  from contas
  join (values
    ('Ana Exemplo', 'Luna', 'cachorro', 'medio', 'Usa peitoral.', true),
    ('Ana Exemplo', 'Nina', 'gato', 'pequeno', null, true),
    ('Ana Exemplo', 'Pingo', 'cachorro', 'pequeno', null, false),
    ('Bruno Exemplo', 'Thor', 'cachorro', 'grande', null, true)
  ) as dados (responsavel, nome, especie, porte, observacoes, ativo)
    on dados.responsavel = contas.nome
  returning id, nome
)
insert into public.solicitacoes_servico (pet_id, estado)
select pets.id, dados.estado::public.estado_solicitacao
from pets
join (values
  ('Luna', 'agendado'),
  ('Nina', 'concluido'),
  ('Pingo', 'cancelado')
) as dados (pet, estado) on dados.pet = pets.nome;
