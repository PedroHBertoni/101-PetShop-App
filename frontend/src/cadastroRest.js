const portes = { pequeno: 'Pequeno', medio: 'Médio', grande: 'Grande' }

async function requisitar(url, { metodo = 'GET', dados, aoExpirar } = {}) {
  let resposta
  try {
    resposta = await fetch(url, {
      method: metodo,
      credentials: 'same-origin',
      headers: dados ? { 'Content-Type': 'application/json' } : undefined,
      body: dados ? JSON.stringify(dados) : undefined,
    })
  } catch {
    throw new Error('Não foi possível conectar à API. Tente novamente.')
  }

  if (resposta.status === 204) return
  const corpo = await resposta.json().catch(() => null)
  if (!resposta.ok) {
    if (resposta.status === 401) aoExpirar?.()
    const erro = new Error(corpo?.message || 'Não foi possível concluir a requisição.')
    erro.status = resposta.status
    erro.campos = corpo?.erros
    throw erro
  }
  if (corpo === null) throw new Error('A API retornou uma resposta inesperada.')
  return corpo
}

export async function consultarSessao() {
  try {
    const { usuario } = await requisitar('/api/auth/session')
    return usuario
  } catch (erro) {
    if (erro.status !== 401) throw erro
    return null
  }
}

export async function entrar(dados) {
  const { usuario } = await requisitar('/api/auth/login', { metodo: 'POST', dados })
  return usuario
}

export function sair() {
  return requisitar('/api/auth/logout', { metodo: 'POST' })
}

function apresentarPet(pet) {
  return { ...pet, porte: portes[pet.porte] ?? pet.porte }
}

function dadosPet({ nome, especie, porte, observacoes }) {
  return { nome, especie, porte, observacoes }
}

export function criarCadastroRest(aoExpirar) {
  const base = '/api/pets'
  const lerPet = async (url, metodo, dados) => apresentarPet(
    await requisitar(url, { metodo, dados, aoExpirar }),
  )
  const porId = (id) => base + '/' + encodeURIComponent(id)

  return {
    async listar() {
      const pets = await requisitar(base, { aoExpirar })
      return pets.map(apresentarPet)
    },
    consultar: (id) => lerPet(porId(id), 'GET'),
    cadastrar: (dados) => lerPet(base, 'POST', dadosPet(dados)),
    editar: (id, dados) => lerPet(porId(id), 'PUT', dadosPet(dados)),
    desativar: (id) => lerPet(porId(id) + '/desativar', 'PATCH'),
  }
}
