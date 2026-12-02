# Compras Seguras — Tasks do retorno da avaliação

Objetivo: facilitar o uso no celular, especialmente por pessoas idosas, esclarecer o uso dos dados e ampliar os cenários educativos. As dez tasks abaixo são propostas de implementação. Os caminhos indicam arquivos existentes, salvo quando a task prevê um novo componente.

## 1. Acessibilidade e clareza no celular

### T01 — Aumentar fontes e áreas de toque

- **Onde:** [css/main.css](../css/main.css), nos estilos responsivos dos botões, opções dos questionários, links e controles dos painéis. Conferir as telas renderizadas por [js/app.js](../js/app.js), das boas-vindas ao resultado.
- **Entrega:** aumentar a legibilidade e o espaçamento dos controles principais.
- **Aceite:** em 360 px de largura, os controles principais têm área de toque de pelo menos 44 × 44 px e as ações podem ser concluídas sem rolagem horizontal.

### T02 — Encurtar textos e destacar pistas

- **Onde:** [js/app.js](../js/app.js), no guia, nos questionários, nas dicas de anúncio, loja e checkout e no resultado. Editar perguntas, explicações e pistas em [js/model.js](../js/model.js) e os destaques em [css/main.css](../css/main.css).
- **Entrega:** encurtar instruções e feedbacks. Dar destaque aos controles de investigação e explicar as pistas na devolutiva.
- **Aceite:** cada tela indica a próxima ação. A devolutiva explica por que cada pista importa e os destaques são compreensíveis sem depender de cor.

### T03 — Adicionar a opção “Ouvir explicação”

- **Onde:** [js/app.js](../js/app.js), nas instruções de `guide` e `quiz()`, nos feedbacks de `mirror` e `result` e nos painéis abertos por `openPanel()`. Estilizar os controles em [css/main.css](../css/main.css).
- **Entrega:** disponibilizar narração em português sob demanda, usando os textos das instruções e dos feedbacks.
- **Aceite:** o usuário pode iniciar e interromper a leitura. A reprodução para ao sair da tela ou fechar o painel. O texto permanece disponível quando o áudio estiver indisponível.

### T04 — Criar um guia de primeiro acesso

- **Onde:** [js/app.js](../js/app.js), na tela `welcome` e no mecanismo de painel `openPanel()`. Usar o diálogo de [index.html](../index.html) e os estilos de [css/main.css](../css/main.css).
- **Entrega:** mostrar como iniciar, investigar a oferta, tomar uma decisão e consultar o feedback. Manter o conteúdo de segurança da etapa `guide`.
- **Aceite:** o guia de uso pode ser pulado e reaberto. Quem chega pela primeira vez consegue identificar como começar.

## 2. Modo rápido e transparência dos dados

### T05 — Criar um modo rápido

- **Onde:** [js/app.js](../js/app.js), na seleção em `welcome`, na navegação `stages` e `go()`, em `quiz()` e no resultado. Definir a seleção de perguntas e a pontuação em [js/model.js](../js/model.js).
- **Entrega:** oferecer dois percursos. O rápido reduz perguntas e etapas e mantém investigação, decisão e feedback. Ajustar o indicador de progresso ao percurso selecionado.
- **Dados:** se o modo rápido tiver resultados coletados, adaptar [js/storage.js](../js/storage.js), [firestore.rules](../firestore.rules) e o painel da T07 para validar e distinguir os modos. As validações atuais esperam três respostas por questionário. Tratar registros anteriores como modo completo na leitura dos resultados.
- **Aceite:** a escolha é feita antes do início, ambos os percursos terminam com feedback e o modo rápido exige menos interações. Se houver coleta dos dois modos, o painel deixa claro o denominador das notas e apresenta comparações por modo.

### T06 — Explicar o que é salvo e quem tem acesso

