import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const campos = [
  { chave: 'nome', rotulo: 'Nome', exemplo: 'Ex.: Luna', obrigatorio: true },
  { chave: 'especie', rotulo: 'Espécie', exemplo: 'Ex.: Cachorro', obrigatorio: true },
  { chave: 'porte', rotulo: 'Porte', obrigatorio: true },
  { chave: 'observacoes', rotulo: 'Observações', exemplo: 'Ex.: prefere passeios pela manhã' },
]
const portes = ['Pequeno', 'Médio', 'Grande']
const dadosVazios = { nome: '', especie: '', porte: '', observacoes: '' }

function DadosPet({ pet }) {
  return (
    <dl className="pet-data">
      {campos.map(({ chave, rotulo }) => (
        <div key={chave}>
          <dt>{rotulo}</dt>
          <dd>{pet[chave] || 'Nenhuma observação'}</dd>
        </div>
      ))}
    </dl>
  )
}

function Dialogo({ titulo, onClose, ocupado, children }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const dialogo = ref.current
    dialogo.showModal()
    return () => dialogo.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialogo-titulo"
      onCancel={(event) => {
        event.preventDefault()
        if (!ocupado) onClose()
      }}
    >
      <div className="dialog-header">
        <h2 id="dialogo-titulo">{titulo}</h2>
        <button type="button" className="close" aria-label="Fechar" onClick={onClose} disabled={ocupado}>×</button>
      </div>
      {children}
    </dialog>
  )
}

