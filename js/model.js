export const VERSION='1.0.0';
export const preQuestions=[
 {objective:'Preço e pressa',text:'A Casa Brisa anuncia um desconto que acaba hoje. O que você faria antes de comprar?',options:['Pagar logo para garantir o preço.','Parar e comparar a oferta em canais oficiais.','Confiar porque o anúncio tem uma foto bonita.'],correct:1,explanation:'Preço muito baixo e urgência pedem uma pausa. Compare em canais oficiais acessados por você.'},
 {objective:'Endereço e empresa',text:'Você nunca comprou na Casa Brisa. Como conferiria se a loja é verdadeira?',options:['Olhar apenas as estrelas das avaliações.','Conferir só o cadeado do endereço.','Comparar o endereço com o canal oficial e verificar os dados da empresa.'],correct:2,explanation:'Cadeado e estrelas não comprovam a identidade da loja. Confira o endereço completo e os dados em fontes independentes.'},
 {objective:'Pagamento e destinatário',text:'No pagamento da Casa Brisa, o Pix aparece em nome de outra pessoa. O que fazer?',options:['Interromper e verificar a relação do destinatário com a loja.','Pagar porque o desconto é grande.','Ignorar o nome porque qualquer Pix é seguro.'],correct:0,explanation:'A exigência de pagamento por Pix e um destinatário sem vínculo comprovado com a loja são sinais para interromper a compra e investigar.'}
];
export const postQuestions=[
 {objective:'Preço e pressa',text:'A oferta da Casa Brisa diz “últimas 2 unidades”. Como agir diante da pressa?',options:['Confiar porque há muitas curtidas.','Pagar antes de comparar.','Parar e comparar em canais oficiais.'],correct:2,explanation:preQuestions[0].explanation},
 {objective:'Endereço e empresa',text:'O endereço parece dizer Casa Brisa, mas usa “br1sa”. Como verificar a loja?',options:['Conferir o endereço completo e os dados da empresa em fontes independentes.','Confiar apenas no cadeado.','Confiar nas avaliações publicadas na própria página.'],correct:0,explanation:preQuestions[1].explanation},
 {objective:'Pagamento e destinatário',text:'O cartão está indisponível e o Pix vai para uma pessoa física. O que você faria?',options:['Pagar para aproveitar o desconto.','Interromper e verificar o vínculo antes de decidir.','Confiar porque aparece um nome no pagamento.'],correct:1,explanation:preQuestions[2].explanation}
];
export const risks=[
 {key:'inspecionou_preco',title:'Preço muito abaixo do anunciado',detail:'Produto da simulação: de R$ 799 por R$ 199. Oferta criada para esta atividade.',explanation:'Um desconto muito grande merece comparação em canais oficiais. O preço, isoladamente, não prova fraude.'},
 {key:'inspecionou_urgencia',title:'Pressão do relógio',detail:'O anúncio diz “apenas 2 unidades”. O relógio é fictício e a atividade continua quando ele termina.',explanation:'Contagem regressiva e escassez podem pressionar uma decisão. Você pode parar e investigar, mesmo quando a oferta diz que está acabando.'},
 {key:'inspecionou_url',title:'Endereço parecido com o de uma loja',detail:'Endereço simulado: ofertas-casa-br1sa.invalid. Compare com o nome Casa Brisa. Este texto não é um link e não abre outro site.',explanation:'O número 1 no lugar da letra i e palavras extras podem imitar outro endereço. Digite o endereço oficial por conta própria; o cadeado não comprova a identidade da loja.'},
 {key:'inspecionou_empresa',title:'Dados da empresa',detail:'Casa Brisa Comércio. CNPJ informado: 00.000.000/0000-00. Endereço: Rua da Simulação, 000. Atendimento: não informado. Trocas: “fale com a loja”, sem canal.',explanation:'Um CNPJ escrito na página não confirma legitimidade. Verifique registro, endereço, atendimento e políticas em fontes independentes. Aqui os dados são inválidos e os canais incompletos.'},
 {key:'inspecionou_avaliacoes',title:'Avaliações sem verificação',detail:'A loja exibe oito comentários atribuídos a Mariana Souza, Paulo Henrique, Luciana Ferreira, Carlos Eduardo, Renata Oliveira, André Santos, Camila Ribeiro e Juliana Costa. Todos têm 5 estrelas, sem data, foto ou confirmação de compra.',explanation:'Elogios uniformes na própria loja não comprovam reputação. Busque opiniões independentes e histórico de atendimento.'},
 {key:'inspecionou_pagamento',title:'Pix exclusivo e cartão indisponível',detail:'A loja oferece 50% de desconto no Pix: R$ 99,50. Cartão indisponível: “sistema em manutenção, use Pix”. Não há outra forma de pagamento.',explanation:'Desconto condicionado e pressão para usar apenas Pix pedem atenção. Não escolha uma forma de pagamento só porque a loja insiste.'},
 {key:'inspecionou_destinatario',title:'Destinatário diferente da empresa',detail:'Destinatário ilustrativo: Pessoa Exemplo da Simulação. Tipo: pessoa física. Relação com Casa Brisa: não informada. Nenhuma chave ou código Pix é disponibilizado.',explanation:'O destinatário é diferente da empresa e seu vínculo não foi explicado. Confira quem recebe e interrompa se a relação não puder ser verificada.'}
];
export const shareText=`Gostou da oferta? Antes de comprar, siga 3 passos para uma compra segura!

PARE: O preço está bom demais para ser verdade? Estão pedindo para você comprar rápido? Cuidado! Pode ser um golpe.

CONFIRA: O site é verdadeiro? A empresa é confiável? Veja as avaliações de outros compradores e confira quem vai receber seu dinheiro.

COMPRE: Está tudo certo? Agora sim, aproveite sua compra! Mas, se algo parecer estranho, é melhor não arriscar.

Lembre-se: a melhor oferta é aquela em que você compra com segurança!

Que tal colocar seus conhecimentos à prova?

Participe da nossa simulação interativa e descubra se você consegue identificar uma oferta suspeita antes de cair em um golpe!

Acesse a simulação pelo link:

https://matheusthurow.github.io/seguran-a-/`;
export function score(questions,answers){return questions.reduce((n,q,i)=>n+(q.correct===answers[i]?1:0),0)}
export class Session {
 constructor({now=()=>performance.now(),id=()=>crypto.randomUUID(),save=()=>{},onEvent=()=>{}}={}){this.now=now;this.save=save;this.onEvent=onEvent;this.start=now();this.data={version:VERSION,id:id(),events:[],mode:'full',level:'easy',pre:null,post:null,outcome:null,analysisMs:0};this.stage='welcome';this.visible=true;this.segment=null;this.firstBuy=null;this.decided=false;this.stageTimes={welcome:0};this.stageStarted=this.start;}
 accumulateStage(){if(this.stageStarted!==null){this.stageTimes[this.stage]=(this.stageTimes[this.stage]||0)+Math.max(0,this.now()-this.stageStarted);this.stageStarted=null}}
 changeStage(stage){this.accumulateStage();this.stage=stage;this.stageTimes[stage]??=0;this.stageStarted=this.visible?this.now():null;this.persist()}
 finishStageTimes(){this.accumulateStage();for(const [stage,duration] of Object.entries(this.stageTimes)){if(stage==='result')continue;this.event('tempo_etapa_'+stage,{durationMs:Math.round(duration)})}}
 persist(){this.save(this.data)}
 event(name,extra={}){if(this.data.events.some(e=>e.name===name))return;this.data.events.push({name,stage:this.stage,elapsedMs:Math.max(0,Math.round(this.now()-this.start)),...extra});this.persist();try{this.onEvent(this.data.events.at(-1),this.data)}catch{}}
 enterStore(){if(this.segment===null&&!this.decided){this.segment=this.visible?this.now():null;this.event('entrou_na_loja')}}
 analysis(){return this.data.analysisMs+(this.segment===null?0:this.now()-this.segment)}
 visibility(visible){this.accumulateStage();this.stageStarted=visible?this.now():null;if(!visible&&this.segment!==null){this.data.analysisMs+=this.now()-this.segment;this.segment=null}this.visible=visible;if(visible&&!this.decided&&this.data.events.some(e=>e.name==='entrou_na_loja'))this.segment??=this.now();this.persist()}
 buy(){if(this.firstBuy!==null)return;this.firstBuy=this.analysis();this.event('clicou_comprar',{analysisMs:Math.round(this.firstBuy)});if(this.firstBuy<15000)this.event('compra_precipitada')}
 decide(outcome){
  const accepted=this.data.level==='easy'?'aceitou_pix_suspeito':'aceitou_oferta_suspeita';
  const decisionEvent=outcome==='purchase'?accepted:'desistiu_por_suspeita';
  if(this.decided){
   if(this.data.mode!=='quick'||this.data.outcome===outcome)return;
   const previousEvent=this.data.outcome==='purchase'?accepted:'desistiu_por_suspeita';
   this.data.events=this.data.events.filter(event=>event.name!==previousEvent);
   this.data.outcome=outcome;
   this.event(decisionEvent);
   return;
  }
  this.data.analysisMs=Math.round(this.analysis());
  this.segment=null;
  this.decided=true;
  this.data.outcome=outcome;
  this.event(decisionEvent);
  this.event('tempo_total_analise',{valueMs:this.data.analysisMs});
  this.persist();
 }
 quiz(kind,answers){const questions=questionsFor(kind,this.data.mode,this.data.level);this.data[kind]={answers:[...answers],score:score(questions,answers)};if(kind==='post')this.finishStageTimes();this.event(kind==='pre'?'respondeu_quiz_inicial':'respondeu_quiz_final');this.persist()}
 has(name){return this.data.events.some(e=>e.name===name)}
}
export const scenarios={
 easy:{level:'Fácil',label:'Compra em loja',title:'Compra em loja fictícia',risks},
 medium:{level:'Médio',label:'Promoção em rede social',title:'Promoção em rede social',sender:'Casa Brisa Outlet',handle:'@casabrisa.outlet',domain:'brisa-beneficios.invalid',message:'Sua cozinha merece um upgrade! Na Semana do Consumidor, a air fryer está com frete grátis. Toque em Reservar oferta para garantir a sua.',risks:[
  {key:'inspecionou_url',title:'Comparar perfil e endereço',detail:'O perfil usa @casabrisa.outlet e o formulário fica em brisa-beneficios.invalid.',explanation:'O nome e o logotipo podem ser copiados. Abra o perfil oficial por conta própria e procure a promoção no site da loja.'},
  {key:'inspecionou_avaliacoes',title:'Conferir os comentários',detail:'Os elogios são parecidos e o perfil não aceita novos comentários.',explanation:'Curtidas e elogios podem ser fabricados. Busque relatos independentes antes de confiar.'},
  {key:'inspecionou_empresa',title:'Conferir o formulário',detail:'A reserva pede CPF e telefone antes de mostrar as condições da promoção.',explanation:'Dados pedidos antes de explicar a oferta podem ser usados em outros golpes. Pare e confirme a campanha no canal oficial.'}
 ]},
 hard:{level:'Difícil',label:'Mensagem no WhatsApp',title:'Mensagem no WhatsApp',sender:'Atendimento Casa Brisa',domain:'rastreio-casabrisa.invalid',messages:['Oi! Tudo bem? Sou da equipe de entregas da Casa Brisa. Seu pedido chegou ao centro de distribuição da sua cidade, mas o complemento do endereço ficou pendente.','Para manter a entrega de hoje, confirme o complemento no portal abaixo. O sistema pode pedir uma taxa de atualização de R$ 4,90.'],risks:[
  {key:'inspecionou_empresa',title:'Conferir o remetente',detail:'O contato tem foto da loja, mas o número difere do que aparece no comprovante do pedido.',explanation:'O nome e a foto não identificam o remetente. Confira o pedido no aplicativo ou telefone que você já conhece.'},
  {key:'inspecionou_url',title:'Conferir o portal indicado',detail:'O endereço é rastreio-casabrisa.invalid, diferente do domínio informado no pedido.',explanation:'Palavras familiares podem disfarçar outro domínio. Acesse o rastreio diretamente pelo pedido original.'},
  {key:'inspecionou_destinatario',title:'Conferir a taxa',detail:'A cobrança é pequena, vai para uma pessoa física e não consta no pedido.',explanation:'Uma taxa pequena pode parecer plausível. Verifique a cobrança e o destinatário no canal oficial antes de pagar.'}
 ]}
};
const contextualQuestions={
 medium:{
  pre:[
   {objective:'Perfil e site oficial',text:'Você vê uma promoção da Casa Brisa Outlet no seu feed. Como confirmar quem publicou?',options:['Confiar na publicação porque ela é patrocinada.','Procurar a loja pelo endereço oficial que você já conhece.','Conferir se o anúncio tem o logotipo da loja.'],correct:1,explanation:'Um perfil pode copiar o nome e a marca. Busque a campanha no canal oficial acessado por você.'},
   {objective:'Comentários e reputação',text:'A promoção aparece com muitos elogios. O que vale a pena conferir?',options:['Se a foto de perfil parece profissional.','Se os elogios repetem a palavra “recomendo”.','Se compradores relatam a mesma experiência em fontes independentes.'],correct:2,explanation:'Curtidas e elogios na própria publicação podem ser manipulados. Procure relatos fora dela.'},
   {objective:'Dados no formulário',text:'O botão de reserva pede seu CPF antes de mostrar as condições. Como agir?',options:['Pausar e verificar se a campanha e o pedido de dados são legítimos.','Preencher, já que ainda não pediu o cartão.','Informar o CPF para descobrir o preço e decidir depois.'],correct:0,explanation:'Confira a oferta e a finalidade do formulário antes de fornecer dados pessoais.'}
  ],
  post:[
   {objective:'Perfil e site oficial',text:'O anúncio de @casabrisa.outlet aponta para brisa-beneficios.invalid. Como verificar a oferta?',options:['Abrir o perfil oficial por conta própria e procurar a campanha no site da loja.','Confiar porque o endereço tem a palavra “brisa”.','Usar o selo Patrocinado como prova de que o perfil é oficial.'],correct:0,explanation:'O perfil e o domínio podem imitar a marca. Confirme pelo canal da empresa que você já conhece.'},
   {objective:'Comentários e reputação',text:'Os elogios da promoção são parecidos e novos comentários estão bloqueados. O que fazer?',options:['Usar o número de curtidas como prova.','Pesquisar a reputação da loja fora da publicação.','Supor que todas as reservas foram entregues.'],correct:1,explanation:'A publicação pode mostrar só reações favoráveis. Relatos independentes ajudam a verificar a oferta.'},
   {objective:'Dados no formulário',text:'A reserva da air fryer pede CPF e telefone antes de informar as condições. Qual é a melhor reação?',options:['Enviar só o CPF.','Preencher para garantir o frete grátis e checar depois.','Sair do formulário e confirmar a promoção e a finalidade dos dados com a loja.'],correct:2,explanation:'O formulário pode servir para coletar dados para outros golpes. Confira a campanha antes de preencher.'}
  ]
 },
 hard:{
  pre:[
   {objective:'Identidade do remetente',text:'No WhatsApp, um novo contato diz que é da loja e fala da sua entrega. Como confirmar?',options:['Responder e pedir que confirme o nome da loja.','Abrir o pedido no aplicativo ou no site em que você comprou.','Confiar se o contato tiver a foto da loja.'],correct:1,explanation:'O perfil pode imitar a loja. Use um canal que você já conhece para conferir o pedido.'},
   {objective:'Endereço de rastreio',text:'Uma mensagem envia um portal para corrigir seu endereço. Onde conferir o rastreio?',options:['No pedido original, acessado pelo seu histórico de compras.','No endereço enviado na conversa.','Em qualquer página que tenha o nome da loja.'],correct:0,explanation:'O histórico de compras dá acesso ao rastreio registrado pela loja, sem depender do endereço recebido.'},
   {objective:'Taxa e destinatário',text:'O contato cobra um valor pequeno para liberar a entrega. O que você faria?',options:['Pagaria porque o valor é baixo.','Pediria que o contato enviasse outra chave.','Conferiria a taxa e o destinatário no canal oficial antes de pagar.'],correct:2,explanation:'Uma cobrança pequena pode parecer plausível. Confira se ela existe e quem recebe.'}
  ],
  post:[
   {objective:'Identidade do remetente',text:'A foto é da Casa Brisa, mas o telefone difere daquele no comprovante. Como responder?',options:['Usar o telefone do comprovante ou consultar o pedido no aplicativo original.','Confiar porque o contato sabe que há uma entrega.','Enviar o endereço completo para confirmar o cadastro.'],correct:0,explanation:'Nome, foto e contexto podem ser imitados. Verifique a mensagem pelo contato do seu pedido.'},
   {objective:'Endereço de rastreio',text:'O endereço rastreio-casabrisa.invalid é diferente do informado no pedido. Qual rota é mais segura?',options:['Usar o endereço da conversa porque parece próprio para rastrear.','Copiar o endereço da conversa para outro navegador.','Abrir o rastreio pelo pedido original.'],correct:2,explanation:'O nome da loja em um endereço não comprova que ele pertence à empresa.'},
   {objective:'Taxa e destinatário',text:'A taxa de R$ 4,90 não aparece no pedido e o destinatário é uma pessoa física. O que fazer?',options:['Pagar porque é uma taxa pequena.','Interromper e verificar a cobrança e o destinatário com a loja.','Pagar e enviar o comprovante ao contato.'],correct:1,explanation:'O baixo valor facilita o golpe. Compare a cobrança e o destinatário com os dados do pedido.'}
  ]
 }
};
export function questionsFor(kind,mode,level='easy'){
 const questions=contextualQuestions[level]?.[kind]||(kind==='pre'?preQuestions:postQuestions);
 return mode==='quick'?questions.slice(0,1):questions;
}
