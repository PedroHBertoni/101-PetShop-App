# Guia para agentes

## Referências locais

Use os documentos deste repositório como referência para casos de uso e requisitos. Os caminhos abaixo são relativos à raiz.

| Caminho | Conteúdo |
| --- | --- |
| [`./Casos_de_Uso_v2.md`](Casos_de_Uso_v2.md) | Atores, fluxos, pré-condições e cenários de verificação. |
| [`./Requisitos_e_Regras_v2.md`](Requisitos_e_Regras_v2.md) | Requisitos funcionais, requisitos não funcionais e regras de negócio. |
| [`./Diagrama_UC.png`](Diagrama_UC.png) | Visão geral dos casos de uso. |
| [`./Diagrama_de_Classes_UC-B13.svg`](Diagrama_de_Classes_UC-B13.svg) e [`./Diagrama_de_Classes_UC-B13.png`](Diagrama_de_Classes_UC-B13.png) | Diagrama de classes do UC-B13. |
| [`./Diagrama_de_Sequencia_UC-B13.svg`](Diagrama_de_Sequencia_UC-B13.svg) e [`./Diagrama_de_Sequencia_UC-B13.png`](Diagrama_de_Sequencia_UC-B13.png) | Diagrama de sequência do UC-B13. |

Em cada tarefa, registre na descrição ou no resumo da entrega o ID do caso de uso e a revisão consultada de cada documento de referência. Use a versão indicada no documento, por exemplo, versão 2.0, e inclua o hash do commit se for necessário identificar alterações dentro da mesma versão. Para tarefas de infraestrutura sem caso de uso associado, registre o ID como «não se aplica» e indique a revisão dos documentos consultados.

Antes de implementar um fluxo, leia a ficha do caso de uso e os RF, RN e RNF associados. Se houver divergência entre as especificações que afete a entrega, registre-a na tarefa e alinhe a interpretação com o grupo.

## Ambiente e verificação

- Siga o [README.md](README.md) e use Node.js 24. Instale as dependências com `npm ci` na raiz.
- Use `npm run dev:api` e `npm run dev:web` em terminais separados. O frontend usa caminhos relativos `/api/...` e o Vite encaminha as requisições ao Express.
- Ao alterar a base, execute `npm run build` e verifique `GET /api/health`. Ao implementar um caso de uso, verifique também o fluxo principal e os cenários alternativos afetados.
- A implementação dos casos de uso e a integração com o Supabase ficam para etapas futuras.
