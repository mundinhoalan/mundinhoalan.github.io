/* Sincroniza reações e comentários.
   Com FIREBASE_CONFIG e o código da sala no link (#codigo): ao vivo entre todo mundo na sala.
   Sem isso: fica no navegador (abas do mesmo navegador conversam entre si, útil para testar). */
(function(){
const FB='https://www.gstatic.com/firebasejs/10.12.2/';
let nome='';try{nome=localStorage.getItem('sparks-nome')||''}catch(e){}
window.SPARKS_NOME=()=>nome;
window.SPARKS_SETNOME=n=>{nome=String(n||'').trim().slice(0,40);try{localStorage.setItem('sparks-nome',nome)}catch(e){}};
// o código da sala vem no #; guardamos na sessão para que os links internos (#capa, #pauta…) não o percam
const SECOES=['capa','combinado','conceito','backdrops','lilith','brilha','apaga','scan','pauta','placar'];
const CODIGO=(()=>{const h=decodeURIComponent((location.hash||'').replace(/^#/,'')).trim();
  if(h&&!SECOES.includes(h)&&!/^bd\d$/.test(h)){try{sessionStorage.setItem('sparks-sala',h)}catch(e){}return h}
  try{return sessionStorage.getItem('sparks-sala')||''}catch(e){return ''}})();
const sala=()=>CODIGO;
window.SPARKS_SALA=()=>CODIGO;
// links internos rolam a página sem trocar o # da URL (assim o link da sala continua válido para recarregar e compartilhar)
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey)return;const id=a.getAttribute('href').slice(1);const el=id&&document.getElementById(id);
  if(el){e.preventDefault();el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}});

async function firebase(cfg,codigo,cb){
  const [A,U,F]=await Promise.all([import(FB+'firebase-app.js'),import(FB+'firebase-auth.js'),import(FB+'firebase-firestore.js')]);
  const app=A.initializeApp(cfg),auth=U.getAuth(app);
  const user=await new Promise((ok,erro)=>{const off=U.onAuthStateChanged(auth,u=>{if(u){off();ok(u)}});U.signInAnonymously(auth).catch(erro)});
  const db=F.getFirestore(app),uid=user.uid,base=['salas',codigo];
  let meus={};
  await new Promise((ok,erro)=>{let primeiro=true;
    F.onSnapshot(F.collection(db,...base,'votos'),snap=>{const all={};snap.forEach(d=>{all[d.id]=d.data()});meus=(all[uid]||{}).r||{};cb.aoVotos(all,uid);if(primeiro){primeiro=false;ok()}},
      e=>{cb.aviso('Sem acesso às reações desta sala. Confira o link.');erro(e)})});
  F.onSnapshot(F.query(F.collection(db,...base,'comentarios'),F.orderBy('t','asc')),snap=>{
    cb.aoComentarios(snap.docs.map(d=>{const x=d.data();return {_id:d.id,ref:x.ref||null,txt:x.txt,nome:x.nome,meu:x.uid===uid,t:x.t&&x.t.toMillis?x.t.toMillis():Date.now()}}))},
    ()=>cb.aviso('Sem acesso aos comentários desta sala.'));
  return {aoVivo:true,uid,meus:()=>meus,
    vota:r=>F.setDoc(F.doc(db,...base,'votos',uid),{r,nome:nome||'Convidado',em:F.serverTimestamp()}),
    comenta:(ref,txt)=>F.addDoc(F.collection(db,...base,'comentarios'),{ref:ref||null,txt,nome:nome||'Convidado',uid,t:F.serverTimestamp()}),
    apaga:id=>F.deleteDoc(F.doc(db,...base,'comentarios',id))};
}

function local(cb){
  const K='sparks-sala-local';
  let uid=sessionStorage.getItem('sparks-uid');if(!uid){uid='u'+Math.random().toString(36).slice(2,9);sessionStorage.setItem('sparks-uid',uid)}
  const le=()=>{try{return JSON.parse(localStorage.getItem(K))||{votos:{},comentarios:[]}}catch(e){return {votos:{},comentarios:[]}}};
  const grava=d=>{localStorage.setItem(K,JSON.stringify(d));emite(d)};
  const emite=d=>{cb.aoVotos(d.votos,uid);cb.aoComentarios(d.comentarios.map(c=>({...c,meu:c.uid===uid})))};
  addEventListener('storage',e=>{if(e.key===K)emite(le())});
  emite(le());
  return {aoVivo:false,uid,meus:()=>(le().votos[uid]||{}).r||{},
    vota:async r=>{const d=le();d.votos[uid]={r,nome:nome||'Convidado'};grava(d)},
    comenta:async(ref,txt)=>{const d=le();d.comentarios.push({_id:'c'+Date.now()+Math.random().toString(36).slice(2,5),ref:ref||null,txt,nome:nome||'Convidado',uid,t:Date.now()});grava(d)},
    apaga:async id=>{const d=le();d.comentarios=d.comentarios.filter(c=>c._id!==id||c.uid!==uid);grava(d)}};
}

window.criaSync=async function(cb){
  const cfg=window.FIREBASE_CONFIG,codigo=sala();
  if(cfg&&codigo){
    try{const s=await firebase(cfg,codigo,cb);cb.aviso('');return s}
    catch(e){console.warn('Firebase:',e);cb.aviso('Não deu para conectar ao vivo. As reações ficam só neste navegador.')}
  }
  return local(cb);
};
})();
