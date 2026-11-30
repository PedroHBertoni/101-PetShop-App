import { randomBytes } from 'node:crypto'
import { createInterface } from 'node:readline/promises'
import { pool } from './db.js'
import { hashPassword, isPassword, normalizeEmail } from './password.js'

async function provision() {
  const [userId, rawEmail] = process.argv.slice(2)
  const email = normalizeEmail(rawEmail)

  if (!/^[1-9]\d{0,18}$/.test(userId ?? '') || !email || !pool || process.stdin.isTTY) {
    console.error('Informe o ID, o e-mail e a senha pela entrada padrão. Configure DATABASE_URL.')
    process.exitCode = 1
    return
  }

  const lines = createInterface({ input: process.stdin, crlfDelay: Infinity })
  let password
  for await (const line of lines) {
    password = line
    break
  }

  if (!isPassword(password) || Array.from(password).length < 15) {
    console.error('Informe uma senha de pelo menos 15 caracteres e até 1024 bytes.')
    process.exitCode = 1
    return
  }

  const salt = randomBytes(16)
  const hash = await hashPassword(password, salt)

  await pool.query(
    'insert into public.credenciais (usuario_id, email, senha_hash, senha_salt) values ($1, $2, $3, $4)',
    [userId, email, hash, salt],
  )
  console.log('Credencial cadastrada.')
}

try {
  await provision()
} catch (error) {
  const messages = {
    '23503': 'Usuário inexistente.',
    '23505': 'O usuário ou o e-mail já possui uma credencial.',
  }
  console.error(messages[error.code] ?? 'Falha ao cadastrar a credencial.')
  process.exitCode = 1
} finally {
  await pool?.end()
}
