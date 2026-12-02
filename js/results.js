import {getFirebaseApp} from './firebase-app.js';
import {connectAdmin} from './results-admin.js';

const $=id=>document.getElementById(id);
const status=$('status');
const number=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2});
const signals={preco:'Preço',urgencia:'Urgência',url:'Endereço',empresa:'Identidade da empresa',avaliacoes:'Avaliações',pagamento:'Pagamento',destinatario:'Destinatário'};
let records=[],filtered=[],loaded=false,adminActive=false;
const publicDescription=$('results-description').textContent;
const sorted=rows=>rows.sort((a,b)=>b.month.localeCompare(a.month)||a.age.localeCompare(b.age));

function bar(label,value,max,suffix=''){
 return `<div class="bar-row"><div class="bar-head"><span>${label}</span><strong>${number(value)}${suffix}</strong></div><div class="track"><div class="fill" style="width:${Math.max(0,Math.min(100,value/max*100))}%"></div></div></div>`;
}
function chart(id,slices,total){
 const percent=count=>total?count/total*100:0;
 if($('chart-type').value!=='pie'){
  $(id).innerHTML=slices.map(([label,count])=>bar(label,percent(count),100,'%')).join('');
  return;
 }
 if(!total){$(id).textContent='Nenhum grupo publicado no período.';return}
 const colors=['#245f99','#bb570b','#687b36'];
 let angle=0;
 const gradient=slices.map(([,count],i)=>{
  const start=angle;
  angle+=percent(count)*3.6;
  return `${colors[i]} ${start}deg ${angle}deg`;
 }).join(',');
 $(id).innerHTML=`<div class="pie-layout"><div class="pie" aria-hidden="true" style="background:conic-gradient(${gradient})"></div><ul class="pie-legend">${slices.map(([label,count],i)=>`<li><span class="swatch" style="background:${colors[i]}"></span>${label} <strong>${number(percent(count))}%</strong> (${count})</li>`).join('')}</ul></div>`;
}
function render(){
 const from=$('from').value,to=$('to').value,age=$('age-filter').value;
 filtered=records.filter(r=>(!from||r.month>=from)&&(!to||r.month<=to)&&(!age||r.age===age));
 const sum=key=>filtered.reduce((total,r)=>total+r[key],0);
 const n=sum('count');
 const average=key=>n?sum(key)/n:0;
 const pre=average('pre'),post=average('post');
 $('cards').innerHTML=[['Participações',n],['Média antes',number(pre)+' / 3'],['Média depois',number(post)+' / 3'],['Tempo médio na loja',number(average('time')/1000)+' s']].map(([label,value])=>`<div class="metric"><span>${label}</span><strong>${value}</strong></div>`).join('');
 $('scores').innerHTML=bar('Antes',pre,3)+bar('Depois',post,3);
 chart('decisions',[['Interrompeu a oferta',sum('quit')],['Aceitou a oferta',n-sum('quit')]],n);
 chart('learning',[['Acertou mais',sum('more')],['Manteve a nota',sum('equal')],['Acertou menos',sum('less')]],n);
 $('risks').innerHTML=Object.entries(signals).map(([key,label])=>{
  const count=filtered.reduce((total,group)=>total+group.signals[key],0);
  return bar(label,n?count/n*100:0,100,'%')+`<p class="risk-count">${count} de ${n} participações abriram os detalhes.</p>`;
 }).join('');
 $('risk-status').textContent=n?`${sum('investigated')} de ${n} participações abriram pelo menos uma pista.`:'Nenhum grupo publicado para os filtros selecionados.';
 const months=new Map();
 for(const r of filtered)months.set(r.month,(months.get(r.month)||0)+r.count);
 $('days').innerHTML='<table><thead><tr><th>Mês</th><th>Participações</th></tr></thead><tbody>'+Array.from(months,([month,count])=>`<tr><td>${month.slice(5)}/${month.slice(0,4)}</td><td>${count}</td></tr>`).join('')+'</tbody></table>';
 $('export').disabled=!loaded||!n;
}
async function load(){
 status.textContent='Carregando resultados…';
 $('refresh').disabled=true;
 $('export').disabled=true;
 try{
  const [app,firestore]=await Promise.all([getFirebaseApp(),import('https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js')]);
  const db=firestore.getFirestore(app);
  const snapshot=await firestore.getDocs(firestore.collection(db,'resultados_mensais'));
  if(adminActive)return;
  records=snapshot.docs.filter(doc=>/^\d{4}-\d{2}$/.test(doc.id)).flatMap(doc=>doc.data().groups.map(group=>({...group,month:doc.id})));
  sorted(records);
  loaded=true;
  render();
  status.textContent=records.length?'Resultados agregados carregados.':'Nenhum grupo foi publicado até o momento.';
 }catch{
  if(adminActive)return;
  status.textContent='Não foi possível carregar os resultados agregados. Tente novamente.';
  if(loaded)render();
 }finally{$('refresh').disabled=false}
}
for(const id of ['age-filter','chart-type','from','to'])$(id).onchange=render;
$('refresh').onclick=load;
$('export').onclick=()=>{
 const header=['mes','faixa_etaria','participacoes','total_acertos_antes','total_acertos_depois','questoes_por_quiz','tempo_total_segundos','interromperam','aceitaram','acertaram_mais','mantiveram','acertaram_menos','investigaram',...Object.keys(signals)];
 const rows=filtered.map(r=>[r.month,r.age,r.count,r.pre,r.post,3,r.time/1000,r.quit,r.count-r.quit,r.more,r.equal,r.less,r.investigated,...Object.keys(signals).map(key=>r.signals[key])]);
 const blob=new Blob(['\uFEFF'+[header,...rows].map(row=>row.join(';')).join('\n')],{type:'text/csv;charset=utf-8'});
 const url=URL.createObjectURL(blob),link=document.createElement('a');
 link.href=url;
 link.download=adminActive?'resultados-administrativos-compras-seguras.csv':'resultados-agregados-compras-seguras.csv';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(url),0);
};
function adminView(active){
 adminActive=active;
 $('results-title').textContent=active?'Resultados administrativos':'Resultados gerais';
 $('results-description').textContent=active?'Totais atualizados do percurso completo, incluindo o mês atual e grupos pequenos.':publicDescription;
 $('refresh').hidden=active;
}
connectAdmin(rows=>{
 adminView(true);
 records=sorted(rows);
 loaded=true;
 status.textContent='';
 render();
},()=>{
 if(!adminActive)return;
 adminView(false);
 loaded=false;
 records=[];
 render();
 load();
});
render();
load();
