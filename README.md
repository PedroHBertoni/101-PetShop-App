# 101 — Transporte e Serviços para Pets

Trabalho de Análise de Desenvolvimento de Software de André Batista e Pedro Bertoni.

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

A AD-14 define como vincular as contas da aplicação à autenticação. A AD-17 implementa a desativação com verificação de solicitações ativas em transação.

Referências da AD-13 para o UC-B13. Consulte as versões 2.0 de [Casos de uso](Casos_de_Uso_v2.md) e [Requisitos e regras de negócio](Requisitos_e_Regras_v2.md) na revisão `6895ad3`. Os diagramas de [classes](Diagrama_de_Classes_UC-B13.svg) e [sequência](Diagrama_de_Sequencia_UC-B13.svg) foram consultados na revisão `2a8a5f3`.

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

## Documentação do projeto

- [Casos de uso, versão 2.0](Casos_de_Uso_v2.md)
- [Requisitos e regras de negócio, versão 2.0](Requisitos_e_Regras_v2.md)
- [Diagrama de casos de uso](Diagrama_UC.png)
- [Diagrama de classes do UC-B13](Diagrama_de_Classes_UC-B13.svg) e [diagrama de sequência do UC-B13](Diagrama_de_Sequencia_UC-B13.svg)
- [Orientações para agentes](AGENTS.md)
