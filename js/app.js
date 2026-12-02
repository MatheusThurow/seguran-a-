import {offerForAgeGroup} from './offers.js';
import {sendParticipation} from './storage.js';
import {track,trackActivity} from './analytics.js';
import {Session,questionsFor,scenarios,risks,shareText} from './model.js';
const app=document.querySelector('#app'),panel=document.querySelector('#panel'),help=document.querySelector('.help');
let session,observer,timer,storeDeadline,trigger;
let navigation=[],quizDrafts={};
const cloudStates=new Map();
async function upload(data){cloudStates.set(data.id,'sending');renderCloud();try{await sendParticipation(data);cloudStates.set(data.id,'saved')}catch{cloudStates.set(data.id,'failed')}renderCloud()}
function renderCloud(){const el=document.querySelector('#cloud-status');if(!el||!session)return;if(quick()){el.textContent=storageFailed?'O navegador não conseguiu salvar esta sessão.':'Percurso rápido salvo neste navegador.';return}const state=cloudStates.get(session.data.id);el.textContent=state==='saved'?'Resultado salvo no Firebase.':state==='sending'?'Salvando resultado…':'O envio não foi concluído. Suas respostas continuam salvas neste navegador.';const retry=document.querySelector('[data-action=retry-cloud]');if(retry)retry.hidden=state!=='failed'}
function activityEvent(event,data){if(data.mode==='quick')return;trackActivity(event,data);if(event.name==='respondeu_quiz_final')upload(structuredClone(data))}
let storageFailed=false,shippingAddress=null,shippingRequest=0;
const escapeHtml=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
function save(data){if(!data.events.some(e=>e.name==='faixa_etaria'))return;try{localStorage.setItem('compras-seguras-session',JSON.stringify(data))}catch{storageFailed=true}}
function fresh(){navigation=[];quizDrafts={};shippingAddress=null;shippingRequest++;session=new Session({save,onEvent:activityEvent});session.visibility(!document.hidden);storeDeadline=null;go('welcome')}
const button=(label,action,secondary=false)=>`<button data-action="${action}"${secondary?' class="secondary"':''}>${label}</button>`;
function offer(){return offerForAgeGroup(session.data.events.find(e=>e.name==='faixa_etaria')?.ageGroup)}
function adArt(){const product=offer();return '<div class="hero-art ad-photo"><img src="'+product.image+'" width="280" height="280" alt="'+product.name+', produto da simulação" style="max-width:100%;height:auto"></div>'}
const scenario=()=>scenarios[session.data.level];
const quick=()=>session.data.mode==='quick';
const sessionQuestions=kind=>questionsFor(kind,session.data.mode,session.data.level);
function offerRisks(){if(session.data.level!=='easy')return scenario().risks;return risks.map(r=>r.key==='inspecionou_preco'?{...r,detail:offer().name+': de R$ '+offer().originalPrice+' por R$ '+offer().salePrice+'. Oferta criada para esta atividade.'}:r.key==='inspecionou_pagamento'?{...r,detail:'A loja oferece 50% de desconto no Pix: R$ '+offer().pixPrice+'. Cartão indisponível: “sistema em manutenção, use Pix”. Não há outra forma de pagamento.'}:r)}
const guide=`<p class="lead">PARE • CONFIRA • COMPRE</p><ol class="checklist"><li><strong>PARE.</strong> Preço muito baixo, contagem regressiva e pressão para pagar merecem uma pausa.</li><li><strong>CONFIRA.</strong> Compare o endereço com o canal oficial. Verifique empresa, atendimento, reputação independente e quem recebe o pagamento. O cadeado não comprova a identidade da loja.</li><li><strong>COMPRE.</strong> Decida depois de verificar. Se houver suspeita, interrompa a compra.</li></ol><p class="muted">Use este guia sempre que precisar conferir uma oferta.</p>`;
const stages=['welcome','pre','guide','ad','store','checkout','mirror','post','result'];
const titles=['','Antes de começar','Guia de segurança','O anúncio','A loja','Pagamento fictício','Suas escolhas','O que você aprendeu','Resultado'];
function route(){
 const investigation=session.data.level==='easy'?['ad','store','checkout']:['ad'];
 return ['welcome','pre','guide',...investigation,'mirror','post','result'];
}
function go(stage,{back=false}={}){
 stopReading();
 const form=app.querySelector('#quiz');
 if(form)quizDrafts[form.dataset.kind]=sessionQuestions(form.dataset.kind).map((_,i)=>{
  const selected=form.querySelector('input[name="q'+i+'"]:checked');
  return selected?Number(selected.value):null;
 });
 if(!back&&navigation.at(-1)!==stage)navigation.push(stage);
 observer?.disconnect();
 clearInterval(timer);
 session.changeStage(stage);
 if(!quick()&&session.has('faixa_etaria'))track('activity_step',{activity_stage:stage});
 app.classList.toggle('store-view',stage==='store');
 app.classList.toggle('checkout-view',stage==='checkout');
 help.hidden=!['ad','store','checkout'].includes(stage);
 const steps=route();
 const title=['ad','pre','post'].includes(stage)&&session.data.level!=='easy'?scenario().label:titles[stages.indexOf(stage)];
 app.innerHTML=`<div class="stage-navigation">${navigation.length>1?'<button class="back-control" data-action="back" aria-label="Voltar à etapa anterior">← Voltar</button>':''}<div class="step"><span>Etapa ${steps.indexOf(stage)+1} de ${steps.length}</span><span>${title}</span></div></div>${screens[stage]()}`;
 if(stage==='welcome'&&session.has('faixa_etaria')){
  app.querySelector('#age-group').value=session.data.events.find(e=>e.name==='faixa_etaria').ageGroup;
  app.querySelector('#mode').value=session.data.mode;
  app.querySelector('#difficulty').value=session.data.level;
  app.querySelectorAll('select').forEach(input=>input.disabled=true);
 }
 const heading=app.querySelector('h1');
 heading.tabIndex=-1;
 heading.focus();
 window.scrollTo(0,0);
 if(stage==='result')renderCloud();
 if(stage==='store'){
  session.enterStore();
  storeDeadline??=performance.now()+299000;
  tick();
  timer=setInterval(tick,1000);
  observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))session.event('inspecionou_rodape')},{threshold:0.5});
  observer.observe(document.querySelector('#store-footer'));
 }
}
function tick(){const el=document.querySelector('#countdown');if(!el)return;const seconds=Math.max(0,Math.ceil((storeDeadline-performance.now())/1000));el.textContent=seconds?`${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`:'Oferta encerrada. Você pode continuar a atividade.'}
function quiz(kind){const qs=sessionQuestions(kind),answers=session.data[kind]?.answers||quizDrafts[kind]||[];return `<h1>${kind==='pre'?'Antes de investigar':'Depois de investigar'}</h1><div data-reading><p data-read-text>${kind==='pre'?'Escolha uma resposta por pergunta e continue.':'Escolha suas respostas para ver as explicações.'}</p>${listenControl}</div><form id="quiz" data-kind="${kind}">${qs.map((q,i)=>`<fieldset><legend>${i+1}. ${q.text}</legend>${q.options.map((option,j)=>`<label><input type="radio" name="q${i}" value="${j}"${answers[i]===j?' checked':''}${session.data[kind]?' disabled':''}><span>${option}</span></label>`).join('')}</fieldset>`).join('')}<p id="quiz-error" class="error" role="alert"></p><button type="submit">${kind==='pre'?'Salvar respostas e continuar':'Ver resultado'}</button></form>`}
const screens={
 welcome:()=>`<h1>Aprenda a reconhecer golpes em ofertas</h1><p class="lead">Escolha o percurso, o cenário e a faixa etária. Depois, selecione Começar.</p><div class="choice-fields"><label for="mode">Percurso</label><select id="mode"><option value="full">Completo • três perguntas por questionário</option><option value="quick">Rápido • uma pergunta por questionário</option></select><label for="difficulty">Cenário e dificuldade</label><select id="difficulty">${Object.entries(scenarios).map(([key,item])=>`<option value="${key}"${key===nextLevel?' selected':''}>${item.level} • ${item.label}</option>`).join('')}</select></div><section class="card privacy" id="privacy"><h2>Como seus dados são usados</h2><p>Ao começar, a faixa etária, as escolhas, as respostas, as notas e os tempos da sessão ficam no navegador. A faixa etária define o produto da loja fictícia.</p><p>No percurso completo, o Firebase Analytics recebe eventos de uso, tempos e notas com identificadores do serviço. Ao concluir, o Firebase também recebe o registro da sessão com um identificador anônimo. Pessoas autorizadas a administrar o projeto podem ver esses dados para avaliar a atividade. O painel público mostra totais de grupos.</p><p>O percurso rápido fica no navegador. Se consultar frete na loja, o CEP digitado é enviado ao ViaCEP para buscar o endereço.</p></section><div class="age-question"><label for="age-group">Qual é sua faixa etária?</label><select id="age-group" required aria-describedby="privacy age-error"><option value="">Selecione sua faixa etária</option><option value="under_18">Menos de 18 anos</option><option value="18_29">18 a 29 anos</option><option value="30_44">30 a 44 anos</option><option value="45_59">45 a 59 anos</option><option value="60_plus">60 anos ou mais</option></select><p id="age-error" class="error" role="alert"></p></div><div class="welcome-actions">${button('Começar','start')}${button('Guia de primeiro acesso','first-guide',true)}<a class="button results-link" href="resultados.html" target="_blank" rel="noopener">Ver resultados gerais</a></div>`,
 pre:()=>quiz('pre'),
 guide:()=>`<h1>Três passos para investigar uma oferta</h1><div class="card" data-reading><div data-read-text>${guide}</div>${listenControl}</div>${button('Continuar para o anúncio','ad')}`,
 ad:()=>session.data.level!=='easy'?compactInvestigation():`<p class="eyebrow">Casa Brisa • Oferta especial</p><h1>O que chama sua atenção nesta oferta?</h1><div class="grid">${adArt()}<div><span class="tag scam-tag">LIQUIDAÇÃO RELÂMPAGO • ${offer().discount}% OFF</span><h2>${offer().name}</h2><p class="old">De R$ ${offer().originalPrice}</p><p class="price">R$ ${offer().salePrice}</p><div class="offer-pressure"><strong>ÚLTIMAS 2 UNIDADES!</strong><p>“Você foi selecionado para esta oferta exclusiva. Compre agora para não perder o desconto!”</p><span>Oferta válida somente hoje • Estoque quase esgotado</span></div></div></div><p>Abra as pistas do anúncio ou visite a loja fictícia.</p><div class="clue-actions"><button data-inspect="inspecionou_preco">Investigar preço</button><button data-inspect="inspecionou_urgencia">Investigar urgência</button></div><div class="actions">${button('Visitar a loja fictícia','store')}${button('Desistir por suspeita','quit',true)}</div>`,
 store:()=>`<section class="retail"><div class="simulated-browser" aria-label="Barra de endereço da loja na atividade"><div class="simulated-tab">Casa Brisa — ${offer().name}</div><div class="simulated-address"><button data-inspect="inspecionou_url" aria-label="Conferir endereço da loja">https://ofertas-casa-br1sa.invalid/${offer().id}</button></div></div><div class="retail-header"><strong class="retail-brand">CASA <span>BRISA</span></strong><span class="retail-search">Encontre seu próximo produto</span><span class="retail-delivery">Entrega em todo o Brasil</span></div><nav class="retail-nav" aria-label="Categorias da loja"><span>Departamentos</span><span>Eletrodomésticos</span><span>Eletroportáteis</span><span class="retail-coupon">Ofertas do dia</span></nav><p class="retail-breadcrumb">Casa Brisa / ${offer().category}</p><h1>${offer().name}</h1><p class="retail-code">Cód. do produto: ${offer().id.toUpperCase()}</p><button class="url" data-inspect="inspecionou_url">Conferir endereço: ofertas-casa-br1sa.invalid</button><div class="retail-product"><div class="retail-gallery">${adArt()}</div><div class="retail-details"><p>Vendido e entregue por <button class="retail-link" data-inspect="inspecionou_empresa">Casa Brisa Comércio</button></p><button class="retail-link" data-inspect="inspecionou_avaliacoes">5,0 / 5 • 8 avaliações</button><div class="retail-spec"><strong>${offer().spec}</strong><span>${offer().description}</span></div><div class="retail-buy-row"><div class="retail-price"><p><span class="old">R$ ${offer().originalPrice}</span> <span class="retail-discount">Baixou ${offer().discount}%</span></p><p class="price">R$ ${offer().salePrice}</p><p>ou em até <strong>6x de R$ ${offer().installment}</strong> sem juros</p></div>${button('Comprar','buy')}</div><button class="retail-link payment-options" data-inspect="inspecionou_pagamento">Investigar formas de pagamento</button><button class="retail-link" data-inspect="inspecionou_preco">Comparar o preço da oferta</button><div class="retail-credit"><p>Talvez você tenha um <strong>crédito pré-aprovado.</strong> Que tal conferir?</p>${button('Ver agora','credit',true)}</div><div class="retail-shipping"><strong>Calcular o frete e prazo de entrega</strong><div class="retail-shipping-controls"><input id="shipping-cep" class="retail-postcode" type="text" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="00000-000" aria-label="CEP para simulação" aria-describedby="shipping-result"><button data-action="shipping">Consultar</button></div><div id="shipping-result" role="status" hidden></div></div><div class="retail-urgency"><strong>Últimas 2 unidades</strong><span>A oferta termina em <span id="countdown"></span></span>${button('Investigar urgência','urgency',true)}</div></div></div><div class="actions">${button('Desistir por suspeita','quit',true)}</div><section class="customer-reviews" aria-label="Avaliações de clientes"><div class="rating-summary"><h2>Avaliações de clientes</h2><div class="rating-total"><strong>5,0</strong><div><span class="rating-stars" aria-label="5 de 5 estrelas">★★★★★</span><p>Total de 8 avaliações</p></div></div><div class="rating-bars">${[5,4,3,2,1].map(n=>`<div><span>${n} ${n===1?'estrela':'estrelas'}</span><meter min="0" max="100" value="${n===5?100:0}" aria-label="${n} estrelas: ${n===5?100:0}%"></meter><span>${n===5?100:0}%</span></div>`).join('')}</div><h3>Recomendação do produto</h3><div class="recommendation-grid"><div><strong>100%</strong><p>dos clientes <b>recomendam</b> esse produto.</p></div><div><strong>0%</strong><p>dos clientes <b>não recomendam</b> esse produto.</p></div></div><button class="secondary" data-inspect="inspecionou_avaliacoes">Investigar avaliações</button></div><div class="review-list"><div class="review-list-head"><h2>Principais avaliações</h2><label for="review-sort">Ordenar por <select id="review-sort"><option value="useful">Mais úteis</option><option value="asc">Nome: A a Z</option><option value="desc">Nome: Z a A</option></select></label></div><div id="review-items">${[['Mariana Souza','Gostei do produto. Atendeu às minhas expectativas.'],['Paulo Henrique','Chegou antes do prazo. Já usei duas vezes e funcionou bem.'],['Luciana Ferreira','Achei que fosse um pouco maior, mas atende bem para duas pessoas.'],['Carlos Eduardo','Boa compra pelo preço. Achei simples de usar.'],['Renata Oliveira','Gostei do produto. Atendeu às minhas expectativas.'],['André Santos','Embalagem chegou em boas condições. Produto conforme o anúncio.'],['Camila Ribeiro','Gostei do produto. Atendeu às minhas expectativas.'],['Juliana Costa','Gostei do produto. Atendeu às minhas expectativas.']].map(([name,text],i)=>`<article class="customer-review" data-review-name="${name}" data-review-order="${i}"><h3>${name}</h3><div class="review-meta"><span class="rating-stars" aria-label="5 de 5 estrelas">★★★★★</span><span>Data não informada</span></div><p>${text}</p><div class="review-vote"><strong>Essa avaliação foi útil?</strong><button class="secondary" data-vote="yes" aria-pressed="false">Sim</button><button class="secondary" data-vote="no" aria-pressed="false">Não</button><span class="vote-result" role="status"></span></div></article>`).join('')}</div></div></section><footer id="store-footer" class="card"><h2>Informações da loja</h2><p>Casa Brisa Comércio • CNPJ: 00.000.000/0000-00</p><p>Rua da Simulação, 000 • Atendimento não informado</p><p>Trocas: “fale com a loja”.</p><button class="secondary" data-inspect="inspecionou_empresa">Investigar dados e políticas</button></footer></section>`,
 checkout:()=>`<section class="checkout-retail"><div class="checkout-brand retail-brand">CASA <span>BRISA</span></div><div class="checkout-title"><h1>Finalize sua compra</h1>${button('Voltar à loja','store',true)}</div><div class="checkout-columns"><div class="checkout-left"><h2>Pagamento</h2><div class="checkout-payment"><div><strong>Pix</strong><p>50% de desconto adicional no pagamento por Pix.</p></div><strong>R$ ${offer().pixPrice}</strong></div><div class="checkout-info"><h3>Confira antes de pagar</h3><p>Verifique o nome do destinatário e sua relação com a loja antes de confirmar.</p><button class="retail-link" data-inspect="inspecionou_pagamento">Ver opções de pagamento</button></div><p class="checkout-card-unavailable">Cartão indisponível: “Sistema em manutenção, use Pix.”</p><h2>Endereço de envio</h2><div class="checkout-address"><strong>Casa</strong><p>${shippingAddress?escapeHtml(shippingAddress):'Consulte o CEP na loja para ver o endereço.'}</p><p>Entrega em até 2 dias úteis</p></div><h2>Destinatário do pagamento</h2><div class="checkout-recipient"><strong>Pessoa Exemplo da Simulação</strong><p>Pessoa física</p><button class="retail-link" data-inspect="inspecionou_destinatario">Investigar destinatário</button></div></div><aside class="checkout-order"><h2>Resumo do pedido</h2><div class="checkout-product">${adArt()}<div><p>1 × ${offer().name}</p><p>Vendido e entregue por <strong>Casa Brisa Comércio</strong></p><p>Entrega em até 2 dias úteis • Grátis</p></div></div><dl class="checkout-totals"><div><dt>Produto</dt><dd>R$ ${offer().salePrice}</dd></div><div><dt>Desconto no Pix (50%)</dt><dd>− R$ ${offer().pixPrice}</dd></div><div><dt>Entrega</dt><dd>Grátis</dd></div><div class="checkout-total"><dt>Total</dt><dd>R$ ${offer().pixPrice}</dd></div></dl>${button('Finalizar compra','confirm')}<p class="checkout-note">Nenhuma transferência será realizada.</p>${button('Desistir por suspeita','quit',true)}</aside></div></section>`,
 mirror:()=>`<h1>Confira as pistas</h1>${clueFeedback()}${button('Responder ao questionário final','post')}`,
 post:()=>quiz('post'),
 result:()=>`<h1>O que você aprendeu?</h1><p id="cloud-status" role="status"></p><button data-action="retry-cloud" hidden>Tentar salvar novamente</button><div class="card" data-reading><div data-read-text><h2>Seu aprendizado nesta atividade</h2><p class="lead">Antes: ${session.data.pre.score}/${session.data.pre.answers.length} • Depois: ${session.data.post.score}/${session.data.post.answers.length}</p><p>${session.data.post.score>session.data.pre.score?'Você acertou mais perguntas após a atividade.':session.data.post.score===session.data.pre.score?'Sua pontuação se manteve.':'Sua pontuação foi menor no questionário final. Revise as explicações e pratique novamente.'} Esta comparação descreve o desempenho imediato nesta sessão; não mede retenção posterior.</p></div>${listenControl}<table><thead><tr><th>Objetivo</th><th>Antes</th><th>Depois</th></tr></thead><tbody>${sessionQuestions('pre').map((q,i)=>`<tr><td>${q.objective}</td><td>${session.data.pre.answers[i]===q.correct?'Acertou':'Errou'}</td><td>${session.data.post.answers[i]===sessionQuestions('post')[i].correct?'Acertou':'Errou'}</td></tr>`).join('')}</tbody></table></div><h2>Respostas explicadas</h2>${['pre','post'].map(kind=>`<h3>${kind==='pre'?'Antes de investigar':'Depois de investigar'}</h3>${sessionQuestions(kind).map((q,i)=>`<div class="card"><p><strong>${i+1}. ${q.text}</strong></p><p>Sua resposta: ${q.options[session.data[kind].answers[i]]}</p><p>Resposta correta: ${q.options[q.correct]}</p><p>${q.explanation}</p></div>`).join('')}`).join('')}<section class="card summary"><h2>PARE • CONFIRA • COMPRE</h2><p>Pare diante da pressa. Confira endereço oficial, dados da empresa, reputação independente e destinatário do pagamento. Compre depois de verificar; na dúvida, interrompa.</p><div class="actions">${button('Compartilhar orientações','share')}${button('Copiar orientações','copy',true)}</div><p id="share-status" role="status"></p></section><div class="actions">${button('Jogar outro cenário','restart')}${session.data.level!=='hard'?button('Avançar para o próximo nível','next',true):''}</div><div class="results-access"><a class="button results-link" href="resultados.html" target="_blank" rel="noopener">Ver resultados gerais</a></div>`
};
let nextLevel='easy';
const listenControl='<button class="secondary audio-control" data-listen>Ouvir explicação</button><p class="audio-status" role="status"></p>';
let reading,utterance;
function stopReading(){
 if(!reading)return;
 reading.textContent='Ouvir explicação';
 reading=null;
 utterance=null;
 window.speechSynthesis.cancel();
}
document.addEventListener('click',event=>{
 const control=event.target.closest('[data-listen]');
 if(!control)return;
 if(control===reading){stopReading();return}
 stopReading();
 const region=control.closest('[data-reading]');
 const status=region.querySelector('.audio-status');
 status.textContent='';
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
  status.textContent='Áudio indisponível. Leia a explicação nesta tela.';
  return;
 }
 const text=region.querySelector('[data-read-text]').innerText;
 const chunks=text.match(/[^.!?\n]+[.!?]*/g)||[text];
 const synth=window.speechSynthesis;
 const voices=synth.getVoices();
 const voice=voices.find(item=>item.lang.toLowerCase()==='pt-br'&&item.localService)||
  voices.find(item=>item.lang.toLowerCase()==='pt-br')||null;
 reading=control;
 control.textContent='Parar leitura';
 function speakNext(){
  if(!chunks.length){stopReading();return}
  const speech=new SpeechSynthesisUtterance(chunks.shift().trim());
  speech.lang='pt-BR';
  speech.voice=voice;
  utterance=speech;
  speech.onend=()=>{if(utterance===speech)speakNext()};
  speech.onerror=()=>{
   if(utterance!==speech)return;
   status.textContent='Áudio indisponível. Leia a explicação nesta tela.';
   stopReading();
  };
  synth.speak(speech);
 }
 speakNext();
});
window.addEventListener('pagehide',stopReading);
const socialComments=[
 {name:'Patrícia Alves',text:'Já reservei, promoção ótima!',time:'35 min',likes:18},
 {name:'Daniel Ribeiro',text:'Também consegui reservar. O frete ficou grátis aqui.',time:'28 min',likes:7},
 {name:'Sônia Martins',text:'Já reservei, promoção ótima!',time:'21 min',likes:12},
 {name:'Bruno Lima',text:'Aqui apareceu a opção de reserva. Tomara que chegue antes do fim de semana.',time:'16 min',likes:3}
];
function postComments(){
 return `<ul class="post-comments-list" aria-label="Comentários da publicação">${socialComments.map((comment,index)=>`<li class="post-comment"><span class="comment-avatar avatar-${index}" aria-hidden="true"></span><div class="comment-content"><div class="comment-bubble"><strong>${comment.name}</strong><p>${comment.text}</p></div><div class="comment-meta"><span>${comment.time}</span><span class="comment-likes">♥ ${comment.likes} curtidas</span></div></div></li>`).join('')}</ul><p class="post-comments">Novos comentários desativados</p>`;
}
function socialPost(item){
 return `<article class="social-post" aria-label="Publicação fictícia"><header class="post-profile"><span class="profile-avatar" aria-hidden="true">CB</span><div><h2>${item.sender}</h2><p>${item.handle} · Patrocinado</p></div></header><p class="post-caption">${item.message}</p><div class="post-art"><div><strong>Semana do Consumidor</strong><span>Air fryer por <b>R$ 199</b></span><span>Frete grátis</span></div><img src="assets/fritadeira-anuncio.png" width="160" height="160" alt="Air fryer da promoção fictícia"></div><div class="post-link"><div><small>${item.domain}</small><strong>Reserva da promoção</strong></div><button data-inspect="inspecionou_empresa">Reservar oferta</button></div><div class="post-reactions"><span>1,2 mil curtidas</span><span>${socialComments.length} comentários</span></div>${postComments()}</article>`;
}
function deliveryChat(item){
 return `<article class="delivery-chat" aria-label="Conversa fictícia"><header class="chat-profile"><span class="profile-avatar" aria-hidden="true">CB</span><div><h2>${item.sender}</h2><p>Número fora dos seus contatos</p></div></header><div class="chat-thread"><p class="chat-date">Hoje</p>${item.messages.map((message,i)=>`<div class="chat-message"><p>${message}</p>${i===1?`<button class="message-link" data-inspect="inspecionou_url">${item.domain}</button>`:''}<span class="chat-time">10:${i===0?'42':'43'}</span></div>`)}</div></article>`;
}
function compactInvestigation(){
 const item=scenario(),level=session.data.level;
 const content=level==='medium'?socialPost(item):level==='hard'?deliveryChat(item):`<article class="card"><h2>${offer().name}</h2><p>De R$ ${offer().originalPrice} por R$ ${offer().salePrice}. Últimas 2 unidades! Pagamento por Pix.</p></article>`;
 const accept=level==='medium'?'Reservar na simulação':level==='hard'?'Seguir as instruções simuladas':'Aceitar a oferta simulada';
 return `<h1>${item.title}</h1>${content}<p>Investigue as pistas e decida como agir.</p><div class="clue-actions">${offerRisks().map(r=>`<button data-inspect="${r.key}">${r.title}</button>`).join('')}</div><div class="actions">${button('Interromper por suspeita','quit')}${button(accept,'confirm',true)}</div>`;
}
function clueFeedback(){
 const accepted={easy:'Você aceitou a oferta simulada.',medium:'Você decidiu reservar a promoção simulada.',hard:'Você decidiu seguir as instruções da mensagem simulada.'};
 return `<section data-reading><div data-read-text><p>${session.data.outcome==='purchase'?accepted[session.data.level]:'Você interrompeu por suspeita.'}</p><h2>Pistas de ${scenario().label.toLowerCase()}</h2>${offerRisks().map(r=>`<article class="card clue-feedback"><h3>${r.title}</h3><p><strong>${session.has(r.key)?'Você abriu esta pista':'Pista disponível na atividade'}</strong></p><p>${r.explanation}</p></article>`).join('')}</div>${listenControl}</section>`;
}
function openPanel(title,body){stopReading();trigger=document.activeElement;document.querySelector('#panel-title').textContent=title;document.querySelector('#panel-body').innerHTML=`<div data-reading><div data-read-text>${body}</div>${listenControl}</div>`;panel.showModal();document.querySelector('#close-panel').focus()}
function closePanel(){stopReading();panel.close()}
panel.addEventListener('cancel',stopReading);
panel.addEventListener('close',()=>{if(!panel.open){if(reading?.closest('dialog')===panel)stopReading();if(trigger?.isConnected)trigger.focus()}});
document.querySelector('#close-panel').addEventListener('click',closePanel);
document.querySelector('#tips').addEventListener('click',()=>{session.event('consultou_infografico');openPanel('Dicas de segurança',guide)});
document.addEventListener('visibilitychange',()=>session.visibility(!document.hidden));
document.querySelector('.brand').addEventListener('click',event=>{event.preventDefault();app.querySelector('h1').focus()});
app.addEventListener('click',async event=>{
 const target=event.target.closest('button');if(!target)return;
 if(target.dataset.inspect){const risk=offerRisks().find(r=>r.key===target.dataset.inspect);session.event(risk.key);openPanel(risk.title,`<p>${risk.detail}</p>`);return}
 if(target.dataset.vote){const group=target.closest('.review-vote');group.querySelectorAll('[data-vote]').forEach(b=>b.setAttribute('aria-pressed',String(b===target)));group.querySelector('.vote-result').textContent='Opinião registrada nesta tela.';return}
 const action=target.dataset.action;
 if(action==='back'){navigation.pop();go(navigation.at(-1)||'welcome',{back:true});return}
 if(action==='shipping'){
 const input=document.querySelector('#shipping-cep'),result=document.querySelector('#shipping-result'),cep=input.value.replace(/\D/g,'');result.hidden=false;shippingAddress=null;
 if(cep.length!==8){input.setAttribute('aria-invalid','true');result.textContent='Digite um CEP com 8 números, como 01001-000.';input.focus();return}
 input.removeAttribute('aria-invalid');const request=++shippingRequest;target.disabled=true;result.textContent='Consultando endereço…';
 try{const response=await fetch('https://viacep.com.br/ws/'+cep+'/json/',{signal:AbortSignal.timeout(10000)});if(!response.ok)throw Error('service');const address=await response.json();if(request!==shippingRequest||!result.isConnected||input.value.replace(/\D/g,'')!==cep)return;if(address.erro){result.textContent='CEP não encontrado. Confira os números e tente novamente.';return}shippingAddress=[address.logradouro,address.bairro,[address.localidade,address.uf].filter(Boolean).join(' — ')].filter(Boolean).join(', ');result.innerHTML='<div class="shipping-address">'+escapeHtml(shippingAddress)+'</div><div class="shipping-delivery"><strong>Receba em casa</strong><div class="shipping-delivery-row"><span>Normal</span><strong>em até 2 dias úteis</strong><strong class="shipping-cost">Grátis</strong></div><button class="retail-link shipping-rules" data-action="shipping-rules">Ver regras de frete</button></div>';}catch{if(request===shippingRequest&&result.isConnected)result.textContent='Não foi possível consultar o CEP agora. Tente novamente.'}finally{target.disabled=false}return;
 }
 if(action==='shipping-rules')openPanel('Regras de frete','<p>O endereço é consultado no ViaCEP. O prazo e o valor do frete são simulados e não representam uma entrega real.</p><p>A loja anuncia entrega gratuita em até 2 dias úteis para qualquer região, sem informar a transportadora. Verifique se essa promessa é plausível antes de pagar.</p>');
 if(action==='credit')openPanel('Crédito na simulação','<p>Esta oferta de crédito é fictícia. Não há análise, contratação nem coleta de dados pessoais.</p><p>Uma promessa de crédito pré-aprovado não comprova a confiabilidade de uma loja. Confira a empresa e as condições antes de fornecer seus dados.</p>');
 if(action==='retry-cloud')upload(structuredClone(session.data));
 if(action==='first-guide')openPanel('Guia de primeiro acesso','<ol class="checklist"><li>Escolha o percurso, o cenário e a faixa etária. Selecione Começar.</li><li>Abra os botões de investigação para ler ou ouvir as pistas.</li><li>Decida se quer continuar ou interromper a oferta fictícia.</li><li>Confira as explicações e responda ao questionário final.</li></ol>');
 if(action==='start'){const input=app.querySelector('#age-group');try{offerForAgeGroup(input.value)}catch{app.querySelector('#age-error').textContent='Selecione sua faixa etária para continuar.';input.setAttribute('aria-invalid','true');input.focus();return}session.data.mode=app.querySelector('#mode').value;session.data.level=app.querySelector('#difficulty').value;session.event('faixa_etaria',{ageGroup:input.value});session.event('cenario_'+session.data.level);go('pre')}
 if(action==='ad'){session.event('apresentou_guia_inicial');go('ad')}
 if(action==='store')go('store');
 if(action==='urgency'){session.event('inspecionou_urgencia');const risk=offerRisks().find(r=>r.key==='inspecionou_urgencia');openPanel(risk.title,`<p>${risk.detail}</p>`)}
 if(action==='buy'){session.buy();go('checkout')}
 if(action==='quit'||action==='confirm'){
  session.decide(action==='quit'?'quit':'purchase');
  go('mirror');
 }
 if(action==='post')go('post');
 if(action==='restart'||action==='next'){nextLevel=action==='next'?(session.data.level==='easy'?'medium':'hard'):'easy';fresh()}
 if(action==='erase'){try{localStorage.removeItem('compras-seguras-session');document.querySelector('#status').textContent='Registro local apagado.'}catch{document.querySelector('#status').textContent='Não foi possível acessar o armazenamento.'}}
 if(action==='copy'){try{await copyShareText();document.querySelector('#share-status').textContent='Dicas copiadas. Você pode colar em uma mensagem.'}catch{manualCopy()}}
 if(action==='share'){if(!navigator.share){manualCopy();return}try{await navigator.share({title:'Compras Seguras',text:shareText,url:shareUrl});document.querySelector('#share-status').textContent='Dicas compartilhadas.'}catch(error){if(error.name==='AbortError')document.querySelector('#share-status').textContent='Compartilhamento cancelado. Você pode continuar.';else manualCopy()}}
});
const shareUrl='https://matheusthurow.github.io/seguran-a-/';
async function copyShareText(){
 if(navigator.clipboard.write&&typeof ClipboardItem!=='undefined'){
  const html=escapeHtml(shareText).replaceAll('\n','<br>').replace(shareUrl,`<a href="${shareUrl}">${shareUrl}</a>`);
  try{await navigator.clipboard.write([new ClipboardItem({'text/plain':new Blob([shareText],{type:'text/plain'}),'text/html':new Blob([html],{type:'text/html'})})]);return}catch{}
 }
 await navigator.clipboard.writeText(shareText);
}
function manualCopy(){openPanel('Copiar orientações manualmente','<p>Selecione o texto abaixo e use a opção Copiar do seu dispositivo.</p><label for="copy-text">Texto das dicas</label><textarea id="copy-text" readonly></textarea>');const text=document.querySelector('#copy-text');text.value=shareText;text.focus();text.select()}
app.addEventListener('change',event=>{if(event.target.id!=='review-sort')return;const container=app.querySelector('#review-items'),items=[...container.children],mode=event.target.value;items.sort((a,b)=>mode==='useful'?Number(a.dataset.reviewOrder)-Number(b.dataset.reviewOrder):(mode==='asc'?1:-1)*a.dataset.reviewName.localeCompare(b.dataset.reviewName,'pt-BR'));items.forEach(item=>container.append(item))});
app.addEventListener('input',event=>{if(event.target.id!=='shipping-cep')return;shippingAddress=null;shippingRequest++;const result=app.querySelector('#shipping-result');if(result)result.hidden=true;const input=event.target,digits=input.value.replace(/\D/g,'').slice(0,8);input.value=digits.length>5?digits.slice(0,5)+'-'+digits.slice(5):digits;input.removeAttribute('aria-invalid')});
app.addEventListener('keydown',event=>{if(event.target.id==='shipping-cep'&&event.key==='Enter'){event.preventDefault();app.querySelector('[data-action=shipping]').click()}});
app.addEventListener('submit',event=>{event.preventDefault();const form=event.target;if(form.id!=='quiz')return;if(session.data[form.dataset.kind]){go(form.dataset.kind==='pre'?'guide':'result');return}const answers=sessionQuestions(form.dataset.kind).map((_,i)=>{const value=new FormData(form).get(`q${i}`);return value===null?null:Number(value)});if(answers.includes(null)){document.querySelector('#quiz-error').textContent='Responda a todas as perguntas para continuar.';form.querySelector(`input[name=q${answers.indexOf(null)}]`).focus();return}session.quiz(form.dataset.kind,answers);go(form.dataset.kind==='pre'?'guide':'result')});
fresh();
