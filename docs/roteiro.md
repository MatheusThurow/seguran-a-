# Roteiro pedagógico e navegação — 1.0.0

## Conteúdo consolidado

Produto: fritadeira Brisa 4 L, 1.500 W. Loja: Casa Brisa Comércio. Preço de referência anunciado R$ 799; oferta R$ 199; PIX R$ 99,50. Dados inventados: endereço `ofertas-casa-br1sa.invalid`, CNPJ inválido `00.000.000/0000-00`, Rua da Simulação, 000. Destinatário Pessoa Exemplo da Simulação, pessoa física sem vínculo informado. Sem chave PIX. Avaliações A/B/C inventadas, todas 5 estrelas, sem data ou compra verificada.

Matriz implementada em `js/model.js`, na lista `risks`: preço → conferir preço → comparar oferta; pressa → detalhes da oferta → pausar; endereço → conferir endereço → conferir canal oficial e troca de caracteres; empresa/políticas → conferir dados → conferir registro e canais independentes; avaliações → investigar avaliações → reputação externa; PIX/cartão → investigar opções → não ceder à exclusividade; destinatário → conferir destinatário → confirmar vínculo. Todas as explicações são exibidas no espelho, independentemente de inspeção ou desfecho.

Os quizzes têm três objetivos equivalentes: preço e pressa, endereço e empresa, pagamento e destinatário. As perguntas completas e explicações estão em `js/model.js`. Gabarito inicial, índices a partir de 1: 2, 3, 1. Gabarito final: 3, 1, 2. Cada pergunta tem uma única resposta correta. A equivalência de dificuldade é uma proposta editorial e depende de validação com participantes.

## Nove telas e estados

1. Boas-vindas: explica simulação e registro local. Começar leva ao quiz inicial. Não mostra dicas ou gabarito.
2. Quiz inicial: nenhuma seleção inicial; cada grupo permite uma resposta e troca antes do envio. Envio incompleto mantém a tela e foca a primeira pergunta sem resposta. Envio completo guarda respostas e vai ao guia sem gabarito.
3. Guia textual: apresenta os três pilares; continuar vai ao anúncio. Sua apresentação é distinta da consulta durante a simulação.
4. Anúncio: produto, preço e chamada promocional. Visitar leva à loja; desistir leva ao espelho.
5. Loja: endereço, prazo, produto/preço, comprar/desistir, avaliações, rodapé. Inspeções abrem painel sem navegar externamente. Primeiro ingresso inicia o relógio. Rodapé visível tem evento separado da abertura de dados da empresa. Fim da contagem mantém controles disponíveis.
6. Pagamento: resumo, PIX exclusivo, cartão desabilitado com motivo, destinatário. Confirmar ficticiamente ou desistir leva ao espelho; voltar leva à loja sem reiniciar análise ou cronômetro. Abrir checkout não confirma PIX.
7. Espelho: observações reais da sessão, verificações abertas/ausentes e sete explicações de risco. Desistência no anúncio tem análise zero. Continuar leva ao quiz final.
8. Quiz final: mesmos estados de seleção e erro do quiz inicial. Envio completo leva ao resultado.
9. Resultado: totais, comparação por objetivo, perguntas e respostas explicadas de ambos os quizzes; cartão sem dados da sessão; compartilhar/copiar; nova sessão e exclusão do registro salvo.

Painéis usam `dialog` modal: abertura foca Fechar, Tab permanece no modal por comportamento nativo, Escape ou Fechar encerra e devolve foco ao acionador. Cópia manual foca e seleciona o campo de texto. Navegação entre telas foca o título. Dicas ficam no rodapé fixo somente durante anúncio, loja e pagamento; a área principal reserva espaço inferior. Aviso de simulação permanece no topo. Layout mobile tem uma coluna, texto de 18px ou mais e controles de pelo menos 52px. Essas decisões ainda requerem inspeção visual a 320px e zoom.

## Oficina (45–50 minutos)

- 5 min: acolher, explicar que não há dinheiro real e que escolhas ficam localmente. Mostrar como iniciar, sem antecipar os sinais do cenário.
- 5 min: participante responde ao quiz inicial sozinho.
- 5 min: ler o guia com o participante se ele pedir.
- 15 min: participante explora anúncio, loja e pagamento no seu ritmo. Não realizar cliques por ele; não pressionar para comprar. Registrar separadamente toda ajuda recebida, sem nomes no protótipo.
- 10 min: conversar sobre o espelho e aplicar quiz final.
- 5–10 min: revisar dicas, testar cópia/compartilhamento e reinício.

## Piloto a realizar

Convidar 3–5 participantes. Registrar código anônimo, dispositivo/navegador, caminho, necessidade de ajuda e dificuldades de legibilidade/compreensão. Observar compra rápida, investigação completa, desistência, dicas e reinício. Corrigir problemas e repetir os casos afetados. Não interpretar abertura, tempo, pontuação ou rodapé visível como prova de reconhecimento do golpe ou retenção posterior. Piloto e teste independente das instruções permanecem pendentes.
