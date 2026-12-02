# Revisão dos sinais investigados

Revisão em 08/10/2026.

- Consulta direta ao Firestore: duas participações, ambas sem eventos dos sete sinais. Uma desistiu no anúncio sem entrar na loja; a outra entrou na loja, clicou em comprar e confirmou o Pix sem registros de abertura dos detalhes.
- Navegação real no aplicativo local: os sete botões abriram os painéis. O resumo da sessão marcou todos como “Detalhes abertos durante a atividade”.
- Teste automatizado: os eventos únicos são preservados por participation(), a função que monta o documento enviado ao Firestore. O código real de renderização do painel contou uma sessão com sete sinais e outra sem sinais como 50% em cada sinal.
- A aplicação só envia a participação ao concluir o questionário final. Sessões incompletas não aparecem no painel. O teste de navegação foi encerrado antes do questionário final e não criou uma participação no Firestore.
- Ler os elementos visíveis ou abrir dicas não gera inspecionou_preco, inspecionou_empresa etc. A métrica conta apenas abertura dos detalhes pelos botões específicos. O texto da seção foi ajustado para explicar isso.

Não foi encontrada falha no registro dos sete cliques ou na contagem. A inexistência de eventos nos documentos históricos não permite provar que não houve interação numa versão anterior ou reconstruir cliques não registrados. Nenhum dado histórico foi alterado.

Validação: node --test tests/*.test.mjs — 9 testes aprovados.
