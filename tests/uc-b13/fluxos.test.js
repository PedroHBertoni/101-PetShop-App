import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { chromium } from 'playwright'
import { carregarBancoDeTeste, iniciarAplicacao, prepararRegistros } from './ambiente.js'

async function abrirPagina(t, navegador, base) {
  const contexto = await navegador.newContext({ baseURL: base })
  t.after(() => contexto.close())
  const pagina = await contexto.newPage()
  pagina.setDefaultTimeout(12_000)
  await pagina.goto('/')
  return pagina
}

async function entrar(pagina, conta) {
  await pagina.getByLabel('E-mail').fill(conta.email)
  await pagina.getByLabel('Senha').fill(conta.senha)
  await pagina.getByRole('button', { name: 'Entrar', exact: true }).click()
}

async function verDetalhes(pagina, nome) {
  await pagina.getByRole('button', { name: 'Ver detalhes de ' + nome, exact: true }).click()
  const dialogo = pagina.getByRole('dialog', { name: nome, exact: true })
  await dialogo.waitFor()
  return dialogo
}

async function desativar(dialogo, pagina) {
  await dialogo.getByRole('button', { name: 'Desativar cadastro', exact: true }).click()
  await pagina.getByRole('button', { name: 'Confirmar desativação', exact: true }).click()
}

