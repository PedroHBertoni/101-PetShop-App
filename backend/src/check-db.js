import { pool } from './db.js'

if (!pool) {
  console.error('Defina DATABASE_URL no arquivo .env da raiz do repositório.')
  process.exitCode = 1
} else {
  try {
    const { rows } = await pool.query(`
      select
        to_regclass('public.usuarios') is not null
        and to_regclass('public.pets') is not null
        and to_regclass('public.solicitacoes_servico') is not null
        as esquema_ad13
    `)

    if (rows[0].esquema_ad13) {
      console.log('Conexão PostgreSQL OK. Tabelas da AD-13 encontradas.')
    } else {
      console.error('Conexão PostgreSQL OK. Faltam tabelas da AD-13.')
      process.exitCode = 1
    }
  } catch (error) {
    const code = error.code ? ` (${error.code})` : ''
    console.error(`Falha ao consultar o PostgreSQL${code}. Confira DATABASE_URL e a conexão.`)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}
