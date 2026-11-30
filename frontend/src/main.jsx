import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

function App() {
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

  return (
    <main>
      <h1>Transporte e Serviços para Pets</h1>
      <p role="status">{status}</p>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
