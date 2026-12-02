import {firebaseConfig} from './analytics-config.js';
import {aggregate,monthOf} from '../functions/aggregate.js';

export function connectAdmin(showResults, showPublic){
 const $=id=>document.getElementById(id);
 const form=$('admin-form'), login=$('admin-login'), exit=$('admin-exit');
 const email=$('admin-email'), password=$('admin-password'), message=$('admin-status');
 const controls=[$('admin-submit'),$('admin-reset')];
 let connection, unsubscribe;
 const busy=value=>controls.forEach(button=>{button.disabled=value});
 function connect(){
  connection??=Promise.all([
   import('https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js'),
   import('https://www.gstatic.com/firebasejs/13.0.0/firebase-auth.js'),
   import('https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js')
  ]).then(([apps,auth,store])=>{
   const app=apps.initializeApp(firebaseConfig,'results-admin');
   return {auth,store,session:auth.initializeAuth(app,{persistence:auth.inMemoryPersistence}),db:store.getFirestore(app)};
  }).catch(error=>{connection=undefined;throw error});
  return connection;
 }
 login.onclick=()=>{
  form.hidden=!form.hidden;
  login.setAttribute('aria-expanded',String(!form.hidden));
  if(!form.hidden)email.focus();
 };
 async function close(text){
  unsubscribe?.();
  unsubscribe=undefined;
  form.hidden=true;
  password.value='';
  exit.hidden=true;
  login.hidden=false;
  login.disabled=true;
  login.setAttribute('aria-expanded','false');
  showPublic();
  message.textContent=text;
  try{
   const {auth,session}=await connect();
   await auth.signOut(session);
  }finally{login.disabled=false}
 }
 exit.onclick=async()=>{
  try{await close('Sessão administrativa encerrada.');login.focus()}
  catch{message.textContent='Recarregue a página para encerrar a sessão.'}
 };
 form.onsubmit=async event=>{
  event.preventDefault();
  busy(true);
  message.textContent='Verificando acesso…';
  try{
   const {auth,store,session,db}=await connect();
   await auth.signInWithEmailAndPassword(session,email.value.trim(),password.value);
   form.hidden=true;
   login.hidden=true;
   exit.hidden=false;
   unsubscribe=store.onSnapshot(store.collection(db,'participacoes'),{includeMetadataChanges:true},snapshot=>{
    if(snapshot.metadata.fromCache)return;
    const totals=aggregate(snapshot.docs.map(doc=>doc.data()),monthOf(new Date()),{includeCurrentMonth:true,minimumGroupSize:1});
    showResults([...totals].flatMap(([month,{groups}])=>groups.map(group=>({...group,month}))));
    message.textContent='Área administrativa conectada. Os resultados se atualizam automaticamente.';
   },async error=>{
    try{await close(error.code==='permission-denied'?'Esta conta não tem acesso administrativo.':'A conexão administrativa foi interrompida.')}
    catch{message.textContent='Recarregue a página para encerrar a sessão.'}
   });
  }catch{
   message.textContent='Não foi possível entrar. Confira o e-mail e a senha.';
  }finally{password.value='';busy(false)}
 };
 $('admin-reset').onclick=async()=>{
  if(!email.reportValidity())return;
  busy(true);
  try{
   const {auth,session}=await connect();
   await auth.sendPasswordResetEmail(session,email.value.trim());
   message.textContent='Se a conta existir, confira sua caixa de entrada para definir a senha.';
  }catch(error){
   message.textContent=error.code==='auth/user-not-found'?'Se a conta existir, confira sua caixa de entrada para definir a senha.':'Não foi possível solicitar o link. Tente novamente.';
  }finally{busy(false)}
 };
}
