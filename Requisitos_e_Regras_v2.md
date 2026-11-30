# Requisitos e Regras de Negócio — 101: App de Transporte e Serviços para Pets.

**Versão 2.0** | Especificação consolidada para desenvolvimento.

# Regras de Negócio

| ID | Nome | Prioridade | Status |
|---|---|---|---|
| RN-001 | Cadastro obrigatório para uso da plataforma | Crítica | Aprovado |
| RN-002 | Disponibilidade obrigatória para oferta de serviço | Alta | Aprovado |
| RN-003 | Conflito de horários por prestador | Crítica | Aprovado |
| RN-004 | Agenda das clínicas veterinárias parceiras | Alta | Aprovado |
| RN-005 | Catálogo de produtos do petshop parceiro | Alta | Aprovado |
| RN-006 | Validação documental de prestadores de serviço | Crítica | Aprovado |
| RN-007 | Pagamento antecipado do serviço | Crítica | Aprovado |
| RN-008 | Avaliação do serviço | Média | Aprovado |
| RN-009 | Estados e prazos da solicitação de serviço | Alta | Aprovado |
| RN-010 | Deslocamento do cuidador em atendimento distante | Alta | Aprovado |
| RN-011 | Vínculo entre pet e responsável | Crítica | Aprovado |
| RN-012 | Cancelamento de serviços e estorno | Crítica | Aprovado |
| RN-013 | Confirmação do valor da contratação | Crítica | Aprovado |


## RN-001 — Cadastro obrigatório para uso da plataforma

**Título:**
Cadastro obrigatório para uso da plataforma.

**Descrição:**
O acesso a operações privadas exige conta cadastrada, autenticada e ativa, com permissões compatíveis com o perfil.

**Origem:**
Modelo de negócio da plataforma.

**Stakeholders envolvidos:**
Dono de pet, clínica veterinária, petshop, cuidador, transportador, motorista de entrega, equipe de validação da plataforma.

**Condição:**
Ao cadastrar ou autenticar usuários e ao acessar operações protegidas.

**Regra:**
Somente contas ativas e autenticadas podem realizar transações e acessar dados privados autorizados. A ativação exige dados obrigatórios e contato verificado. Prestadores só podem oferecer serviços após aprovação documental (RN-006).

**Exceções:**
Cadastro, autenticação e consulta pública são acessíveis sem sessão prévia. Prestadores em análise podem acessar seu cadastro e acompanhar ou complementar a validação, mas não operar serviços.

**Dados envolvidos:**
Identificador da conta, nome, documento de identificação, contato verificado, credencial protegida, perfil e situação da conta.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RF-008, RF-009, RF-010, RF-011, RF-012, RF-013, RF-014, RF-015, RF-016, RF-017, RF-018, RF-019, RNF-007, RNF-008

**Observações:**
Cadastro e autenticação são especificados em RF-011 e RF-012. A aprovação do perfil do prestador é distinta da ativação da conta.

---


## RN-002 — Disponibilidade obrigatória para oferta de serviço

**Título:**
Prestadores devem declarar disponibilidade antes de receber solicitações.

**Descrição:**
Cuidadores, transportadores e motoristas de entrega somente recebem solicitações de serviço quando estiverem com disponibilidade declarada e ativa no app.

**Origem:**
Mapa de usuários.

**Stakeholders envolvidos:**
Cuidador, transportador, motorista de entrega, dono de pet.

**Condição:**
Na busca, no envio e no aceite de solicitações e na manutenção da disponibilidade.

**Regra:**
Somente prestadores ativos, aprovados, com tipo de serviço, cobertura e disponibilidade compatíveis com todo o intervalo solicitado e sem conflito (RN-003) podem ser ofertados ou receber novas solicitações. A elegibilidade deve ser revalidada no aceite.

**Exceções:**
Nenhuma.

**Dados envolvidos:**
Agenda, início e término previstos, região, tipos de serviço, situação do perfil e reservas.

**Prioridade:**
Alta

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-005, RF-006, RF-007, RF-008, RF-010

**Observações:**
Motorista Parceiro é o perfil único que pode atuar em transporte de pets, transporte de cuidadores e entrega, conforme serviços habilitados.

---


## RN-003 — Conflito de horários por prestador

**Título:**
Um prestador não pode aceitar dois serviços com horários conflitantes.

**Descrição:**
Cuidadores, transportadores e motoristas de entrega não podem ter dois compromissos aceitos que se sobreponham em data e horário.

**Origem:**
Necessidade operacional para evitar falhas na prestação do serviço.

**Stakeholders envolvidos:**
Cuidador, transportador, motorista de entrega, dono de pet, clínica parceira.

**Condição:**
Na busca, no aceite, na reserva e na alteração da disponibilidade.

**Regra:**
- Um prestador não pode possuir compromissos com intervalos sobrepostos, incluindo reservas temporárias aguardando deslocamento ou pagamento, e reservas confirmadas de serviços agendados ou em execução.
- O aceite válido cria a reserva temporária na mesma operação que verifica o conflito. A confirmação do pagamento converte a reserva em definitiva; cancelamento ou expiração libera os recursos conforme RN-012.
- Períodos reservados não podem ser removidos nem alterados de modo a invalidar compromissos ativos.

**Exceções:**
Nenhuma.

**Dados envolvidos:**
Identificador do prestador, início e término previstos, situação e validade da reserva, solicitação associada.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-005, RF-006, RF-007, RF-008, RF-010, RF-018, RNF-006

**Observações:**
Intervalos são tratados como [início, término): dois intervalos que apenas se tocam não conflitam. O término deve ser posterior ao início. As especializações de um mesmo motorista compartilham a agenda.

---


## RN-004 — Agenda das clínicas veterinárias parceiras

**Título:**
Clínicas parceiras controlam sua própria agenda de atendimentos.

**Descrição:**
Cada clínica veterinária parceira define os tipos de atendimento oferecidos, duração e horários disponíveis, que ficam visíveis para agendamento pelos donos de pet.

**Origem:**
Mapa de usuários

**Stakeholders envolvidos:**
Clínica veterinária, dono de pet.

**Condição:**
Na gestão da agenda, na busca e na confirmação de atendimentos.

**Regra:**
Somente horários liberados por clínica ativa e aprovada podem ser reservados. A primeira versão admite um atendimento por intervalo na agenda de cada clínica, considerando a duração do atendimento. Reservas temporárias e definitivas impedem outras reservas sobrepostas.

**Exceções:**
Bloqueio emergencial exige cancelamento dos atendimentos afetados antes do bloqueio, notificação e estorno quando aplicável (RN-012).

**Dados envolvidos:**
Agenda da clínica, tipos de atendimento, duração, preço, intervalos, reservas e modalidades de pagamento.

**Prioridade:**
Alta

**Status:**
Aprovado

**Requisitos relacionados:**
RF-003, RF-015, RF-018, RNF-006

**Observações:**
A gestão da agenda é formalizada no RF-015; capacidade simultânea maior que um fica fora do escopo inicial.

---


## RN-005 — Catálogo de produtos do petshop parceiro

**Título:**
Petshop parceiro controla seu próprio catálogo de produtos

**Descrição:**
Cada petshop parceiro é responsável por cadastrar, atualizar preço e manter o estoque dos produtos exibidos em sua estante virtual dentro do app.

**Origem:**
Mapa de usuários

**Stakeholders envolvidos:**
Petshop, dono de pet.

**Condição:**
Na gestão do catálogo, seleção, reserva, confirmação ou cancelamento de pedidos.

**Regra:**
- Cada pedido contém produtos de um único petshop aprovado. Só podem ser comprados produtos ativos com quantidade disponível suficiente e preço válido.
- Antes de liberar o pagamento, as quantidades são reservadas temporariamente. Estoque disponível = estoque físico registrado menos quantidades reservadas. A baixa definitiva ocorre após pagamento aprovado, uma única vez.
- Cancelamento ou expiração libera a reserva; o estoque não pode ficar negativo. Ajustes do catálogo não podem invalidar reservas existentes nem modificar o histórico dos pedidos.

**Exceções:**
Venda sob encomenda e venda sem estoque estão fora do escopo inicial.

**Dados envolvidos:**
Produto, petshop, preço, estoque físico, quantidade reservada, itens e preços registrados no pedido.

**Prioridade:**
Alta

**Status:**
Aprovado

**Requisitos relacionados:**
RF-002, RF-004, RF-008, RF-016, RF-018, RNF-006

**Observações:**
A remoção retira o produto de novas compras sem apagar o histórico. O preço acordado segue RN-013.

---


## RN-006 — Validação documental de prestadores de serviço

**Título:**
Prestadores de serviço precisam de documentação aprovada antes de operar.

**Descrição:**
Clínicas, petshops, cuidadores, transportadores e motoristas de entrega somente podem oferecer serviços após a aprovação de documentos exigidos por perfil.

**Origem:**
Necessidade de segurança e conformidade da plataforma.

**Stakeholders envolvidos:**
Clínica, petshop, cuidador, transportador, motorista de entrega, equipe de validação da plataforma.

**Condição:**
No cadastro, revisão documental e autorização de operação do perfil.

**Regra:**
O perfil de prestador permanece Em análise enquanto houver documentos obrigatórios pendentes. A aprovação exige todos os documentos obrigatórios válidos; rejeição exige motivo e mantém a oferta bloqueada até regularização. Somente a equipe autorizada pode decidir. O perfil deve estar aprovado e ativo para ofertar ou aceitar serviços.

**Exceções:**
Nenhuma.

**Dados envolvidos:**
Perfil, documentos, tipos obrigatórios, validade quando aplicável, decisão, motivo, responsável e data da análise.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RF-008, RF-010, RF-011, RF-012, RF-014, RF-015, RNF-007

**Observações:**
A lista de documentos obrigatórios é configurada por perfil; para motorista inclui documentação do condutor e do veículo. A validação é especificada em RF-014. Perfis pendentes podem consultar e corrigir sua documentação.

---


## RN-007 — Pagamento antecipado do serviço

**Título:**
Pagamento deve ser confirmado antes da execução do serviço.

