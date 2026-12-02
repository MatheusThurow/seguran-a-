# Registro de validação — versão 1.0.0

## Validação inicial — 6 de outubro de 2026

Ambiente da rodada inicial — Windows, PowerShell e Node.js 22.20.0. Os testes posteriores do Chrome estão registrados nas seções de dezembro.

Na rodada inicial, `node --test tests/model.test.mjs` passou com 8 testes do modelo. A checagem de sintaxe com `node --check` passou para `app.js`, `model.js` e `server.mjs`.

Na rodada inicial, o servidor informou que havia iniciado, mas a tentativa de abrir `http://localhost:8080` retornou `ERR_CONNECTION_TIMED_OUT`. T03.1 e as verificações de navegador ficaram pendentes nessa rodada. Também ficaram pendentes os testes em Android e iPhone, com zoom, teclado e compartilhamento nativo, além do piloto.

Nenhuma tarefa foi marcada como concluída no checklist da rodada inicial.

### Registro por teste — rodada inicial

#### T01.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Revisar as nove telas e a matriz de riscos: cada sinal deve ter investigação e explicação, com dados fictícios.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T01.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Conferir as seis perguntas: cada uma deve ter uma única resposta correta, gabarito coerente e equivalência pré/pós por objetivo e dificuldade.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T01.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Percorrer o roteiro: quiz inicial antes das dicas, guia disponível e feedback acolhedor em compra e desistência.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T02.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Percorrer compra e desistência nos esboços a partir de cada etapa relevante: todos os caminhos devem chegar ao resultado.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T02.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Conferir abertura, fechamento, seleção e retorno de cada painel: estados e destinos devem estar definidos sem saída perdida.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T02.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Inspecionar esboços em largura de 320px: conteúdo deve caber, com fontes, alvos de toque, foco e mensagens conforme os requisitos.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T03.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Seguir as instruções de servidor local em uma abertura nova: aplicação e assets devem carregar sem erros de arquivo ou JavaScript.
- Passos executados: Servidor iniciado e acesso local tentado pelo navegador de teste.
- Resultado obtido: O navegador retornou `ERR_CONNECTION_TIMED_OUT`.
- Evidência: erro de conexão registrado nesta rodada.
- Status: pendente.

#### T03.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Navegar por toque e teclado, abrir e fechar dicas: controles devem funcionar, foco deve ficar no painel aberto e retornar ao acionador ao fechar.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T03.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Conferir larguras de 320px, 375px e 768px: sem rolagem horizontal ou conteúdo encoberto, com aviso de simulação visível.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T04.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Iniciar sessão e percorrer o início: boas-vindas → quiz inicial → guia → anúncio, sem antecipar dicas ou gabaritos.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T04.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Responder com 0, 1, 2 e 3 acertos em sessões distintas: respostas e pontuação armazenadas devem coincidir com o gabarito.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T04.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Enviar quiz incompleto e alterar seleção antes de enviar: deve pedir conclusão das respostas e guardar as escolhas finais.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T05.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Abrir e fechar cada inspeção: detalhes corretos e retorno funcional; endereço fictício não deve abrir domínio externo.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T05.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Deixar cronômetro chegar a zero: inspeções, compra e desistência devem continuar disponíveis.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T05.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Comprar e desistir em sessões distintas: encaminhamento correto para carrinho e encerramento, preservando ações da sessão.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T06.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Abrir checkout sem confirmar: pagamento não deve ser aceito; cartão deve estar indisponível com explicação.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T06.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Investigar destinatário e confirmar; em outra sessão, desistir: ambos devem chegar ao espelho com o desfecho correto.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T06.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Revisar campos, dados e requisições durante checkout: ausência de coleta bancária, chave PIX utilizável e operação financeira real.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T07.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Executar roteiro conhecido e comparar eventos: sessão, etapa e tempo corretos; guia inicial separado da consulta durante simulação; rodapé visível separado do clique nos dados.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T07.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Com relógio controlado, comprar aos 14,9s, 15s e 15,1s em sessões distintas: compra precipitada apenas no primeiro caso; cliques seguintes não alteram o resultado do primeiro clique.
- Passos executados: Executado teste automatizado com relógio controlado em tests/model.test.mjs.
- Resultado obtido: 14.900 ms registra precipitada; 15.000 e 15.100 ms não registram; segundo clique preserva indicador.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: passou (modelo automatizado).