- **Onde:** [js/app.js](../js/app.js), em `welcome`, próximo ao seletor de faixa etária e antes de começar. Conferir a gravação local em `save()`, o envio em [js/storage.js](../js/storage.js), os eventos em [js/analytics.js](../js/analytics.js) e as permissões em [firestore.rules](../firestore.rules).
- **Entrega:** explicar em linguagem simples quais dados são guardados no navegador ou enviados, para que servem e quem pode vê-los. Posicionar o aviso antes da primeira coleta descrita.
- **Aceite:** o texto corresponde ao fluxo e às permissões efetivamente publicados. A descrição do acesso público acompanha a entrega da T07.

### T07 — Exibir apenas resultados agregados no painel público

- **Onde:** [js/results.js](../js/results.js), em `load()`, na renderização dos gráficos e na exportação CSV. Atualizar os rótulos em [resultados.html](../resultados.html) e as permissões de leitura em [firestore.rules](../firestore.rules).
- **Entrega:** implementar a agregação em um componente confiável antes de entregar os dados ao navegador, mantendo os filtros públicos que puderem operar sobre totais. Atualizar o CSV para exportar agregados e restringir a leitura pública da coleção `participacoes`.
- **Contexto verificado:** o código local consulta a coleção diretamente, exporta uma linha por participação e contém regras que permitem leitura pública. Conferir a configuração publicada durante a implementação.
- **Aceite:** sem login, painel, CSV e consultas públicas retornam somente resultados agregados. A leitura direta de participações individuais é bloqueada e o envio de uma participação concluída continua funcionando.

## 3. Cenários e níveis de dificuldade

### T08 — Adicionar níveis fácil, médio e difícil

- **Onde:** [js/model.js](../js/model.js), na definição dos dados do cenário e no estado de `Session`. Integrar a escolha e a progressão em [js/app.js](../js/app.js), nas boas-vindas e no feedback.
- **Entrega:** associar pistas e explicações a cada nível. Começar com sinais mais evidentes e avançar para sinais mais sutis. Planejar os níveis junto com a T09.
- **Aceite:** há pelo menos um cenário concluível por nível. O feedback corresponde às pistas do cenário jogado e indica como avançar.

### T09 — Adicionar cenários de rede social e WhatsApp

- **Onde:** [js/model.js](../js/model.js), no conteúdo das pistas e feedbacks. Integrar as telas de investigação, decisão e resultado em [js/app.js](../js/app.js). Usar [css/main.css](../css/main.css) para o layout das telas fictícias. A compra simulada continua usando o catálogo em [js/offers.js](../js/offers.js).
- **Entrega:** adicionar uma promoção falsa em rede social e uma mensagem suspeita no WhatsApp. Cada cenário tem pistas, uma decisão e uma orientação prática.
- **Aceite:** os dois cenários são concluídos dentro do site, sem abrir ofertas externas ou enviar mensagens. A navegação e a devolutiva funcionam também no cenário de compra.

## 4. Validação

### T10 — Testar o fluxo com participantes

- **Onde:** em `index.html`, no primeiro acesso, na escolha de percurso, na investigação e no feedback. Em `resultados.html`, conferir a consulta e o CSV agregados. Registrar os achados em [docs/validacao.md](validacao.md).
- **Entrega:** observar pessoas usando o site no celular, incluindo pessoas idosas. Registrar trechos que exigiram ajuda, dúvidas e pontos de abandono. Corrigir e retestar os principais bloqueios.
- **Aceite:** os registros cobrem guia, modo rápido, áudio, decisão e feedback. A validação técnica também verifica o painel público e a exportação. Os problemas retestados têm resultado registrado.

## Ordem de execução

1. Fazer T01–T04 para melhorar as telas compartilhadas.
2. Trabalhar T05 em paralelo com T06 e T07, alinhando como os modos aparecerão nos resultados.
3. Planejar e implementar T08 e T09 em conjunto.
4. Executar T10 com os fluxos revisados.

Fonte: retorno da avaliação da Equipe 7, “Simulação de golpes digitais”.