**Descrição:**
Serviços e pedidos exigem pagamento antecipado, ressalvada a modalidade presencial de clínicas.

**Origem:**
Modelo de negócio da plataforma.

**Stakeholders envolvidos:**
Dono de pet, clínica, petshop, cuidador, transportador, motorista de entrega.

**Condição:**
Aplicada no momento da confirmação de qualquer agendamento ou pedido.

**Regra:**
O pagamento online é liberado somente quando todos os aceites e reservas exigidos estiverem válidos, o deslocamento estiver garantido quando aplicável e o valor total estiver disponível para confirmação (RN-013). Apenas pagamento confirmado pelo sistema de pagamento dentro do prazo permite agendar. Transporte vinculado ao cuidado integra uma única cobrança ao dono de pet, sem cobrança separada ao cuidador.

**Exceções:**
Clínica que oferece pagamento presencial pode confirmar o agendamento sem cobrança online, registrando a modalidade e a obrigação de pagamento no estabelecimento. O pagamento presencial é registrado pela clínica antes da conclusão.

**Dados envolvidos:**
Valor total, modalidade, identificador da transação, situação financeira, prazo e solicitação associada.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-006, RF-008, RF-010, RF-015, RF-016, RF-017, RF-018, RF-019, RNF-009, RNF-002

**Observações:**
Estado da solicitação e estado financeiro são distintos. Falhas, aprovações tardias e estornos seguem RN-009 e RN-012.

---


## RN-008 — Avaliação do serviço

**Título:**
Usuários devem poder avaliar uns aos outros

**Descrição:**
Ao final de cada serviço executado, os usuários que interagiram entre si em um serviço podem avaliar uns aos outros.

**Origem:**
Necessidade de garantir qualidade e confiança da plataforma.

**Stakeholders envolvidos:**
Dono de pet, clínica, petshop, cuidador, transportador, motorista de entrega.

**Condição:**
Após confirmação da execução do serviço (RF-017).

**Regra:**
A avaliação é facultativa e restrita aos participantes de um serviço concluído. Cada avaliador pode avaliar cada outro participante uma única vez por serviço, sem autoavaliação, com nota inteira de 1 a 5 e comentário opcional, em até 7 dias da conclusão (RN-009). A reputação é a média das notas válidas recebidas.

**Exceções:**
Serviços cancelados, recusados, expirados ou não concluídos não geram avaliações.

**Dados envolvidos:**
Serviço, avaliador, destinatário, nota, comentário, data de conclusão e envio, reputação.

**Prioridade:**
Média

**Status:**
Aprovado

**Requisitos relacionados:**
RF-009, RF-017, RF-019

**Observações:**
O fim do horário previsto não comprova execução. A conclusão exige confirmação do prestador responsável; a avaliação é uma operação independente.

---


## RN-009 — Estados e prazos da solicitação de serviço

**Título:**
Solicitações de serviço seguem um fluxo de estados com prazos definidos.

**Descrição:**
Solicitações e pedidos seguem estados definidos, com prazos e liberação de recursos quando encerrados sem execução.

**Origem:**
Decisão de projeto: contratação com aceite do prestador e pagamento somente após o aceite.

**Stakeholders envolvidos:**
Dono de pet, cuidador, transportador, motorista de entrega, clínica parceira.

**Condição:**
Aplicada a toda solicitação de transporte, entrega ou cuidado (RF-001, RF-002, RF-006, RF-010) e, no que couber, aos agendamentos em clínica (RF-003).

**Regra:**
- Aguardando aceite → Aguardando pagamento → Agendado → Concluído (com início efetivo registrado durante a execução). Todo cuidado aceito passa por Aguardando deslocamento antes do pagamento. Os estados terminais são Concluído, Recusado, Expirado e Cancelado; não podem ser reabertos.
- Aceite: até 2 horas contadas do envio ao prestador, limitado ao início previsto do serviço. Sem resposta até o limite, a solicitação expira; a recusa encerra a tentativa como Recusado. Nova escolha cria nova solicitação/tentativa identificável, sem reabrir a anterior.
- Deslocamento do cuidador: até 30 minutos contados do aceite do cuidador, limitado ao início previsto do cuidado. A busca, as tentativas de aceite do motorista e a garantia de chegada devem caber nesse prazo. Após escolher transporte, também se aplica o limite do início previsto desse transporte.
- Pagamento online: até 30 minutos contados da liberação para pagamento, limitado ao início previsto do primeiro serviço vinculado (ou do serviço único). Na clínica, o prazo começa com a reserva do horário. Na compra, começa após aceite do entregador e reserva do estoque.
- A recusa de pagamento permite nova tentativa dentro do mesmo prazo, sem reiniciar a contagem. Sem aprovação válida antes do limite, a solicitação expira e todas as reservas não executadas são liberadas.
- Os prazos são verificados pelo sistema mesmo sem interação do usuário. Respostas recebidas no instante do limite ou depois dele não reativam a solicitação. Aprovação financeira tardia deve ser estornada conforme RN-012.
- O aceite reserva temporariamente o prestador (RN-003); a aprovação válida confirma as reservas. A conclusão depende de execução registrada (RF-017), não do relógio.
- Avaliação: até 7 dias após o registro da conclusão; após o limite, novas avaliações são rejeitadas.
- Se uma condição necessária à contratação falhar definitivamente antes da cobrança (por exemplo, estoque não reservável), registrar Cancelado, informar o motivo e liberar recursos; se o prazo se encerrar, registrar Expirado. O serviço Agendado só pode iniciar se a contratação continua válida e os requisitos de execução estão atendidos.

**Exceções:**
- Clínica não exige aceite: inicia em Aguardando pagamento após reserva ou diretamente em Agendado se pagamento presencial for escolhido e permitido.
- O transporte vinculado ao cuidado aceito pelo motorista aguarda a cobrança única do cuidado, compartilhando seu prazo de pagamento. Não há pagamento independente.
- Na compra, Agendado significa pedido confirmado para entrega; Concluído exige entrega registrada.

**Dados envolvidos:**
Identificador, estado, início e término previstos, datas das transições, prazos calculados, reservas, vínculo entre solicitações e situação financeira.

**Prioridade:**
Alta

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-006, RF-008, RF-009, RF-010, RF-016, RF-017, RF-018, RF-019, RNF-006, RNF-009

**Observações:**
Prazos iniciais configuráveis de 2 horas, 30 minutos e 7 dias; mudanças de configuração não alteram prazos já iniciados. O cancelamento segue RN-012. Estado financeiro é independente do estado da solicitação.

---


## RN-010 — Deslocamento do cuidador em atendimento distante

**Título:**
Cuidado em local distante exige deslocamento garantido.

**Descrição:**
Quando o local do atendimento estiver a uma distância da residência do cuidador superior ao limite definido pela plataforma, o cuidado só pode ser confirmado se o deslocamento do cuidador estiver garantido.

**Origem:**
Mapa de usuários (cuidadores adquirem transporte para locais distantes de sua residência).

**Stakeholders envolvidos:**
Cuidador, dono de pet, transportador, motorista parceiro.

**Condição:**
Aplicada após o aceite do cuidado pelo cuidador.

**Regra:**
- Após o aceite do cuidador, o cuidado fica Aguardando deslocamento e seu horário fica reservado enquanto se verifica a necessidade de transporte.
- Se a distância estimada por rota entre residência e atendimento superar 5 km, exige-se transporte próprio declarado ou contratação pelo aplicativo. Até 5 km, contratação não é exigida.
- Quando contratado, o transporte deve ter aceite válido do motorista e reserva temporária em intervalo próprio, com chegada prevista até o início do cuidado. O motorista não é reservado pelo período integral do cuidado.
- O cuidado só passa a Aguardando pagamento quando o deslocamento estiver garantido e o valor total, incluindo transporte quando contratado, estiver disponível ao dono de pet. A cobrança única exige sua confirmação (RN-013).
- Pagamento aprovado confirma as duas reservas; falha definitiva, cancelamento ou expiração antes da execução liberam as reservas vinculadas, segundo RN-012.

**Exceções:**
Transporte próprio declarado dispensa contratação e cobrança de transporte pelo app.

**Dados envolvidos:**
Origem, destino, distância estimada por rota, limite, intervalos do cuidado e do transporte, horário de chegada, motorista, reservas e valores.

**Prioridade:**
Alta

**Status:**
Aprovado

**Requisitos relacionados:**
RF-006, RF-008, RF-010, RF-016, RF-017, RF-018

**Observações:**
Limite inicial configurável de 5 km; prazo de garantia do deslocamento definido na RN-009. Se não for possível calcular a rota ou garantir a chegada no prazo, não liberar pagamento; permitir correção ou encerrar sem cobrança.

---


## RN-011 — Vínculo entre pet e responsável

**Título:**
Vínculo entre pet e responsável

**Descrição:**
Cada pet possui um responsável cadastrado na plataforma.

**Origem:**
Pré-condições de RF-001, RF-003 e RF-010; proteção dos dados do animal.

**Stakeholders envolvidos:**
Dono de pet, prestadores parceiros.

**Condição:**
No cadastro, alteração, consulta e seleção de um pet para contratação.

**Regra:**
Cada pet deve pertencer a um único dono de pet ativo no escopo inicial. Somente esse responsável pode alterar seus dados e solicitar serviços em seu nome. Prestadores envolvidos podem consultar apenas as informações necessárias ao serviço autorizado.

**Exceções:**
Acesso restrito de prestador participante, conforme RNF-007; sem alteração de cadastro.

**Dados envolvidos:**
Identificador do pet, identificador do responsável, nome, espécie, porte e informações relevantes ao atendimento.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-003, RF-010, RF-013, RF-019, RNF-007

**Observações:**
Desativação de cadastro preserva histórico e não pode invalidar serviços ativos. Compartilhamento de responsabilidade entre contas fica fora do escopo inicial.

---


## RN-012 — Cancelamento de serviços e estorno

**Título:**
Cancelamento de serviços e estorno

**Descrição:**
Encerramento sem execução e tratamento dos recursos e valores envolvidos.