#### T07.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Abrir checkout, confirmar e desistir em sessões distintas: evento PIX só após confirmação e desistência só após escolha explícita.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T07.4

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Simular 10s visíveis, 20s ocultos e 5s visíveis até decisão: análise de 15s, tolerância de 1s em teste manual, encerrando a contagem na decisão.
- Passos executados: Executado teste automatizado com relógio controlado em tests/model.test.mjs.
- Resultado obtido: 10 s visíveis + 20 s ocultos + 5 s visíveis resulta em 15.000 ms; tempo não aumenta após decisão.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: passou (modelo automatizado).

#### T07.5

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Repetir inspeções e reiniciar: indicadores não inflam, nova sessão tem outro ID e estado limpo, sem dados pessoais no registro.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T08.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Executar compra rápida sem inspeções, investigação completa e desistência: feedback deve corresponder aos eventos, sem atribuir ações não realizadas.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T08.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Comparar espelho com matriz de riscos de T01: todas as explicações devem aparecer, inclusive na desistência.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T08.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Revisar mensagens com análise abaixo de 15s e acima de 45s, rodapé visto e URL aberta: nenhuma deve afirmar compreensão ou segurança só pelo indicador.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T09.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Responder quiz final com 0, 1, 2 e 3 acertos: pontuação correta e explicações somente após envio.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T09.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Usar respostas pré/pós conhecidas com melhora, empate e queda: totais e comparação por objetivo exatos, sem alegar retenção posterior.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T09.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Repetir no resultado: início com novo ID, sem respostas, eventos ou feedback anteriores.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T10.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Executar os cinco percursos em Android e iPhone, registrando dispositivo e navegador: todos terminam sem bloqueios, com métricas e mensagens corretas.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T10.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Testar largura de 320px, zoom de texto de 200% e teclado: ações acessíveis, sem sobreposição, perda de foco ou controles sem rótulos.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T10.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Medir combinações de texto/fundo e estados: contraste mínimo de 7:1 para texto normal e 4,5:1 para texto grande (24px normal ou aproximadamente 18,7px em negrito), com valores registrados.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T10.4

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Reexecutar casos corrigidos e afetados por T11: todos devem passar; dispositivo não testado mantém T10 pendente.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T11.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / Node.js 22.20.0, Windows; interface ainda não avaliada.
- Passos e resultado esperado: Abrir cartão após compra e desistência: lema e verificações legíveis, sem respostas, pontuação, ID ou dados individuais.
- Passos executados: Executada cobertura parcial no modelo e revisão do código; falta executar o caso completo na interface.
- Resultado obtido: Verificações parciais passaram; não equivalem à aceitação integral.
- Evidência: tests/model.test.mjs e código em js/model.js/js/app.js; log automatizado disponível em docs/testes.txt.
- Status: pendente.

#### T11.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Compartilhar e cancelar em dispositivo com suporte nativo: conteúdo correto e cancelamento sem bloquear continuidade.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T11.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Copiar e colar em ambiente sem compartilhamento nativo: texto completo e correto; falha de permissão oferece alternativa manual utilizável.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T12.1

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Alguém da equipe segue somente as instruções entregues: consegue abrir, completar e reiniciar sem instruções adicionais.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T12.2

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Aplicar piloto com 3 a 5 participantes: registrar ajuda e dificuldades, concluir percursos sem bloqueios e corrigir/retestar problemas de legibilidade e compreensão. Piloto não realizado mantém T12 pendente.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

#### T12.3

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Se exportação estiver no escopo, exportar sessões conhecidas e abrir arquivos: dados correspondem às sessões, sem dados pessoais; coleta explicada antes da atividade e envio de cada celular demonstrado.
- Passos executados: Caso não executado.
- Resultado obtido: A exportação de sessões individuais estava fora do escopo da entrega inicial.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: não aplicável — exportação fora do escopo.

#### T12.4

- Data / versão / ambiente: 2026-10-06 / 1.0.0 / não executado em dispositivo ou participante requerido.
- Passos e resultado esperado: Conferir pacote: código, instruções, roteiro e evidências disponíveis; todos os testes obrigatórios das tasks anteriores devem ter passado.
- Passos executados: Caso de aceitação não executado integralmente.
- Resultado obtido: Sem resultado observado; pendente.
- Evidência: roteiro disponível em docs/roteiro.md; sem evidência de execução.
- Status: pendente.

### Contraste calculado na rodada inicial

Razão pela fórmula de luminância relativa sRGB. Estas combinações foram calculadas, não inspecionadas em todos os estados da interface; T10.3 continua pendente até conferência integral.

