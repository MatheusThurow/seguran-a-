# Resultado dos testes — Compras Seguras

Execução em 06/10/2026, por Codex. **Resultado atual: F01 e F02 corrigidas e retestadas; validação integral ainda pendente.** A rodada inicial abaixo foi preservada como histórico. Após autorização para corrigir, foi alterado `css/main.css`; os checklists de tarefas não foram marcados concluídos.

## Correções e reteste

- **F01 corrigida:** painel aberto usa coluna flexível; o cabeçalho não encolhe e somente `#panel-body` rola. O fechamento permanece visível no fim do conteúdo, sem reduzir a fonte ou o botão.
- **F02 corrigida:** `header span` e `button:disabled` usam #3b4f48. Contrastes medidos: **8,00:1** sobre #f5f5ef e **7,34:1** sobre #e8ece8, ambos acima de 7:1. A mudança de cor foi limitada aos dois seletores afetados.
- Reteste em Chrome 154.0.8037.98, nas seis dimensões originais: dicas do anúncio, loja e checkout; sete painéis de detalhes; fechamento por clique e retorno de foco. **60 verificações de painel aprovadas**, mais seis registros de contraste. A inversão do viewport com dicas abertas também manteve o fechamento visível em todos os casos. Sem overflow horizontal nas verificações executadas.
- Capturas novas preservadas em `depois/`; capturas anteriores mantidas. Inspeção visual adicional das dicas no final em 320×568 e 667×375.
- Dados, dimensões, razão de contraste, geometria do fechamento e SHA-256 do CSS corrigido em `depois/reteste.json`. Script: `reteste-correcoes.cjs`.
- V10 e as duas combinações de V21 anteriormente reprovadas passaram no reteste. As pendências de celulares reais, zoom de 200%, contenção completa de foco e compartilhamento nativo continuam abertas. O reteste não declara aprovação integral nem conformidade AAA.

## Ambiente e rastreabilidade

- Windows; Google Chrome instalado, versão 154.0.8037.98, controlado por Playwright em modo headless. Não foi usado Chromium baixado pelo Playwright.
- Aplicação existente em http://localhost:8080; processo Node identificado antes da execução. Servidor preservado.
- Viewports em pixels CSS: 320×568, 375×667, 390×844, 768×1024, 1366×768 e 667×375. Contextos novos, sem dados pessoais, seleção da primeira alternativa de cada pergunta.
- Renderização padrão, deviceScaleFactor 1, sem alteração de zoom. Viewport automatizado não simula toque, teclado virtual ou navegador de celular real.
- Identificação da cópia por SHA-256 de HTML, JS e CSS em `medicoes.json`, junto à versão do navegador. Sem identificação de commit nesta execução.
- 54 estados de tela medidos (nove telas × seis dimensões), 162 registros no arquivo principal, capturas PNG, medições complementares e oito testes existentes de modelo aprovados.
- Scripts de reprodução: `executar-qa.cjs` e `complementar-qa.cjs`. Usam `QA_PLAYWRIGHT` apontando para a instalação temporária do Playwright; executar da raiz do projeto. Não instalaram dependências no projeto.

## Falhas e observações

### F01 — Fechamento das dicas desaparece ao rolar — média

V10, 320×568, dicas da loja. Abrir “Ver dicas de segurança” e rolar o painel até o fim: o botão “Fechar” fica fora da área visível. ScrollTop 408px, scrollHeight 891px, clientHeight 483px. O conteúdo final pode ser lido, mas é necessário voltar ao início para fechar por toque. Esc continua funcionando. Não há bloqueio absoluto.

Evidência: `V10_dicas-final-viewport.png` e `complementar.json`. Correção sugerida: manter o cabeçalho/fechamento visível e fazer somente o corpo rolar. Reteste pendente, pois não foi solicitada implementação.

### F02 — Contraste abaixo da meta do projeto — alta

V21: texto #465b54 sobre #f5f5ef, razão **6,65:1**, abaixo de 7:1. Exemplo: “Oficina de cidadania digital” no cabeçalho amplo. Texto #465b54 sobre #e8ece8 no botão “Cartão indisponível”, razão **6,10:1**, também abaixo de 7:1. O botão usa 18px em negrito, abaixo do limiar de texto grande definido pelo roteiro.

Evidência: `contraste.json` e estilos computados em `medicoes.json`. Razões calculadas pela luminância relativa sRGB das cores computadas; não deduzidas das capturas. Correção sugerida: escurecer o texto ou clarear o fundo até atingir a meta. Reteste pendente. As demais combinações amostradas passaram; a análise não cobre todos os estados nem texto em SVG.

### O01 — Foco do painel requer validação adicional

V13: o foco retorna ao acionador após Esc em todos os painéis testados. Ao percorrer Tab/Shift+Tab, alguns registros têm `document.activeElement = BODY`, intercalado com DIALOG e botão de fechar. Nenhum controle subjacente recebeu foco no ciclo complementar. Isso pode corresponder ao foco no navegador e não prova fuga para conteúdo da página, mas também não comprova a exigência literal de foco sempre dentro do painel. Manter essa parte pendente para inspeção no Chrome visível.

