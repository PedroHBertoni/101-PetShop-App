# Documento de Casos de Uso — 101: App de Transporte e Serviços para Pets.

**Versão 2.0 **


### Estados, reservas e prazos compartilhados

A tabela a seguir resume RN-003, RN-004, RN-005, RN-007, RN-009, RN-010, RN-012 e RN-013. Em caso de dúvida, consultar a ficha completa no documento de requisitos.

| Estado / evento | Comportamento |
|---|---|
| Aguardando aceite | Tentativa identificada; prazo de até 2 horas do envio, limitado ao início previsto. Não reserva horário apenas pelo envio. |
| Aceite válido | Revalida elegibilidade, prazo e conflito; cria reserva temporária na mesma operação. Compra também reserva estoque antes da cobrança. |
| Aguardando deslocamento | Todo cuidado aceito passa por essa etapa, por até 30 minutos do aceite e antes do início aplicável; distância por rota de até 5 km ou transporte próprio dispensa contratação. Acima de 5 km sem transporte próprio exige motorista aceito e chegada compatível. |
| Aguardando pagamento | Prazo de até 30 minutos da liberação, limitado ao início do serviço único ou do primeiro serviço vinculado. Nova tentativa não reinicia prazo. Cuidado e transporte vinculado compartilham cobrança única ao Dono de Pet. |
| Agendado | Aprovação online válida confirma reservas e baixa de estoque quando aplicável; clínica presencial permitida confirma sem gateway. Para compra, significa pedido confirmado para entrega. |
| Início efetivo | Registro de execução em serviço Agendado; o estado permanece Agendado conforme RN-009, mas cancelamento automático deixa de ser permitido. |
| Concluído | Prestador confirma execução efetiva; para entrega, confirma recebimento. Avaliação facultativa por até 7 dias da conclusão. |
| Recusado / Expirado / Cancelado | Estados terminais. Liberar recursos não executados conforme RN-012; nova tentativa tem novo identificador, sem reabrir a anterior. Aprovação financeira tardia não reativa solicitação. |

Eventos de aceite, deslocamento ou pagamento no instante do limite ou depois dele são intempestivos. O sistema verifica prazos mesmo sem interação do usuário. A situação financeira é independente da situação da solicitação: estorno pendente não significa estorno concluído. A agenda trata intervalos como `[início, término)`, incluindo reservas temporárias e confirmadas; o término precisa ser posterior ao início.

## Atores

| Ator | Papel no sistema |
|---|---|
| Visitante | Solicita cadastro de conta; pode consultar informações públicas conforme RN-001. |
| Usuário cadastrado / participante | Papel contextual: autentica-se; quando participa de um serviço, consulta registros autorizados e pode avaliar. Não é um novo perfil administrativo. |
| Dono de Pet | Responsável pelos animais; solicita transporte, compra, agenda atendimento, contrata cuidado, paga, cancela quando permitido e acompanha/avalia serviços. |
| Cuidador Parceiro | Declara disponibilidade e tarifa, responde a solicitações de cuidado, contrata transporte vinculado, registra execução, consulta e avalia. |
| Motorista Parceiro | Perfil único, habilitado para transporte de pet, transporte de cuidador e/ou entrega; mantém agenda e tarifas, decide solicitações, registra execução e acompanha/avalia. |
| Clínica Veterinária | Gerencia atendimento e agenda; recebe confirmações; registra execução e pagamento presencial quando aplicável; consulta e avalia como participante. |
| Petshop Parceiro | Gerencia catálogo e estoque; recebe pedidos confirmados; consulta e avalia como participante. |
| Equipe de Validação da Plataforma | Papel interno autorizado a analisar documentação de parceiros (UC-B14). |
| Responsável interno autorizado | Papel administrativo para analisar ocorrências e decisões financeiras (UC-B20); exige permissão específica, não concedida automaticamente a todo validador. |
| Sistema de Pagamento | Ator externo que processa e confirma pagamentos e estornos online. |

Ator é um papel externo à fronteira do sistema. Serviço de disponibilidade, banco de dados, relógio, reservas e notificações internas não são atores externos. Um participante que apenas se beneficia do resultado, sem interação no caso, pode aparecer como interessado. Os atores secundários indicados nas contratações participam também por casos de uso especializados e por notificações, não necessariamente na mesma sessão do ator principal.

## Catálogo de casos de uso