function PainelPet({ cadastro, id, modoInicial, onClose, onSalvar, onFalha }) {
  const [modo, setModo] = useState(modoInicial)
  const [pet, setPet] = useState(null)
  const [dados, setDados] = useState(dadosVazios)
  const [erros, setErros] = useState({})
  const [falha, setFalha] = useState('')
  const [ocupado, setOcupado] = useState(Boolean(id))
  const formRef = useRef(null)
  const focoRef = useRef(null)
  const enviando = useRef(false)

  useEffect(() => {
    if (!id) return
    let cancelado = false

    async function consultar() {
      try {
        const registro = await cadastro.consultar(id)
        if (cancelado) return
        setPet(registro)
        setDados({
          nome: registro.nome,
          especie: registro.especie,
          porte: registro.porte,
          observacoes: registro.observacoes ?? '',
        })
      } catch (erro) {
        if (!cancelado) setFalha(erro.message || 'Não foi possível consultar o cadastro.')
      } finally {
        if (!cancelado) setOcupado(false)
      }
    }

    void consultar()
    return () => { cancelado = true }
  }, [cadastro, id])

  useEffect(() => {
    focoRef.current?.focus()
  }, [modo])

  function abrir(modoDestino) {
    setFalha('')
    setErros({})
    setModo(modoDestino)
  }

  function revisar(event) {
    event.preventDefault()
    const limpos = {
      nome: dados.nome.trim(),
      especie: dados.especie.trim(),
      porte: dados.porte,
      observacoes: dados.observacoes.trim(),
    }
    const errosEncontrados = {}
    if (!limpos.nome) errosEncontrados.nome = 'Informe o nome do pet.'
    if (!limpos.especie) errosEncontrados.especie = 'Informe a espécie do pet.'
    if (!portes.includes(limpos.porte)) errosEncontrados.porte = 'Selecione o porte do pet.'
    setErros(errosEncontrados)
    const primeiroErro = Object.keys(errosEncontrados)[0]
    if (primeiroErro) {
      formRef.current.elements.namedItem(primeiroErro).focus()
      return
    }
    setDados(limpos)
    abrir('revisar')
  }

  async function salvar() {
    if (enviando.current) return
    enviando.current = true
    setOcupado(true)
    setFalha('')
    try {
      if (modo === 'desativar') {
        const atualizado = await cadastro.desativar(id)
        onSalvar(atualizado, 'Cadastro desativado. O histórico foi preservado.')
      } else if (id) {
        const atualizado = await cadastro.editar(id, dados)
        onSalvar(atualizado, 'Cadastro atualizado.')
      } else {
        const criado = await cadastro.cadastrar(dados)
        onSalvar(criado, 'Pet cadastrado com sucesso.')
      }
    } catch (erro) {
      if (erro.campos) {
        abrir('formulario')
        setErros(erro.campos)
        setFalha(erro.message)
      } else {
        onFalha(erro.message || 'Não foi possível concluir a operação.')
      }
    } finally {
      enviando.current = false
      setOcupado(false)
    }
  }

  const titulos = {
    detalhes: pet?.nome || 'Detalhes do pet',
    formulario: id ? 'Editar pet' : 'Cadastrar pet',
    revisar: id ? 'Revisar alterações' : 'Revisar cadastro',
    desativar: 'Desativar cadastro',
  }
  const falhaVisivel = falha && <p className="feedback error" role="alert">{falha}</p>

  return (
    <Dialogo titulo={titulos[modo]} onClose={onClose} ocupado={ocupado}>
      {falhaVisivel}

      {modo === 'detalhes' && (
        <>
          {ocupado && <p role="status">Carregando cadastro…</p>}
          {pet && (
            <>
              <p className={pet.ativo ? 'badge active' : 'badge inactive'}>{pet.ativo ? 'Ativo' : 'Inativo'}</p>
              <DadosPet pet={pet} />
              <div className="actions">
                {pet.ativo && <button className="danger-secondary" onClick={() => abrir('desativar')}>Desativar cadastro</button>}
                <button className="primary" onClick={() => abrir('formulario')}>Editar pet</button>
              </div>
            </>
          )}
        </>
      )}

      {modo === 'formulario' && (
        <form ref={formRef} noValidate onSubmit={revisar}>
          <p className="muted">Nome, espécie e porte são obrigatórios.</p>
          <div className="form-fields">
            {campos.map(({ chave, rotulo, exemplo, obrigatorio }) => {
              const input = {
                id: chave,
                name: chave,
                value: dados[chave],
                required: obrigatorio,
                'aria-invalid': erros[chave] ? true : undefined,
                'aria-describedby': erros[chave] ? chave + '-erro' : undefined,
                onChange: ({ target }) => {
                  setDados((atuais) => ({ ...atuais, [chave]: target.value }))
                  setErros((atuais) => ({ ...atuais, [chave]: undefined }))
                },
              }
              return (
                <div className="field" key={chave}>
                  <label htmlFor={chave}>{rotulo}{!obrigatorio && <span> · opcional</span>}</label>
                  {chave === 'porte' ? (
                    <select {...input}>
                      <option value="">Selecione um porte</option>
                      {portes.map((porte) => <option key={porte}>{porte}</option>)}
                    </select>
                  ) : chave === 'observacoes' ? (
                    <textarea {...input} rows={3} placeholder={exemplo} />
                  ) : (
                    <input {...input} ref={chave === 'nome' ? focoRef : undefined} placeholder={exemplo} />
                  )}
                  {erros[chave] && <p className="field-error" id={chave + '-erro'}>{erros[chave]}</p>}
                </div>
              )
            })}
          </div>
          <div className="actions">
            <button type="button" className="secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="primary">Revisar dados</button>
          </div>
        </form>
      )}

      {modo === 'revisar' && (
        <>
          <p className="muted">Confira os dados antes de salvar.</p>
          <DadosPet pet={dados} />
          <div className="actions">
            <button ref={focoRef} className="secondary" onClick={() => abrir('formulario')} disabled={ocupado}>Voltar</button>
            <button className="primary" onClick={salvar} disabled={ocupado}>
              {ocupado ? 'Salvando…' : id ? 'Salvar alterações' : 'Confirmar cadastro'}
            </button>
          </div>
        </>
      )}

      {modo === 'desativar' && (
        <>
          <p>Deseja desativar o cadastro de <strong>{pet.nome}</strong>?</p>
          <p className="muted">O histórico será preservado. Pets inativos não podem ser usados em novos serviços.</p>
          <div className="actions">
            <button ref={focoRef} className="secondary" onClick={() => abrir('detalhes')} disabled={ocupado}>Voltar</button>
            <button className="danger" onClick={salvar} disabled={ocupado}>{ocupado ? 'Desativando…' : 'Confirmar desativação'}</button>
          </div>
        </>
      )}
    </Dialogo>
  )
}