**Origem:**
Fluxos alternativos dos casos de uso existentes e necessidade de evitar cobranças indevidas.

**Stakeholders envolvidos:**
Dono de pet, prestadores, clínica, petshop, sistema de pagamento.

**Condição:**
Quando há desistência, cancelamento autorizado, falha definitiva ou expiração.

**Regra:**
O cliente pode cancelar sem multa antes do início da execução de qualquer serviço vinculado; prestadores podem cancelar por impossibilidade de atendimento antes da execução, com motivo e notificação. Solicitações expiradas ou canceladas não podem ser executadas. Liberar reservas não executadas, cancelar dependências ainda não executadas e devolver integralmente pagamentos online de serviços não iniciados, inclusive aprovação tardia. Para estoque já baixado, recompor apenas itens cuja entrega não começou e que permanecem disponíveis. O estorno fica pendente até confirmação do gateway; falha exige nova tentativa controlada ou tratamento pela equipe autorizada, sem duplicidade.

**Exceções:**
Após início da execução, não há cancelamento automático pelo usuário; ocorrências são encaminhadas à equipe autorizada para análise individual, preservando direitos aplicáveis. Em cuidado vinculado, se o transporte já ocorreu, o caso não admite estorno automático integral e exige análise.

**Dados envolvidos:**
Solicitação, estado, motivo, participante, início efetivo, reservas, itens, pagamento e identificador/status do estorno.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-006, RF-008, RF-010, RF-015, RF-016, RF-017, RF-018, RF-019, RNF-009

**Observações:**
Política inicial sem multas antes da execução. Casos excepcionais são tratados administrativamente; não se presume que um pagamento presencial foi processado pelo gateway. Para fins de cancelamento, o início da execução é o início efetivo registrado (RF-017). A ausência de confirmação de início não autoriza conclusão automática.

---


## RN-013 — Confirmação do valor da contratação

**Título:**
Confirmação do valor da contratação

**Descrição:**
O cliente conhece e aceita o valor total antes da cobrança ou confirmação presencial.

**Origem:**
RF-002, RF-006, RF-010 e necessidade de transparência na contratação.

**Stakeholders envolvidos:**
Dono de pet, cuidador, motorista, clínica, petshop.

**Condição:**
Na apresentação e confirmação dos valores e antes da cobrança.

**Regra:**
O valor total deve discriminar produtos ou serviços, entrega e deslocamento quando aplicáveis. A cobrança deve corresponder ao total expressamente aceito pelo cliente. Qualquer alteração antes da cobrança exige nova confirmação dentro do prazo vigente; após a confirmação da contratação, o valor registrado não pode ser alterado unilateralmente. Na versão inicial, o preço de transporte/entrega é uma tarifa fixa por tipo de serviço definida pelo motorista, o cuidado é calculado pela tarifa horária do cuidador multiplicada pela duração em minutos dividida por 60, e o atendimento clínico tem preço fixo por tipo. O total de produtos é a soma de quantidade × preço unitário, acrescida da tarifa de entrega. O custo do transporte contratado do cuidador é somado ao cuidado; não há tarifa de deslocamento pelo app quando próprio. Arredondar cada componente monetário para centavos antes da soma.

**Exceções:**
Pagamento presencial em clínica exige confirmação do valor, mesmo sem cobrança online.

**Dados envolvidos:**
Itens, quantidades, preços unitários, custos de transporte/entrega, valor total, moeda e registro da confirmação.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RF-010, RF-015, RF-016, RF-019, RNF-009

**Observações:**
Valores em reais, com duas casas decimais. Alterações de preço no catálogo não mudam valores já aceitos em reservas válidas ou pedidos confirmados.

---


# Requisitos Funcionais

| ID | Nome | Prioridade | Status |
|---|---|---|---|
| RF-001 | Solicitar transporte de pet para o veterinário | Crítica | Aprovado |
| RF-002 | Comprar e receber produtos pet | Alta | Aprovado |
| RF-003 | Agendar atendimento em clínica veterinária parceira | Alta | Aprovado |
| RF-004 | Gerenciar estante virtual de produtos | Alta | Aprovado |
| RF-005 | Cadastrar disponibilidade de cuidador | Alta | Aprovado |
| RF-006 | Contratar transporte vinculado a atendimento de cuidador | Alta | Aprovado |
| RF-007 | Cadastrar disponibilidade de transportador/motorista | Alta | Aprovado |
| RF-008 | Aceitar/recusar solicitação de serviço | Crítica | Aprovado |
| RF-009 | Avaliar serviço prestado | Média | Aprovado |
| RF-010 | Solicitar cuidado para o pet | Alta | Aprovado |
| RF-011 | Cadastrar usuários da plataforma | Crítica | Aprovado |
| RF-012 | Autenticar usuários | Crítica | Aprovado |
| RF-013 | Gerenciar cadastro de pets | Crítica | Aprovado |
| RF-014 | Validar documentação de prestadores | Crítica | Aprovado |
| RF-015 | Gerenciar agenda da clínica veterinária | Alta | Aprovado |
| RF-016 | Processar pagamentos | Crítica | Aprovado |
| RF-017 | Registrar conclusão do serviço | Alta | Aprovado |
| RF-018 | Cancelar solicitações e tratar estornos | Crítica | Aprovado |
| RF-019 | Consultar solicitações e histórico de serviços | Alta | Aprovado |


## RF-001 — Solicitar transporte de pet para o veterinário

**Título:**
Solicitação de transporte de pet.

**Descrição:**
O sistema deve permitir que o dono de pet solicite transporte de um animal sob sua responsabilidade até uma clínica veterinária, informando origem, destino e intervalo previsto.

**Objetivo:**
Resolver a falta de disponibilidade do dono de pet para locomoção até o veterinário.

**Stakeholders:**
Dono de pet, transportador parceiro.

**Ator principal:**
Dono de pet.

**Pré-condições:**
- Dono de pet autenticado e ativo (RN-001).
- Pet ativo vinculado ao responsável (RN-011).

**Entradas:**
Pet, origem, destino, data e horário de início e término previsto, transportador escolhido e confirmação do valor.

**Processamento esperado:**
Buscar motoristas elegíveis (RN-002/RN-003), apresentar estimativas, registrar solicitação Aguardando aceite e enviá-la ao escolhido (RF-008). Após aceite e reserva temporária, apresentar valor total e liberar pagamento (RF-016). Confirmar reserva apenas com aprovação válida; notificar os participantes.

**Saídas/Resultados:**
Lista de transportadores disponíveis com valor estimado do serviço; serviço agendado após aceite do transportador e pagamento aprovado.

**Pós-condições:**
Solicitação persistida com estado e prazo; no aceite, horário reservado temporariamente. Após pagamento aprovado, Agendado com reserva definitiva.

**Fluxos alternativos/exceções:**
- Sem opções: permitir nova busca ou desistência.
- Recusa, conflito ou expiração do aceite: notificar e permitir outra solicitação.
- Pagamento recusado: nova tentativa dentro do prazo; expiração libera a reserva.
- Cancelamento conforme RF-018.
- Pet não vinculado ou intervalo inválido: rejeitar.

**Regras de negócio relacionadas:**
RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Exibir apenas motoristas elegíveis para todo o intervalo e rota.
- Impedir solicitação em nome de pet de outro usuário.
- Reservar no aceite, não na primeira busca; impedir conflito.
- Exibir estimativa e confirmar total antes de cobrar.
- Agendar somente após aprovação válida; liberar reserva ao cancelar ou expirar.

**Casos de uso relacionados:**
UC-B01, UC-B08; UC-B03 quando acionado a partir de agendamento em clínica.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-002 — Comprar e receber produtos pet

**Título:**
Compra e entrega de produtos pet.

**Descrição:**
O sistema deve permitir que o dono de pet compre produtos disponíveis na estante virtual de um petshop parceiro e solicite a entrega em seu endereço.

**Objetivo:**
Permitir a compra de acessórios, brinquedos e alimentação sem necessidade de deslocamento do cliente.

**Stakeholders:**
Dono de pet, petshop, motorista de entrega.

**Ator principal:**
Dono de pet.

**Pré-condições:**
- Dono de pet autenticado e ativo.
- Petshop aprovado e ativo.

**Entradas:**
Produtos de um petshop, quantidades, endereço, intervalo previsto de entrega, valor confirmado e forma de pagamento.

**Processamento esperado:**
Validar itens, quantidades e disponibilidade do petshop; buscar entregador elegível e enviar solicitação (RF-008). Após aceite, reservar horário do entregador e quantidades de estoque antes de liberar o pagamento. Apresentar valor total; processar via RF-016. Com aprovação válida, baixar estoque uma única vez, confirmar pedido e notificar cliente, petshop e entregador.

**Saídas/Resultados:**
Pedido confirmado, motorista designado, previsão de entrega informada.

**Pós-condições:**
Pedido Agendado (confirmado para entrega), estoque baixado, entregador reservado; histórico e valores preservados. Após confirmação de entrega, Concluído (RF-017).

**Fluxos alternativos/exceções:**
- Sem entregador ou recusa: permitir nova tentativa, sem cobrança.
- Estoque insuficiente antes da reserva: encerrar tentativa como Cancelado, não liberar pagamento e liberar entregador.
- Falha de pagamento: repetir dentro do prazo; expiração libera estoque e horário.
- Falha excepcional após cobrança: não confirmar pedido inconsistente; tratar estorno pelo RF-018.
- Cancelamento conforme RN-012.

**Regras de negócio relacionadas:**
RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-012, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Não comprar sem estoque suficiente ou misturar petshops.
- Reservar estoque e horário antes de cobrar.
- Não permitir estoque negativo, inclusive com compras simultâneas.
- Baixar estoque uma vez após aprovação válida; liberar reservas em cancelamento/expiração.
- Exibir total com entrega e notificar participantes.

**Casos de uso relacionados:**
UC-B02, UC-B08

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-003 — Agendar atendimento em clínica veterinária parceira

**Título:**
Agendamento de consulta, tosa ou atendimento.

**Descrição:**
O sistema deve permitir que o dono de pet visualize horários disponíveis de uma clínica parceira e agende um atendimento.