| Frente | Fundo | Razão |
|---|---|---|
| #183c35 | #f5f5ef | 11.05:1 |
| #183c35 | #ffffff | 12.09:1 |
| #465b54 | #ffffff | 7.28:1 |
| #465b54 | #f5f5ef | 6.65:1 |
| #ffffff | #164c3f | 9.81:1 |
| #23452e | #e5eddf | 8.92:1 |
| #49401b | #ede9ce | 8.44:1 |
| #792512 | #ffffff | 10.07:1 |
| #465b54 | #e8ece8 | 6.10:1 |
| #183c35 | #e5eddf | 10.08:1 |
| #183c35 | #e6eee7 | 10.22:1 |
| #805200 | #ffffff | 6.72:1 |
| #805200 | #f5f5ef | 6.14:1 |

Não se declara conformidade global AAA.

## Retorno da avaliação da Equipe 7 — 1 de dezembro de 2026

### Chrome a 360 px

Percursos completo e rápido concluídos nos três cenários, com aceite no cenário de loja e na promoção de rede social e interrupção no WhatsApp. O teste abriu, fechou e reabriu o guia de primeiro acesso, investigou pistas e conferiu as explicações, as notas sobre três ou uma pergunta e a seleção automática do nível seguinte. Os controles testados mediram pelo menos 44 × 44 px. As telas percorridas e os painéis couberam na largura da janela.

A síntese de voz foi substituída por um objeto de teste. O navegador solicitou leitura em português do Brasil e chamou o cancelamento ao selecionar Parar, fechar o painel com Escape e continuar para outra tela. A voz audível e o comportamento em celulares físicos ainda precisam de verificação.

### Painel e envio

Com respostas do Firebase simuladas no Chrome, o percurso completo acionou o envio de três respostas por questionário e o rápido não acionou envio. O painel leu um grupo mensal fictício, alternou os tipos de gráfico, filtrou por faixa etária e gerou um CSV com cabeçalho e uma linha agregada. A suíte Node passou com 13 testes, incluindo o cálculo de agregados, o fechamento do mês em São Paulo e a omissão de grupos pequenos.

O JavaScript servido pelo site publicado ainda consulta `participacoes`. Uma consulta sem login com máscara de campo inexistente retornou HTTP 200 em 1 de dezembro de 2026. O corpo da resposta foi descartado. As novas regras e a função aguardam publicação no Firebase. A gravação real, o bloqueio de consultas e a geração programada continuam pendentes de verificação no ambiente publicado.

### Piloto no celular

Pendente de aplicação com participantes, incluindo pessoas idosas. Observar a abertura do guia, a escolha do percurso rápido, o acionamento e a parada da voz, a decisão e a leitura do feedback. Para cada bloqueio observado, registrar a etapa, a ajuda solicitada, eventual abandono, a correção aplicada e o resultado do reteste. Nenhum resultado com participantes foi registrado nesta rodada.

## Reexecução pelo parecer completo da Equipe 7 — 1 de dezembro de 2026

Em 1 de dezembro de 2026, no Chrome em janela de 360 px, foram concluídos os três cenários nos dois percursos com as duas decisões possíveis em cada combinação. Foram 12 conclusões. O rápido teve cinco etapas e uma pergunta em cada questionário. O completo teve nove etapas na loja e sete nos outros cenários, com três perguntas em cada questionário. As notas e explicações corresponderam ao cenário em todos os fluxos.

Os controles principais medidos nos seis percursos e nos painéis alcançaram 44 × 44 px, sem rolagem horizontal nas telas medidas. O guia foi fechado e reaberto. As pistas abriram pelo teclado e o foco voltou ao controle após Escape. A narração simulada recebeu pt-BR e foi interrompida pelo botão, pelo fechamento do painel e pela troca de tela. Com a síntese indisponível, o texto e a mensagem de indisponibilidade permaneceram visíveis.

Na loja, foram verificadas a validação de CEP, a consulta com ViaCEP simulado, a ordenação e o voto das avaliações, a exibição do endereço no pagamento fictício e a cópia das orientações. Na promoção, foram conferidos os comentários com avatares. No WhatsApp, o domínio fictício abriu a pista dentro da atividade. O painel local passou em filtros, gráficos e CSV com dados agregados simulados. O envio simulado falhou e foi reenviado no percurso completo. No rápido, não houve tentativa de gravação no Firebase. A suíte Node passou com 14 testes.

Uma falha foi observada ao voltar do resultado no WhatsApp rápido. A tela permite selecionar a decisão oposta, mas o feedback continua usando a primeira decisão. O fluxo direto termina com o feedback esperado.

Na versão publicada, o JavaScript continua consultando a coleção de participações individuais. A consulta sem login com máscara de campo inexistente retornou HTTP 200, com o corpo descartado. O painel agregado, as novas regras e a função ainda precisam ser publicados e verificados no Firebase. O teste de voz audível em celular e a avaliação com participantes, incluindo pessoas idosas, seguem pendentes.
