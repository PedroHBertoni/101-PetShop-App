import express from 'express'
import { pool } from './db.js'

export const petsRouter = express.Router()

const camposPet = ['nome', 'especie', 'porte', 'observacoes']
const colunasPet = 'id, nome, especie, porte, observacoes, ativo'
const portes = new Set(['pequeno', 'medio', 'grande'])
const maiorId = 9223372036854775807n
const lerDadosPet = express.json({ limit: '16kb' })

function textoValido(valor) {
  return typeof valor === 'string' && !valor.includes('\u0000')
}

function petNaoEncontrado(response) {
  return response.status(404).json({ message: 'Pet não encontrado.' })
}

petsRouter.get('/', async (request, response) => {
  const { rows } = await pool.query(
    `select ${colunasPet} from public.pets where responsavel_id = $1 order by id`,
    [request.usuario.id],
  )
  return response.json(rows)
})

function validarIdPet(request, response, next) {
  const { id } = request.params
  if (!/^[1-9][0-9]{0,18}$/.test(id) || BigInt(id) > maiorId) {
    return response.status(400).json({ message: 'Identificador de pet inválido.' })
  }
  next()
}

petsRouter.get('/:id', validarIdPet, async (request, response) => {
  const { rows: [pet] } = await pool.query(
    `select ${colunasPet} from public.pets where id = $1 and responsavel_id = $2`,
    [request.params.id, request.usuario.id],
  )
  if (!pet) return petNaoEncontrado(response)

  return response.json(pet)
})

function validarDadosPet(request, response, next) {
  if (!request.is('application/json')) {
    return response.status(415).json({ message: 'Envie os dados em JSON.' })
  }

  const dados = request.body
  if (!dados || Array.isArray(dados) || Object.keys(dados).some((campo) => !camposPet.includes(campo))) {
    return response.status(400).json({ message: 'Envie apenas nome, espécie, porte e observações.' })
  }

  const nome = textoValido(dados.nome) ? dados.nome.trim() : ''
  const especie = textoValido(dados.especie) ? dados.especie.trim() : ''
  const porte = textoValido(dados.porte) ? dados.porte.trim().normalize().toLowerCase().replace(/^médio$/u, 'medio') : ''
  const erros = {}

  if (!nome) erros.nome = 'Informe o nome do pet.'
  if (!especie) erros.especie = 'Informe a espécie do pet.'
  if (!portes.has(porte)) erros.porte = 'Selecione um porte válido para o pet.'
  if (dados.observacoes != null && !textoValido(dados.observacoes)) {
    erros.observacoes = 'Informe as observações em texto.'
  }

  if (Object.keys(erros).length) {
    return response.status(400).json({ message: 'Verifique os dados do pet.', erros })
  }

  const observacoes = dados.observacoes?.trim() || null
  response.locals.dadosPet = { nome, especie, porte, observacoes }
  next()
}

petsRouter.post('/', lerDadosPet, validarDadosPet, async (request, response) => {
  const { nome, especie, porte, observacoes } = response.locals.dadosPet
  const { rows: [pet] } = await pool.query(
    `insert into public.pets (responsavel_id, nome, especie, porte, observacoes)
     values ($1, $2, $3, $4, $5) returning ${colunasPet}`,
    [request.usuario.id, nome, especie, porte, observacoes],
  )
  return response.location(`/api/pets/${pet.id}`).status(201).json(pet)
})

petsRouter.put('/:id', validarIdPet, lerDadosPet, validarDadosPet, async (request, response) => {
  const { nome, especie, porte, observacoes } = response.locals.dadosPet
  const { rows: [pet] } = await pool.query(
    `update public.pets
     set nome = $3, especie = $4, porte = $5, observacoes = $6
     where id = $1 and responsavel_id = $2
     returning ${colunasPet}`,
    [request.params.id, request.usuario.id, nome, especie, porte, observacoes],
  )
  if (!pet) return petNaoEncontrado(response)

  return response.json(pet)
})

petsRouter.patch('/:id/desativar', validarIdPet, async (request, response) => {
  const client = await pool.connect()
  let erroConexao
  try {
    const parametros = [request.params.id, request.usuario.id]
    await client.query('begin isolation level read committed')
    const { rows: [pet] } = await client.query(
      `select ${colunasPet} from public.pets
       where id = $1 and responsavel_id = $2
       for update`,
      parametros,
    )

    let petAtualizado = pet
    if (pet?.ativo) {
      // A migração faz as solicitações ativas adquirirem um lock na mesma linha.
      const { rows } = await client.query(
        `update public.pets set ativo = false
         where id = $1 and responsavel_id = $2
           and not exists (
             select 1 from public.solicitacoes_servico
             where pet_id = $1
               and estado in ('aguardando_aceite', 'aguardando_deslocamento', 'aguardando_pagamento', 'agendado')
           )
         returning ${colunasPet}`,
        parametros,
      )
      petAtualizado = rows[0]
    }

    await client.query('commit')
    if (!pet) return petNaoEncontrado(response)
    if (!petAtualizado) {
      return response.status(409).json({ message: 'Este pet tem um serviço ativo. O cadastro continua ativo.' })
    }
    return response.json(petAtualizado)
  } catch (error) {
    await client.query('rollback').catch((rollbackError) => {
      erroConexao = rollbackError
    })
    throw error
  } finally {
    client.release(erroConexao)
  }
})

petsRouter.use((error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ message: 'JSON inválido.' })
  }
  if (error.type === 'entity.too.large') {
    return response.status(413).json({ message: 'Corpo da requisição muito grande.' })
  }
  if (error.type === 'charset.unsupported' || error.type === 'encoding.unsupported') {
    return response.status(415).json({ message: 'Codificação não suportada.' })
  }
  return response.status(500).json({ message: 'Não foi possível concluir a operação com pets.' })
})
