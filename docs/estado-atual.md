# Compras Seguras — estado atual do projeto

Atualizado em 1 de dezembro de 2026. Este documento descreve o código local e reúne as evidências de validação, inclusive as pendências da versão publicada.

## Objetivo

O Compras Seguras é um simulador educativo para praticar a investigação de ofertas suspeitas. A atividade combina uma decisão em ambiente fictício, explicações sobre as pistas e questionários antes e depois da experiência. A mensagem central é **Pare, confira e compre**. Compras, pagamentos e entregas são fictícios.

## Percursos

Na abertura, a pessoa escolhe o percurso, o cenário e a faixa etária. O guia de primeiro acesso explica como investigar pistas, tomar uma decisão e concluir a atividade.

| Percurso | Questionário inicial | Questionário final | Registro da sessão |
| --- | --- | --- | --- |
| Rápido | 1 pergunta | 1 pergunta | Navegador |
| Completo | 3 perguntas | 3 perguntas | Navegador, Firestore e eventos no Firebase Analytics |

Os dois percursos usam as mesmas telas de simulação para o cenário escolhido. A loja pode ter até nove etapas. A promoção e o WhatsApp têm sete. A desistência pode antecipar a revisão das escolhas.

1. Boas-vindas e seleção do percurso.
2. Questionário inicial.
3. Guia de segurança.
4. Anúncio, promoção ou mensagem.
5. Loja fictícia, no cenário de loja.
6. Pagamento fictício, se a pessoa decidir comprar na loja.
7. Revisão da decisão e explicação das pistas.
8. Questionário final.
9. Resultado e orientações compartilháveis.

## Cenários

| Nível e cenário | O que a pessoa investiga |
| --- | --- |
| Fácil · Compra em loja | Anúncio, preço, urgência, endereço da loja, dados da empresa, avaliações, formas de pagamento e destinatário do Pix. A loja inclui fotos, avaliações ordenáveis com voto de utilidade, consulta de frete e resumo do pedido. |
| Médio · Promoção em rede social | Perfil e domínio da promoção, comentários com avatares e formulário que solicita dados no contexto fictício. |
| Difícil · Mensagem no WhatsApp | Identidade do remetente, domínio do portal de rastreio e cobrança de uma taxa. O endereço fictício abre uma pista dentro da atividade. |

Na loja, o mesmo produto aparece no anúncio, na página do produto e no resumo do pedido.

| Faixa etária | Produto da loja |
| --- | --- |
| Menos de 18 anos | PlayStation 5 |
| 18 a 29 anos | Fritadeira elétrica |
| 30 a 44 anos | Máquina de lavar |
| 45 a 59 anos | Geladeira |
| 60 anos ou mais | Jogo de cama |

A consulta de CEP usa ViaCEP para preencher o endereço da simulação. O prazo e o frete são ilustrativos. O pagamento apresenta um desconto fictício no Pix, cartão indisponível e um destinatário para investigação. Nenhuma transferência é realizada.

## Interação, feedback e acessibilidade

- A pessoa pode voltar entre etapas, consultar o guia, abrir pistas e interromper a oferta por suspeita.
- No percurso rápido, ao voltar e escolher a decisão oposta, a revisão passa a usar a escolha mais recente. O tempo de análise continua sendo medido até a primeira decisão.
- O nome **Casa Brisa Comércio** usa o destaque visual restaurado e abre o painel sobre a empresa.
- Os painéis podem ser fechados por teclado. Onde a leitura em voz alta está disponível, os controles permitem iniciar e parar a narração em português do Brasil. O texto permanece disponível quando a síntese está indisponível.
- O feedback mostra quais pistas foram abertas, explica os sinais do cenário e compara o desempenho imediato por pergunta e objetivo.
- No resultado, a pessoa pode copiar ou compartilhar as orientações, reiniciar a atividade ou avançar para o nível seguinte quando disponível.

## Dados e painel de resultados

O registro local mantém faixa etária, respostas, pontuações, decisão, eventos e tempos da sessão. Recarregar a página inicia uma nova sessão. O percurso rápido guarda o registro no navegador. No completo, há envio ao Firestore com autenticação anônima, acompanhamento do status e opção de reenvio quando há falha. O CEP é consultado no ViaCEP e o endereço fica fora do registro de participação.

O código local do painel lê totais mensais agregados, oferece filtros por mês e faixa etária, alterna gráficos de barras e pizza e exporta os totais filtrados em CSV. A função de publicação foi configurada para rodar às 6h no horário de São Paulo. Ela publica meses encerrados e inclui grupos de pelo menos cinco participações.

## Acesso e execução

- [Simulador local](http://localhost:8080/)
- [Painel local](http://localhost:8080/resultados.html)
- [Site publicado](https://matheusthurow.github.io/seguran-a-/)
- [Painel publicado](https://matheusthurow.github.io/seguran-a-/resultados.html)

O projeto usa HTML, CSS e JavaScript em módulos, com um servidor Node.js. Na pasta do projeto, use:

```sh
npm start
npm test
```

As integrações com Firebase e ViaCEP dependem de conexão com a internet. Consulte o [README](../README.md) para a organização do código e a publicação.

## Verificações e pendências

- **Código local** — Em 1 de dezembro de 2026, o servidor local respondeu com HTTP 200 e os 15 testes automatizados passaram no Node.js 22.20.0. A suíte cobre questionários, ofertas por faixa etária, eventos, temporização, mudança de decisão no Rápido e agregação de resultados.
- **Rodada anterior no Chrome** — O registro de validação documenta 12 conclusões a 360 px, com os três cenários, ambos os percursos e as duas decisões. Também registra verificações de teclado, narração simulada, ViaCEP simulado, painel e reenvio simulado. Essa rodada antecede a mudança que igualou as telas dos percursos. O comportamento visual completo desse fluxo atualizado ainda precisa de reteste no navegador.
- **Ambiente publicado** — O último registro de validação informa que o painel publicado ainda consultava as participações individuais. Ficaram pendentes a publicação das regras, da função e do painel agregado e a verificação de acesso, gravação e geração programada no ambiente publicado.
- **Celulares e piloto** — Seguem pendentes a verificação em Android e iPhone, a voz audível, o zoom, o compartilhamento nativo e o piloto com participantes, incluindo pessoas idosas.

## Documentação do projeto

- [Registro de validação](validacao.md)
- [Roteiro de testes](roteiro.md)
- [Evidências visuais](evidencias-visuais/relatorio.md)
- [Revisão dos sinais](revisao-sinais.md)
- [Plano de correção](plano-de-correcao.md)
- [Tarefas do retorno da avaliação](tasks-retorno-avaliacao.md)
