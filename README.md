# 101 — Transporte e Serviços para Pets

Trabalho de Análise de Desenvolvimento de Software de André Batista e Pedro Bertoni.

## Base da aplicação

O frontend usa React e Vite em `frontend/`. Em desenvolvimento, o Vite encaminha as chamadas de `/api` para a API Express em `backend/`. Após o build, o Express também serve a interface compilada.

A implementação dos casos de uso e a integração com o Supabase ficam para etapas futuras.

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
