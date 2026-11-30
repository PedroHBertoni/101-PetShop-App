import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import express from 'express'
import { pool } from './db.js'
import { hashPassword, isPassword, normalizeEmail } from './password.js'

const cookieName = 'petshop_session'
const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production',
  path: '/api',
}
const sessionLifetimeSeconds = 8 * 60 * 60
const loginWindowSeconds = 15 * 60
const authCleanupIntervalMs = 60_000
let nextAuthCleanup = 0
const dummySalt = randomBytes(16)
const dummyHash = randomBytes(64)

export const authRouter = express.Router()

function digest(value) {
  return createHash('sha256').update(value).digest()
}

function sessionDigest(request) {
  const cookie = request.headers.cookie?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${cookieName}=`))
  const token = cookie?.slice(cookieName.length + 1)

  return /^[A-Za-z0-9_-]{43}$/.test(token ?? '') ? digest(token) : null
}

function denyAuthentication(response) {
  return response.status(401).json({ message: 'Autenticação necessária.' })
}

function unavailable(response) {
  return response.status(503).json({ message: 'Autenticação temporariamente indisponível.' })
}

async function takeLoginAttempt(key, limit) {
  const { rowCount } = await pool.query(
    `insert into public.limites_login as limite (chave, tentativas, expira_em)
     values ($1, 1, statement_timestamp() + make_interval(secs => $2))
     on conflict (chave) do update set
       tentativas = case when limite.expira_em <= statement_timestamp()
                         then 1 else limite.tentativas + 1 end,
       expira_em = case when limite.expira_em <= statement_timestamp()
                        then excluded.expira_em else limite.expira_em end
     where limite.expira_em <= statement_timestamp() or limite.tentativas < $3
     returning chave`,
    [key, loginWindowSeconds, limit],
  )
  return rowCount === 1
}

function scheduleAuthCleanup() {
  const now = Date.now()
  if (now < nextAuthCleanup) return
  nextAuthCleanup = now + authCleanupIntervalMs

  void pool.query(
    `with limites_expirados as (
       delete from public.limites_login where expira_em <= statement_timestamp()
     )
     delete from public.sessoes where expira_em <= statement_timestamp()`,
  ).catch(() => {
    console.warn('Não foi possível limpar os registros de autenticação expirados.')
  })
}

async function authenticate(request, response, next) {
  response.set('Cache-Control', 'no-store')
  const tokenHash = sessionDigest(request)
  if (!tokenHash) return denyAuthentication(response)
  if (!pool) return unavailable(response)

  try {
    const { rows: [user] } = await pool.query(
      `select u.id, u.nome, u.perfil
       from public.sessoes s
       join public.usuarios u on u.id = s.usuario_id
       where s.token_hash = $1 and s.expira_em > statement_timestamp() and u.ativo`,
      [tokenHash],
    )
    if (!user) return denyAuthentication(response)
    request.usuario = user
    next()
  } catch {
    return unavailable(response)
  }
}

export function requirePetOwner(request, response, next) {
  return authenticate(request, response, () => {
    if (request.usuario.perfil !== 'dono_pet') {
      return response.status(403).json({ message: 'Perfil sem acesso ao gerenciamento de pets.' })
    }
    next()
  })
}

authRouter.use((_request, response, next) => {
  response.set('Cache-Control', 'no-store')
  next()
})

authRouter.post('/login', express.json({ limit: '4kb' }), async (request, response) => {
  if (!request.is('application/json')) {
    return response.status(415).json({ message: 'Envie os dados em JSON.' })
  }

  const email = normalizeEmail(request.body?.email)
  const password = request.body?.senha
  if (!email || !isPassword(password)) {
    return response.status(400).json({ message: 'Informe um e-mail e uma senha válidos.' })
  }
  if (!pool) return unavailable(response)

  const ipKey = `ip:${digest(request.ip).toString('hex')}`
  const emailKey = `email:${digest(email).toString('hex')}`
  if (!await takeLoginAttempt(ipKey, 30) || !await takeLoginAttempt(emailKey, 5)) {
    response.set('Retry-After', String(loginWindowSeconds))
    return response.status(429).json({ message: 'Muitas tentativas. Aguarde antes de tentar novamente.' })
  }

  scheduleAuthCleanup()

  const { rows: [account] } = await pool.query(
    `select u.id, u.nome, u.perfil, u.ativo, c.senha_hash, c.senha_salt
     from public.credenciais c join public.usuarios u on u.id = c.usuario_id
     where c.email = $1`,
    [email],
  )
  const passwordHash = await hashPassword(password, account?.senha_salt ?? dummySalt)
  const validPassword = timingSafeEqual(passwordHash, account?.senha_hash ?? dummyHash)
  if (!validPassword || !account?.ativo) {
    return response.status(401).json({ message: 'E-mail ou senha inválidos.' })
  }

  const token = randomBytes(32).toString('base64url')
  const { rowCount } = await pool.query(
    `with encerradas as (
       delete from public.sessoes
       where token_hash = $1
     )
     insert into public.sessoes (token_hash, usuario_id, expira_em)
     select $2, id, statement_timestamp() + make_interval(secs => $3)
     from public.usuarios where id = $4 and ativo`,
    [sessionDigest(request), digest(token), sessionLifetimeSeconds, account.id],
  )
  if (!rowCount) return denyAuthentication(response)

  response.cookie(cookieName, token, {
    ...cookieOptions,
    maxAge: sessionLifetimeSeconds * 1000,
  })
  return response.json({ usuario: { id: account.id, nome: account.nome, perfil: account.perfil } })
})

authRouter.get('/session', authenticate, (request, response) => {
  response.json({ usuario: request.usuario })
})

authRouter.post('/logout', async (request, response) => {
  const tokenHash = sessionDigest(request)
  if (tokenHash) {
    if (!pool) return unavailable(response)
    await pool.query('delete from public.sessoes where token_hash = $1', [tokenHash])
  }
  response.clearCookie(cookieName, cookieOptions)
  return response.sendStatus(204)
})

authRouter.use((error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ message: 'JSON inválido.' })
  }
  if (error.type === 'entity.too.large') {
    return response.status(413).json({ message: 'Corpo da requisição muito grande.' })
  }
  if (error.type === 'charset.unsupported' || error.type === 'encoding.unsupported') {
    return response.status(415).json({ message: 'Codificação não suportada.' })
  }
  return unavailable(response)
})
