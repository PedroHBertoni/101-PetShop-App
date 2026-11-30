import { spawn } from 'node:child_process'
import { createHash, randomBytes } from 'node:crypto'
import { once } from 'node:events'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { parseEnv } from 'node:util'
import { hashPassword } from '../../backend/src/password.js'

export function carregarBancoDeTeste() {
  const arquivo = resolve(process.env.AD20_ENV_FILE || '.env')
  const { DATABASE_URL } = parseEnv(readFileSync(arquivo, 'utf8'))
  if (!DATABASE_URL) throw new Error('Defina DATABASE_URL no arquivo indicado por AD20_ENV_FILE.')
  const conexao = new URL(DATABASE_URL)
  const certificado = conexao.searchParams.get('sslrootcert')
  if (certificado) {
    conexao.searchParams.set('sslrootcert', resolve(dirname(arquivo), certificado).replaceAll('\\', '/'))
  }
  process.env.DATABASE_URL = conexao.href
}

export async function iniciarAplicacao(t) {
  const porta = Number(process.env.AD20_PORT || 39129)
  if (!Number.isInteger(porta) || porta < 1024 || porta > 65535) {
    throw new Error('AD20_PORT deve ser um número de porta entre 1024 e 65535.')
  }
  const servidor = spawn(process.execPath, ['backend/src/server.js'], {
    env: { ...process.env, PORT: String(porta), NODE_ENV: 'development' },
    stdio: ['ignore', 'pipe', 'ignore'],
    windowsHide: true,
  })
  t.after(async () => {
    if (servidor.exitCode !== null || servidor.signalCode !== null) return
    const encerrado = once(servidor, 'exit')
    servidor.kill()
    await encerrado
  })

  const limite = AbortSignal.timeout(5000)
  try {
    const pronto = once(servidor.stdout, 'data', { signal: limite })
    const encerrou = once(servidor, 'exit', { signal: limite }).then(() => {
      throw new Error('O Express encerrou antes de iniciar. Confira se AD20_PORT está livre.')
    })
    await Promise.race([pronto, encerrou])
  } catch (erro) {
    if (erro.name === 'AbortError') throw new Error('O Express não iniciou em até cinco segundos.')
    throw erro
  }
  return 'http://127.0.0.1:' + porta
}

export async function prepararRegistros(t, pool) {
  const marca = randomBytes(8).toString('hex')
  const prefixo = 'Teste AD-20 ' + marca
  const contas = [
    { nome: prefixo + ' titular', email: 'ad20-' + marca + '-a@example.test', perfil: 'dono_pet' },
    { nome: prefixo + ' outro titular', perfil: 'dono_pet' },
    { nome: prefixo + ' cuidador', email: 'ad20-' + marca + '-c@example.test', perfil: 'cuidador' },
  ]
  const ids = []
  t.after(async () => {
    try {
      if (!ids.length) return
      const cliente = await pool.connect()
      try {
        await cliente.query('begin')
        await cliente.query(
          'delete from public.solicitacoes_servico s using public.pets p where s.pet_id=p.id and p.responsavel_id=any($1::bigint[])',
          [ids],
        )
        await cliente.query('delete from public.pets where responsavel_id=any($1::bigint[])', [ids])
        await cliente.query('delete from public.usuarios where id=any($1::bigint[])', [ids])
        const chaves = contas.filter(conta => conta.email).map(conta => 'email:' + createHash('sha256').update(conta.email).digest('hex'))
        await cliente.query('delete from public.limites_login where chave=any($1::text[])', [chaves])
        await cliente.query('commit')
        t.diagnostic('Registros temporários removidos do banco.')
      } catch (erro) {
        await cliente.query('rollback')
        throw erro
      } finally {
        cliente.release()
      }
    } finally {
      await pool.end()
    }
  })

  for (const conta of contas) {
    const { rows: [usuario] } = await pool.query(
      'insert into public.usuarios (nome, perfil, ativo) values ($1, $2, true) returning id',
      [conta.nome, conta.perfil],
    )
    conta.id = usuario.id
    ids.push(usuario.id)
    if (conta.email) {
      conta.senha = randomBytes(24).toString('base64url')
      const salt = randomBytes(16)
      await pool.query(
        'insert into public.credenciais (usuario_id, email, senha_hash, senha_salt) values ($1, $2, $3, $4)',
        [conta.id, conta.email, await hashPassword(conta.senha, salt), salt],
      )
    }
  }
  const [titular, outroTitular, cuidador] = contas
  const { rows: [petAlheio] } = await pool.query(
    "insert into public.pets (responsavel_id, nome, especie, porte) values ($1, $2, 'gato', 'pequeno') returning id, nome",
    [outroTitular.id, prefixo + ' pet alheio'],
  )
  return { titular, outroTitular, cuidador, petAlheio, nomePet: prefixo + ' pet' }
}