**Objetivo:**
Viabilizar a venda de serviços das clínicas parceiras através do app.

**Stakeholders:**
Dono de pet, clínica veterinária.

**Ator principal:**
Dono de pet.

**Pré-condições:**
- Dono de pet autenticado e ativo; pet vinculado ao responsável.
- Clínica aprovada, ativa, com agenda configurada.

**Entradas:**
Clínica, tipo de atendimento, pet, início desejado, modalidade e confirmação do valor.

**Processamento esperado:**
Calcular término conforme duração cadastrada; verificar e reservar intervalo sem sobreposição (RN-004). Para pagamento online, liberar cobrança após apresentar total (RF-016); confirmar após aprovação válida. Se presencial permitido e escolhido, confirmar sem cobrança online, registrando obrigação presencial. Notificar cliente e clínica; oferecer transporte opcional independente (RF-001).

**Saídas/Resultados:**
Agendamento confirmado e refletido na agenda da clínica.

**Pós-condições:**
Agendado com horário definitivamente reservado e situação financeira correspondente à modalidade.

**Fluxos alternativos/exceções:**
- Horário indisponível: oferecer opções.
- Pagamento recusado: repetir até o prazo; expiração libera reserva.
- Pagamento presencial: não acionar gateway.
- Cancelamento ou bloqueio emergencial: RF-018 e notificação; estorno quando aplicável.

**Regras de negócio relacionadas:**
RN-001, RN-004, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Impedir sobreposição de reservas temporárias ou definitivas na agenda da clínica.
- Validar vínculo do pet e aprovação da clínica.
- Confirmar online apenas com aprovação válida; presencial apenas quando habilitado.
- Notificar participantes e liberar horário em expiração ou cancelamento.
- Oferecer transporte sem condicionar a confirmação da clínica.

**Casos de uso relacionados:**
UC-B03; UC-B01 quando o cliente contrata transporte opcional.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-004 — Gerenciar estante virtual de produtos

**Título:**
Gestão do catálogo de produtos do petshop.

**Descrição:**
O sistema deve permitir que o petshop parceiro cadastre, edite, remova e controle o estoque dos produtos exibidos em sua estante virtual.

**Objetivo:**
Viabilizar a venda dos produtos do petshop no meio virtual.

**Stakeholders:**
Petshop.

**Ator principal:**
Petshop parceiro.

**Pré-condições:**
Petshop autenticado, aprovado e ativo (RN-001/RN-006).

**Entradas:**
Nome do produto, categoria, descrição, preço, quantidade em estoque, imagens.

**Processamento esperado:**
Validar dados, preço positivo e estoque inteiro não negativo. Atualizar somente catálogo do petshop autenticado, sem reduzir estoque abaixo das reservas ativas. Remover da vitrine por desativação, preservando histórico e compromissos existentes.

**Saídas/Resultados:**
Produto disponível na estante virtual do petshop.

**Pós-condições:**
Catálogo do petshop atualizado.

**Fluxos alternativos/exceções:**
- Dados inválidos: rejeitar.
- Estoque disponível zerado: ocultar da compra.
- Alteração que invalida reserva: rejeitar.
- Remoção: desativar para novas compras.

**Regras de negócio relacionadas:**
RN-001, RN-005, RN-006, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Impedir publicação sem dados obrigatórios, preço válido ou estoque informado.
- Impedir estoque negativo ou inferior às quantidades reservadas.
- Impedir alteração de catálogo de outro petshop.
- Refletir alterações na vitrine; ocultar produtos sem estoque disponível e desativados.
- Preservar itens, quantidades e preços históricos.

**Casos de uso relacionados:**
UC-B04

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-005 — Cadastrar disponibilidade de cuidador

**Título:**
Cadastro de disponibilidade do cuidador parceiro.

**Descrição:**
O sistema deve permitir que o cuidador parceiro informe dias, horários, locais de atendimento e observações sobre os cuidados que presta.

**Objetivo:**
Permitir que o cuidador se ofereça como prestador de serviço pelo app.

**Stakeholders:**
Cuidador.

**Ator principal:**
Cuidador parceiro.

**Pré-condições:**
Cuidador autenticado, ativo e com perfil aprovado (RN-001/RN-006).

**Entradas:**
Datas/dias, horários de início e término, região de cobertura, tipos de serviço e observações quando aplicáveis, tarifa horária positiva por tipo de cuidado.

**Processamento esperado:**
Validar intervalos (início anterior ao término), tipos habilitados e cobertura. Registrar disponibilidade na agenda do próprio prestador e utilizá-la na busca. Rejeitar mudanças que invalidem reservas temporárias ou definitivas. Validar e registrar tarifa horária positiva por tipo de cuidado para cálculo conforme RN-013, preservando preços já aceitos.

**Saídas/Resultados:**
Agenda de disponibilidade do cuidador atualizada e visível para clientes na busca.

**Pós-condições:**
Cuidador passa a ser elegível para solicitações compatíveis.

**Fluxos alternativos/exceções:**
- Alteração ou remoção de período livre: atualizar agenda.
- Intervalo inválido ou tentativa de modificar agenda de outro usuário: rejeitar.
- Alteração que compromete reserva temporária ou serviço agendado: rejeitar e informar.

**Regras de negócio relacionadas:**
RN-001, RN-002, RN-003, RN-006, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Não listar prestador fora da cobertura, disponibilidade ou tipo de serviço.
- Permitir edição e remoção de períodos livres.
- Impedir alteração que invalide qualquer reserva ativa.
- Rejeitar término igual ou anterior ao início e alteração por usuário não autorizado.
- Rejeitar tarifa ausente ou não positiva; preservar o valor de contratações já aceitas.

**Casos de uso relacionados:**
UC-B05

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-006 — Contratar transporte vinculado a atendimento de cuidador

**Título:**
Contratação de transporte para cuidador em atendimento externo.

**Descrição:**
O sistema deve permitir que, após aceitar um atendimento de cuidado em local distante de sua residência, o cuidador contrate um transportador ou motorista parceiro para o deslocamento no horário do serviço.

**Objetivo:**
Viabilizar o deslocamento do cuidador até locais de atendimento distantes.

**Stakeholders:**
Cuidador, transportador/motorista parceiro, dono de pet.

**Ator principal:**
Cuidador parceiro.

**Pré-condições:**
- Cuidador autenticado, aprovado e ativo.
- Cuidado aceito, Aguardando deslocamento, com reserva temporária e prazo vigente (RF-010).

**Entradas:**
Cuidado associado, origem, destino, distância por rota, intervalo previsto do transporte, horário de chegada e opção escolhida.

**Processamento esperado:**
Verificar distância e transporte próprio. Quando exigida contratação, buscar motorista elegível, garantindo chegada prevista até início do cuidado. Enviar solicitação de transporte vinculada para aceite (RF-008). Após aceite, reservar motorista pelo intervalo do transporte, vincular os valores e liberar pagamento único do cuidado ao dono de pet (RF-016).

**Saídas/Resultados:**
Deslocamento garantido, com reserva do motorista quando contratado e total do cuidado disponível.

**Pós-condições:**
Cuidado Aguardando pagamento e, se contratado, transporte vinculado Aguardando pagamento com reservas temporárias e prazo compartilhado. Aprovação válida confirma ambos.

**Fluxos alternativos/exceções:**
- Distância até 5 km ou transporte próprio: liberar cuidado sem cobrança de transporte.
- Falha no cálculo, sem motorista ou recusa: permitir nova tentativa dentro do prazo.
- Deslocamento não garantido no prazo: expirar cuidado e liberar reservas.
- Cancelamento conforme RN-012.

**Regras de negócio relacionadas:**
RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-012, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Aplicar limite de 5 km por rota; não liberar em caso de cálculo indisponível.
- Impedir transporte com chegada prevista após início do cuidado.
- Reservar motorista apenas no intervalo de deslocamento.
- Não cobrar cuidador separadamente; apresentar total ao dono de pet.
- Liberar reservas vinculadas em expiração ou cancelamento antes da execução.

**Casos de uso relacionados:**
UC-B06, UC-B08, UC-B10 (condicional).

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-007 — Cadastrar disponibilidade de transportador/motorista

**Título:**
Cadastro de disponibilidade de transportadores e motoristas parceiros.

**Descrição:**
O sistema deve permitir que transportadores parceiros e motoristas parceiros informem horários, datas e região de cobertura em que estão disponíveis para atender solicitações.

**Objetivo:**
Permitir que motoristas com espaço no veículo se ofereçam como prestadores de transporte ou entrega.

**Stakeholders:**
Transportador, motorista de entrega.

**Ator principal:**
Transportador/motorista parceiro.

**Pré-condições:**
Motorista autenticado, ativo e com perfil aprovado (RN-001/RN-006). Documentação do condutor e veículo validados.

**Entradas:**
Datas/dias, horários de início e término, região de cobertura, tipos de serviço e observações quando aplicáveis, tarifa fixa positiva por tipo de serviço.

**Processamento esperado:**
Validar intervalos (início anterior ao término), tipos habilitados e cobertura. Registrar disponibilidade na agenda do próprio prestador e utilizá-la na busca. Rejeitar mudanças que invalidem reservas temporárias ou definitivas. Validar e registrar tarifa fixa positiva por tipo de serviço para cálculo conforme RN-013, preservando preços já aceitos.

**Saídas/Resultados:**
Prestador elegível para receber solicitações compatíveis com sua disponibilidade e cobertura.

**Pós-condições:**
Prestador elegível para receber solicitações compatíveis com sua disponibilidade e cobertura.

**Fluxos alternativos/exceções:**
- Alteração ou remoção de período livre: atualizar agenda.
- Intervalo inválido ou tentativa de modificar agenda de outro usuário: rejeitar.
- Alteração que compromete reserva temporária ou serviço agendado: rejeitar e informar.

