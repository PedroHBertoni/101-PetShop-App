import express from 'express'
import { fileURLToPath } from 'node:url'
import { authRouter, requirePetOwner } from './auth.js'
import { petsRouter } from './pets.js'

const app = express()
const port = Number(process.env.PORT || 3001)
const frontendDist = fileURLToPath(new URL('../../frontend/dist/', import.meta.url))

app.disable('x-powered-by')
if (process.env.TRUST_LOCAL_PROXY === 'true') {
  app.set('trust proxy', 1)
}

app.use((_request, response, next) => {
  response.set({
    'Content-Security-Policy': "default-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
  })
  next()
})

app.use('/api', (request, response, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return next()

  const site = request.get('Sec-Fetch-Site')
  if (site === 'cross-site' || site === 'same-site') {
    return response.set('Cache-Control', 'no-store').status(403).json({
      message: 'Requisição de outra origem não permitida.',
    })
  }
  next()
})

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.use('/api/auth', authRouter)
app.use('/api/pets', requirePetOwner, petsRouter)

app.use('/api', (_request, response) => {
  response.status(404).json({ message: 'Rota não encontrada.' })
})

app.use(express.static(frontendDist))

app.listen(port, '127.0.0.1', () => {
  console.log(`Servidor em http://127.0.0.1:${port}`)
})
