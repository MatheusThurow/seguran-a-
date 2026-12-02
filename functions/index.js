import {initializeApp} from 'firebase-admin/app';
import {getFirestore} from 'firebase-admin/firestore';
import {onSchedule} from 'firebase-functions/v2/scheduler';
import {aggregate,monthOf} from './aggregate.js';

initializeApp();
export const publicarResultados=onSchedule({
 schedule:'0 6 * * *',timeZone:'America/Sao_Paulo',maxInstances:1
},async()=>{
 const db=getFirestore();
 const currentMonth=monthOf(new Date());
 const existing=await db.collection('resultados_mensais').listDocuments();
 const published=new Set(existing.map(doc=>doc.id));
 const records=await db.collection('participacoes')
  .select('created_at','events','pre_score','post_score','analysis_ms','outcome').get();
 const months=aggregate(records.docs.map(doc=>doc.data()),currentMonth);
 for(const [month,totals] of months){
  if(published.has(month)||!totals.groups.length)continue;
  try{
   await db.collection('resultados_mensais').doc(month).create(totals);
  }catch(error){
   if(error.code!==6)throw error;
  }
 }
});
