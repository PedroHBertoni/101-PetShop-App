import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { consultarSessao, criarCadastroRest, entrar, sair } from './cadastroRest.js'
import { TelaPets } from './TelaPets.jsx'
import './styles.css'

function StatusApi() {
  const [status, setStatus] = useState('Verificando conexão com a API…')

  useEffect(() => {
    const controller = new AbortController()

    async function checkApi() {
      try {
        const response = await fetch('/api/health', { signal: controller.signal })
        if (!response.ok) throw new Error('Falha ao consultar a API')
        const data = await response.json()
        if (data.status !== 'ok') throw new Error('Resposta inesperada da API')
        setStatus('API conectada.')
      } catch {
        if (!controller.signal.aborted) setStatus('API indisponível. Inicie o servidor e recarregue a página.')
      }
    }

    void checkApi()
    return () => controller.abort()
  }, [])

  return <p className="api-status" role="status">{status}</p>
}

function Login({ onEntrar }) {
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')

  async function enviar(event) {
    event.preventDefault()
    if (ocupado) return
    const { email, senha } = Object.fromEntries(new FormData(event.currentTarget))
    setOcupado(true)
    setErro('')
    try {
      onEntrar(await entrar({ email, senha }))
    } catch (falha) {
      setErro(falha.message)
    } finally {
      setOcupado(false)
    }
  }

  return (
    <main className="pets-page session-page">
      <h1>Entrar</h1>
      <p className="muted">Entre com sua conta para acessar seus pets.</p>
      <form className="list-state session-form" onSubmit={enviar}>
        <div className="form-fields">
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input id="email" name="email" type="email" autoComplete="username" required />
          </div>
          <div className="field">
            <label htmlFor="senha">Senha</label>
            <input id="senha" name="senha" type="password" autoComplete="current-password" required />
          </div>
        </div>
        {erro && <p className="feedback error" role="alert">{erro}</p>}
        <div className="actions">
          <button className="primary" disabled={ocupado}>{ocupado ? 'Entrando…' : 'Entrar'}</button>
        </div>
      </form>
    </main>
  )
}

function App() {
  const [usuario, setUsuario] = useState(undefined)
  const [erroSessao, setErroSessao] = useState('')
  const [aviso, setAviso] = useState('')
  const [saindo, setSaindo] = useState(false)
  const [tentativa, setTentativa] = useState(0)
  const [cadastro] = useState(() => criarCadastroRest(() => {
    setAviso('Sua sessão expirou. Entre novamente para continuar.')
    setUsuario(null)
  }))

  useEffect(() => {
    let cancelado = false
    consultarSessao().then((atual) => {
      if (!cancelado) setUsuario(atual)
    }).catch((erro) => {
      if (!cancelado) setErroSessao(erro.message)
    })
    return () => { cancelado = true }
  }, [tentativa])

  function iniciarSessao(atual) {
    setAviso('')
    setUsuario(atual)
  }

  async function encerrarSessao() {
    if (saindo) return
    setSaindo(true)
    setAviso('')
    try {
      await sair()
      setUsuario(null)
    } catch (erro) {
      setAviso(erro.message)
    } finally {
      setSaindo(false)
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="header-content">
          <div className="brand"><span aria-hidden="true">101</span> Transporte e Serviços para Pets</div>
          {usuario && (
            <div className="session-controls">
              <p>{usuario.nome}</p>
              <button className="secondary" disabled={saindo} onClick={encerrarSessao}>Sair</button>
            </div>
          )}
        </div>
      </header>
      {aviso && <p className="feedback error session-notice" role="alert">{aviso}</p>}
      {erroSessao ? (
        <main className="pets-page">
          <p className="feedback error" role="alert">{erroSessao}</p>
          <button className="secondary" onClick={() => {
            setErroSessao('')
            setTentativa((atual) => atual + 1)
          }}>Tentar novamente</button>
        </main>
      ) : usuario === undefined ? (
        <main className="pets-page"><p role="status">Verificando sessão…</p></main>
      ) : !usuario ? (
        <Login onEntrar={iniciarSessao} />
      ) : usuario.perfil === 'dono_pet' ? (
        <TelaPets key={usuario.id} cadastro={cadastro} />
      ) : (
        <main className="pets-page"><p role="alert">Seu perfil não tem acesso ao gerenciamento de pets.</p></main>
      )}
      <footer className="site-footer"><StatusApi /></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