| ID | Caso de uso | Ator principal | RF principal | Origem |
|---|---|---|---|---|
| [UC-B01](#uc-b01) | Marcar transporte de pet | Dono de Pet | RF-001 | Revisado |
| [UC-B02](#uc-b02) | Comprar produto | Dono de Pet | RF-002 | Revisado |
| [UC-B03](#uc-b03) | Agendar atendimento em clínica | Dono de Pet | RF-003 | Revisado |
| [UC-B04](#uc-b04) | Gerenciar produtos do petshop | Petshop Parceiro | RF-004 | Revisado |
| [UC-B05](#uc-b05) | Cadastrar e gerenciar disponibilidade de cuidador | Cuidador Parceiro | RF-005 | Revisado |
| [UC-B06](#uc-b06) | Contratar transporte para cuidador | Cuidador Parceiro | RF-006 | Revisado |
| [UC-B07](#uc-b07) | Cadastrar e gerenciar disponibilidade de motorista | Motorista Parceiro | RF-007 | Revisado |
| [UC-B08](#uc-b08) | Aceitar ou recusar solicitação de serviço | Cuidador Parceiro ou Motorista Parceiro destinatário | RF-008 | Revisado |
| [UC-B09](#uc-b09) | Avaliar serviço | Usuário participante (Dono de Pet ou prestador parceiro) | RF-009 | Revisado |
| [UC-B10](#uc-b10) | Solicitar cuidado | Dono de Pet | RF-010 | Revisado |
| [UC-B11](#uc-b11) | Cadastrar usuário da plataforma | Visitante | RF-011 | Novo |
| [UC-B12](#uc-b12) | Autenticar usuário | Usuário cadastrado | RF-012 | Novo |
| [UC-B13](#uc-b13) | Gerenciar cadastro de pets | Dono de Pet | RF-013 | Novo |
| [UC-B14](#uc-b14) | Validar documentação de prestador | Equipe de Validação da Plataforma | RF-014 | Novo |
| [UC-B15](#uc-b15) | Gerenciar agenda da clínica veterinária | Clínica Veterinária | RF-015 | Novo |
| [UC-B16](#uc-b16) | Processar pagamento | Dono de Pet | RF-016 | Novo |
| [UC-B17](#uc-b17) | Registrar início e conclusão do serviço | Prestador responsável (Motorista Parceiro, Cuidador Parceiro ou Clínica Veterinária) | RF-017 | Novo |
| [UC-B18](#uc-b18) | Cancelar solicitação e tratar estorno | Dono de Pet ou prestador responsável (conforme autorização); responsável interno autorizado quando aplicável | RF-018 | Novo |
| [UC-B19](#uc-b19) | Consultar solicitações e histórico de serviços | Usuário participante (Dono de Pet ou prestador parceiro) | RF-019 | Novo |
| [UC-B20](#uc-b20) | Analisar ocorrência de serviço e decidir estorno | Responsável interno autorizado para análise administrativa | RF-018 | Novo |

## Especificações detalhadas

### UC-B01

**Marcar transporte de pet**

**Status:** Aprovado

**Objetivo:** Contratar o transporte de um pet sob responsabilidade do usuário até uma clínica veterinária, com reserva confirmada e pagamento aprovado.

**Ator principal:** Dono de Pet

**Atores secundários:** Motorista Parceiro (transportador); Sistema de Pagamento (via UC-B16)

**Interessados:** Clínica Veterinária, quando houver agendamento associado

**Gatilho:** Dono de Pet inicia uma solicitação de transporte, diretamente ou a partir de um agendamento clínico.

**Pré-condições:**

- Dono de Pet autenticado e ativo (RN-001).
- Pet ativo vinculado ao solicitante (RN-011).

**Pós-condições:**

- **Sucesso:** Solicitação Agendado, pagamento aprovado, reserva definitiva do motorista no intervalo contratado e confirmação disponível aos participantes.
- **Sem sucesso:** Não há novo agendamento sem aceite e pagamento válidos. Tentativas encerradas conservam o histórico e não mantêm reservas indevidas.

#### Fluxo principal

1. Dono de Pet informa o pet, origem, destino e início e término previstos do transporte. Se vier do UC-B03, o sistema disponibiliza destino e horário do atendimento para auxiliar o preenchimento; o usuário confirma o intervalo do transporte.
2. Sistema valida titularidade do pet, endereços e intervalo; consulta motoristas ativos e aprovados, habilitados para transporte de pet, compatíveis com rota, cobertura, disponibilidade e ausência de conflito (RN-002, RN-003, RN-006).
3. Sistema apresenta as opções com estimativa de valor (RN-013).
4. Dono de Pet seleciona um motorista e confirma o envio da solicitação.
5. Sistema registra uma solicitação Aguardando aceite com prazo e notifica o motorista; ainda não reserva horário.
6. Motorista decide por meio do UC-B08, em sessão própria. Sistema recebe o aceite válido, registra a reserva temporária e disponibiliza a situação Aguardando pagamento e o prazo ao Dono de Pet (RN-009).
7. Sistema apresenta o valor total; Dono de Pet confirma o valor e inicia UC-B16 antes do limite de pagamento.
8. Sistema registra a aprovação válida, converte a reserva em definitiva e confirma a solicitação como Agendado, sem duplicar efeitos (RN-007, RN-013; UC-B16).
9. Sistema disponibiliza a confirmação ao Dono de Pet e ao motorista (UC-B19).

#### Fluxos alternativos

- **A1.** (passo 2) Pet, endereço ou intervalo inválido: sistema informa a pendência; retorna ao passo 1 para correção.
- **A2.** (passo 3) Nenhuma opção: sistema informa indisponibilidade; usuário pode alterar data, horário ou rota (retorna ao passo 1) ou desistir (encerra sem cobrança).
- **A3.** (passo 4) Usuário não deseja as opções: retorna ao passo 1 para nova busca ou encerra sem criar solicitação.
- **A4.** (passo 6) Recusa, conflito ou expiração: sistema informa resultado; se a tentativa ainda estiver pendente, segue UC-B08 até decisão/limite. Com a tentativa encerrada, pode escolher outro motorista; retorna ao passo 3 e cria nova tentativa no passo 5.
- **A5.** (passos 5 a 8) Cliente cancela ou não aceita valor total: UC-B18 encerra a tentativa, libera reservas e trata estorno se aplicável; termina sem agendamento.
- **A6.** (passo 7) Pagamento recusado ou pendente: segue UC-B16; se aprovado no prazo, retorna ao passo 8; se prazo expirar, encerra como Expirado e libera a reserva.

#### Exceções

- **E1.** (passos 5 a 9) Falha de persistência, resposta desconhecida ou aprovação tardia: sistema preserva estado consistente, recupera resultado antes de nova cobrança e aplica UC-B16/UC-B18; não confirma serviço inválido.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-001.

**Requisitos funcionais de apoio:** RF-008, RF-016, RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007, RNF-009.

**Dependências e relações:** RF-013 e UC-B13 fornecem pet ativo; UC-B07 fornece disponibilidade e tarifa; UC-B08 decide, UC-B16 cobra, UC-B18 encerra quando necessário e UC-B19 permite retomar o acompanhamento. UC-B03 pode oferecer este caso; execução e avaliação posteriores são UC-B17 e UC-B09.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Pet de outra conta: envio rejeitado.
- Motorista aceita: reserva temporária criada antes da cobrança; segunda reserva conflitante rejeitada.
- Pagamento válido após confirmação do total: Agendado; pagamento tardio: sem reabertura e com estorno.
- Busca sem opções permite nova data sem criar cobrança.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B02

**Comprar produto**

**Status:** Aprovado

**Objetivo:** Confirmar uma compra de produtos de um único petshop parceiro com entrega programada, estoque consistente e pagamento aprovado.

**Ator principal:** Dono de Pet

**Atores secundários:** Petshop Parceiro; Motorista Parceiro (entregador); Sistema de Pagamento (via UC-B16)

**Interessados:** Nenhum adicional

**Gatilho:** Dono de Pet inicia um pedido de produtos para entrega.

**Pré-condições:**

- Dono de Pet autenticado e ativo.
- Petshop ativo e aprovado com catálogo consultável.

**Pós-condições:**

- **Sucesso:** Pedido Agendado (confirmado para entrega), valores preservados, estoque baixado uma vez, entregador definitivamente reservado e participantes notificados.
- **Sem sucesso:** Pedido não confirmado não gera baixa definitiva nem cobrança retida indevidamente; reservas liberadas quando a tentativa termina.

#### Fluxo principal

1. Dono de Pet escolhe um petshop, produtos e quantidades, informa endereço e intervalo previsto de entrega.
2. Sistema valida itens ativos, quantidades e estoque disponível do mesmo estabelecimento (RN-005), e busca entregadores elegíveis (RN-002, RN-003, RN-006).
3. Sistema apresenta opções de entrega e estimativa do total (itens e tarifa de entrega). Dono de Pet confirma o pedido e a opção de entrega.
4. Sistema cria a solicitação Aguardando aceite e envia ao entregador selecionado/designado, registrando o prazo.
5. Entregador aceita via UC-B08. Sistema verifica novamente disponibilidade e estoque e reserva temporariamente o horário e as quantidades na transição de aceite; somente com ambas as reservas libera pagamento.
6. Sistema apresenta o total discriminado e o prazo; Dono de Pet confirma o valor e inicia UC-B16.
7. Sistema confirma pagamento válido, converte reserva de horário, baixa estoque reservado uma única vez, registra valores históricos e confirma o pedido como Agendado.
8. Sistema disponibiliza confirmação e previsão de entrega ao cliente, petshop e entregador (UC-B19).

#### Fluxos alternativos

- **A1.** (passo 2) Produto inválido, quantidade insuficiente ou itens de petshops diferentes: sistema impede o envio e permite corrigir a seleção; retorna ao passo 1.
- **A2.** (passos 2 e 3) Nenhum entregador disponível: usuário ajusta intervalo/endereço ou seleção (passo 1), mantém itens sem contratar ou desiste; sem cobrança.
- **A3.** (passo 5) Entregador recusa/expira: encerra tentativa e apresenta outras opções; volta ao passo 2 para uma nova tentativa ou termina se não houver opção.
- **A4.** (passo 5) Estoque não reservável ou conflito de agenda: se estoque falhar, registra Cancelado e libera qualquer reserva da tentativa; se conflito impedir aceite, segue UC-B08. Informa o cliente; nova tentativa retorna ao passo 1 ou 2, sem cobrança.
- **A5.** (passo 6) Cliente não aceita o total ou cancela: UC-B18 encerra; libera estoque e horário; termina.
- **A6.** (passo 6) Pagamento recusado/pendente: UC-B16 permite tratamento no mesmo prazo; aprovação leva ao passo 7; expiração libera ambas as reservas e termina.

#### Exceções

- **E1.** (passos 5 a 8) Falha durante reserva ou confirmação: não confirmar pedido inconsistente; recuperar o resultado, impedir baixa duplicada, tratar eventual cobrança indevida por UC-B18 e informar participantes.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-002.

**Requisitos funcionais de apoio:** RF-004, RF-008, RF-016, RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007, RNF-009.

**Dependências e relações:** UC-B04 fornece catálogo; UC-B07 fornece entrega e tarifa; UC-B08 decide; UC-B16 confirma cobrança; UC-B18 cancela/estorna; UC-B19 acompanha. A entrega efetiva e avaliação são posteriores (UC-B17, UC-B09), não partes obrigatórias da compra.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Duas compras concorrentes da última unidade: no máximo uma reserva válida.
- Sem estoque no aceite: Cancelado, sem cobrança e sem reserva do entregador.
- Pagamento aprovado repetido: estoque baixado uma única vez.
- Compra confirmada: avaliação não exigida para finalizar o pedido.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B03

**Agendar atendimento em clínica**

**Status:** Aprovado

**Objetivo:** Agendar atendimento de um pet em clínica aprovada, sem sobreposição de horários, com modalidade de pagamento permitida.

**Ator principal:** Dono de Pet

**Atores secundários:** Clínica Veterinária; Sistema de Pagamento (se online, via UC-B16)

**Interessados:** Motorista Parceiro, somente se transporte posterior for contratado

**Gatilho:** Dono de Pet solicita um atendimento clínico.

**Pré-condições:**

- Dono de Pet autenticado e ativo; pet ativo de sua responsabilidade.
- Clínica aprovada e ativa, com atendimento e agenda configurados (UC-B15).

**Pós-condições:**

- **Sucesso:** Atendimento Agendado com reserva definitiva, valor aceito, modalidade e estado financeiro registrados; cliente e clínica notificados.
- **Sem sucesso:** Não há agendamento sem disponibilidade ou modalidade válida; reservas temporárias são liberadas quando expiram ou são canceladas.

#### Fluxo principal

1. Dono de Pet seleciona o pet e tipo de atendimento desejado.
2. Sistema lista clínicas aprovadas compatíveis. Dono de Pet seleciona a clínica.
3. Sistema apresenta horários livres compatíveis com a duração e modalidades habilitadas (RN-004, RN-007).
4. Dono de Pet escolhe horário e pagamento online; sistema calcula intervalo, apresenta valor e usuário confirma a intenção e o total.
5. Sistema revalida titularidade, preço, modalidade e intervalo, e realiza a reserva temporária de forma consistente; inicia prazo de pagamento e registra Aguardando pagamento.
6. Dono de Pet realiza o pagamento por UC-B16; sistema confirma aprovação válida e registra reserva definitiva e estado Agendado.
7. Sistema notifica cliente e clínica e apresenta os dados confirmados.
8. Sistema oferece opcionalmente a contratação de transporte ao Dono de Pet, sem condicionar o sucesso do agendamento à sua contratação (ponto de extensão).

#### Fluxos alternativos

- **A1.** (passos 2 e 3) Sem clínica/horário compatível: sistema permite outra escolha ou data; retorna ao passo 1 ou 2, ou termina sem reserva.
- **A2.** (passo 5) Horário tornou-se indisponível: informa e retorna ao passo 3 sem cobrança.
- **A3.** (passos 4 e 5) Valor alterado antes da cobrança: sistema apresenta novo total para nova confirmação; retorna ao passo 4 ou encerra conforme UC-B18 se já houver reserva.
- **A4.** (passos 4 a 6) Pagamento presencial habilitado e escolhido: cliente aceita o valor; sistema revalida horário, modalidade e reserva definitivamente, registra Agendado com obrigação presencial e não aciona gateway; continua no passo 7.
- **A5.** (passo 6) Recusa ou resultado pendente: segue UC-B16; aprovação válida retorna à confirmação do passo 6; expiração encerra e libera horário.
- **A6.** (passos 5 a 7) Cancelamento autorizado, inclusive emergência da clínica: UC-B18 libera recursos, trata restituição aplicável e notifica; termina sem atendimento ativo.
- **A7.** (passo 8) Cliente aceita transporte: inicia UC-B01 usando os dados do agendamento; se não o contratar, o atendimento continua Agendado. Encerra.

#### Exceções

- **E1.** (passos 5 a 7) Falha na confirmação ou cobrança tardia: não reservar em duplicidade; aplicar UC-B16/UC-B18 e disponibilizar estado real.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-003.

**Requisitos funcionais de apoio:** RF-015, RF-016, RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-004, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-002, RNF-003, RNF-004, RNF-006, RNF-007, RNF-009.

**Dependências e relações:** UC-B13 fornece pet, UC-B15 fornece agenda; UC-B16 é usado no online; UC-B18 trata cancelamento/estorno; UC-B19 permite consulta. UC-B01 é opcional no ponto de extensão do passo 8; execução posterior UC-B17.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Dois pedidos sobrepostos para a mesma clínica: apenas um pode reservar.
- Pagamento presencial habilitado: Agendado sem gateway; desabilitado: opção rejeitada.
- Recusa de transporte opcional não desfaz o agendamento.
- Cancelamento emergencial: horário liberado e cliente notificado.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B04

**Gerenciar produtos do petshop**

**Status:** Aprovado

**Objetivo:** Manter o catálogo próprio de produtos, preços e estoque sem comprometer reservas ou históricos de pedidos.

**Ator principal:** Petshop Parceiro

**Atores secundários:** Nenhum

**Interessados:** Dono de Pet (consumidor do catálogo)

**Gatilho:** Petshop solicita cadastrar, consultar, editar ou remover um produto de seu catálogo.

**Pré-condições:**

- Petshop autenticado, ativo e aprovado (RN-001, RN-006).

**Pós-condições:**

- **Sucesso:** Produto cadastrado, atualizado ou desativado no catálogo próprio; vitrine reflete disponibilidade e histórico de pedidos permanece intacto.
- **Sem sucesso:** Dados inválidos ou ações não autorizadas não alteram catálogo, estoque nem pedidos existentes.

#### Fluxo principal

1. Petshop solicita a gestão do catálogo.
2. Sistema apresenta os produtos do estabelecimento e respectivas informações de estoque disponível.
3. Petshop solicita cadastrar produto e informa nome, categoria, descrição, preço, quantidade em estoque e imagens quando fornecidas.
4. Sistema valida campos obrigatórios, preço positivo, estoque inteiro não negativo e titularidade (RN-005, RN-013).
5. Petshop confirma os dados.
6. Sistema registra o produto e o disponibiliza para compra se ativo e com estoque disponível positivo; retorna resultado e catálogo atualizado.

#### Fluxos alternativos

- **A1.** (passo 3) Consulta: petshop escolhe produto; sistema apresenta os dados autorizados; termina sem alterar o catálogo.
- **A2.** (passo 3) Edição: petshop escolhe produto próprio, informa alterações; sistema valida no passo 4, confirma no passo 5 e atualiza no passo 6, preservando preço/quantidades históricas.
- **A3.** (passo 3) Remoção: petshop seleciona produto próprio e confirma desativação; sistema impede novas compras, preserva pedidos e reservas existentes; retorna ao passo 2 ou encerra.
- **A4.** (passo 4) Dados inválidos ou ajuste abaixo das quantidades reservadas: sistema rejeita e retorna ao passo 3.
- **A5.** (passo 6) Estoque disponível zerado: mantém registro, mas não disponibiliza para compra; termina com atualização registrada.

#### Exceções

- **E1.** (passos 2 a 6) Produto de terceiro ou usuário não autorizado: negar sem expor dados privados; termina.
- **E2.** (passo 6) Falha ao registrar: não apresentar sucesso sem persistência; manter alteração não efetivada ou recuperar o resultado antes de repetir; permite voltar ao passo 3.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-004.

**Requisitos funcionais de apoio:** Nenhum adicional no fluxo; observar as pré-condições e dependências.

**Regras de negócio aplicáveis:** RN-001, RN-005, RN-006, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-006, RNF-007.

**Dependências e relações:** UC-B11, UC-B12 e UC-B14 fornecem conta, acesso e aprovação. UC-B02 consome o catálogo. Não exige solicitação ou gateway em execução.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Preço zero/negativo ou estoque negativo: rejeitar.
- Redução abaixo do estoque reservado: rejeitar.
- Desativação: produto indisponível para novas compras; pedido confirmado preservado.
- Petshop não altera catálogo de outro estabelecimento.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B05

**Cadastrar e gerenciar disponibilidade de cuidador**

**Status:** Aprovado

**Objetivo:** Definir disponibilidade, cobertura, tipos de cuidado e tarifa horária, mantendo compromissos existentes protegidos.

**Ator principal:** Cuidador Parceiro

**Atores secundários:** Nenhum

**Interessados:** Dono de Pet

**Gatilho:** Cuidador solicita cadastrar ou alterar sua disponibilidade.

**Pré-condições:**

- Cuidador autenticado, ativo e aprovado.

**Pós-condições:**

- **Sucesso:** Disponibilidade e tarifas válidas cadastradas na agenda própria; buscas futuras usam informações atualizadas.
- **Sem sucesso:** Alterações inválidas não modificam períodos comprometidos nem tarifas já aceitas.

#### Fluxo principal

1. Cuidador solicita gerenciar disponibilidade; sistema apresenta seus períodos e tipos de cuidado.
2. Cuidador informa datas/dias, início, término, região, tipos de cuidado e observações quando aplicáveis.
3. Cuidador informa tarifa horária positiva por tipo de cuidado.
4. Sistema valida intervalo, cobertura, tipos habilitados, tarifa e titularidade (RN-002, RN-003, RN-013).
5. Cuidador confirma os dados.
6. Sistema registra disponibilidade e tarifa, apresenta resultado e torna o cuidador elegível para buscas compatíveis quando não houver conflito.

#### Fluxos alternativos

- **A1.** (passo 2) Editar/remover disponibilidade: cuidador seleciona período próprio, informa alteração ou confirma remoção; sistema verifica se invalida reserva temporária/definitiva. Se livre, aplica e atualiza busca; se comprometido, rejeita. Retorna ao passo 1 ou encerra.
- **A2.** (passo 3) Alterar tarifa: informa valor positivo; sistema segue passos 4 a 6 preservando valores aceitos de contratações válidas.
- **A3.** (passo 4) Intervalo inválido, tipo/cobertura incompatível ou tarifa ausente/não positiva: sistema informa motivo; retorna ao passo 2 ou 3.

#### Exceções

- **E1.** (passos 1 a 6) Usuário sem autorização, ou conflito criado por outra operação antes de salvar: sistema rejeita; atualiza informação e retorna ao passo 1 se autorizado, senão termina.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-005.

**Requisitos funcionais de apoio:** Nenhum adicional no fluxo; observar as pré-condições e dependências.

**Regras de negócio aplicáveis:** RN-001, RN-002, RN-003, RN-006, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-005, RNF-006, RNF-007.

**Dependências e relações:** UC-B11, UC-B12, UC-B14 são pré-requisitos; UC-B10 utiliza a disponibilidade e tarifa; UC-B08 cria reservas que devem ser preservadas.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Término igual ou anterior ao início: rejeitar.
- Editar período livre: refletir na busca.
- Remover período com reserva temporária ou definitiva: rejeitar.
- Alterar tarifa: não modificar valor já aceito.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B06

**Contratar transporte para cuidador**

**Status:** Aprovado

**Objetivo:** Garantir o deslocamento contratado do cuidador até o atendimento, mantendo reservas válidas e liberando o cuidado para pagamento único.

**Ator principal:** Cuidador Parceiro

**Atores secundários:** Motorista Parceiro (transportador)

**Interessados:** Dono de Pet, responsável pelo pagamento único

**Gatilho:** Cuidador necessita de transporte pelo aplicativo após aceitar um cuidado distante.

**Pré-condições:**

- Cuidador autenticado, ativo e aprovado.
- Cuidado aceito em Aguardando deslocamento, com horário do cuidador temporariamente reservado e prazo vigente (UC-B10).
- Indicação inicial de necessidade de contratação pelo aplicativo, a confirmar na verificação de deslocamento (RN-010).

**Pós-condições:**

- **Sucesso:** Motorista aceitou, transporte vinculado com reserva temporária no seu próprio intervalo e chegada compatível; cuidado e transporte em Aguardando pagamento, compartilhando prazo e cobrança ao Dono de Pet.
- **Sem sucesso:** Sem garantia de deslocamento válida não há liberação de pagamento; tentativas encerradas liberam as reservas não executadas, conforme RN-009/RN-012.

#### Fluxo principal

1. Sistema apresenta o cuidado aceito, origem, destino, distância estimada por rota e limite de tempo para garantir o deslocamento.
2. Cuidador informa intervalo do transporte com chegada prevista até o início do cuidado.
3. Sistema valida necessidade, prazo e chegada; busca motoristas elegíveis para transporte de cuidador e apresenta opções com tarifa (RN-002, RN-003, RN-010, RN-013).
4. Cuidador seleciona motorista e confirma o envio.
5. Sistema registra tentativa de transporte vinculada em Aguardando aceite, com limite de aceite que não ultrapassa prazo do deslocamento nem início previsto do transporte; notifica motorista.
6. Motorista aceita por UC-B08. Sistema revalida prazo do cuidado e do transporte e cria reserva temporária apenas para o intervalo do transporte.
7. Sistema vincula a reserva ao cuidado, registra deslocamento garantido, compõe total e muda cuidado e transporte para Aguardando pagamento, com prazo compartilhado limitado ao início do primeiro serviço.
8. Sistema notifica Dono de Pet e cuidador de que a cobrança única pode ser iniciada pelo Dono de Pet (UC-B16); não cobra o cuidador.

#### Fluxos alternativos

- **A1.** (passo 1) Distância até 5 km ou cuidador declara transporte próprio: não criar transporte contratado; sistema registra garantia sem custo de transporte pelo app e retorna ao UC-B10 para liberar pagamento; encerra este fluxo sem reserva de motorista.
- **A2.** (passos 1 a 3) Rota não calculável, chegada incompatível ou dados inválidos: informa motivo; corrige dados e retorna ao passo 1 ou 2 dentro do prazo; se inviável, termina sem liberar pagamento.
- **A3.** (passos 3 a 6) Sem motorista, recusa ou conflito: se houver tempo e opções, volta ao passo 2 ou 3; cada novo envio cria tentativa distinta. Se inviabilidade definitiva, UC-B18 cancela cuidado e libera reservas; se prazo encerrado, segue A4.
- **A4.** (passos 1 a 7) Prazo de deslocamento expira: registra cuidado Expirado, encerra tentativas dependentes, libera reservas e notifica; termina sem cobrança.
- **A5.** (passos 4 a 8) Cancelamento autorizado: UC-B18 encerra conforme RN-012; termina.

#### Exceções

- **E1.** (passos 5 a 8) Falha ao reservar/vincular: não liberar cobrança com vínculo inconsistente; recuperar estado, tentar novamente dentro do prazo ou encerrar e liberar recursos.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-006.

**Requisitos funcionais de apoio:** RF-008, RF-010, RF-016, RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-001, RNF-003, RNF-005, RNF-006, RNF-007.

**Dependências e relações:** Depende do cuidado aceito no UC-B10; UC-B07 fornece disponibilidade, UC-B08 registra aceite. UC-B16 confirma as duas reservas com uma cobrança; UC-B18 trata falhas. A decisão de transporte próprio/até 5 km é registrada em UC-B10.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Chegada após início do cuidado: não aceitar opção.
- Aceite de motorista: reservar apenas janela de transporte, sem cobrança separada.
- Expiração do deslocamento: liberar reserva do cuidador e do motorista se existente.
- Garantia válida: total soma cuidado e transporte e abre um único prazo de pagamento.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B07

**Cadastrar e gerenciar disponibilidade de motorista**

**Status:** Aprovado

**Objetivo:** Definir os períodos, tipos de serviço, cobertura e tarifas fixas do motorista, respeitando uma agenda compartilhada entre seus serviços.

**Ator principal:** Motorista Parceiro

**Atores secundários:** Nenhum

**Interessados:** Dono de Pet e Cuidador Parceiro

**Gatilho:** Motorista solicita cadastrar, alterar ou remover disponibilidade.

**Pré-condições:**

- Motorista autenticado, ativo e aprovado, com documentação do condutor e veículo validados.

**Pós-condições:**

- **Sucesso:** Disponibilidade e tarifas válidas persistidas; buscas por transporte ou entrega passam a considerar as novas condições.
- **Sem sucesso:** Não são alteradas agendas de terceiros, reservas ativas nem valores já aceitos.

#### Fluxo principal

1. Motorista solicita gerenciar sua disponibilidade; sistema apresenta a agenda própria.
2. Motorista informa datas/dias, início e término, região de cobertura e tipos de serviço habilitados: transporte de pets, transporte de cuidadores ou entrega.
3. Motorista informa tarifa fixa positiva por tipo de serviço.
4. Sistema valida titularidade, intervalos, cobertura, tipos e valores (RN-002, RN-003, RN-006, RN-013).
5. Motorista confirma os dados.
6. Sistema registra disponibilidade e tarifas, apresenta resultado e considera o motorista elegível nas buscas compatíveis, sem ignorar reservas de outros tipos de serviço.

#### Fluxos alternativos

- **A1.** (passo 2) Editar ou remover período: seleciona registro próprio, informa mudança ou confirma remoção; sistema valida reservas de todos os tipos; se livre, atualiza; se comprometido, rejeita. Retorna ao passo 1 ou termina.
- **A2.** (passo 3) Alteração de tarifa: segue passos 4 a 6, sem alterar contratação já aceita.
- **A3.** (passo 4) Intervalo inválido, serviço não habilitado, cobertura inválida ou tarifa não positiva: informa motivo; retorna ao passo 2 ou 3.

#### Exceções

- **E1.** (passos 1 a 6) Perfil não aprovado, acesso a agenda alheia ou mudança concorrente que invalida reserva: negar operação; se autorizado, permitir nova consulta no passo 1; senão encerra.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-007.

**Requisitos funcionais de apoio:** Nenhum adicional no fluxo; observar as pré-condições e dependências.

**Regras de negócio aplicáveis:** RN-001, RN-002, RN-003, RN-006, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-005, RNF-006, RNF-007.

**Dependências e relações:** UC-B11, UC-B12, UC-B14 fornecem conta, sessão e aprovação. UC-B01, UC-B02 e UC-B06 utilizam a agenda e tarifas; UC-B08 cria reservas.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Motorista habilitado apenas para entrega não aparece na busca de transporte de pet.
- Reservas entre serviços de tipos diferentes não podem se sobrepor.
- Remoção de período livre atualiza elegibilidade; remoção de período reservado é rejeitada.
- Tarifa inválida é rejeitada.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B08

**Aceitar ou recusar solicitação de serviço**

**Status:** Aprovado

**Objetivo:** Permitir ao prestador decidir sobre solicitação válida, sem conflito, criando reserva temporária no aceite e encaminhando o fluxo à etapa adequada.

**Ator principal:** Cuidador Parceiro ou Motorista Parceiro destinatário

**Atores secundários:** Solicitante (Dono de Pet ou Cuidador), que recebe a notificação

**Interessados:** Petshop, em pedidos de entrega

**Gatilho:** Prestador consulta uma solicitação recebida, normalmente após notificação.

**Pré-condições:**

- Prestador autenticado, ativo e aprovado.
- Solicitação Aguardando aceite destinada ao prestador, ainda dentro do prazo.

**Pós-condições:**

- **Sucesso:** No fluxo de aceite, compromisso registrado e horário temporariamente reservado; próxima etapa correta e notificações persistidas.
- **Sem sucesso:** Recusa/expiração não mantém reserva da tentativa. Conflito, decisão não autorizada ou repetida não cria reserva adicional nem altera indevidamente o estado.

#### Fluxo principal

1. Prestador seleciona solicitação recebida; sistema apresenta dados necessários, prazo e estado atual.
2. Prestador informa decisão de aceitar.
3. Sistema revalida destinatário, estado, prazo, perfil, cobertura, tipo de serviço e intervalo (RN-001, RN-002, RN-006, RN-009).
4. Sistema verifica conflitos e cria uma única reserva temporária em operação consistente, sem sobrepor compromissos ativos (RN-003). Para entrega, reserva as quantidades do estoque na mesma transição antes de liberar cobrança (RN-005).
5. Sistema registra próxima etapa: cuidado passa a Aguardando deslocamento; transporte de pet ou entrega com condições atendidas passa a Aguardando pagamento; transporte de cuidador aceito integra a garantia do UC-B06, sem cobrança separada, e passa a Aguardando pagamento junto ao cuidado quando o deslocamento estiver garantido.
6. Sistema registra os prazos correspondentes e disponibiliza resultado ao prestador e ao solicitante. Libera a cobrança apenas quando todos os requisitos de RN-007 forem cumpridos.

#### Fluxos alternativos

- **A1.** (passo 2) Prestador recusa: sistema verifica que a tentativa está vigente e é destinada a ele; registra Recusado, notifica solicitante e termina sem reserva.
- **A2.** (passos 1 a 3) Prazo de aceite encerra sem decisão válida: evento automático registra Expirado, disponibiliza notificação e encerra; não depende de prestador conectado.
- **A3.** (passo 3) Solicitação cancelada, vencida, de outro destinatário ou perfil inelegível: sistema rejeita e informa a situação autorizada; não cria reserva; termina a tentativa de decisão.
- **A4.** (passo 4) Conflito de agenda: sistema impede aceite e informa o prestador; solicitação permanece Aguardando aceite até decisão válida, recusa, cancelamento ou expiração. Prestador pode voltar ao passo 1 ou recusar; não libera cobrança.
- **A5.** (passo 4) Estoque indisponível na compra: sistema cancela a tentativa, desfaz eventual reserva do entregador e notifica, sem liberar cobrança; encerra.
- **A6.** (passos 3 a 6) Reenvio de decisão já processada: não duplica efeito; apresenta o estado atual permitido e encerra.

#### Exceções

- **E1.** (passos 4 a 6) Falha ao registrar reserva/transição: nenhuma confirmação parcial é anunciada; sistema recupera resultado e, se a solicitação ainda estiver vigente, permite nova tentativa no passo 1. Se expirada, encerra via UC-B18.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-008.

**Requisitos funcionais de apoio:** RF-002, RF-006, RF-010, RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-010, RN-012.

**Requisitos não funcionais aplicáveis:** RNF-003, RNF-006, RNF-007.

**Dependências e relações:** UC-B01, UC-B02, UC-B06, UC-B10 criam as solicitações; UC-B05, UC-B07 fornecem disponibilidade. UC-B08 é independente, iniciado pelo prestador, não uma ação do cliente; UC-B16 só é iniciado depois das condições pertinentes. UC-B18 processa expiração/cancelamento; UC-B19 oferece consulta.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Duas solicitações sobrepostas aceitas simultaneamente: no máximo uma reserva.
- Outro prestador tenta aceitar: negar.
- Cuidado aceito: Aguardando deslocamento, não cobrança imediata.
- Aceite de entrega com estoque insuficiente: Cancelado sem cobrança.
- Recusa, resposta repetida e expiração possuem efeitos distintos e não duplicam reservas.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B09

**Avaliar serviço**

**Status:** Aprovado

**Objetivo:** Permitir avaliação facultativa entre participantes de serviço efetivamente concluído, com reputação atualizada e sem duplicidade.

**Ator principal:** Usuário participante (Dono de Pet ou prestador parceiro)

**Atores secundários:** Nenhum

**Interessados:** Participante avaliado

**Gatilho:** Usuário decide avaliar um serviço concluído a partir do histórico ou notificação.

**Pré-condições:**

- Usuário autenticado e ativo.
- Serviço Concluído; usuário participante; prazo de 7 dias ainda aberto (RN-008, RN-009).

**Pós-condições:**

- **Sucesso:** Avaliação válida registrada uma vez por par avaliador/destinatário/serviço, média de reputação do destinatário recalculada e avaliação disponível no histórico autorizado.
- **Sem sucesso:** Sem avaliação válida, nenhuma nova nota é registrada e a reputação existente permanece inalterada.

#### Fluxo principal

1. Usuário seleciona serviço concluído; sistema verifica participação, conclusão e prazo e apresenta os demais participantes elegíveis ainda não avaliados por ele.
2. Usuário seleciona destinatário.
3. Usuário informa nota inteira de 1 a 5 e, opcionalmente, comentário.
4. Usuário confirma o envio.
5. Sistema revalida as condições, impede autoavaliação e duplicidade, registra avaliação uma única vez (RN-008).
6. Sistema recalcula média das notas válidas recebidas pelo destinatário e apresenta confirmação e registro no histórico autorizado.

#### Fluxos alternativos

- **A1.** (passo 1) Serviço não concluído, prazo encerrado ou sem destinatários elegíveis: sistema não oferece avaliação; termina sem alteração.
- **A2.** (passos 2 a 4) Usuário desiste: termina sem avaliação.
- **A3.** (passo 5) Nota inválida: informa motivo e retorna ao passo 3.
- **A4.** (passo 5) Destinatário inválido ou autoavaliação: rejeita; se houver opções válidas, retorna ao passo 2.
- **A5.** (passo 5) Avaliação duplicada ou prazo encerrado entre seleção e envio: rejeita sem alterar média; termina.

#### Exceções

- **E1.** (passos 5 e 6) Falha de registro ou envios simultâneos: sistema mantém consistência, não duplica avaliação; informa estado real antes de eventual nova tentativa.
- **E2.** (passos 1 a 6) Usuário não participante ou não autorizado: negar e terminar.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-009.

**Requisitos funcionais de apoio:** RF-017, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-008, RN-009.

**Requisitos não funcionais aplicáveis:** RNF-007.

**Dependências e relações:** UC-B17 fornece conclusão efetiva e inicia o prazo; UC-B19 permite acessar histórico. É independente dos UCs de contratação, não extensão do simples agendamento.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Serviço Agendado/Cancelado/Expirado: não permite avaliação.
- Avaliação fora do prazo, nota 0/6, autoavaliação ou duplicidade: rejeitar.
- Avaliação válida: registrada uma vez, média recalculada.
- Desistência não altera o serviço nem a reputação.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B10

**Solicitar cuidado**

**Status:** Aprovado

**Objetivo:** Contratar cuidado para pet do usuário, garantindo deslocamento quando necessário, valor total aceito e agendamento confirmado.

**Ator principal:** Dono de Pet

**Atores secundários:** Cuidador Parceiro; Motorista Parceiro (quando contratado); Sistema de Pagamento

**Interessados:** Nenhum adicional

**Gatilho:** Dono de Pet inicia solicitação de cuidado.

**Pré-condições:**

- Dono de Pet autenticado e ativo.
- Pet ativo vinculado ao usuário.

**Pós-condições:**

- **Sucesso:** Cuidado Agendado com reserva definitiva do cuidador; transporte vinculado, quando contratado, também Agendado, com reserva própria e cobrança única aprovada.
- **Sem sucesso:** Não existe cobrança ou confirmação sem aceite, garantia de deslocamento e reservas válidas; encerramento libera reservas conforme RN-012.

#### Fluxo principal

1. Dono de Pet informa pet, tipo de cuidado, local, início e término previstos e observações.
2. Sistema valida titularidade e intervalo, busca cuidadores elegíveis pela região, tipo, disponibilidade, perfil e ausência de conflito, e apresenta estimativas (RN-002, RN-003, RN-013).
3. Dono de Pet escolhe cuidador e confirma envio.
4. Sistema registra Aguardando aceite, prazo e notifica cuidador.
5. Cuidador aceita via UC-B08; sistema cria reserva temporária e passa a Aguardando deslocamento com prazo próprio (RN-009).
6. Sistema calcula distância estimada por rota entre residência do cuidador e atendimento. Cuidador confirma a forma de deslocamento; se até 5 km ou transporte próprio declarado, registra garantia sem contratação externa; acima de 5 km sem transporte próprio, cuidador inicia UC-B06 e sistema aguarda aceite do motorista dentro do prazo de deslocamento.
7. Com a garantia registrada, sistema compõe valor total (tarifa horária × duração em minutos / 60, mais transporte se contratado, com arredondamento por componente) e libera pagamento, em Aguardando pagamento, limitado ao início do primeiro serviço vinculado (RN-007, RN-010, RN-013).
8. Dono de Pet consulta o total, confirma e inicia cobrança única por UC-B16.
9. Sistema confirma pagamento válido, reserva definitivamente cuidador e motorista, cada um no seu intervalo, e registra Agendado para cuidado e transporte vinculado.
10. Sistema notifica os participantes e disponibiliza detalhes em UC-B19.

#### Fluxos alternativos

- **A1.** (passo 2) Pet, tipo, local ou intervalo inválido: informa e retorna ao passo 1.
- **A2.** (passos 2 e 3) Sem cuidador compatível ou opções recusadas pelo cliente: ajusta período/local e retorna ao passo 1, ou termina sem cobrança.
- **A3.** (passo 5) Recusa/expiração: sistema informa e permite nova tentativa (passo 2); conflito no aceite segue UC-B08 até decisão válida ou encerramento.
- **A4.** (passo 6) Distância não calculável ou deslocamento ainda não garantido: corrigir e repetir passo 6 no prazo. Se inviabilidade definitiva, UC-B18 cancela; se prazo terminar, expira e libera reservas, sem cobrança; encerra.
- **A5.** (passo 6) Motorista recusa ou não responde: UC-B06 permite nova tentativa dentro do prazo de deslocamento, ou encerra o cuidado conforme RN-009/RN-012. Quando garantido, retorna ao passo 7.
- **A6.** (passos 7 e 8) Cliente não concorda com total ou cancela antes da execução: UC-B18 registra Cancelado e libera reservas; encerra sem cobrança indevida.
- **A7.** (passo 8) Pagamento recusado ou pendente: UC-B16 trata dentro do prazo; aprovação válida segue ao passo 9; expiração registra Expirado, encerra a possibilidade de pagamento e libera ambas as reservas.
- **A8.** (passos 4 a 9) Cancelamento autorizado: UC-B18 encerra conforme RN-012; termina.

#### Exceções

- **E1.** (passos 5 a 10) Falha de vínculo, reserva ou cobrança: sistema não confirma apenas parte de uma contratação vinculada; recupera resultado e trata eventual pagamento tardio/indevido em UC-B16, UC-B18.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-010.

**Requisitos funcionais de apoio:** RF-005, RF-006, RF-008, RF-016, RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-011, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007, RNF-009.

**Dependências e relações:** UC-B13 fornece pet; UC-B05 fornece agenda e tarifa. UC-B08 decide. UC-B06 é iniciado pelo cuidador quando a condição exige transporte contratado; não é necessário para deslocamento próprio/até o limite. UC-B16 cobra, UC-B18 encerra, UC-B19 acompanha, UC-B17 registra execução posterior.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Aceite de cuidador reserva horário, mas não libera cobrança sem garantia de deslocamento.
- Distância até 5 km ou transporte próprio declarado: não cobrar deslocamento pelo app.
- Distância superior a 5 km sem transporte próprio: exige motorista aceito e chegada compatível.
- Pagamento único aprovado confirma cuidado e transporte; expiração libera ambas as reservas.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B11

**Cadastrar usuário da plataforma**

**Status:** Aprovado

**Objetivo:** Criar conta única com perfil definido, dados obrigatórios e contato verificado, sem conceder permissões indevidas.

**Ator principal:** Visitante

**Atores secundários:** Nenhum obrigatório; equipe de validação atua posteriormente no UC-B14

**Interessados:** Todos os perfis e equipe de validação

**Gatilho:** Visitante solicita criação de conta.

**Pré-condições:**

- Não existe conta ativa para o identificador de acesso informado (RF-011).

**Pós-condições:**

- **Sucesso:** Conta cadastrada e ativa após verificação de contato; perfil parceiro Em análise até aprovação; perfil interno não pode ser atribuído por autocadastro.
- **Sem sucesso:** Dados inválidos/duplicados não criam outra conta; contato não verificado mantém ativação pendente.

#### Fluxo principal

1. Visitante escolhe perfil disponível para autocadastro e informa nome, documento, e-mail, telefone, senha e dados específicos aplicáveis.
2. Sistema valida os dados obrigatórios, normaliza o e-mail, verifica unicidade de e-mail e documento e rejeita perfis administrativos por autocadastro (RN-001, RN-006).
3. Visitante confirma dados e envia o cadastro.
4. Sistema registra a conta com credencial protegida e inicia verificação de contato, mantendo-a pendente.
5. Visitante confirma o contato pelo mecanismo disponibilizado.
6. Sistema valida a confirmação e ativa a conta. Se perfil parceiro, registra Em análise, recebe documentos aplicáveis e orienta complementar pendências; oferta/aceite permanece bloqueada até UC-B14.
7. Sistema apresenta resultado e disponibiliza acesso conforme UC-B12.

#### Fluxos alternativos

- **A1.** (passo 2) Campo inválido: informa correção necessária e retorna ao passo 1.
- **A2.** (passo 2) E-mail/documento já registrado: rejeita novo cadastro; orienta usar conta existente; encerra.
- **A3.** (passos 4 a 6) Contato não verificado, código/link inválido ou vencido: mantém pendente e permite solicitar novo envio; retorna ao passo 5.
- **A4.** (passo 6) Documentos incompletos: parceiro com conta ativa pode completar seus dados/documentos posteriormente; perfil continua Em análise; encerra cadastro de conta sem liberar oferta.
- **A5.** (passos 1 a 3) Tentativa de autocadastro como administrador/validador: rejeitar, não criar perfil interno; termina.

#### Exceções

- **E1.** (passos 3 a 6) Falha de persistência ou de verificação: informar resultado sem criar conta duplicada; permitir retomar cadastro/verificação existente quando possível.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-011.

**Requisitos funcionais de apoio:** RF-014.

**Regras de negócio aplicáveis:** RN-001, RN-006.

**Requisitos não funcionais aplicáveis:** RNF-007, RNF-008.

**Dependências e relações:** UC-B12 utiliza a conta; UC-B14 aprova o perfil parceiro. Conta ativa e perfil aprovado são estados distintos. Não detalha provedor externo de verificação, pois a fonte não o define.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- E-mail normalizado ou documento duplicado: não criar conta adicional.
- Conta não verificada: não habilitar operações privadas.
- Parceiro com conta ativa e documentos pendentes: acesso apenas às operações autorizadas de regularização, não oferta/aceite.
- Tentativa de perfil interno por autocadastro: rejeitar; credencial não armazenada em texto simples.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B12

**Autenticar usuário**

**Status:** Aprovado

**Objetivo:** Iniciar sessão autenticada válida e encerrá-la de forma segura, respeitando conta, perfil e autorização.

**Ator principal:** Usuário cadastrado

**Atores secundários:** Nenhum

**Interessados:** Todos os usuários

**Gatilho:** Usuário solicita entrar na plataforma.

**Pré-condições:**

- Conta cadastrada; usuário possui credenciais.

**Pós-condições:**

- **Sucesso:** Sessão válida e limitada às operações autorizadas; quando encerrada, sessão deixa de ser reutilizável.
- **Sem sucesso:** Credenciais inválidas, conta inativa ou sessão encerrada/expirada não permitem operações protegidas.

#### Fluxo principal

1. Usuário informa e-mail e senha.
2. Sistema verifica credenciais protegidas, situação da conta e limites de tentativas (RNF-008).
3. Sistema cria sessão com validade limitada e identifica permissões do perfil; parceiro pendente recebe somente permissões de cadastro/regularização autorizadas (RN-001, RN-006).
4. Sistema informa autenticação bem-sucedida e disponibiliza as operações autorizadas. Cada operação protegida ainda verifica perfil e titularidade no servidor (RNF-007).

#### Fluxos alternativos

- **A1.** (passo 2) Credenciais incorretas ou conta inativa: negar com mensagem adequada e permitir nova tentativa no passo 1 se não limitado.
- **A2.** (passo 2) Limite de tentativas atingido: aplicar proteção contra repetição; não criar sessão; encerra.
- **A3.** (passo 4, após autenticação) Usuário solicita sair: sistema invalida sessão e informa encerramento; termina.
- **A4.** (passo 4, em operação posterior) Sessão expirada ou inválida: negar operação e exigir nova autenticação; retorna ao passo 1 se usuário desejar.

#### Exceções

- **E1.** (passos 2 a 4) Falha de autenticação ou sessão: não conceder acesso sem verificação válida; informar indisponibilidade e permitir nova tentativa.
- **E2.** (passo 4) Tentativa de operação não autorizada: negar sem alterar dados; sessão não concede privilégios adicionais.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-012.

**Requisitos funcionais de apoio:** Nenhum adicional no fluxo; observar as pré-condições e dependências.

**Regras de negócio aplicáveis:** RN-001, RN-006.

**Requisitos não funcionais aplicáveis:** RNF-007, RNF-008.

**Dependências e relações:** UC-B11 cria conta. Autenticação prévia é pré-condição dos demais casos protegidos, não relação «include» em toda execução. A exceção do professor impede selecionar login como caso principal de apresentação final.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Conta ativa e credenciais corretas: sessão válida.
- Conta inativa ou credenciais incorretas: negar.
- Logout/expiração: sessão anterior não pode acessar recurso protegido.
- Prestador pendente não oferta serviços; acesso a objeto de terceiro continua negado.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B13

**Gerenciar cadastro de pets**

**Status:** Aprovado

**Objetivo:** Cadastrar, consultar, editar e desativar pets próprios, mantendo vínculo exclusivo com o responsável e histórico íntegro.

**Ator principal:** Dono de Pet

**Atores secundários:** Nenhum

**Interessados:** Prestadores envolvidos em serviços autorizados

**Gatilho:** Dono de Pet solicita gerenciar seus animais.

**Pré-condições:**

- Dono de Pet autenticado e ativo.

**Pós-condições:**

- **Sucesso:** Pet vinculado à conta responsável, com dados válidos; consultas, alterações e desativações respeitam titularidade e histórico.
- **Sem sucesso:** Operação inválida não cria vínculo indevido, não altera pet de terceiro nem desativa pet com serviço ativo.

#### Fluxo principal

1. Dono de Pet solicita consultar seus animais; sistema apresenta os pets vinculados à conta autenticada.
2. Dono de Pet solicita cadastrar novo animal e informa nome, espécie, porte e observações relevantes.
3. Sistema verifica campos obrigatórios e identifica o responsável pela sessão, sem permitir selecionar terceiro como titular (RN-011).
4. Dono de Pet confirma os dados.
5. Sistema registra pet ativo vinculado ao responsável e apresenta cadastro e lista atualizados.

#### Fluxos alternativos

- **A1.** (passo 2) Consulta: usuário seleciona um pet próprio; sistema apresenta seus dados; termina sem modificar cadastro.
- **A2.** (passo 2) Edição: usuário seleciona pet próprio, altera dados; sistema valida titularidade e campos nos passos 3 a 5, atualiza registro preservando histórico.
- **A3.** (passo 2) Desativação: usuário escolhe pet próprio e confirma; sistema verifica existência de serviços ativos. Se não houver, desativa preservando histórico; termina. Se houver, rejeita e retorna ao passo 1.
- **A4.** (passo 3) Dados obrigatórios ausentes/inválidos: informa motivo e retorna ao passo 2.

#### Exceções

- **E1.** (passos 1 a 5) Pet de terceiro, inclusive via identificador direto: negar acesso não autorizado; termina.
- **E2.** (passo 5) Falha de persistência ou serviço ativo concorrente à desativação: não informar sucesso indevido; retornar ao passo 1 para consultar estado real.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-013.

**Requisitos funcionais de apoio:** Nenhum adicional no fluxo; observar as pré-condições e dependências.

**Regras de negócio aplicáveis:** RN-001, RN-011.

**Requisitos não funcionais aplicáveis:** RNF-007.

**Dependências e relações:** UC-B11 e UC-B12 fornecem conta e sessão. UC-B01, UC-B03 e UC-B10 exigem pet ativo do responsável. Prestadores só consultam dados necessários à sua participação por UC-B19.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Cadastrar pet vincula à conta autenticada.
- Consultar/editar pet de outra conta: negar.
- Desativar pet com serviço ativo: rejeitar.
- Desativar pet sem serviço ativo: preservar histórico e impedir nova contratação em seu nome.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B14

**Validar documentação de prestador**

**Status:** Aprovado

**Objetivo:** Analisar documentos obrigatórios de um perfil parceiro e registrar aprovação ou rejeição com responsabilidade e histórico.

**Ator principal:** Equipe de Validação da Plataforma

**Atores secundários:** Prestador parceiro (recebe decisão e complementa documentos)

**Interessados:** Donos de Pet e demais parceiros

**Gatilho:** Validador autorizado seleciona perfil com documentação a analisar.

**Pré-condições:**

- Validador autenticado e autorizado.
- Perfil parceiro cadastrado; documentos apresentados ou pendências registradas.

**Pós-condições:**

- **Sucesso:** Decisões por documento registradas com data e responsável; perfil aprovado somente quando todos os obrigatórios estiverem válidos; prestador informado.
- **Sem sucesso:** Perfil com documento pendente, rejeitado ou inválido não fica habilitado para oferta; análise não autorizada não altera situação.

#### Fluxo principal

1. Validador solicita análise de perfis; sistema lista pendências autorizadas.
2. Validador seleciona perfil; sistema apresenta tipos obrigatórios configurados para aquele perfil, documentos enviados, validade quando aplicável e histórico.
3. Validador examina cada documento e informa aprovação ou rejeição, com motivo para rejeição.
4. Sistema verifica autorização, completude e validade; registra decisão por documento com responsável, data e motivo.
5. Sistema recalcula situação do perfil; aprova apenas se todos os obrigatórios estiverem válidos e aprovados (RN-006).
6. Sistema comunica resultado ao prestador. Perfil aprovado pode ofertar serviços se sua conta também estiver ativa.

#### Fluxos alternativos

- **A1.** (passos 2 a 5) Documento obrigatório ausente, vencido ou não aprovado: manter perfil impedido de ofertar; informar pendências, permitir nova análise quando regularizado; termina a análise atual.
- **A2.** (passo 3) Rejeição sem motivo: sistema impede registro e solicita complementação; retorna ao passo 3.
- **A3.** (passo 6, posteriormente) Prestador autenticado consulta pendências próprias e envia substituição/complemento; sistema registra envio sem apagar histórico, mantém oferta bloqueada e disponibiliza nova análise no passo 1; encerra sessão do prestador.

#### Exceções

- **E1.** (passos 1 a 6) Usuário sem autorização tenta consultar documentos alheios ou decidir aprovação: negar e terminar.
- **E2.** (passos 4 e 5) Falha ao persistir decisão: não habilitar perfil com validação incompleta; recuperar estado e permitir reanálise no passo 2.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-014.

**Requisitos funcionais de apoio:** RF-011.

**Regras de negócio aplicáveis:** RN-001, RN-006.

**Requisitos não funcionais aplicáveis:** RNF-007.

**Dependências e relações:** UC-B11 fornece perfil e documentos iniciais; UC-B12 autentica; aprovação é pré-condição da oferta/aceite e gestão de agenda/catálogo. O conjunto de tipos documentais é parametrizado em RN-006, não ampliado aqui.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Perfil com documento obrigatório pendente: não aprovar.
- Rejeição sem motivo: impedir registro.
- Prestador comum não pode aprovar perfil próprio ou alheio.
- Reenvio e reanálise preservam decisões anteriores; aprovação completa habilita conta ativa.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B15

**Gerenciar agenda da clínica veterinária**

**Status:** Aprovado

**Objetivo:** Configurar atendimentos, duração, preço, modalidades de pagamento e horários disponíveis, respeitando capacidade unitária e reservas existentes.

**Ator principal:** Clínica Veterinária

**Atores secundários:** Dono de Pet (recebe notificação em bloqueio emergencial); Sistema de Pagamento (se estorno online)

**Interessados:** Motorista, se houver transporte independente contratado pelo cliente

**Gatilho:** Clínica solicita configurar ou alterar sua agenda.

**Pré-condições:**

- Clínica autenticada, ativa e aprovada.

**Pós-condições:**

- **Sucesso:** Atendimentos e horários válidos disponíveis para busca; reservas preservadas, exceto cancelamentos emergenciais autorizados e tratados.
- **Sem sucesso:** Operações inválidas não criam sobreposição ou removem compromissos ativos sem tratamento autorizado.

#### Fluxo principal

1. Clínica solicita gestão de atendimentos e agenda; sistema apresenta dados do próprio estabelecimento.
2. Clínica cadastra ou seleciona tipo de atendimento e informa duração positiva, preço e modalidades aceitas (online e/ou presencial).
3. Clínica informa períodos disponíveis para atendimento.
4. Sistema valida titularidade, dados, intervalos e capacidade inicial de um atendimento por intervalo; impede alteração comum que invalide reserva ativa (RN-004, RN-013).
5. Clínica confirma configuração.
6. Sistema registra atendimentos e agenda e disponibiliza horários livres ao UC-B03, preservando histórico e valores já aceitos.

#### Fluxos alternativos

- **A1.** (passos 2 e 3) Edição de tipo, preço, modalidade ou horário livre: sistema valida pelos passos 4 a 6 e preserva compromissos e valores existentes.
- **A2.** (passo 3) Remoção/bloqueio comum de período livre: clínica seleciona intervalo; sistema valida que não há reserva afetada, registra alteração e retorna ao passo 1.
- **A3.** (passo 4) Alteração invalidaria reserva temporária ou definitiva: rejeita e retorna ao passo 3.
- **A4.** (passo 3) Bloqueio emergencial: clínica informa intervalo e motivo; sistema identifica reservas afetadas. Clínica confirma cancelamentos autorizados por UC-B18; sistema registra liberação e solicita estorno quando aplicável, notifica clientes e só então registra bloqueio. Se execução já iniciada, encaminha análise UC-B20; não cancela automaticamente. Termina com situação real registrada.
- **A5.** (passo 4) Duração, preço, intervalo ou modalidade inválida: informa e retorna ao passo 2 ou 3.

#### Exceções

- **E1.** (passos 1 a 6) Acesso a agenda alheia ou perfil não aprovado: negar e terminar.
- **E2.** (passo 6) Falha ou reserva concorrente: preservar consistência e consultar estado real antes de repetir; retorna ao passo 1.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-015.

**Requisitos funcionais de apoio:** RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-004, RN-006, RN-007, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-006, RNF-007.

**Dependências e relações:** UC-B11, UC-B12, UC-B14 são pré-requisitos. UC-B03 utiliza horários e preços; UC-B18 trata cancelamentos emergenciais e restituições; UC-B20 trata ocorrências excepcionais. O transporte opcional do UC-B01 é independente: não presumir cancelamento automático de uma contratação separada.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Configurar atendimento com duração e preço válidos: horário pode aparecer na busca.
- Reserva temporária ou definitiva impede mudança comum que a invalide.
- Bloqueio emergencial cancela reservas elegíveis antes de bloquear e notifica cliente.
- Clínica não modifica agenda de terceiro.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B16

**Processar pagamento**

**Status:** Aprovado

**Objetivo:** Processar cobrança online do total aceito, confirmar agendamento/pedido uma única vez e tratar resultados recusados, pendentes ou tardios.

**Ator principal:** Dono de Pet

**Atores secundários:** Sistema de Pagamento (externo); prestadores recebem confirmação

**Interessados:** Petshop, clínica, cuidador e motorista, conforme contratação

**Gatilho:** Dono de Pet decide pagar uma solicitação liberada para pagamento.

**Pré-condições:**

- Usuário autenticado e autorizado; solicitação Aguardando pagamento com prazo vigente e reservas válidas.
- Valor total disponível e expressamente aceito; cuidado com deslocamento garantido quando aplicável.
- Se houver transação anterior com resultado desconhecido, ela precisa ser reconciliada antes de nova cobrança.

**Pós-condições:**

- **Sucesso:** Pagamento aprovado por retorno autenticado dentro do prazo, valor e transação registrados; solicitação Agendado, reservas definitivas e baixa de estoque quando aplicável, uma única vez. Transporte de cuidador compartilha cobrança com cuidado.
- **Sem sucesso:** Não há agendamento por simples tentativa ou retorno inválido; recusa/pendência preserva prazo, expiração libera recursos; aprovação tardia/indevida é encaminhada para estorno sem reabrir serviço.

#### Fluxo principal

1. Sistema apresenta total discriminado aceito, prazo restante e situação financeira da solicitação.
2. Dono de Pet informa modalidade/dados por mecanismo do Sistema de Pagamento e confirma cobrança do valor apresentado.
3. Sistema revalida autorização, total registrado, estado, prazo e reservas; verifica inexistência de operação anterior de resultado desconhecido ou cobrança aprovada para a mesma contratação (RN-007, RN-013).
4. Sistema envia operação identificável ao Sistema de Pagamento, sem armazenar dados sensíveis de cartão (RNF-002, RNF-009).
5. Sistema de Pagamento informa resultado por canal autenticado; sistema valida identificador, valor e prazo.
6. Sistema registra aprovação válida e, de forma consistente, confirma solicitação e reservas; baixa estoque uma vez no pedido de produtos; confirma cuidado e transporte vinculado em conjunto quando aplicável.
7. Sistema disponibiliza resultado da transação e situação atual da contratação aos participantes autorizados (UC-B19).

#### Fluxos alternativos

- **A1.** (passo 3) Total mudou antes da cobrança: sistema apresenta novo total para confirmação, sem reiniciar prazo; retorna ao passo 1. Se cliente não concordar, UC-B18 cancela e encerra.
- **A2.** (passo 3) Estado, autorização, valor ou reserva inválidos: impedir cobrança; se condição da contratação falhou definitivamente, encerrar por UC-B18; termina.
- **A3.** (passo 5) Pagamento recusado: registra recusa e informa; cliente pode retornar ao passo 2 dentro do prazo original, após resultado conhecido. Não reinicia prazo. Se expirar, UC-B18 encerra.
- **A4.** (passo 5) Resultado pendente/desconhecido: registra pendência, consulta/reconcilia a mesma operação; não inicia nova cobrança enquanto desconhecida. Se aprovação válida no prazo, continua no passo 6; se recusa conhecida, segue A3; se expira, UC-B18 libera reservas e trata retorno tardio.
- **A5.** (passos 3 a 6) Retorno repetido: recuperar resultado da operação já registrada, sem duplicar cobrança, agendamento ou baixa; termina com estado real.
- **A6.** (passos 5 e 6) Aprovação no limite ou depois dele, após cancelamento, com valor divergente ou sem reservas válidas: não agendar; registra ocorrência financeira e trata estorno/regularização por UC-B18; termina.
- **A7.** (modalidade alternativa, antes do passo 1) Clínica com pagamento presencial habilitado e escolhido: UC-B03 confirma modalidade e reserva sem gateway; clínica registra pagamento presencial por UC-B17 antes de concluir. Não executar cobrança online; encerra este caso sem transação externa.

#### Exceções

- **E1.** (passos 4 a 6) Falha de comunicação ou persistência: não presumir recusa nem aprovação; manter/reconciliar operação identificada e recuperar estado antes de repetir. Se confirmação consistente for impossível, aplicar UC-B18.
- **E2.** (passo 5) Retorno não autenticado ou incompatível: não confiar na interface nem alterar estado para Agendado; verificar pelo canal autorizado, informar estado pendente quando aplicável.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-016.

**Requisitos funcionais de apoio:** RF-018, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-005, RN-007, RN-009, RN-010, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-002, RNF-003, RNF-006, RNF-007, RNF-009.

**Dependências e relações:** UC-B01, UC-B02, UC-B03, UC-B10 disponibilizam contratação; UC-B08 e UC-B06 garantem condições onde aplicáveis. UC-B18 trata cancelamento, expiração e estorno; UC-B19 expõe resultado. Caso independente, pois cliente pode pagar em sessão posterior. Modalidade presencial permanece alternativa de UC-B03.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Tentativa antes de aceite ou sem garantia/reserva: não cobrar.
- Total enviado pelo cliente divergente do registrado: não confiar no valor incorreto.
- Retorno aprovado válido: confirmar uma vez; retorno duplicado não repete baixa.
- Resposta perdida: reconciliar antes de nova cobrança; aprovação tardia: estornar sem reabrir.
- Nenhum número completo de cartão ou código de segurança em banco, arquivos ou logs.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B17

**Registrar início e conclusão do serviço**

**Status:** Aprovado

**Objetivo:** Registrar a execução efetiva, desde o início até a conclusão, sem marcar serviços não executados como concluídos.

**Ator principal:** Prestador responsável (Motorista Parceiro, Cuidador Parceiro ou Clínica Veterinária)

**Atores secundários:** Dono de Pet (recebe confirmação); destinatário da entrega quando aplicável

**Interessados:** Petshop e outros participantes vinculados

**Gatilho:** Prestador solicita registrar início de um serviço agendado e, após executá-lo, sua conclusão.

**Pré-condições:**

- Prestador autenticado e responsável pelo serviço.
- Serviço Agendado, contratação válida e pagamento aprovado ou modalidade presencial autorizada.
- Para conclusão: início efetivo registrado e execução realizada; no cuidado vinculado, transporte contratado concluído quando aplicável.

**Pós-condições:**

- **Sucesso:** Início e término efetivos registrados com cronologia válida; estado Concluído, histórico disponível e prazo de avaliação iniciado.
- **Sem sucesso:** Não há início de solicitação inválida, nem conclusão automática ou indevida. Registro de início válido permanece mesmo que a conclusão ainda não ocorra.

#### Fluxo principal

1. Prestador consulta seus serviços Agendados e seleciona aquele que vai iniciar (UC-B19).
2. Prestador informa início efetivo e confirma a ação.
3. Sistema verifica responsabilidade, estado, pagamento/modalidade, horário não futuro e ausência de conflito de início antecipado. Registra início efetivo, mantendo estado Agendado conforme RN-009; impede cancelamento automático pelo usuário a partir desse registro.
4. Prestador executa o serviço fora do sistema. Após execução, retorna ao registro, mesmo em outra sessão, e solicita concluir, informando término efetivo e confirmação da execução; em entrega, confirma recebimento pelo destinatário.
5. Sistema valida que início foi registrado, término é posterior ao início e não futuro, serviço está válido e responsável autorizado; para cuidado vinculado, verifica conclusão do transporte contratado.
6. Quando clínica presencial, clínica confirma o pagamento no estabelecimento; sistema registra essa situação antes de concluir, sem gateway.
7. Sistema registra Concluído e data/hora da conclusão, preserva histórico, notifica participantes e disponibiliza avaliação facultativa por UC-B09 durante o prazo da RN-009.

#### Fluxos alternativos

- **A1.** (passos 1 a 3) Solicitação não Agendada, encerrada, início inválido ou início antecipado conflitante: sistema rejeita e informa motivo; encerra sem novo início.
- **A2.** (passo 3) Início já registrado: sistema não duplica evento; apresenta registro atual e permite continuar no passo 4 quando serviço terminar.
- **A3.** (passos 4 e 5) Serviço não realizado, término inválido ou transporte vinculado ainda não concluído: não concluir; permite corrigir dados/aguardar condição e retornar ao passo 4.
- **A4.** (passo 6) Pagamento presencial ainda não registrado: impedir conclusão até confirmação; retorna ao passo 6 quando pago.
- **A5.** (passos 4 a 7) Ocorrência durante execução, inclusive transporte já executado e cuidado inviável: UC-B20 analisa; não declarar execução inexistente; encerra tentativa de conclusão.
- **A6.** (passo 7) Conclusão repetida: apresentar resultado existente sem novo evento nem reinício do prazo de avaliação; encerra.

#### Exceções

- **E1.** (passos 1 a 7) Prestador não responsável: negar; termina.
- **E2.** (passos 3 ou 7) Falha de persistência: não presumir evento registrado; consultar estado real antes de repetir; não duplicar registro.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-017.

**Requisitos funcionais de apoio:** RF-009, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-003, RN-007, RN-008, RN-009, RN-010, RN-012.

**Requisitos não funcionais aplicáveis:** RNF-007.

**Dependências e relações:** UC-B01, UC-B02, UC-B03, UC-B06, UC-B10 e UC-B16 fornecem contratação confirmada; UC-B19 permite retomada. UC-B09 depende da conclusão, não é obrigatório. UC-B20 trata ocorrências após início. Início e conclusão são dois momentos da mesma ficha e podem ocorrer em sessões distintas.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Fim do horário sem confirmação de execução: não concluir automaticamente.
- Somente responsável pode registrar início ou conclusão; início exige Agendado válido.
- Conclusão sem início ou com término inválido: rejeitar.
- Conclusão válida inicia prazo de avaliação uma vez; presencial exige registro de pagamento.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B18

**Cancelar solicitação e tratar estorno**

**Status:** Aprovado

**Objetivo:** Encerrar contratação elegível, liberar recursos não executados e tratar restituições de forma consistente, inclusive expiração e aprovação tardia.

**Ator principal:** Dono de Pet ou prestador responsável (conforme autorização); responsável interno autorizado quando aplicável

**Atores secundários:** Sistema de Pagamento (estorno online); participantes notificados

**Interessados:** Petshop, clínica, cuidador e motorista, conforme contratação

**Gatilho:** Cliente solicita cancelamento, prestador comunica impossibilidade ou ocorre evento de expiração/falha definitiva.

**Pré-condições:**

- Solicitação identificada; para ação humana, usuário autenticado e autorizado.
- Cancelamento automático somente antes do início efetivo de qualquer serviço vinculado; expiração segue RN-009.
- Se ação após início, encaminhar UC-B20.

**Pós-condições:**

- **Sucesso:** Solicitação Cancelado ou Expirado, reservas não executadas liberadas, dependências encerradas conforme política, estoque tratado e estorno devido registrado com situação financeira separada; participantes notificados.
- **Sem sucesso:** Operação inválida ou repetida não duplica estorno/liberação. Ocorrências após início ficam registradas para análise, sem cancelamento automático.

#### Fluxo principal

1. Ator seleciona solicitação e informa cancelamento/motivo quando exigido; ou sistema identifica evento de expiração/falha definitiva e a tentativa correspondente.
2. Sistema verifica autorização, estado, prazo, início efetivo e serviços vinculados (RN-009, RN-012).
3. Sistema registra Cancelado por cancelamento/falha definitiva, ou Expirado por prazo. Libera reservas temporárias/definitivas não executadas e encerra dependências ainda não executadas. Para compra, libera estoque reservado ou recompõe baixa somente de itens cuja entrega não iniciou e que permanecem disponíveis (RN-005).
4. Sistema verifica situação financeira. Se pagamento online aprovado e contratação não iniciada, registra solicitação de estorno integral devido com identificador único; solicita ao Sistema de Pagamento.
5. Sistema de Pagamento informa resultado autenticado; sistema mantém estado financeiro de estorno pendente até confirmação externa e atualiza quando confirmado, sem repetir efeitos (RNF-009).
6. Sistema preserva motivo e histórico e notifica os participantes; apresenta estado de contratação e financeiro separadamente (UC-B19).

#### Fluxos alternativos

- **A1.** (passo 1) Desistência antes de existir solicitação: encerra interação sem registro de cancelamento nem cobrança.
- **A2.** (passo 2) Serviço iniciado ou concluído, inclusive deslocamento vinculado já executado: impedir cancelamento automático e abrir análise por UC-B20; termina esta tentativa.
- **A3.** (passo 2) Prestador tenta cancelar sem motivo obrigatório ou sem vínculo: solicitar motivo (retorna ao passo 1) ou negar, conforme situação.
- **A4.** (passo 4) Nenhum pagamento aprovado: não solicitar estorno; se resultado desconhecido, acompanhar conciliação e eventual aprovação tardia; continua no passo 6.
- **A5.** (passo 4) Pagamento presencial: não usar gateway; clínica trata restituição presencial aplicável e registra situação; continua no passo 6.
- **A6.** (passos 2 a 5) Solicitação já encerrada ou evento repetido: não repetir liberação ou estorno. Se houver nova aprovação financeira tardia ainda não tratada, iniciar apenas estorno correspondente; retorna ao passo 4. Caso contrário, apresenta estado existente e termina.
- **A7.** (passo 5) Estorno pendente/recusado: manter estado financeiro real, reconciliar e permitir nova tentativa controlada ou encaminhar UC-B20; continua no passo 6 sem anunciar devolução confirmada.

#### Exceções

- **E1.** (passos 2 a 5) Corrida entre expiração/cancelamento e aprovação: manter estado e recursos consistentes; pagamento após encerramento não reabre contratação, deve ser tratado financeiramente.
- **E2.** (passos 3 a 6) Falha de persistência ou gateway: preservar registro identificável, reconciliar resultado antes de nova tentativa e notificar pendência sem duplicidade.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-018.

**Requisitos funcionais de apoio:** RF-016, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-003, RN-004, RN-005, RN-007, RN-009, RN-010, RN-012.

**Requisitos não funcionais aplicáveis:** RNF-002, RNF-006, RNF-007, RNF-009.

**Dependências e relações:** Aplica-se a UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B10, UC-B15, UC-B16 conforme seus fluxos alternativos. A expiração é evento interno do sistema, não um ator UML. UC-B20 trata ocorrências excepcionais e UC-B19 permite acompanhar situação. Transporte opcional da clínica é contratação independente; cuidado com transporte vinculado é dependência obrigatória quando contratado.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Cancelar serviço não iniciado, antes do pagamento: liberar recursos sem estorno.
- Cancelar após pagamento, antes de execução: estorno integral devido e reservas liberadas.
- Expiração e aprovação concorrentes não geram reabertura nem dupla baixa/liberação.
- Após início de serviço vinculado: encaminhar análise, sem estorno integral automático.
- Estorno pendente e repetido: estado financeiro correto e sem duplicidade.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B19

**Consultar solicitações e histórico de serviços**

**Status:** Aprovado

**Objetivo:** Permitir acompanhar solicitações, pedidos, agendamentos, situação financeira autorizada e notificações persistidas, inclusive após nova sessão.

**Ator principal:** Usuário participante (Dono de Pet ou prestador parceiro)

**Atores secundários:** Nenhum

**Interessados:** Demais participantes dos registros consultados

**Gatilho:** Usuário solicita consultar serviços atuais, histórico ou notificações.

**Pré-condições:**

- Usuário autenticado e ativo (RN-001).

**Pós-condições:**

- **Sucesso:** Lista, detalhes e notificações autorizados exibidos com situação atual; consulta não altera estado, prazo nem reserva.
- **Sem sucesso:** Nenhum registro privado de terceiro é exposto; falha não altera dados.

#### Fluxo principal

1. Usuário solicita consultar suas solicitações, pedidos e agendamentos.
2. Sistema identifica perfil, titularidade e participação, e retorna registros autorizados e seus estados atuais (RN-009, RNF-007).
3. Usuário informa filtros opcionais por tipo, estado ou período.
4. Sistema aplica os filtros apenas aos registros autorizados e apresenta resultados.
5. Usuário seleciona uma solicitação ou notificação.
6. Sistema verifica autorização novamente e apresenta detalhes necessários, prazo, intervalo, valor e situação financeira permitida, histórico e notificações persistidas.
7. Sistema disponibiliza ações pertinentes ao estado (por exemplo, responder, pagar, cancelar ou avaliar), sem executá-las automaticamente; o usuário pode iniciar o caso correspondente.

#### Fluxos alternativos

- **A1.** (passos 2 e 4) Nenhum registro compatível: apresenta lista vazia e permite alterar filtros no passo 3 ou encerrar.
- **A2.** (passo 3) Filtro inválido: informa e retorna ao passo 3 para correção.
- **A3.** (passo 6) Identificador inexistente ou de terceiro: negar sem expor dados privados; retorna à lista autorizada no passo 4 ou termina.
- **A4.** (passo 7) Usuário escolhe uma ação autorizada: inicia UC-B08, UC-B16, UC-B17, UC-B18 ou UC-B09 conforme estado e papel; encerra a consulta. Se não escolher, termina sem mudança.

#### Exceções

- **E1.** (passos 2 a 6) Falha de consulta: informar indisponibilidade; permite repetir a partir do passo 1 ou encerrar.
- **E2.** (passos 2 a 7) Sessão inválida: negar acesso e orientar nova autenticação via UC-B12; termina.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-019.

**Requisitos funcionais de apoio:** Nenhum adicional no fluxo; observar as pré-condições e dependências.

**Regras de negócio aplicáveis:** RN-001, RN-007, RN-008, RN-009, RN-011, RN-012, RN-013.

**Requisitos não funcionais aplicáveis:** RNF-003, RNF-007.

**Dependências e relações:** Solicitações e notificações são produzidas pelos demais UCs. UC-B19 não substitui os casos de decisão, cobrança, execução, cancelamento ou avaliação; é um objetivo independente de acompanhamento.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Após sair e entrar, usuário consulta estado atual e notificações anteriores.
- Filtros não revelam registros de terceiros.
- Consulta por identificador de outro usuário: negar.
- Consulta não altera reservas nem situação financeira.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

### UC-B20

**Analisar ocorrência de serviço e decidir estorno**

**Status:** Aprovado

**Objetivo:** Tratar ocorrências durante/após execução e falhas excepcionais de restituição, com decisão fundamentada e estorno limitado ao saldo elegível, sem falsear a conclusão.

**Ator principal:** Responsável interno autorizado para análise administrativa

**Atores secundários:** Dono de Pet; prestador responsável; Sistema de Pagamento quando houver estorno online

**Interessados:** Demais participantes vinculados

**Gatilho:** Equipe autorizada recebe ocorrência encaminhada por UC-B17 ou UC-B18 (serviço iniciado, parcialmente executado, concluído ou estorno excepcional).

**Pré-condições:**

- Responsável interno autenticado com permissão de análise administrativa.
- Ocorrência identificada e vinculada a solicitação, participantes e registros de execução/pagamento disponíveis.

**Pós-condições:**

- **Sucesso:** Decisão fundamentada registrada com responsável, data e eventual valor a estornar; estado financeiro atualizado quando gateway confirmar; histórico de execução e estados preservados conforme política.
- **Sem sucesso:** Não há estorno acima do valor pago ainda não devolvido, duplicidade, cancelamento automático indevido ou conclusão falsa.

#### Fluxo principal

1. Equipe autorizada consulta ocorrência e sistema apresenta dados necessários da solicitação, motivo, execução efetiva, serviços vinculados, pagamentos e estornos anteriores.
2. Equipe analisa informações da ocorrência e, quando necessário, solicita esclarecimento aos participantes, sem presumir que serviço foi concluído.
3. Equipe informa decisão fundamentada, tratamento da parte não executada e eventual valor a devolver, respeitando RN-012.
4. Sistema valida autorização, valor não negativo limitado ao valor pago ainda não devolvido, transações pendentes e situação de execução; registra decisão com responsável e data. Não reabre estado terminal nem marca serviço como concluído sem execução.
5. Quando a decisão autorizar estorno online, sistema registra operação identificável, solicita restituição e reconcilia resultado pelo mesmo mecanismo financeiro descrito no UC-B18, sem executar o cancelamento automático daquele caso; para presencial, clínica registra tratamento correspondente sem gateway.
6. Sistema registra situação financeira real e efeitos autorizados sobre recursos não executados, preserva histórico e notifica participantes da decisão e eventual pendência.

#### Fluxos alternativos

- **A1.** (passo 2) Informações insuficientes: registrar pendência de análise e solicitar complementação; retomar passo 1 quando disponível, sem presumir resultado.
- **A2.** (passo 3) Decisão sem restituição: registrar justificativa, não emitir estorno; segue ao passo 6.
- **A3.** (passo 4) Valor maior que saldo, transação desconhecida ou operação conflitante: impedir estorno; reconciliar estado financeiro e retornar ao passo 3.
- **A4.** (passo 5) Estorno ainda pendente/falhou: registrar situação e reconciliar ou repetir de forma controlada a operação financeira identificada, sem duplicidade; segue ao passo 6 com pendência real.
- **A5.** (passos 3 a 6) Decisão ou retorno repetido: recuperar registro existente sem repetir efeitos; encerra.

#### Exceções

- **E1.** (passos 1 a 6) Usuário sem permissão de análise: negar acesso e terminar.
- **E2.** (passos 4 a 6) Falha ao registrar ou conciliar: preservar histórico e recuperar resultado antes de repetir operação; não anunciar solução financeira ainda não confirmada.

#### Rastreabilidade e dependências

**Requisitos funcionais principais:** RF-018.

**Requisitos funcionais de apoio:** RF-016, RF-017, RF-019.

**Regras de negócio aplicáveis:** RN-001, RN-007, RN-009, RN-012.

**Requisitos não funcionais aplicáveis:** RNF-002, RNF-007, RNF-009.

**Dependências e relações:** Desdobramento do RF-018, que prevê análise por equipe autorizada após início e decisão fundamentada com valor limitado ao saldo. Não cria nova política de multa nem um novo estado de solicitação. Complementa UC-B17, UC-B18; regras para disputas comerciais mais complexas não foram especificadas na v2.

**Tarefas relacionadas:** A vincular no Jira com identificadores reais.

**Casos de teste relacionados:** A vincular aos testes efetivamente definidos e executados.

#### Cenários de verificação

- Ocorrência com transporte já executado: não aplicar estorno integral automático.
- Decisão sem justificativa ou acima do saldo: rejeitar.
- Somente equipe autorizada pode decidir; retorno repetido não duplica estorno.
- Estorno pendente não é apresentado como confirmado; histórico preservado.

[Voltar ao catálogo](#catálogo-de-casos-de-uso)

---

## Relações entre casos de uso

### Dependências funcionais e temporais

Esta tabela permite entender o sistema como um todo e preparar a revisão do diagrama geral. Não representa, por si só, setas UML de inclusão ou extensão.

| Caso / operação | Depende de ou aciona | Natureza da relação |
|---|---|---|
| Casos protegidos | UC-B11, UC-B12 | Conta e sessão são pré-condições; não exigir novo cadastro ou login em cada fluxo. |
| Oferta, gestão de serviços e aceite | UC-B14 | Aprovação de parceiro é pré-condição. |
| UC-B01, UC-B03, UC-B10 | UC-B13 | Pet ativo e vinculado ao solicitante. |
| UC-B01, UC-B02, UC-B06 | UC-B07 | Agenda e tarifa compatíveis do motorista. |
| UC-B02 | UC-B04 | Catálogo e estoque. |
| UC-B03 | UC-B15 | Atendimento, duração, preço, modalidade e horário livre. |
| UC-B10 | UC-B05 | Disponibilidade e tarifa do cuidador. |
| UC-B01, UC-B02, UC-B06, UC-B10 | UC-B08 | Solicitação enviada e respondida pelo prestador, em interação independente; o aceite não é uma ação do cliente. |
| UC-B10 | UC-B06 | Dependência condicional: transporte pelo app quando exigido; pode ocorrer em outra sessão do cuidador. |
| UC-B01, UC-B02, UC-B03 (online), UC-B10 | UC-B16 | Pagamento pelo cliente quando todas as condições forem atendidas; não cobrar separadamente o UC-B06. |
| UC-B01, UC-B02, UC-B03, UC-B06, UC-B10 | UC-B17 | Depois da contratação confirmada, o responsável registra execução. |
| UC-B09 | UC-B17 | Conclusão efetiva é pré-condição; avaliação é facultativa e independente. |
| Contratações e operações financeiras | UC-B18 | Cancelamento/expiração e estorno quando aplicável. |
| UC-B17, UC-B18 | UC-B20 | Análise administrativa de exceções durante/após execução ou restituição excepcional. |
| UC-B19 | Demais casos que registram solicitações e notificações | Consulta dados persistidos e permite iniciar ações adequadas ao estado; não altera a contratação. |

### Orientação para o diagrama de casos de uso

- **Associação:** linha contínua entre ator e caso com o qual interage. Atores secundários que apenas participam por outro caso de uso devem ser associados à interação correspondente, evitando ligações redundantes.
- **`«include»`:** seta tracejada do caso base para o caso incluído, quando o comportamento é obrigatoriamente incorporado e reutilizado. Nesta modelagem, não é necessário criar relações `include` apenas para mostrar que cadastro, autenticação, aceite ou pagamento precedem outra operação. Não foram criados casos artificiais de validação, cálculo ou reserva; essas ações já são regras e passos dos UCs.
- **`«extend»`:** seta tracejada do caso extensor para o caso base, sob condição, em ponto de extensão especificado. Para o oferecimento opcional de transporte dentro de UC-B03, a relação aplicável é `UC-B01 —«extend»→ UC-B03`, condição: Dono de Pet aceita a oferta; ponto de extensão: passo 8, após confirmação do atendimento. Se iniciar o transporte em outro momento, é uma nova execução independente de UC-B01. O agendamento clínico não depende da contratação de transporte.
- UC-B06 é mantido como caso independente iniciado pelo cuidador, com dependência condicional de UC-B10 registrada nos fluxos. A garantia do deslocamento continua obrigatória para o cuidado quando RN-010 se aplica; não é uma simples opção do Dono de Pet.
- UC-B08, UC-B09, UC-B16, UC-B17, UC-B18, UC-B19 e UC-B20 possuem gatilhos e resultados próprios; dependência temporal não implica `include` nem `extend`. O diagrama não deve transformar a sequência de estados em setas de relacionamento entre casos de uso.

## Rastreabilidade

### Matriz caso de uso × regras e requisitos

As referências estão consolidadas nas fichas. RNFs associados por uma funcionalidade de apoio são aplicáveis ao trecho correspondente, não necessariamente a todo o fluxo. As fichas não alegam que os requisitos foram implementados ou testados.

| Caso de uso | RF principal | RFs de apoio | RNs aplicáveis | RNFs aplicáveis |
|---|---|---|---|---|
| [UC-B01](#uc-b01) | RF-001 | RF-008, RF-016, RF-018, RF-019 | RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013 | RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007, RNF-009 |
| [UC-B02](#uc-b02) | RF-002 | RF-004, RF-008, RF-016, RF-018, RF-019 | RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-012, RN-013 | RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007, RNF-009 |
| [UC-B03](#uc-b03) | RF-003 | RF-015, RF-016, RF-018, RF-019 | RN-001, RN-004, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013 | RNF-002, RNF-003, RNF-004, RNF-006, RNF-007, RNF-009 |
| [UC-B04](#uc-b04) | RF-004 | — | RN-001, RN-005, RN-006, RN-013 | RNF-006, RNF-007 |
| [UC-B05](#uc-b05) | RF-005 | — | RN-001, RN-002, RN-003, RN-006, RN-013 | RNF-005, RNF-006, RNF-007 |
| [UC-B06](#uc-b06) | RF-006 | RF-008, RF-010, RF-016, RF-018, RF-019 | RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-012, RN-013 | RNF-001, RNF-003, RNF-005, RNF-006, RNF-007 |
| [UC-B07](#uc-b07) | RF-007 | — | RN-001, RN-002, RN-003, RN-006, RN-013 | RNF-005, RNF-006, RNF-007 |
| [UC-B08](#uc-b08) | RF-008 | RF-002, RF-006, RF-010, RF-018, RF-019 | RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-010, RN-012 | RNF-003, RNF-006, RNF-007 |
| [UC-B09](#uc-b09) | RF-009 | RF-017, RF-019 | RN-001, RN-008, RN-009 | RNF-007 |
| [UC-B10](#uc-b10) | RF-010 | RF-005, RF-006, RF-008, RF-016, RF-018, RF-019 | RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-011, RN-012, RN-013 | RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007, RNF-009 |
| [UC-B11](#uc-b11) | RF-011 | RF-014 | RN-001, RN-006 | RNF-007, RNF-008 |
| [UC-B12](#uc-b12) | RF-012 | — | RN-001, RN-006 | RNF-007, RNF-008 |
| [UC-B13](#uc-b13) | RF-013 | — | RN-001, RN-011 | RNF-007 |
| [UC-B14](#uc-b14) | RF-014 | RF-011 | RN-001, RN-006 | RNF-007 |
| [UC-B15](#uc-b15) | RF-015 | RF-018, RF-019 | RN-001, RN-004, RN-006, RN-007, RN-012, RN-013 | RNF-006, RNF-007 |
| [UC-B16](#uc-b16) | RF-016 | RF-018, RF-019 | RN-001, RN-005, RN-007, RN-009, RN-010, RN-012, RN-013 | RNF-002, RNF-003, RNF-006, RNF-007, RNF-009 |
| [UC-B17](#uc-b17) | RF-017 | RF-009, RF-019 | RN-001, RN-003, RN-007, RN-008, RN-009, RN-010, RN-012 | RNF-007 |
| [UC-B18](#uc-b18) | RF-018 | RF-016, RF-019 | RN-001, RN-003, RN-004, RN-005, RN-007, RN-009, RN-010, RN-012 | RNF-002, RNF-006, RNF-007, RNF-009 |
| [UC-B19](#uc-b19) | RF-019 | — | RN-001, RN-007, RN-008, RN-009, RN-011, RN-012, RN-013 | RNF-003, RNF-007 |
| [UC-B20](#uc-b20) | RF-018 | RF-016, RF-017, RF-019 | RN-001, RN-007, RN-009, RN-012 | RNF-002, RNF-007, RNF-009 |

### Matriz requisito funcional × casos de uso

O RF principal é o comportamento que o caso detalha diretamente. Apoio indica uso de comportamento especializado por outros casos; pré-condições e dependências adicionais estão na tabela de relações e nas fichas. Não se trata de uma contagem de requisitos atendidos na implementação.

| RF | Nome | Casos principais | Outros casos que o usam como apoio |
|---|---|---|---|
| RF-001 | Solicitar transporte de pet para o veterinário | [UC-B01](#uc-b01) | — |
| RF-002 | Comprar e receber produtos pet | [UC-B02](#uc-b02) | [UC-B08](#uc-b08) |
| RF-003 | Agendar atendimento em clínica veterinária parceira | [UC-B03](#uc-b03) | — |
| RF-004 | Gerenciar estante virtual de produtos | [UC-B04](#uc-b04) | [UC-B02](#uc-b02) |
| RF-005 | Cadastrar disponibilidade de cuidador | [UC-B05](#uc-b05) | [UC-B10](#uc-b10) |
| RF-006 | Contratar transporte vinculado a atendimento de cuidador | [UC-B06](#uc-b06) | [UC-B08](#uc-b08), [UC-B10](#uc-b10) |
| RF-007 | Cadastrar disponibilidade de transportador/motorista | [UC-B07](#uc-b07) | — |
| RF-008 | Aceitar/recusar solicitação de serviço | [UC-B08](#uc-b08) | [UC-B01](#uc-b01), [UC-B02](#uc-b02), [UC-B06](#uc-b06), [UC-B10](#uc-b10) |
| RF-009 | Avaliar serviço prestado | [UC-B09](#uc-b09) | [UC-B17](#uc-b17) |
| RF-010 | Solicitar cuidado para o pet | [UC-B10](#uc-b10) | [UC-B06](#uc-b06), [UC-B08](#uc-b08) |
| RF-011 | Cadastrar usuários da plataforma | [UC-B11](#uc-b11) | [UC-B14](#uc-b14) |
| RF-012 | Autenticar usuários | [UC-B12](#uc-b12) | — |
| RF-013 | Gerenciar cadastro de pets | [UC-B13](#uc-b13) | — |
| RF-014 | Validar documentação de prestadores | [UC-B14](#uc-b14) | [UC-B11](#uc-b11) |
| RF-015 | Gerenciar agenda da clínica veterinária | [UC-B15](#uc-b15) | [UC-B03](#uc-b03) |
| RF-016 | Processar pagamentos | [UC-B16](#uc-b16) | [UC-B01](#uc-b01), [UC-B02](#uc-b02), [UC-B03](#uc-b03), [UC-B06](#uc-b06), [UC-B10](#uc-b10), [UC-B18](#uc-b18), [UC-B20](#uc-b20) |
| RF-017 | Registrar conclusão do serviço | [UC-B17](#uc-b17) | [UC-B09](#uc-b09), [UC-B20](#uc-b20) |
| RF-018 | Cancelar solicitações e tratar estornos | [UC-B18](#uc-b18), [UC-B20](#uc-b20) | [UC-B01](#uc-b01), [UC-B02](#uc-b02), [UC-B03](#uc-b03), [UC-B06](#uc-b06), [UC-B08](#uc-b08), [UC-B10](#uc-b10), [UC-B15](#uc-b15), [UC-B16](#uc-b16) |
| RF-019 | Consultar solicitações e histórico de serviços | [UC-B19](#uc-b19) | [UC-B01](#uc-b01), [UC-B02](#uc-b02), [UC-B03](#uc-b03), [UC-B06](#uc-b06), [UC-B08](#uc-b08), [UC-B09](#uc-b09), [UC-B10](#uc-b10), [UC-B15](#uc-b15), [UC-B16](#uc-b16), [UC-B17](#uc-b17), [UC-B18](#uc-b18), [UC-B20](#uc-b20) |

### Cobertura de regras e requisitos não funcionais

A tabela abaixo oferece a consulta inversa dos elementos aplicáveis, sem confundir cobertura documental com cobertura de implementação ou de testes.

| ID | Casos de uso que o referenciam |
|---|---|
| RN-001 | UC-B01, UC-B02, UC-B03, UC-B04, UC-B05, UC-B06, UC-B07, UC-B08, UC-B09, UC-B10, UC-B11, UC-B12, UC-B13, UC-B14, UC-B15, UC-B16, UC-B17, UC-B18, UC-B19, UC-B20 |
| RN-002 | UC-B01, UC-B02, UC-B05, UC-B06, UC-B07, UC-B08, UC-B10 |
| RN-003 | UC-B01, UC-B02, UC-B05, UC-B06, UC-B07, UC-B08, UC-B10, UC-B17, UC-B18 |
| RN-004 | UC-B03, UC-B15, UC-B18 |
| RN-005 | UC-B02, UC-B04, UC-B08, UC-B16, UC-B18 |
| RN-006 | UC-B01, UC-B02, UC-B03, UC-B04, UC-B05, UC-B06, UC-B07, UC-B08, UC-B10, UC-B11, UC-B12, UC-B14, UC-B15 |
| RN-007 | UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B10, UC-B15, UC-B16, UC-B17, UC-B18, UC-B19, UC-B20 |
| RN-008 | UC-B09, UC-B17, UC-B19 |
| RN-009 | UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B09, UC-B10, UC-B16, UC-B17, UC-B18, UC-B19, UC-B20 |
| RN-010 | UC-B06, UC-B08, UC-B10, UC-B16, UC-B17, UC-B18 |
| RN-011 | UC-B01, UC-B03, UC-B10, UC-B13, UC-B19 |
| RN-012 | UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B10, UC-B15, UC-B16, UC-B17, UC-B18, UC-B19, UC-B20 |
| RN-013 | UC-B01, UC-B02, UC-B03, UC-B04, UC-B05, UC-B06, UC-B07, UC-B10, UC-B15, UC-B16, UC-B19 |
| RNF-001 | UC-B01, UC-B02, UC-B06, UC-B10 |
| RNF-002 | UC-B01, UC-B02, UC-B03, UC-B10, UC-B16, UC-B18, UC-B20 |
| RNF-003 | UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B10, UC-B16, UC-B19 |
| RNF-004 | UC-B01, UC-B02, UC-B03, UC-B10 |
| RNF-005 | UC-B01, UC-B02, UC-B05, UC-B06, UC-B07, UC-B10 |
| RNF-006 | UC-B01, UC-B02, UC-B03, UC-B04, UC-B05, UC-B06, UC-B07, UC-B08, UC-B10, UC-B15, UC-B16, UC-B18 |
| RNF-007 | UC-B01, UC-B02, UC-B03, UC-B04, UC-B05, UC-B06, UC-B07, UC-B08, UC-B09, UC-B10, UC-B11, UC-B12, UC-B13, UC-B14, UC-B15, UC-B16, UC-B17, UC-B18, UC-B19, UC-B20 |
| RNF-008 | UC-B11, UC-B12 |
| RNF-009 | UC-B01, UC-B02, UC-B03, UC-B10, UC-B16, UC-B18, UC-B20 |