**Regras de negócio relacionadas:**
RN-001, RN-002, RN-003, RN-006, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Não listar prestador fora da cobertura, disponibilidade ou tipo de serviço.
- Permitir edição e remoção de períodos livres.
- Impedir alteração que invalide qualquer reserva ativa.
- Rejeitar término igual ou anterior ao início e alteração por usuário não autorizado.
- Rejeitar tarifa ausente ou não positiva; preservar o valor de contratações já aceitas.

**Casos de uso relacionados:**
UC-B07

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-008 — Aceitar/recusar solicitação de serviço

**Título:**
Aceite de solicitação por prestador.

**Descrição:**
O sistema deve permitir que o cuidador ou motorista destinatário aceite ou recuse solicitação válida, reservando o período no aceite e encaminhando à próxima etapa aplicável.

**Objetivo:**
Formalizar o compromisso entre cliente e prestador para execução do serviço.

**Stakeholders:**
Dono de pet, cuidador, motorista parceiro.

**Ator principal:**
Prestador de serviço (cuidador ou motorista parceiro).

**Pré-condições:**
Prestador autenticado, aprovado e ativo; solicitação destinada a ele, Aguardando aceite, dentro do prazo.

**Entradas:**
Identificador da solicitação e decisão de aceite ou recusa.

**Processamento esperado:**
Validar destinatário, estado, prazo e elegibilidade. No aceite, verificar conflito e criar reserva temporária em operação atômica. Para cuidado, encaminhar a Aguardando deslocamento; para entrega, reservar estoque junto à reserva do entregador, antes de liberar pagamento; se a reserva falhar, cancelar tentativa e liberar recursos; para transporte vinculado, atualizar cuidado sem cobrança separada; para transporte de pet, liberar pagamento após aceite. Na recusa, registrar estado Recusado e notificar solicitante.

**Saídas/Resultados:**
Solicitação aceita com reserva temporária e próxima etapa definida, ou recusada/expirada.

**Pós-condições:**
Aceite válido persistido com reserva e prazo correspondente; em recusa/expiração, nenhuma reserva ativa da tentativa encerrada.

**Fluxos alternativos/exceções:**
- Conflito, indisponibilidade, destinatário incorreto ou solicitação inválida: rejeitar aceite.
- Sem resposta até o limite: expirar automaticamente.
- Resposta repetida: não duplicar reserva ou transição.

**Regras de negócio relacionadas:**
RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-010, RN-012

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Somente destinatário autorizado pode decidir.
- Impedir aceite de solicitação vencida, cancelada ou conflitante.
- Criar uma única reserva no aceite mesmo sob concorrência.
- Não solicitar pagamento antes de cumprir todas as condições de RN-007/RN-010.
- Notificar aceite, recusa ou expiração.

**Casos de uso relacionados:**
UC-B08; utilizado nos fluxos UC-B01, UC-B02, UC-B06 e UC-B10.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-009 — Avaliar serviço prestado

**Título:**
Avaliação entre usuários após a conclusão do serviço.

**Descrição:**
O sistema deve permitir que os usuários se avaliem entre si ao final de cada serviço concluído.

**Objetivo:**
Manter a qualidade e a confiança na rede de prestadores parceiros.

**Stakeholders:**
Dono de pet, clínica, petshop, cuidador, transportador, motorista de entrega.

**Ator principal:**
Usuário participante do serviço (dono de pet ou prestador).

**Pré-condições:**
Usuário autenticado e ativo, participante de serviço concluído, dentro de 7 dias da conclusão e sem avaliação anterior ao mesmo destinatário.

**Entradas:**
Serviço, destinatário, nota inteira de 1 a 5, comentário opcional.

**Processamento esperado:**
Validar participação, conclusão, prazo, ausência de autoavaliação e duplicidade; registrar avaliação e recalcular média do destinatário.

**Saídas/Resultados:**
Reputação dos usuários atualizada.

**Pós-condições:**
Avaliação disponível no histórico.

**Fluxos alternativos/exceções:**
- Desistência: manter serviço concluído sem avaliação.
- Nota inválida, destinatário não participante, autoavaliação, prazo vencido ou duplicidade: rejeitar.

**Regras de negócio relacionadas:**
RN-001, RN-008, RN-009

**Prioridade:**
Média

**Status:**
Aprovado

**Critérios de aceite:**
- Aceitar somente avaliação de outro participante de serviço concluído.
- Aceitar apenas nota inteira entre 1 e 5; comentário opcional.
- Rejeitar duplicidade e avaliação fora do prazo.
- Atualizar reputação do destinatário após registro.

**Casos de uso relacionados:**
UC-B09

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-010 — Solicitar cuidado para o pet

**Título:**
Solicitação de cuidado por cuidador parceiro.

**Descrição:**
O sistema deve permitir que o dono de pet solicite o cuidado de seu animal, informando data ou período, local, informações do pet e observações, e escolha um cuidador parceiro com disponibilidade.

**Objetivo:**
Permitir que donos de pet com rotina lotada contratem cuidadores parceiros pelo app.

**Stakeholders:**
Dono de pet, cuidador, motorista parceiro (quando houver deslocamento).

**Ator principal:**
Dono de pet.

**Pré-condições:**
- Dono de pet autenticado e ativo.
- Pet ativo vinculado ao responsável.

**Entradas:**
Início e término do cuidado, local, tipo, pet, observações, cuidador escolhido e confirmação do valor total.

**Processamento esperado:**
Buscar cuidadores elegíveis, exibir estimativas e registrar solicitação Aguardando aceite. No aceite, reservar cuidador e verificar deslocamento em Aguardando deslocamento (RF-006/RN-010). Somente após garantia, apresentar total e liberar pagamento único ao dono de pet. Confirmar cuidado e transporte vinculado após aprovação válida, notificando os participantes.

**Saídas/Resultados:**
Cuidado agendado, com cuidador (e transporte, se houver) bloqueados no período.

**Pós-condições:**
Solicitação persistida; reservas temporárias durante deslocamento/pagamento; Agendado apenas após aprovação válida com reservas confirmadas.

**Fluxos alternativos/exceções:**
- Sem cuidador, recusa ou expiração do aceite: permitir nova escolha.
- Deslocamento não garantido no prazo: expirar sem cobrança.
- Cliente não aceita valor total: cancelar sem cobrança.
- Pagamento recusado: repetir no prazo; expiração libera cuidador e motorista.
- Cancelamento conforme RN-012.

**Regras de negócio relacionadas:**
RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-011, RN-012, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Listar apenas cuidadores elegíveis para período, região e tipo.
- Validar vínculo do pet.
- Bloquear temporariamente cuidador desde o aceite.
- Não liberar pagamento sem deslocamento garantido; exibir total incluindo transporte.
- Confirmar ambas as reservas após pagamento e liberar ambas em expiração/cancelamento antes da execução.

**Casos de uso relacionados:**
UC-B10, UC-B08, UC-B06

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-011 — Cadastrar usuários da plataforma

**Título:**
Cadastrar usuários da plataforma

**Descrição:**
O sistema deve permitir o cadastro de usuários e dos dados obrigatórios de seu perfil.

**Objetivo:**
Habilitar acesso identificado à plataforma.

**Stakeholders:**
Todos os usuários, equipe de validação.

**Ator principal:**
Visitante.

**Pré-condições:**
Sem conta ativa para o mesmo identificador de acesso.

**Entradas:**
Nome, documento, e-mail, telefone, senha e tipo de perfil; dados específicos e documentos quando exigidos.

**Processamento esperado:**
Validar campos, unicidade do e-mail normalizado e documento da conta, verificar contato e proteger senha conforme RNF-008. Criar conta e perfil; ativar a conta após verificação do contato. Perfis parceiros ficam Em análise até RF-014. Não permitir autoatribuição de perfil administrativo.

**Saídas/Resultados:**
Conta registrada, situação de ativação e perfil informado.

**Pós-condições:**
Conta persistida; perfil de prestador ainda não habilitado para ofertar se pendente.

**Fluxos alternativos/exceções:**
- Dados inválidos ou duplicados: rejeitar sem criar outra conta.
- Contato não verificado: manter ativação pendente e permitir reenvio da verificação.
- Documentação incompleta: permitir complementação pelo próprio usuário.

**Regras de negócio relacionadas:**
RN-001, RN-006

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Cadastrar conta com identificador único e contato verificado.
- Impedir conta duplicada, senha em texto simples ou autoatribuição administrativa.
- Impedir oferta de serviço antes de aprovação documental.

**Casos de uso relacionados:**
Principal(is): UC-B11. Apoio: UC-B14. Conta cadastrada é pré-condição dos casos protegidos.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-012 — Autenticar usuários

**Título:**
Autenticar usuários

**Descrição:**
O sistema deve autenticar usuários e permitir acesso e encerramento de sessão conforme a situação da conta e do perfil.

**Objetivo:**
Controlar acesso às funcionalidades e dados.

**Stakeholders:**
Todos os usuários.

**Ator principal:**
Usuário cadastrado.

**Pré-condições:**
Conta cadastrada; credenciais disponíveis.

**Entradas:**
E-mail, senha e solicitação de encerramento da sessão.

**Processamento esperado:**
Validar credenciais e situação da conta; criar sessão autenticada com validade limitada. Restringir operações por perfil e titularidade em cada requisição; invalidar a sessão no logout. Permitir a perfis parceiros pendentes somente operações de cadastro/validação autorizadas.

**Saídas/Resultados:**
Sessão válida ou acesso negado.

**Pós-condições:**
Usuário autenticado com permissões adequadas, ou sessão encerrada.

**Fluxos alternativos/exceções:**
- Credenciais incorretas ou conta inativa: negar autenticação.
- Sessão expirada ou encerrada: exigir nova autenticação.
- Tentativa de acesso a recurso não autorizado: negar acesso.

**Regras de negócio relacionadas:**
RN-001, RN-006

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Permitir login com credenciais válidas de conta ativa.
- Rejeitar credenciais incorretas e sessões inválidas.
- Encerrar sessão de modo que não possa ser reutilizada.
- Impedir operação de prestador não aprovado.

**Casos de uso relacionados:**
Principal(is): UC-B12. Autenticação prévia é pré-condição dos casos protegidos.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-013 — Gerenciar cadastro de pets