export function TelaPets({ cadastro }) {
  const [pets, setPets] = useState(null)
  const [painel, setPainel] = useState(null)
  const [falha, setFalha] = useState('')
  const [retorno, setRetorno] = useState(null)
  const numeroConsulta = useRef(0)
  const destaqueRef = useRef(null)

  async function carregar() {
    const consulta = ++numeroConsulta.current
    setFalha('')
    try {
      const lista = await cadastro.listar()
      if (consulta === numeroConsulta.current) setPets(lista)
    } catch (erro) {
      if (consulta === numeroConsulta.current) {
        setPets(null)
        setFalha(erro.message || 'Não foi possível carregar seus pets.')
      }
    }
  }

  useEffect(() => {
    void carregar()
    return () => { numeroConsulta.current++ }
  }, [cadastro])

  useEffect(() => {
    if (retorno) destaqueRef.current?.focus()
  }, [retorno])

  function abrirPainel(proximoPainel) {
    setRetorno(null)
    setPainel(proximoPainel)
  }

  function salvarNaLista(pet, mensagem) {
    numeroConsulta.current++
    setFalha('')
    setPets((atuais) => {
      const lista = atuais ?? []
      return lista.some(({ id }) => id === pet.id)
        ? lista.map((item) => item.id === pet.id ? pet : item)
        : [...lista, pet]
    })
    setPainel(null)
    setRetorno({ mensagem, tipo: 'success' })
    void carregar()
  }

  function mostrarFalha(mensagem) {
    setPainel(null)
    setRetorno({ mensagem, tipo: 'error' })
    void carregar()
  }

  return (
    <main className="pets-page">
      <div className="page-heading">
        <div>
          <h1>Meus pets</h1>
          <p className="muted">Consulte e atualize o cadastro dos seus animais.</p>
        </div>
        <button className="primary new-pet" onClick={() => abrirPainel({ modoInicial: 'formulario' })}>
          <span aria-hidden="true">+</span> Cadastrar pet
        </button>
      </div>

      {retorno && (
        <p
          ref={destaqueRef}
          tabIndex={-1}
          className={'feedback ' + retorno.tipo}
          role={retorno.tipo === 'error' ? 'alert' : 'status'}
        >
          {retorno.mensagem}
        </p>
      )}
      {falha ? (
        <div className="list-state">
          <p role="alert">{falha}</p>
          <button className="secondary" onClick={carregar}>Tentar novamente</button>
        </div>
      ) : !pets ? (
        <p className="list-state" role="status">Carregando seus pets…</p>
      ) : pets.length === 0 ? (
        <div className="list-state">
          <h2>Nenhum pet cadastrado</h2>
          <p className="muted">Cadastre um pet para começar.</p>
        </div>
      ) : (
        <ul className="pet-list" aria-label="Pets cadastrados">
          {pets.map((pet) => (
            <li key={pet.id} className="pet-card">
              <span className="pet-initial" aria-hidden="true">{Array.from(pet.nome)[0]?.toLocaleUpperCase('pt-BR')}</span>
              <div className="pet-summary">
                <h2>{pet.nome}</h2>
                <p>{pet.especie} · Porte {pet.porte.toLocaleLowerCase('pt-BR')}</p>
              </div>
              <span className={pet.ativo ? 'badge active' : 'badge inactive'}>{pet.ativo ? 'Ativo' : 'Inativo'}</span>
              <button
                className="secondary details"
                aria-label={'Ver detalhes de ' + pet.nome}
                onClick={() => abrirPainel({ id: pet.id, modoInicial: 'detalhes' })}
              >
                Ver detalhes <span aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {painel && (
        <PainelPet
          {...painel}
          cadastro={cadastro}
          onClose={() => setPainel(null)}
          onSalvar={salvarNaLista}
          onFalha={mostrarFalha}
        />
      )}
    </main>
  )
}
