import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { criarCadastroDemonstracao } from './cadastroDemonstracao.js'
import { TelaPets } from './TelaPets.jsx'
import './styles.css'

const cadastro = criarCadastroDemonstracao()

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

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-content">
          <div className="brand"><span aria-hidden="true">101</span> Transporte e Serviços para Pets</div>
          <p>Modo demonstração · dados fictícios</p>
        </div>
      </header>
      <TelaPets cadastro={cadastro} />
      <footer className="site-footer"><StatusApi /></footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