**Título:**
Gerenciar cadastro de pets

**Descrição:**
O sistema deve permitir ao dono cadastrar, consultar, editar e desativar os pets sob sua responsabilidade.

**Objetivo:**
Identificar o animal nos serviços contratados.

**Stakeholders:**
Dono de pet, prestadores envolvidos.

**Ator principal:**
Dono de pet.

**Pré-condições:**
Dono autenticado e ativo.

**Entradas:**
Nome, espécie, porte, observações relevantes e identificador do pet para alterações.

**Processamento esperado:**
Validar dados obrigatórios (nome, espécie e porte), vincular ao responsável autenticado, verificar titularidade nas consultas e alterações. Desativar sem excluir histórico e impedir desativação enquanto houver serviços ativos associados.

**Saídas/Resultados:**
Pet cadastrado ou atualizado; lista dos pets do responsável.

**Pós-condições:**
Pet vinculado a um único responsável, com histórico preservado.

**Fluxos alternativos/exceções:**
- Dados inválidos: rejeitar.
- Pet de terceiro: negar alteração ou contratação.
- Serviço ativo: impedir desativação.

**Regras de negócio relacionadas:**
RN-001, RN-011

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Cadastrar pet vinculado à conta autenticada.
- Listar apenas os pets do próprio responsável na gestão.
- Impedir alteração por terceiro e contratação com pet desativado.
- Preservar histórico após desativação.

**Casos de uso relacionados:**
Principal(is): UC-B13. Pet ativo e vinculado é pré-condição de UC-B01, UC-B03 e UC-B10.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-014 — Validar documentação de prestadores

**Título:**
Validar documentação de prestadores

**Descrição:**
O sistema deve permitir à equipe autorizada analisar, aprovar ou rejeitar documentos de perfis parceiros.

**Objetivo:**
Garantir que apenas parceiros validados ofereçam serviços.

**Stakeholders:**
Equipe de validação, clínicas, petshops, cuidadores e motoristas.

**Ator principal:**
Responsável autorizado da plataforma.

**Pré-condições:**
Validador autenticado e autorizado; perfil parceiro cadastrado.

**Entradas:**
Perfil, documentos, tipos obrigatórios, validade, decisão e motivo quando rejeitado.

**Processamento esperado:**
Listar pendências, verificar requisitos documentais por perfil, registrar decisão por documento com responsável e data. Aprovar perfil somente quando todos os obrigatórios estiverem válidos; notificar resultado. Permitir reenvio dos documentos rejeitados pelo prestador e reanálise.

**Saídas/Resultados:**
Situação documental e do perfil atualizadas.

**Pós-condições:**
Perfil aprovado apto a operar se conta ativa; pendentes/rejeitados impedidos de ofertar.

**Fluxos alternativos/exceções:**
- Documento ausente, inválido ou vencido: impedir aprovação.
- Rejeição sem motivo: rejeitar decisão.
- Usuário não autorizado: negar acesso.

**Regras de negócio relacionadas:**
RN-001, RN-006

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Impedir aprovação com documento obrigatório pendente.
- Registrar motivo, data e responsável da decisão.
- Permitir reenvio e reanálise sem apagar histórico.
- Impedir validação por prestador comum.

**Casos de uso relacionados:**
Principal(is): UC-B14. Apoio: UC-B11. Aprovação é pré-condição da oferta, gestão e aceite de serviços.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-015 — Gerenciar agenda da clínica veterinária

**Título:**
Gerenciar agenda da clínica veterinária

**Descrição:**
O sistema deve permitir à clínica cadastrar atendimentos, duração, preço, modalidades de pagamento e horários disponíveis.

**Objetivo:**
Disponibilizar horários confiáveis aos donos de pet.

**Stakeholders:**
Clínica, dono de pet.

**Ator principal:**
Clínica veterinária parceira.

**Pré-condições:**
Clínica autenticada, ativa e aprovada.

**Entradas:**
Tipo de atendimento, duração positiva, preço, modalidade, intervalo e motivo do bloqueio emergencial.

**Processamento esperado:**
Validar dados e titularidade da agenda. Cadastrar ou editar horários livres, respeitando a capacidade unitária; impedir alteração que invalide reserva. Em emergência, cancelar agendamentos e reservas afetados por RF-018 antes de bloquear, notificando clientes. Preservar histórico de serviços e valores.

**Saídas/Resultados:**
Agenda e tipos de atendimento atualizados.

**Pós-condições:**
Horários livres disponíveis para RF-003; compromissos ativos protegidos.

**Fluxos alternativos/exceções:**
- Intervalo inválido ou conflito: rejeitar.
- Bloqueio emergencial: confirmar cancelamento e tratamento financeiro dos afetados.
- Agenda de terceiro: negar.

**Regras de negócio relacionadas:**
RN-001, RN-004, RN-006, RN-007, RN-012, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Cadastrar atendimento com duração, preço e modalidade válidos.
- Impedir alteração comum de período reservado.
- Refletir horários livres na busca e respeitar capacidade unitária.
- Notificar cancelamentos emergenciais e registrar estorno quando aplicável.

**Casos de uso relacionados:**
Principal(is): UC-B15. Apoio: UC-B03. Fornece agenda ao UC-B03.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-016 — Processar pagamentos

**Título:**
Processar pagamentos

**Descrição:**
O sistema deve processar pagamentos online por integração externa, registrar transações e confirmar solicitações somente após aprovação válida.

**Objetivo:**
Concluir contratações sem cobranças indevidas.

**Stakeholders:**
Dono de pet, prestadores, sistema de pagamento.

**Ator principal:**
Dono de pet.

**Pré-condições:**
Usuário autenticado e autorizado; solicitação Aguardando pagamento com reservas válidas, prazo vigente e valor total aceito.

**Entradas:**
Identificador da solicitação, valor registrado, modalidade/token do gateway, identificador da operação e retorno autenticado do gateway.

**Processamento esperado:**
Revalidar estado, prazo, titularidade, valor e reservas no servidor. Enviar cobrança ao gateway com identificador único da operação; registrar resultado pendente, aprovado ou recusado. Confirmar resultado por canal autenticado do gateway, nunca apenas pelo front-end. Aprovação válida confirma uma única vez a solicitação, reservas e eventual baixa de estoque; cuidado e transporte vinculados compartilham cobrança. Reconciliar resultado desconhecido antes de nova cobrança e encaminhar aprovações tardias/falhas definitivas ao RF-018.

**Saídas/Resultados:**
Resultado financeiro e estado atualizado da solicitação.

**Pós-condições:**
Transação registrada sem dados sensíveis de cartão; serviço Agendado apenas após aprovação válida; se presencial, nenhuma cobrança online.

**Fluxos alternativos/exceções:**
- Recusa: permitir nova tentativa dentro do prazo, sem reiniciá-lo.
- Retorno pendente ou indisponível: manter resultado pendente, reconciliar antes de nova cobrança.
- Aprovação após expiração/cancelamento ou valor divergente: não agendar; encaminhar estorno ou tratamento financeiro.
- Retorno duplicado: não duplicar efeitos.
- Clínica presencial: registrar modalidade sem acionar gateway.

**Regras de negócio relacionadas:**
RN-001, RN-005, RN-007, RN-009, RN-010, RN-012, RN-013

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Não cobrar antes de cumpridas as condições RN-007 e RN-013.
- Não confiar em valor ou aprovação informada exclusivamente pelo cliente.
- Confirmar uma única vez com retorno válido, dentro do prazo, e preservar identificador e valor.
- Não cobrar separadamente o cuidador.
- Impedir duplicidade e encaminhar aprovação tardia para estorno.

**Casos de uso relacionados:**
Principal(is): UC-B16. Apoio: UC-B01, UC-B02, UC-B03, UC-B06, UC-B10, UC-B18, UC-B20.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-017 — Registrar conclusão do serviço

**Título:**
Registrar conclusão do serviço

**Descrição:**
O sistema deve permitir ao prestador responsável registrar o início efetivo e confirmar a conclusão da execução do serviço ou entrega.

**Objetivo:**
Encerrar a prestação e habilitar histórico e avaliação.

**Stakeholders:**
Dono de pet, motorista, cuidador, clínica, petshop.

**Ator principal:**
Prestador responsável (motorista, cuidador ou clínica).

**Pré-condições:**
Prestador autenticado e autorizado; serviço Agendado. Para conclusão, início efetivo registrado e serviço efetivamente realizado; no cuidado vinculado, transporte concluído quando contratado.

**Entradas:**
Identificador do serviço, confirmação de execução e horário efetivo de início e término; confirmação de pagamento presencial quando aplicável.

**Processamento esperado:**
Validar responsabilidade, estado, execução informada e cronologia (início não futuro, término após início e não futuro). Registrar início efetivo ao iniciar a prestação e conclusão após confirmação, sem permitir início antes da confirmação da contratação; impedir início antecipado que conflite com outra reserva; para compra, entregador confirma recebimento pelo destinatário. Para clínica presencial, registrar pagamento antes de concluir. Para transporte vinculado, concluir seu próprio serviço antes de concluir cuidado. Notificar participantes e disponibilizar avaliação pelo RF-009.

**Saídas/Resultados:**
Serviço Concluído com data/hora registrada.

**Pós-condições:**
Histórico preservado; prazo de avaliação iniciado; sem nova avaliação automática.

**Fluxos alternativos/exceções:**
- Serviço não iniciado ou não executado: não concluir.
- Usuário sem vínculo: negar.
- Estado terminal ou conclusão repetida: não duplicar transição.
- Ocorrência durante execução: encaminhar à equipe autorizada, sem concluir falsamente.

**Regras de negócio relacionadas:**
RN-001, RN-007, RN-008, RN-009, RN-010, RN-012

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Não concluir automaticamente pelo fim do horário.
- Somente prestador responsável pode registrar início e conclusão; início só é permitido para serviço Agendado, com pagamento aprovado ou modalidade presencial válida.
- Impedir conclusão de serviço cancelado, expirado ou recusado.
- Registrar execução e disponibilizar avaliação uma única vez por par de participantes conforme RN-008.

