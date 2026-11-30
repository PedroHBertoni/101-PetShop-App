import { scrypt } from 'node:crypto'
import { promisify } from 'node:util'

const deriveKey = promisify(scrypt)

export function normalizeEmail(value) {
  if (typeof value !== 'string' || value.length > 254) return null

  const email = value.trim().toLowerCase()
  return /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(email)
    ? email
    : null
}

export function isPassword(value) {
  return typeof value === 'string' && value.length > 0 && Buffer.byteLength(value) <= 1024
}

export function hashPassword(password, salt) {
  return deriveKey(password, salt, 64, { N: 2 ** 15, r: 8, p: 3, maxmem: 64 * 1024 * 1024 })
}
