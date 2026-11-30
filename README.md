# 101 — Transporte e Serviços para Pets

Trabalho de Análise de Sistemas de Software, feito por André Batista e Pedro Bertoni.

## Base da aplicação

O frontend usa React e Vite em `frontend/`. Em desenvolvimento, o Vite encaminha as chamadas de `/api` para a API Express em `backend/`. Após o build, o Express também serve a interface compilada.

## Banco de dados do UC-B13

A AD-13 versiona a estrutura inicial de usuários, pets e solicitações vinculadas a pets em `supabase/migrations/`. O arquivo `supabase/seed.sql` contém dados fictícios para desenvolvimento. Com Docker e a CLI do Supabase disponíveis, execute `supabase start` na raiz para aplicar a estrutura e carregar os dados no ambiente local.

| Cenário | Dados de teste |
| --- | --- |
| Pet com serviço ativo | Luna, da Ana, com solicitação agendada |
| Pet ativo que pode ser desativado | Nina, da Ana, com solicitação concluída |
| Pet desativado com histórico | Pingo, da Ana, com solicitação cancelada |
| Pet de outro responsável | Thor, do Bruno, sem solicitações |
| Conta inativa ou perfil diferente | Carla é dona inativa e Diego é cuidador ativo |

### Conectar ao projeto de desenvolvimento

Depois de revisar a saída de `npx supabase@3.4.0 db push --remote --dry-run`, aplique a migração ao projeto vinculado com `npx supabase@3.4.0 db push --remote`.

No painel do projeto, abra **Connect → Session pooler**. Copie `.env.example` para `.env` na raiz e preencha `DATABASE_URL` com a URL PostgreSQL do painel. Substitua o marcador pela senha do banco. Codifique os caracteres reservados dentro da senha e mantenha o `@` separando a senha do host. Mantenha o `.env` local.

