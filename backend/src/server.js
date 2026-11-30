import express from 'express'
import { fileURLToPath } from 'node:url'
import { authRouter, requirePetOwner } from './auth.js'
import { petsRouter } from './pets.js'

const app = express()
const port = Number(process.env.PORT || 3001)
const frontendDist = fileURLToPath(new URL('../../frontend/dist/', import.meta.url))

app.disable('x-powered-by')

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
