export const signals=['preco','urgencia','url','empresa','avaliacoes','pagamento','destinatario'];
const ages=['under_18','18_29','30_44','45_59','60_plus'];
const calendar=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit'});

export function monthOf(date){
 return calendar.format(date);
}
export function aggregate(records,currentMonth,{includeCurrentMonth=false,minimumGroupSize=5}={}){
 const months=new Map();
 for(const record of records){
  const {created_at:timestamp,events,pre_score:pre,post_score:post,analysis_ms:time,outcome}=record;
  const date=timestamp?.toDate?.();
  if(!date||!Number.isFinite(date.getTime())||!Array.isArray(events)||
   ![0,1,2,3].includes(pre)||![0,1,2,3].includes(post)||
   !Number.isFinite(time)||time<0||!['purchase','quit'].includes(outcome))continue;
  const month=monthOf(date);
  if(month>currentMonth||(!includeCurrentMonth&&month===currentMonth))continue;
  const reported=events.find(event=>event?.name==='faixa_etaria')?.age_group;
  const age=ages.includes(reported)?reported:'not_informed';
  if(!months.has(month))months.set(month,new Map());
  const groups=months.get(month);
  if(!groups.has(age))groups.set(age,{age,count:0,pre:0,post:0,time:0,quit:0,more:0,equal:0,less:0,investigated:0,signals:Object.fromEntries(signals.map(key=>[key,0]))});
  const group=groups.get(age);
  const actions=new Set(events.map(event=>event?.name));
  const opened=signals.filter(key=>actions.has('inspecionou_'+key));
  group.count++;
  group.pre+=pre;
  group.post+=post;
  group.time+=time;
  group.quit+=Number(outcome==='quit');
  group[pre===post?'equal':pre<post?'more':'less']++;
  group.investigated+=Number(opened.length>0);
  for(const key of opened)group.signals[key]++;
 }
 return new Map([...months].map(([month,groups])=>[
  month,{groups:[...groups.values()].filter(group=>group.count>=minimumGroupSize)}
 ]));
}