Em **Database Settings → SSL Configuration**, baixe o [certificado da Supabase](https://supabase.com/docs/guides/platform/ssl-enforcement) e salve como `.supabase-ca.local` na raiz. Na URL, configure `sslmode=verify-full` e `sslrootcert=.supabase-ca.local` para validar o certificado e o nome do servidor. Para uma URL sem parâmetros, acrescente `?sslmode=verify-full&sslrootcert=.supabase-ca.local`.

Execute `npm run db:check` para testar a conexão e conferir as três tabelas da migração. O comando consulta o catálogo do PostgreSQL. `GET /api/health` verifica a disponibilidade do Express.

Referências da AD-13 para o UC-B13. Consulte as versões 2.0 de [Casos de uso](Casos_de_Uso_v2.md) e [Requisitos e regras de negócio](Requisitos_e_Regras_v2.md) na revisão `6895ad3`. Os diagramas de [classes](Diagrama_de_Classes_UC-B13.svg) e [sequência](Diagrama_de_Sequencia_UC-B13.svg) foram consultados na revisão `2a8a5f3`.

## Autenticação de apoio do UC-B13

A AD-14 autentica contas previamente cadastradas em `public.usuarios`. A migração em `supabase/migrations/` adiciona credenciais, sessões e limites de login. O banco armazena senhas com hash scrypt e salt individual. A sessão dura oito horas e usa um cookie `HttpOnly` e `SameSite=Strict`. Em ambiente implantado, configure `NODE_ENV=production` e sirva a aplicação via HTTPS para usar o cookie `Secure`.

O provisionamento exige pelo menos oito caracteres e aceita até 1024 bytes. Atrás de um único proxy reverso local, configure `TRUST_LOCAL_PROXY=true` para aplicar o limite de tentativas ao IP de cada cliente. Use o proxy como única entrada pública e configure-o para sobrescrever `X-Forwarded-For`, `X-Forwarded-Host` e `X-Forwarded-Proto` com os valores da requisição recebida.

Depois de aplicar a migração no banco de desenvolvimento, consulte o ID da conta pelo editor SQL com `select id, nome, perfil, ativo from public.usuarios order by id;`. Use o Bash para vincular um e-mail à conta existente. Substitua `ID_DA_CONTA` pelo ID selecionado e digite a senha quando solicitado.

```sh
read -r -s -p 'Senha da conta (mínimo de 8 caracteres): ' senha
printf '\n'
printf '%s\n' "$senha" | npm run auth:provision -- ID_DA_CONTA ana@example.test
unset senha
```

| Requisição | Comportamento |
| --- | --- |
| `POST /api/auth/login` com JSON contendo `email` e `senha` | Inicia a sessão de uma conta ativa e retorna ID, nome e perfil. Credencial inválida ou conta inativa retorna 401. O limite de tentativas por e-mail ou IP retorna 429. |
| `GET /api/auth/session` | Retorna os dados da conta ativa associada ao cookie. Sessão ausente, inválida ou expirada retorna 401. |
| `POST /api/auth/logout` | Invalida a sessão no banco, remove o cookie e retorna 204. |
| `/api/pets` | O middleware verifica sessão, conta ativa e perfil `dono_pet` antes dos handlers. Retorna 401 para sessão inválida ou conta inativa e 403 para outros perfis. Os handlers do UC-B13 usam `request.usuario.id` para verificar a titularidade. |

Referências da AD-14 para o UC-B13, com autenticação de apoio do UC-B12. Consulte [Casos de uso](Casos_de_Uso_v2.md) e [Requisitos e regras de negócio](Requisitos_e_Regras_v2.md), ambos versão 2.0, e os diagramas de [classes](Diagrama_de_Classes_UC-B13.svg) e [sequência](Diagrama_de_Sequencia_UC-B13.svg). A revisão dos arquivos consultados é `2a8a5f3`.

## Cadastro e consulta de pets do UC-B13

As rotas da AD-15 exigem o cookie de sessão de um dono de pet ativo.

| Requisição | Resposta |
| --- | --- |
| `GET /api/pets` | HTTP 200 com a lista dos pets do responsável, incluindo os inativos. |
| `GET /api/pets/{id}` | HTTP 200 com o pet consultado. Retorna 404 para pets de outra conta ou IDs inexistentes. |
| `POST /api/pets` | HTTP 201 com o pet cadastrado e o endereço de consulta no cabeçalho `Location`. |

O cadastro recebe em JSON `nome`, `especie`, `porte` e, opcionalmente, `observacoes`. O vínculo vem da sessão e o pet começa ativo. A API aceita os códigos `pequeno`, `medio` e `grande` e os rótulos correspondentes do formulário. Ela usa os códigos no cadastro e nas respostas. O identificador `id` é uma string decimal e a ausência de observações é representada por `null`.

Dados inválidos retornam HTTP 400 com `message` e, para a validação de campos, um objeto `erros` com as mensagens por campo.

## Desativação de pets do UC-B13

`PATCH /api/pets/{id}/desativar` (AD-17) exige a sessão de um dono de pet ativo. Confirme a desativação enviando o PATCH sem corpo.

| Resposta | Comportamento |
| --- | --- |
| 200 | Retorna o pet com `ativo: false`. Repetir a requisição para um pet já inativo retorna o mesmo estado. |
| 400 | Identificador inválido. |
| 401 / 403 | Sessão inválida ou conta inativa / perfil sem permissão. |
| 404 | Pet inexistente ou vinculado a outra conta. |
| 409 | Pet com solicitação ativa. O cadastro continua ativo. |

Aplique a migração `20261130150000_uc_b13_desativacao.sql` antes de usar a rota. Solicitações aguardando aceite, deslocamento ou pagamento e solicitações agendadas impedem a desativação. A transação bloqueia a linha do pet antes de verificar as solicitações. A migração usa a mesma linha para sincronizar a criação e a atualização de solicitações ativas e exigir um pet ativo. A desativação altera apenas a situação do pet e preserva as solicitações anteriores.

Referências da AD-17 para o UC-B13 (A3, E1 e E2). [Casos de uso](Casos_de_Uso_v2.md) e [Requisitos e regras de negócio](Requisitos_e_Regras_v2.md), versão 2.0, e [diagramas de classes](Diagrama_de_Classes_UC-B13.svg) e [sequência](Diagrama_de_Sequencia_UC-B13.svg), todos na revisão `2a8a5f3`.

## Executar localmente

Use Node.js 24, conforme o `.nvmrc`. No WSL, execute os comandos no terminal da distribuição Linux. Se usar NVM, rode `nvm install` e `nvm use` na raiz do repositório.

Instale as dependências na raiz.

```sh
npm ci
```

Abra dois terminais na raiz.

| Serviço | Comando | Endereço |
| --- | --- | --- |
| API | `npm run dev:api` | `http://127.0.0.1:3001/api/health` |
| Interface | `npm run dev:web` | `http://127.0.0.1:5173` |

A interface exibe **API conectada.** quando a API responde. Para usar outra porta da API, defina o mesmo valor de `PORT` nos dois terminais antes de iniciar os processos.

## Validar o build e a API

Execute os comandos na raiz. Use uma porta livre para o servidor.

```sh
npm run build
npm start
```

Com o servidor em execução, consulte a API em outro terminal.

```sh
curl -fsS http://127.0.0.1:3001/api/health
```

A resposta esperada é HTTP 200 com `{"status":"ok"}`. A interface compilada fica em `http://127.0.0.1:3001`.

## Testes de ponta a ponta do UC-B13 (AD-20)

Execute a suíte com um banco **de desenvolvimento**, as migrações do UC-B13 aplicadas e a conexão do banco configurada conforme as seções anteriores. A suíte executa o build, inicia o Express localmente e abre o Chromium. Ela cria contas, pets e uma solicitação temporários e remove esses registros ao terminar.

```sh
npm ci
npx playwright install chromium
npm run test:e2e:uc-b13
```

A suíte lê o `.env` da raiz. Defina `AD20_ENV_FILE` para usar outro arquivo. Caminhos relativos de certificado são resolvidos a partir da pasta desse arquivo. Para usar o Microsoft Edge instalado, defina `AD20_BROWSER_CHANNEL=msedge`. Se a porta local 39129 estiver ocupada, defina `AD20_PORT` com outra porta livre.

Os testes cobrem cadastro, consulta e edição com persistência após recarregar, preenchimento inválido, desativação com e sem serviço ativo e preservação de histórico. Também verificam o isolamento entre titulares, sessão ausente ou expirada e perfil sem permissão.

## Documentação do projeto

- [Casos de uso, versão 2.0](Casos_de_Uso_v2.md)
- [Requisitos e regras de negócio, versão 2.0](Requisitos_e_Regras_v2.md)
- [Diagrama de casos de uso](Diagrama_UC.png)
- [Diagrama de classes do UC-B13](Diagrama_de_Classes_UC-B13.svg) e [diagrama de sequência do UC-B13](Diagrama_de_Sequencia_UC-B13.svg)
- [Orientações para agentes](AGENTS.md)