Evidências: `teclado.json`, `medicoes.json`. Foco visível do botão inicial por Tab: contorno #805200, sólido, 4px; captura `V13_tab-foco.png`. O registro de foco por `.focus()` em `complementar.json` não representa `:focus-visible` e não foi usado para reprovar esse estado.

## Cobertura por teste

| Teste | Resultado | Evidência e limites |
| --- | --- | --- |
| V01–V09 | Passou nas medições de layout; revisão visual parcial | PNGs de cada tela nas seis dimensões; revisão visual representativa de 320px, incluindo início e fim. Sem overflow horizontal nas 54 medições. Inspeção humana detalhada de todas as regiões nos demais tamanhos pendente. |
| V10 | Falhou | F01. Abertura e fechamento por Esc nas três etapas executados em todos os tamanhos. |
| V11 | Passou nos comportamentos exercitados | Endereço, preço, avaliações, empresa, urgência, opções de pagamento e destinatário; fechamento e retorno de foco registrados. |
| V12 | Parcial | Capturas até o fim e espaço inferior nas telas com dicas fixas; revisão representativa em 320px. Não houve varredura geométrica de sobreposição em todas as posições de rolagem. |
| V13 | Parcial/pendente | Foco inicial visível e retorno ao acionador; contenção completa e ordem de teclado em todas as telas pendentes (O01). |
| V14 | Parcial | Seleção de radios, botão indisponível e foco por Tab exercitados; pressionado e contraste de todos os estados pendentes. |
| V15 | Passou em 320×568 com relógio controlado | Relógio avançado 301s por Playwright; mostra “Oferta encerrada. Você pode continuar a atividade.” Comprar continua levando ao checkout. `V15_timer-zero.png`. Não foi espera real de cinco minutos. |
| V16 | Parcial | Viewport invertido com dicas abertas nos seis tamanhos; PNGs `V16_painel_orientacao`. Não equivale a giro físico, e rolagem final dos painéis em cada orientação continua pendente. |
| V17 | Passou | Quiz inicial e final incompletos exibem mensagem e focam q0; completar permite continuar em seis tamanhos. Capturas `pre_incompleto`/`post_incompleto`. |
| V18 | Parcial | Copiar exibiu mensagem de sucesso; compartilhar foi acionado. Cancelamento nativo, conferência por colagem e falha de permissão com alternativa manual pendentes. |
| V19 | Passou nas telas amostradas | Nenhum texto medido abaixo de 18px nem título abaixo de 22px. Valores por elemento em `medicoes.json`. Fontes de todos os painéis não foram coletadas. |
| V20 | Passou para botões, links e labels medidos | Altura ≥48px nas 54 telas. Radio mede 24px, com label clicável ≥52px; esse label é a área de toque. Espaçamento e todos os controles dos painéis ainda exigem revisão completa. |
| V21 | Falhou/parcial | F02; cores e razões em `contraste.json`. Estados normal, indisponível e cores presentes nos quizzes/resultados amostrados. Foco, pressionado e todas as combinações dos painéis pendentes. |
| V22 | Pendente | Zoom de página 200% e ampliação de texto 200% do navegador não executados. A captura CSS exploratória não equivale a esses testes e não sustenta aprovação ou falha. |
| V23 | Passou em largura padrão; ampliação pendente | Nenhuma rolagem horizontal nas nove telas × seis viewports. Refluxo com zoom/texto 200% e medição completa dos painéis pendentes. |
| V24 | Parcial | Imagens carregaram; proporções computadas registradas. Ilustração visualmente conferida em 320px. Infográfico ainda não fornecido; guia textual está presente. Nitidez em celulares reais pendente. |

## Percursos

Investigação com todos os detalhes, dicas nas três etapas, compra rápida sem inspeções, desistência no anúncio/loja/checkout e reinício foram exercitados nos seis tamanhos. Os três pontos de desistência e a compra rápida chegaram ao resultado. Reinício retorna às boas-vindas sem radios marcados. Nenhum erro JavaScript de página foi capturado no percurso principal. Capturas dos espelhos ficam em `percurso_*`; registros de conclusão em `medicoes.json`.

O espelho após investigação e os resultados têm conteúdo longo; há evidência em página inteira. A revisão da folha `contato-320.png` abrange início e fim das telas e painéis, sem substituir revisão detalhada de todo conteúdo intermediário.

## Pendências para encerramento

- Android e iPhone reais: não executados, permanecem pendentes. Sem modelo, navegador ou dimensões reais registrados.
- Chrome visível: zoom de página de 200%, ampliação de texto, foco no navegador e revisão detalhada das capturas nos demais tamanhos.
- Compartilhamento nativo, cancelamento, colagem e alternativa manual por falha de permissão.
- Correções F01/F02 e retestes após alterações. Não há evidências “depois”, porque nenhuma correção foi feita.
- T02.3 e T03.3 têm evidências parciais de layout. T03.2 permanece pendente por foco/toque. T10.1–T10.4 e T11.1–T11.3 não foram marcadas concluídas. Não foi declarada conformidade AAA.

**Encerramento:** rodada automatizada concluída; validação integral do roteiro permanece aberta pelas falhas e pendências documentadas.
