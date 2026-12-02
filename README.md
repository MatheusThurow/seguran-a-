# Compras Seguras

## Apresentação

O **Compras Seguras** é um projeto educativo que utiliza uma simulação de compra online para incentivar a identificação de sinais de risco em ofertas na internet. O participante escolhe o percurso completo ou rápido e investiga uma loja fictícia, uma promoção em rede social ou uma mensagem suspeita no WhatsApp.

A atividade combina perguntas antes e depois da experiência, um guia de segurança e explicações sobre as pistas presentes na simulação. Não há compra, pagamento ou entrega real.

**[Acessar o site](https://matheusthurow.github.io/seguran-a-/)** · **[Consultar os resultados gerais](https://matheusthurow.github.io/seguran-a-/resultados.html)**

## Problema abordado

Descontos expressivos, mensagens de urgência e páginas com aparência convincente podem dificultar a avaliação de uma oferta. O projeto propõe um ambiente de prática no qual o participante pode observar esses elementos e exercitar verificações antes de tomar uma decisão.

## Objetivo geral

Promover a educação para compras online mais seguras por meio de uma experiência interativa de investigação e tomada de decisão.

### Objetivos específicos

- Incentivar a comparação de preços e a reflexão diante de mensagens de urgência.
- Orientar a verificação do endereço da loja, dos dados da empresa e das avaliações.
- Destacar a importância de conferir as condições de pagamento e o destinatário do Pix.
- Apresentar produtos automaticamente conforme a faixa etária informada.
- Comparar o desempenho nos questionários inicial e final.
- Disponibilizar resultados das participações para análise descritiva da atividade.

## Público e personalização

A atividade foi concebida para participantes de diferentes faixas etárias. A faixa é informada na abertura e determina automaticamente o produto apresentado, sem seleção manual do item.

| Faixa etária | Produto apresentado |
|---|---|
| Menores de 18 anos | PlayStation 5 (PS5) |
| 18 a 29 anos | Fritadeira elétrica (Air Fryer) |
| 30 a 44 anos | Máquina de lavar |
| 45 a 59 anos | Geladeira |
| 60 anos ou mais | Jogo de cama |

O mesmo produto acompanha o participante no anúncio, na loja e no resumo do pedido. Os valores apresentados são definidos para a simulação e não representam uma oferta comercial real.

## Funcionamento da atividade

A experiência está organizada em nove etapas:

1. **Boas-vindas:** apresentação da proposta e informação da faixa etária.
2. **Questionário inicial:** três perguntas sobre segurança em compras online.
3. **Guia de segurança:** orientações baseadas em “Pare, confira e compre”.
4. **Anúncio:** apresentação da oferta correspondente à faixa etária.
5. **Loja fictícia:** exploração do produto, preço, endereço, empresa, avaliações e condições da oferta.
6. **Pagamento fictício:** análise do desconto no Pix, da indisponibilidade do cartão e do destinatário.
7. **Revisão das escolhas:** apresentação das interações registradas e explicações dos sinais de risco.
8. **Questionário final:** três perguntas para comparação com o desempenho inicial.
9. **Resultado:** pontuações, respostas explicadas e orientações para compartilhar.

O participante pode desistir por suspeita no anúncio, na loja ou no pagamento e seguir para o encerramento educativo. Também pode consultar dicas durante a investigação.

## Funcionalidades

- Ofertas por faixa etária, com imagens e valores próprios de cada produto.
- Questionários inicial e final, com três questões cada.
- Painéis explicativos sobre sete sinais: preço, urgência, endereço da loja, empresa, avaliações, pagamento e destinatário.
- Consulta de endereço pelo CEP por meio do ViaCEP, com frete e prazo simulados.
- Registro de interações e tempo de análise com a aba visível.
- Comparação das pontuações antes e depois da atividade.
- Cópia e compartilhamento das orientações de segurança.
- Painel público com indicadores, gráficos de barras ou pizza, filtros por mês e faixa etária e exportação de totais em CSV.
- Layout responsivo para diferentes tamanhos de tela.

## Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e layout responsivo |
| JavaScript com módulos | Navegação, regras de oferta, questionários e interações |
| Node.js | Servidor local e execução dos testes automatizados |
| Firebase Authentication | Autenticação anônima para envio das participações |
| Cloud Firestore | Armazenamento e consulta dos resultados |
| Firebase Analytics / Google Analytics 4 | Registro de eventos de uso da atividade |
| ViaCEP | Consulta de endereço a partir do CEP informado |
| Git e GitHub | Versionamento do código |
| GitHub Pages e GitHub Actions | Hospedagem e publicação automatizada |

A aplicação usa HTML, CSS e JavaScript sem framework de interface. Os serviços Firebase são carregados por CDN.

## Dados e resultados

A sessão atual é registrada no armazenamento local do navegador. Ao concluir o questionário final, o sistema tenta enviar ao Firestore as respostas, pontuações, decisão, faixa etária, eventos e tempos da atividade. A interface informa o status do envio e permite tentar novamente em caso de falha. As tentativas usam o mesmo identificador para evitar duplicação.

Não são solicitados nome, documento ou dados bancários. O CEP é enviado ao ViaCEP para consulta; o CEP e o endereço consultado não integram o registro de participação enviado ao Firestore.

O percurso rápido guarda a sessão no navegador. O percurso completo usa Firebase Analytics e envia a participação concluída ao Firestore com autenticação anônima. O painel público mostra totais por faixa etária de meses encerrados para grupos com pelo menos cinco participações. A área administrativa usa e-mail e senha com uma conta autorizada pelo UID em `administradores`. Ela atualiza os gráficos enquanto estiver aberta e inclui o mês atual. No plano Spark, os totais públicos são publicados manualmente.

Recarregar a página inicia uma nova sessão; não há retomada automática da sessão anterior. Uma participação cujo envio falhou não é reenviada automaticamente após recarregar.

## Execução local

**Pré-requisito:** Node.js 22, versão utilizada no fluxo de publicação do projeto.

Na pasta do projeto, execute:

```sh
npm start
```

Acesse **http://localhost:8080/** no navegador. Para encerrar o servidor, pressione `Ctrl+C` no terminal.

Não é necessário instalar dependências para iniciar o servidor local. Abra o site por esse endereço, em vez de abrir o arquivo HTML diretamente, pois a aplicação utiliza módulos JavaScript. As integrações externas precisam de conexão com a internet e de configuração válida do Firebase.

## Organização do código

```text
assets/                 Imagens dos produtos e identidade visual
css/                    Estilos da atividade e do painel de resultados
js/
  app.js                Telas, navegação e interações
  model.js              Questionários, sinais de risco e modelo da sessão
  offers.js             Produtos e preços por faixa etária
  storage.js            Envio das participações ao Firestore
  results.js            Indicadores, filtros, gráficos e exportação
  firebase-app.js       Inicialização do Firebase
  analytics.js          Registro de eventos de uso
  analytics-config.js   Configuração da integração Firebase
index.html              Página principal da atividade
resultados.html         Painel de resultados gerais
server.mjs              Servidor para execução local
firestore.rules         Regras de acesso ao banco
tests/                 Testes automatizados
.github/workflows/      Publicação no GitHub Pages
```

Os arquivos de Supabase mantidos no repositório pertencem a uma integração anterior. O envio atual das participações utiliza Firestore.

## Verificação e limites da avaliação

Para executar a suíte de testes:

```sh
npm test
```

Os testes cobrem a pontuação dos questionários, o registro dos eventos, a contagem de tempo, a seleção de produtos por faixa etária e a consistência das informações renderizadas. Eles não substituem testes de usabilidade com participantes e inspeção visual em diferentes dispositivos.

A comparação entre os questionários descreve o desempenho imediato na sessão. Uma melhora de pontuação não comprova retenção posterior ou eficácia educativa de longo prazo. Da mesma forma, abrir uma pista ou permanecer mais tempo na loja não comprova que o participante reconheceu um risco.

O painel pode conter participações de demonstração e teste. Seus indicadores devem ser interpretados considerando essa possibilidade e a ausência de controle experimental.

## Possibilidades de continuidade

- Realizar uma aplicação piloto com participantes e registrar dificuldades de uso.
- Avaliar a compreensão das perguntas e das explicações apresentadas.
- Ampliar a verificação de acessibilidade e compatibilidade entre dispositivos.
- Separar participações de teste de uma futura coleta acadêmica.
- Avaliar o aprendizado em outro momento, além da comparação imediata.

## Mensagem central

**PARE:** diante de preços muito baixos e pressão para decidir.
**CONFIRA:** endereço oficial, empresa, reputação e destinatário do pagamento.
**COMPRE:** somente depois de verificar; se houver suspeita, interrompa.


## Publicação do painel agregado

A função `publicarResultados` usa o Firebase Admin SDK e roda diariamente às 6h no horário de São Paulo. Ela inclui registros históricos do percurso completo e publica cada mês encerrado uma única vez. O painel e o CSV usam os mesmos grupos publicados.

Com o Firebase CLI autenticado no projeto certo e o plano Blaze já configurado, publique primeiro as regras e a função. Aplique a nova versão do site depois que a coleção agregada estiver disponível. Para a primeira carga histórica, execute manualmente o job dessa função no Cloud Scheduler ou aguarde a próxima execução programada.

```sh
firebase deploy --only firestore:rules,functions --project seguranca-7ff7c
```

Após a publicação, abra o painel em uma janela sem login, confira os filtros e o CSV e verifique que a consulta direta a `participacoes` retorna acesso negado. Em um projeto de teste, use o percurso completo para confirmar gravação e reenvio sem duplicidade.
