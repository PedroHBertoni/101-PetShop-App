import { Pool } from 'pg'

const connectionString = process.env.DATABASE_URL?.trim()

export const pool = connectionString
  ? new Pool({ connectionString, ssl: true, connectionTimeoutMillis: 5000 })
  : null