**Casos de uso relacionados:**
Principal(is): UC-B17. Apoio: UC-B09, UC-B20.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-018 — Cancelar solicitações e tratar estornos

**Título:**
Cancelar solicitações e tratar estornos

**Descrição:**
O sistema deve permitir cancelamentos autorizados e tratar a liberação de recursos e estornos associados, inclusive em expirações.

**Objetivo:**
Evitar compromissos e cobranças indevidos.

**Stakeholders:**
Dono de pet, prestadores, equipe autorizada, sistema de pagamento.

**Ator principal:**
Cliente, prestador responsável ou equipe autorizada; sistema na expiração.

**Pré-condições:**
Solicitação identificada; usuário autorizado ou evento de prazo; estado e execução compatíveis com RN-012.

**Entradas:**
Identificador, motivo, estado, horário, dependências, reservas e dados da transação.

**Processamento esperado:**
Validar RN-012 e RN-009. Registrar Cancelado ou Expirado, liberar reservas não executadas e atualizar dependências; recompor estoque quando aplicável. Solicitar estorno integral da cobrança online não executada, inclusive aprovações tardias. Registrar identificador e estado do estorno, reconciliar falhas sem duplicidade. Notificar participantes. Encaminhar ocorrências após início à equipe autorizada; esta registra decisão fundamentada e eventual valor de estorno, limitado ao valor pago ainda não devolvido.

**Saídas/Resultados:**
Solicitação encerrada ou ocorrência em análise; estorno registrado quando aplicável.

**Pós-condições:**
Recursos liberados conforme política; histórico preservado; estorno pendente até confirmação externa.

**Fluxos alternativos/exceções:**
- Sem pagamento: não solicitar estorno.
- Estorno falha ou fica pendente: reconciliar e tratar sem duplicar.
- Serviço iniciado ou concluído: impedir cancelamento automático e encaminhar análise.
- Pedido já encerrado: não repetir liberação ou estorno.
- Pagamento presencial: tratar eventual restituição pela clínica, sem gateway.

**Regras de negócio relacionadas:**
RN-001, RN-003, RN-004, RN-005, RN-007, RN-009, RN-010, RN-012

**Prioridade:**
Crítica

**Status:**
Aprovado

**Critérios de aceite:**
- Permitir cancelamento sem multa antes do início da execução.
- Impedir execução de serviço encerrado e liberar recursos não executados.
- Registrar estorno integral quando devido, sem duplicidade.
- Não reabrir solicitação com aprovação tardia.
- Preservar histórico, motivo e notificar participantes.

**Casos de uso relacionados:**
Principal(is): UC-B18, UC-B20. Apoio: UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B10, UC-B15, UC-B16.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RF-019 — Consultar solicitações e histórico de serviços

**Título:**
Consultar solicitações e histórico de serviços

**Descrição:**
O sistema deve permitir aos usuários consultar solicitações, agendamentos, pedidos e histórico dos quais participem.

**Objetivo:**
Acompanhar contratações mesmo após fechar o aplicativo.

**Stakeholders:**
Dono de pet, prestadores parceiros.

**Ator principal:**
Usuário participante.

**Pré-condições:**
Usuário autenticado e ativo.

**Entradas:**
Filtros opcionais por estado, período e tipo; identificador da solicitação para detalhes.

**Processamento esperado:**
Buscar somente registros autorizados pela participação ou titularidade; apresentar estado atual, prazos, dados necessários do serviço, valor e situação financeira permitida. Persistir notificações de aceite, recusa, expiração, confirmação, cancelamento e conclusão para consulta pelo destinatário; não exigir que o usuário permaneça conectado.

**Saídas/Resultados:**
Lista, detalhes e notificações acessíveis ao participante autorizado.

**Pós-condições:**
Consulta sem alterar estado ou reservas; dados privados protegidos.

**Fluxos alternativos/exceções:**
- Sem registros: mostrar lista vazia.
- Identificador inexistente ou de terceiro: negar acesso sem expor informações.
- Falha de consulta: informar e permitir nova tentativa.

**Regras de negócio relacionadas:**
RN-001, RN-007, RN-008, RN-009, RN-011, RN-012, RN-013

**Prioridade:**
Alta

**Status:**
Aprovado

**Critérios de aceite:**
- Consultar situação atual após nova sessão.
- Exibir histórico, prazo e estado financeiro sem dados sensíveis.
- Restringir dados ao participante autorizado.
- Disponibilizar notificações registradas mesmo se usuário estava desconectado.

**Casos de uso relacionados:**
Principal(is): UC-B19. Apoio: UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B09, UC-B10, UC-B15, UC-B16, UC-B17, UC-B18, UC-B20.

**Tarefas relacionadas:**
A vincular no Jira.

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


# Requisitos Não Funcionais

| ID | Nome | Prioridade | Status |
|---|---|---|---|
| RNF-001 | Tempo de resposta na busca de prestadores | Alta | Aprovado |
| RNF-002 | Segurança dos dados de pagamento | Crítica | Aprovado |
| RNF-003 | Disponibilidade da plataforma | Crítica | Aprovado |
| RNF-004 | Usabilidade do aplicativo móvel | Alta | Aprovado |
| RNF-005 | Escalabilidade por região de operação | Média | Aprovado |
| RNF-006 | Confiabilidade das reservas de agenda e estoque | Crítica | Aprovado |
| RNF-007 | Privacidade e controle de acesso aos dados dos usuários | Crítica | Aprovado |
| RNF-008 | Segurança da autenticação | Crítica | Aprovado |
| RNF-009 | Confiabilidade das operações de pagamento | Crítica | Aprovado |


## RNF-001 — Tempo de resposta na busca de prestadores

**Categoria:**
Desempenho

**Descrição:**
O sistema deve apresentar a lista de prestadores disponíveis (transportadores, cuidadores, motoristas) em até 3 segundos para 95% das buscas realizadas sob a carga operacional de referência de 200 buscas simultâneas por região.

**Justificativa:**
A experiência de uso de um app de marcar serviços sob demanda depende de resposta rápida para retenção do usuário.

**Métrica/Critério mensurável:**
Tempo entre o envio da busca por prestadores e a exibição da lista de parceiros, medido em ambiente de carga simulada de 200 buscas simultâneas por região (valor de referência, ajustável).

**Escopo:**
Busca de prestadores nos fluxos RF-001, RF-002, RF-006 e RF-010.

**Prioridade:**
Alta

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-006, RF-010

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-002 — Segurança dos dados de pagamento

**Categoria:**
Segurança

**Descrição:**
O sistema não deve armazenar número completo de cartão ou código de segurança em banco, arquivos ou logs. O processamento de cartão deve ser delegado a gateway compatível com PCI DSS, mantendo apenas tokens/identificadores e metadados necessários (valor, moeda, estado e datas), sem dados sensíveis de cartão.

**Justificativa:**
Reduzir a exposição da plataforma a riscos de vazamento de dados financeiros e cumprir exigências regulatórias da função de pagamentos.

**Métrica/Critério mensurável:**
Zero números completos de cartão e códigos de segurança encontrados na inspeção de banco, arquivos e logs de testes; verificar que o fluxo utiliza o gateway e não expõe dados sensíveis em respostas.

**Escopo:**
Pagamento e estorno online.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-006, RF-010, RF-016, RF-018

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-003 — Disponibilidade da plataforma

**Categoria:**
Disponibilidade

**Descrição:**
O sistema deve manter disponibilidade mensal mínima de 99,5% das operações essenciais de solicitação, aceite, pagamento e consulta, excluindo janelas de manutenção programadas e registradas.

**Justificativa:**
Indisponibilidade impede diretamente donos de pets de solicitarem serviços em situações potencialmente urgentes.

**Métrica/Critério mensurável:**
Medir a disponibilidade mensal das operações essenciais por monitoramento. Disponibilidade = tempo disponível / tempo monitorado elegível × 100; excluir apenas manutenção programada registrada. Meta mínima de 99,5%.

**Escopo:**
Operações essenciais de solicitação, aceite, pagamento e consulta de serviços.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-006, RF-008, RF-010, RF-016, RF-019

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-004 — Usabilidade do aplicativo móvel

**Categoria:**
Usabilidade

**Descrição:**
Usuário com cadastro concluído (e pet cadastrado quando aplicável) deve concluir o fluxo principal em até 6 etapas para transporte, compra e cuidado, e 7 para clínica. Uma etapa é uma tela de interação/decisão; ações agrupadas na mesma tela contam uma vez por visita. Login, processamento automático e espera pelo prestador não contam; retorno à tela para nova decisão conta como etapa. Fluxos alternativos e novas tentativas não integram a medição do fluxo principal.

**Justificativa:**
O público-alvo inclui donos de pets com rotina corrida, que precisam de um fluxo simples e rápido de contratação.

**Métrica/Critério mensurável:**
Executar cada fluxo principal com usuário de teste e contar telas de interação visitadas, incluindo a confirmação do valor e o pagamento. Aprovação quando os limites definidos forem respeitados e a contratação for concluída sem assistência.

**Escopo:**
Fluxos de solicitação de serviços (RF-001, RF-002, RF-003, RF-010).

**Prioridade:**
Alta

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-010

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-005 — Escalabilidade por região de operação

**Categoria:**
Escalabilidade

**Descrição:**
O sistema deve suportar a expansão para novas regiões sem necessidade de alterações estruturais no código, apenas configuração de novas áreas de cobertura.

**Justificativa:**
O modelo de negócio prevê crescimento por regiões, com transportadores, motoristas, clínicas e petshops distintos por localidade.

**Métrica/Critério mensurável:**
Em ambiente de testes, ativar uma nova região por configuração, cadastrar prestadores com cobertura nessa região e verificar que a busca os retorna somente para locais compatíveis, sem alteração de código-fonte.

**Escopo:**
Módulos de cobertura regional e busca de prestadores.

**Prioridade:**
Média

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-005, RF-007, RF-010

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-006 — Confiabilidade das reservas de agenda e estoque

**Categoria:**
Confiabilidade

