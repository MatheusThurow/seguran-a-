# Plano de correção — Compras Seguras

O registro de validação de 1 de dezembro de 2026 documenta 12 fluxos concluídos no Chrome a 360 px e 14 testes automatizados aprovados. As prioridades abaixo tratam os problemas encontrados e os casos que ainda precisam de evidência.

| Prioridade | Ação | Critério de aceite |
|---|---|---|
| P0 — Privacidade em produção | Com acesso autorizado ao Firebase, publicar as regras que bloqueiam a leitura pública de participações individuais. Publicar a função de agregação, gerar a primeira carga e atualizar o painel. | Sem login, a consulta direta a `participacoes` é negada. O painel e o CSV exibem apenas totais mensais por faixa etária, com pelo menos cinco participações por grupo. Em ambiente de teste, o percurso completo grava e pode ser reenviado sem duplicar o registro. |
| P1 — Decisão ao voltar | Permitir alterar a decisão até o envio final. Depois de concluir, mostrar a decisão registrada e oferecer uma nova tentativa. Aplicar a regra aos três cenários nos dois percursos. | Antes da conclusão, voltar e escolher a opção oposta atualiza o feedback e o desfecho salvo. Depois da conclusão, a interface indica como iniciar outra tentativa. Os 12 fluxos diretos continuam funcionando. |
| P1 — Áudio e acessibilidade | Testar a voz real no Android e no iPhone. Revisar o fluxo a 320, 375 e 768 px, com texto ampliado a 200%, uso por teclado e contraste nos estados dos controles. | A voz em português é audível e pode ser interrompida. O texto fica disponível na falha do áudio. Os controles principais mantêm 44 × 44 px, o foco retorna ao fechar painéis e nenhuma ação fica encoberta. Registrar as medidas de contraste conforme o roteiro. |
| P2 — Casos técnicos pendentes | Testar o cronômetro zerado, a desistência no anúncio e na loja, o compartilhamento nativo e seu cancelamento, a cópia manual após falha de permissão e o reinício. | Cada caminho chega ao estado esperado. O cronômetro zerado permite continuar. O cartão contém as orientações sem respostas, notas ou identificadores. O reinício cria uma nova sessão. |
| P2 — Piloto de usabilidade | Observar de 3 a 5 participantes, incluindo pessoas idosas, no próprio celular. Pedir que iniciem sozinhos, escolham o modo rápido, abram uma pista, usem o áudio, decidam e expliquem o feedback com suas próprias palavras. | Registrar a etapa, a ajuda solicitada, as dúvidas e eventuais abandonos. Corrigir os bloqueios, repetir as tarefas afetadas e registrar o resultado. |

## Fechamento

- Registrar em [validação](validacao.md) a versão, o ambiente, o resultado e a evidência de cada reteste.
- Atualizar o status da exportação para **em validação**. O painel atual já oferece CSV agregado e ainda requer verificação no ambiente publicado.
- Encerrar cada item quando houver evidência do respectivo critério de aceite. Identificar integrações simuladas e testes em dispositivos físicos no registro.