test('UC-B13 no navegador com Express e PostgreSQL', { timeout: 120_000 }, async t => {
  carregarBancoDeTeste()
  const { pool } = await import('../../backend/src/db.js')
  const registros = await prepararRegistros(t, pool)
  const base = await iniciarAplicacao(t)
  const navegador = await chromium.launch({ channel: process.env.AD20_BROWSER_CHANNEL || undefined })
  t.after(() => navegador.close())
  const { titular, cuidador, petAlheio, nomePet } = registros

  await t.test('cadastra, consulta, edita e desativa preservando dados e histórico', async caso => {
    const pagina = await abrirPagina(caso, navegador, base)
    await entrar(pagina, titular)
    await pagina.getByRole('heading', { name: 'Nenhum pet cadastrado' }).waitFor()
    await pagina.getByRole('button', { name: 'Cadastrar pet', exact: true }).click()
    const formulario = pagina.getByRole('dialog')
    await formulario.getByRole('button', { name: 'Revisar dados' }).click()
    for (const mensagem of ['Informe o nome do pet.', 'Informe a espécie do pet.', 'Selecione o porte do pet.']) {
      await formulario.getByText(mensagem, { exact: true }).waitFor()
    }
    await formulario.getByLabel('Nome', { exact: true }).fill(nomePet)
    await formulario.getByLabel('Espécie', { exact: true }).fill('Coelho')
    await formulario.getByLabel('Porte', { exact: true }).selectOption('Médio')
    await formulario.getByRole('button', { name: 'Revisar dados' }).click()
    await formulario.getByRole('heading', { name: 'Revisar cadastro' }).waitFor()
    await formulario.getByRole('button', { name: 'Confirmar cadastro' }).click()
    await pagina.getByText('Pet cadastrado com sucesso.', { exact: true }).waitFor()

    const { rows: [pet] } = await pool.query(
      'select id, porte from public.pets where responsavel_id=$1 and nome=$2',
      [titular.id, nomePet],
    )
    assert.equal(pet?.porte, 'medio')
    await pagina.reload()
    const detalhes = await verDetalhes(pagina, nomePet)
    await detalhes.getByText('Médio', { exact: true }).waitFor()
    await detalhes.getByRole('button', { name: 'Editar pet' }).click()
    await formulario.getByLabel('Observações').fill('Observação editada')
    await formulario.getByRole('button', { name: 'Revisar dados' }).click()
    await formulario.getByRole('button', { name: 'Salvar alterações' }).click()
    await pagina.getByText('Cadastro atualizado.', { exact: true }).waitFor()
    await pagina.reload()
    await (await verDetalhes(pagina, nomePet)).getByText('Observação editada', { exact: true }).waitFor()

    const { rows: [servico] } = await pool.query(
      "insert into public.solicitacoes_servico (pet_id, estado) values ($1, 'agendado') returning id",
      [pet.id],
    )
    await desativar(detalhes, pagina)
    await pagina.getByRole('alert').filter({ hasText: 'Este pet tem um serviço ativo.' }).waitFor()
    const card = pagina.getByRole('listitem').filter({ hasText: nomePet })
    await card.getByText('Ativo', { exact: true }).waitFor()

    await pool.query("update public.solicitacoes_servico set estado='concluido' where id=$1 and pet_id=$2", [servico.id, pet.id])
    await desativar(await verDetalhes(pagina, nomePet), pagina)
    await pagina.getByText('Cadastro desativado. O histórico foi preservado.', { exact: true }).waitFor()
    await pagina.reload()
    await card.getByText('Inativo', { exact: true }).waitFor()
    const { rows } = await pool.query(
      'select p.ativo, p.observacoes, s.estado from public.pets p join public.solicitacoes_servico s on s.pet_id=p.id where p.id=$1 and s.id=$2',
      [pet.id, servico.id],
    )
    assert.deepEqual(rows, [{ ativo: false, observacoes: 'Observação editada', estado: 'concluido' }])
  })

  await t.test('impede acesso anônimo e não expõe pet de outro titular', async caso => {
    const pagina = await abrirPagina(caso, navegador, base)
    assert.equal((await pagina.request.get('/api/pets')).status(), 401)
    await entrar(pagina, titular)
    await pagina.getByRole('heading', { name: 'Meus pets', exact: true }).waitFor()
    assert.equal(await pagina.getByRole('heading', { name: petAlheio.nome, exact: true }).count(), 0)
    const caminho = '/api/pets/' + petAlheio.id
    assert.equal((await pagina.request.get(caminho)).status(), 404)
    const dados = { nome: 'Edição negada', especie: 'gato', porte: 'pequeno' }
    assert.equal((await pagina.request.put(caminho, { data: dados })).status(), 404)
    assert.equal((await pagina.request.patch(caminho + '/desativar')).status(), 404)
    const { rows } = await pool.query('select nome, ativo from public.pets where id=$1', [petAlheio.id])
    assert.deepEqual(rows, [{ nome: petAlheio.nome, ativo: true }])
    await pagina.getByRole('button', { name: 'Sair', exact: true }).click()
    await pagina.getByRole('heading', { name: 'Entrar', exact: true }).waitFor()
    assert.equal((await pagina.request.get('/api/pets')).status(), 401)
  })

  await t.test('recusa perfil sem permissão e volta ao login quando a sessão expira', async caso => {
    const pagina = await abrirPagina(caso, navegador, base)
    await entrar(pagina, cuidador)
    await pagina.getByRole('alert').filter({ hasText: 'Seu perfil não tem acesso ao gerenciamento de pets.' }).waitFor()
    assert.equal((await pagina.request.get('/api/pets')).status(), 403)
    await pagina.getByRole('button', { name: 'Sair', exact: true }).click()
    const nomeSessao = nomePet + ' sessão'
    await pool.query(
      "insert into public.pets (responsavel_id, nome, especie, porte) values ($1, $2, 'gato', 'pequeno')",
      [titular.id, nomeSessao],
    )
    await entrar(pagina, titular)
    const abrirPet = pagina.getByRole('button', { name: 'Ver detalhes de ' + nomeSessao, exact: true })
    await abrirPet.waitFor()
    const cookie = (await pagina.context().cookies(base + '/api')).find(item => item.name === 'petshop_session')
    assert.ok(cookie, 'Cookie de sessão presente')
    const hash = createHash('sha256').update(cookie.value).digest()
    const { rowCount } = await pool.query(
      'update public.sessoes set expira_em=now() where usuario_id=$1 and token_hash=$2',
      [titular.id, hash],
    )
    assert.equal(rowCount, 1)
    await abrirPet.click()
    await pagina.getByRole('alert').filter({ hasText: 'Sua sessão expirou.' }).waitFor()
    await pagina.getByRole('heading', { name: 'Entrar', exact: true }).waitFor()
  })
})