**Descrição:**
O sistema deve manter consistência das reservas e do estoque sob operações concorrentes, impedindo dupla reserva de prestador/clínica e venda acima da quantidade disponível. Verificação e reserva devem ocorrer de forma atômica; confirmação e liberação não podem ser repetidas.

**Justificativa:**
Falhas de concorrência podem gerar dupla reserva do mesmo prestador, prejudicando a confiança na plataforma.

**Métrica/Critério mensurável:**
Zero dupla reserva, estoque negativo ou baixas/liberações duplicadas em testes de concorrência, incluindo duas tentativas simultâneas de reservar o mesmo intervalo ou última unidade, e cancelamento/expiração concorrente com pagamento.

**Escopo:**
Reserva e alteração de agenda, reserva/baixa de estoque, confirmação e liberação de recursos.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RF-008, RF-010, RF-015, RF-016, RF-018

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-007 — Privacidade e controle de acesso aos dados dos usuários

**Categoria:**
Segurança e privacidade

**Descrição:**
O sistema deve restringir o acesso a dados pessoais, documentos, pets, solicitações, avaliações privadas e notificações conforme perfil, titularidade e participação. A autorização deve ser aplicada no servidor em toda operação protegida, inclusive por identificador direto. Compartilhar somente dados necessários à finalidade e evitar exposição indevida em logs ou respostas; proteger dados em trânsito com HTTPS em ambiente implantado.

**Justificativa:**
Reduzir exposição de dados e apoiar a conformidade com a LGPD, sem presumir conformidade integral apenas com esses controles.

**Métrica/Critério mensurável:**
Zero acessos indevidos nos testes de leitura, alteração e consulta cruzada entre contas e perfis; verificar que documentos e informações privadas não aparecem em respostas públicas ou logs e que conexões implantadas usam HTTPS.

**Escopo:**
Todos os dados privados e operações autenticadas, incluindo cadastro, documentos, pets, agendas, serviços, pagamentos e notificações.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-001, RF-002, RF-003, RF-004, RF-005, RF-006, RF-007, RF-008, RF-009, RF-010, RF-011, RF-012, RF-013, RF-014, RF-015, RF-016, RF-017, RF-018, RF-019

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-008 — Segurança da autenticação

**Categoria:**
Segurança

**Descrição:**
O sistema deve armazenar senhas somente como hashes adaptativos com salt individual (por exemplo, Argon2id ou bcrypt com parâmetros adequados), nunca em texto simples nem de forma reversível. Deve proteger sessões, limitar tentativas repetidas de login e invalidar sessão no logout ou expiração. Credenciais e tokens de sessão não podem aparecer em logs.

**Justificativa:**
Proteger contas e impedir reutilização indevida de credenciais e sessões.

**Métrica/Critério mensurável:**
Zero senhas em texto simples ou tokens de sessão em bancos de dados (exceto identificadores de sessão protegidos), logs ou respostas indevidas; verificar hashes com salt distinto, rejeição de credenciais inválidas, limitação de tentativas repetidas e rejeição de sessões encerradas/expiradas.

**Escopo:**
Cadastro e autenticação.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-011, RF-012

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


## RNF-009 — Confiabilidade das operações de pagamento

**Categoria:**
Confiabilidade

**Descrição:**
O sistema deve garantir idempotência das cobranças, confirmações e estornos. Repetir a mesma operação ou receber retorno duplicado não pode gerar novo efeito financeiro ou alteração repetida de estado. Retornos desconhecidos devem ser reconciliados antes de nova cobrança; aprovações tardias não podem reativar serviços encerrados.

**Justificativa:**
Evitar cobranças e estornos duplicados e inconsistência entre pagamento e reservas.

**Métrica/Critério mensurável:**
Zero cobranças, estornos ou efeitos de confirmação duplicados em testes de reenvio, retorno repetido e concorrência; testar retorno após expiração/cancelamento e recuperação de resposta perdida.

**Escopo:**
Integração de pagamento, confirmação de pedidos/serviços e estorno.

**Prioridade:**
Crítica

**Status:**
Aprovado

**Requisitos relacionados:**
RF-016, RF-018

**Casos de teste relacionados:**
A vincular aos testes definidos e executados.

---


# Rastreabilidade consolidada

A tabela é derivada das fichas desta versão. As relações com UC existentes identificam o uso ou a dependência, não a existência de uma especificação nova. As relações com RNFs indicam atributos de qualidade aplicáveis. A associação com tarefas e testes deve usar referências reais quando criadas.

| RF | Regras de negócio | RNFs relacionados | Casos de uso existentes / situação |
|---|---|---|---|
| RF-001 | RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013 | RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007 | UC-B01, UC-B08; UC-B03 quando acionado a partir de agendamento em clínica. |
| RF-002 | RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-012, RN-013 | RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007 | UC-B02, UC-B08 |
| RF-003 | RN-001, RN-004, RN-006, RN-007, RN-009, RN-011, RN-012, RN-013 | RNF-002, RNF-003, RNF-004, RNF-006, RNF-007 | UC-B03; UC-B01 quando o cliente contrata transporte opcional. |
| RF-004 | RN-001, RN-005, RN-006, RN-013 | RNF-006, RNF-007 | UC-B04 |
| RF-005 | RN-001, RN-002, RN-003, RN-006, RN-013 | RNF-005, RNF-006, RNF-007 | UC-B05 |
| RF-006 | RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-012, RN-013 | RNF-001, RNF-002, RNF-003, RNF-006, RNF-007 | UC-B06, UC-B08, UC-B10 (condicional). |
| RF-007 | RN-001, RN-002, RN-003, RN-006, RN-013 | RNF-005, RNF-006, RNF-007 | UC-B07 |
| RF-008 | RN-001, RN-002, RN-003, RN-005, RN-006, RN-007, RN-009, RN-010, RN-012 | RNF-003, RNF-006, RNF-007 | UC-B08; utilizado nos fluxos UC-B01, UC-B02, UC-B06 e UC-B10. |
| RF-009 | RN-001, RN-008, RN-009 | RNF-007 | UC-B09 |
| RF-010 | RN-001, RN-002, RN-003, RN-006, RN-007, RN-009, RN-010, RN-011, RN-012, RN-013 | RNF-001, RNF-002, RNF-003, RNF-004, RNF-005, RNF-006, RNF-007 | UC-B10, UC-B08, UC-B06 |
| RF-011 | RN-001, RN-006 | RNF-007, RNF-008 | Sem caso de uso detalhado; pré-condição dos UC-B01 a UC-B10. |
| RF-012 | RN-001, RN-006 | RNF-007, RNF-008 | Sem caso de uso detalhado; pré-condição dos UC-B01 a UC-B10. |
| RF-013 | RN-001, RN-011 | RNF-007 | Sem caso de uso detalhado; pré-condição dos UC-B01, UC-B03 e UC-B10. |
| RF-014 | RN-001, RN-006 | RNF-007 | Sem caso de uso detalhado; pré-condição dos fluxos de oferta e aceite. |
| RF-015 | RN-001, RN-004, RN-006, RN-007, RN-012, RN-013 | RNF-006, RNF-007 | Sem caso de uso detalhado; fornece agenda ao UC-B03. |
| RF-016 | RN-001, RN-005, RN-007, RN-009, RN-010, RN-012, RN-013 | RNF-002, RNF-003, RNF-006, RNF-007, RNF-009 | Comportamento de suporte aos UC-B01, UC-B02, UC-B03 e UC-B10; sem UC independente detalhado. |
| RF-017 | RN-001, RN-007, RN-008, RN-009, RN-010, RN-012 | RNF-007 | Sem caso de uso detalhado; pré-condição de UC-B09. |
| RF-018 | RN-001, RN-003, RN-004, RN-005, RN-007, RN-009, RN-010, RN-012 | RNF-002, RNF-006, RNF-007, RNF-009 | Fluxos alternativos dos UC-B01, UC-B02, UC-B03, UC-B06 e UC-B10; sem UC independente detalhado. |
| RF-019 | RN-001, RN-007, RN-008, RN-009, RN-011, RN-012, RN-013 | RNF-003, RNF-007 | Suporte aos UC-B01, UC-B02, UC-B03, UC-B06, UC-B08, UC-B09 e UC-B10; sem UC independente detalhado. |


## Transições e prazos (resumo normativo da RN-009)

| Estado de origem | Evento | Destino / efeito |
|---|---|---|
| Aguardando aceite | Aceite válido | Reserva temporária; Aguardando pagamento se todos os pré-requisitos atendidos; cuidado vai a Aguardando deslocamento. Na compra, reserva do estoque integra a transição; falha encerra como Cancelado sem cobrança. |
| Aguardando aceite | Recusa ou prazo encerrado | Recusado ou Expirado; nova tentativa tem novo identificador. |
| Aguardando deslocamento | Garantia obtida | Aguardando pagamento; total disponível; transporte contratado, se houver, compartilha o prazo do cuidado. |
| Aguardando deslocamento | Prazo encerrado | Expirado; liberação de reservas vinculadas. |
| Aguardando pagamento | Recusa/resultado pendente dentro do prazo | Permanece Aguardando pagamento; não reinicia prazo. |
| Aguardando pagamento | Aprovação válida | Agendado; reserva definitiva e baixa de estoque quando aplicável. |
| Aguardando pagamento | Prazo encerrado | Expirado; libera recursos; aprovação tardia tratada financeiramente sem reabertura. |
| Estado ativo antes da execução | Cancelamento autorizado | Cancelado; liberação e estorno conforme RN-012. |
| Agendado | Início efetivo | Mantém Agendado com registro de início; bloqueia cancelamento automático. |
| Agendado | Execução efetiva concluída | Concluído; habilita avaliação por 7 dias. |
| Estado terminal | Evento repetido ou tardio | Sem reabertura; conciliar financeiro quando necessário. |

Clínica sem aceite inicia na reserva com Aguardando pagamento, ou diretamente em Agendado na modalidade presencial permitida. Transporte vinculado aceito não gera cobrança própria. Recusado, Expirado, Cancelado e Concluído são terminais. Para fins de prazo, eventos no instante do limite ou posteriores são intempestivos.
