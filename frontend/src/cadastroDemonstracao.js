const petsIniciais = [
  { id: 1, nome: 'Luna', especie: 'Cachorro', porte: 'Médio', observacoes: 'Prefere passeios em horários mais frescos.', ativo: true },
  { id: 2, nome: 'Nino', especie: 'Gato', porte: 'Pequeno', observacoes: '', ativo: true },
  { id: 3, nome: 'Mel', especie: 'Cachorro', porte: 'Pequeno', observacoes: '', ativo: false },
]

export function criarCadastroDemonstracao() {
  let pets = [...petsIniciais]
  let proximoId = 4
  const petsComServicoAtivo = new Set([1])

  function localizar(id) {
    const pet = pets.find((item) => item.id === id)
    if (!pet) throw new Error('Este cadastro não está disponível.')
    return pet
  }

  function atualizar(id, dados) {
    const pet = { ...localizar(id), ...dados }
    pets = pets.map((item) => item.id === id ? pet : item)
    return pet
  }

  return {
    async listar() {
      return pets
    },
    async consultar(id) {
      return localizar(id)
    },
    async cadastrar(dados) {
      const pet = { ...dados, id: proximoId++, ativo: true }
      pets = [...pets, pet]
      return pet
    },
    async editar(id, dados) {
      return atualizar(id, dados)
    },
    async desativar(id) {
      if (petsComServicoAtivo.has(id)) {
        throw new Error('Este pet tem um serviço ativo. O cadastro continua ativo.')
      }
      return atualizar(id, { ativo: false })
    },
  }
}
