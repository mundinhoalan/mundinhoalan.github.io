/* Comentários ao vivo: gaveta lateral, avisos quando a outra pessoa comenta ou reage, e o nome de quem está na sala. */
(()=>{
const D=document;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src=id=>id[0]==='r'?'img/'+id+'.jpg':'pin/'+id+'.jpg';
const code=id=>id[0]==='r'?'Alan '+parseInt(id.slice(1),10):({p:'P',l:'L',b:'B',a:'A'})[id[0]]+parseInt(id.slice(1),10);
const hora=t=>new Date(t).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});

D.head.insertAdjacentHTML('beforeend',`<style>
.cm-fab{position:fixed;left:18px;bottom:18px;z-index:58;display:flex;align-items:center;gap:8px;font:700 15px var(--f);color:var(--preto);background:var(--papel);border:0;border-radius:99px;padding:12px 18px;box-shadow:0 12px 30px #0006;cursor:pointer}
.cm-fab b{min-width:22px;height:22px;border-radius:99px;background:var(--acida);color:#fff;font-size:12px;display:grid;place-items:center;padding:0 6px}
.cm-fab b:empty{display:none}
.cm-fab.pisca{animation:cmPisca .9s cubic-bezier(.3,1.6,.5,1)}
@keyframes cmPisca{30%{transform:scale(1.08)}}
.cm-fab:focus-visible,.cm-gaveta button:focus-visible{outline:3px solid var(--acida);outline-offset:2px}
.cm-vivo{font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:6px;color:#a8a098}
.cm-vivo i{width:8px;height:8px;border-radius:50%;background:#a8a098}
.cm-vivo.on{color:var(--menta)}.cm-vivo.on i{background:var(--menta);box-shadow:0 0 0 0 #70e59c88;animation:cmPulso 1.8s infinite}
@keyframes cmPulso{70%{box-shadow:0 0 0 8px #70e59c00}}
.cm-gaveta{position:fixed;top:0;right:0;bottom:0;z-index:70;width:min(420px,100vw);background:var(--preto);color:var(--papel);display:flex;flex-direction:column;transform:translateX(105%);transition:transform .45s cubic-bezier(.22,1,.36,1);box-shadow:-20px 0 60px #0008;border-left:1px solid #3a302b}
.cm-gaveta.on{transform:none}
.cm-topo{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;border-bottom:1px solid #3a302b}
.cm-topo h2{font-size:24px;letter-spacing:-.03em}
.cm-x{width:44px;height:44px;border:0;background:transparent;color:inherit;cursor:pointer;font-size:20px}
.cm-lista{flex:1;overflow:auto;padding:8px 18px;display:flex;flex-direction:column;gap:2px}
.cm-vazio{color:#a8a098;font-size:15px;margin:18px 0}
.cm-it{padding:12px 0;border-bottom:1px solid #3a302b;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:start}
.cm-it.novo{animation:cmNovo 1.6s ease}
@keyframes cmNovo{from{background:#e6318a33}}
.cm-it .th{width:44px;height:44px;border-radius:4px;object-fit:cover;cursor:pointer;border:0;padding:0;background:#000}
.cm-it .th img{width:44px;height:44px;object-fit:cover;border-radius:4px;display:block}
.cm-it .sem{width:44px;height:44px;border-radius:4px;display:grid;place-items:center;background:#ffffff10;font-size:18px}
.cm-meta{font-size:12px;color:#a8a098;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.cm-meta b{color:var(--papel);font-size:14px}
.cm-meta .ref{color:var(--acida);font-weight:700;cursor:pointer;background:none;border:0;padding:0;font:inherit}
.cm-meta .del{margin-left:auto;background:none;border:0;color:#a8a098;cursor:pointer;font:inherit;text-decoration:underline}
.cm-txt{margin:4px 0 0;font-size:15px;line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
.cm-form{border-top:1px solid #3a302b;padding:14px 18px 18px;display:flex;flex-direction:column;gap:10px}
.cm-chip{display:flex;align-items:center;gap:10px;font-size:13px;background:#ffffff0d;border-radius:10px;padding:6px 8px}
.cm-chip img{width:32px;height:32px;object-fit:cover;border-radius:3px}
.cm-chip button{margin-left:auto;background:none;border:0;color:#a8a098;cursor:pointer;font:inherit}
.cm-chip[hidden]{display:none}
.cm-form textarea{width:100%;min-height:70px;resize:vertical;font:16px/1.4 var(--f);color:var(--papel);background:#ffffff0d;border:1px solid #3a302b;border-radius:12px;padding:10px 12px}
.cm-form textarea:focus{outline:2px solid var(--acida);border-color:transparent}
.cm-linha{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:13px;color:#a8a098}
.cm-linha button.ok{font:700 15px var(--f);background:var(--acida);color:#fff;border:0;border-radius:99px;padding:10px 18px;cursor:pointer}
.cm-linha .eu{background:none;border:0;color:#a8a098;font:inherit;cursor:pointer;text-decoration:underline;padding:0}
.cm-toasts{position:fixed;left:18px;bottom:78px;z-index:80;display:flex;flex-direction:column;gap:8px;pointer-events:none;max-width:min(360px,calc(100vw - 36px))}
.cm-toast{pointer-events:auto;cursor:pointer;display:flex;gap:10px;align-items:center;background:var(--papel);color:var(--tinta);border-radius:14px;padding:10px 14px 10px 10px;box-shadow:0 14px 34px #0007;font-size:14px;line-height:1.35;animation:cmEntra .45s cubic-bezier(.22,1,.36,1)}
.cm-toast img{width:36px;height:36px;border-radius:4px;object-fit:cover;flex:none}
.cm-toast.sai{opacity:0;transform:translateY(8px);transition:.3s}
@keyframes cmEntra{from{opacity:0;transform:translateY(12px)}}
.cm-nome{position:fixed;inset:0;z-index:90;background:#0b201bee;display:grid;place-items:center;padding:20px;color:var(--papel)}
.cm-nome[hidden]{display:none}
.cm-nome form{background:var(--preto);border:1px solid #3a302b;border-radius:22px;padding:28px;max-width:420px;width:100%;display:flex;flex-direction:column;gap:14px}
.cm-nome h2{font-size:30px;letter-spacing:-.035em}
.cm-nome p{margin:0;color:#a8a098;font-size:15px}
.cm-nome .rap{display:flex;gap:8px;flex-wrap:wrap}
.cm-nome .rap button{font:700 15px var(--f);background:transparent;color:var(--papel);border:1px solid #f3f0ea55;border-radius:99px;padding:10px 16px;cursor:pointer}
.cm-nome input{font:16px var(--f);color:var(--papel);background:#ffffff0d;border:1px solid #3a302b;border-radius:12px;padding:12px}
.cm-nome .ok{font:700 15px var(--f);background:var(--acida);color:#fff;border:0;border-radius:99px;padding:12px 18px;cursor:pointer;align-self:flex-start}
.pk-cm{flex:none;font:700 14px var(--f);color:var(--preto);background:var(--papel);border:0;border-radius:99px;padding:10px 16px;cursor:pointer;margin-left:auto}
#peca .pk-pe{align-items:center}
.rx .cmb{flex:.8}
.alvo-flash{outline:3px solid var(--acida);outline-offset:4px;transition:outline-color 1.2s}
@media(max-width:560px){.cm-fab span{display:none}}
</style>`);

D.body.insertAdjacentHTML('beforeend',`
<button class="cm-fab" type="button" aria-controls="cm-gaveta" aria-expanded="false">💬 <span>Comentários</span><b aria-label="não lidos"></b></button>
<aside class="cm-gaveta" id="cm-gaveta" aria-label="Comentários" aria-hidden="true">
  <div class="cm-topo"><div><h2>Comentários</h2><span class="cm-vivo"><i></i><span>só neste navegador</span></span></div><button class="cm-x" type="button" aria-label="fechar comentários">✕</button></div>
  <div class="cm-lista" aria-live="polite"></div>
  <form class="cm-form">
    <div class="cm-chip" hidden><img alt=""><span></span><button type="button">tirar imagem</button></div>
    <label class="sr" for="cm-txt" style="position:absolute;left:-9999px">Seu comentário</label>
    <textarea id="cm-txt" placeholder="Escreva um comentário. Enter envia, Shift+Enter quebra a linha." maxlength="1000"></textarea>
    <div class="cm-linha"><button type="button" class="eu"></button><button class="ok" type="submit">Enviar</button></div>
  </form>
</aside>
<div class="cm-toasts" aria-live="polite"></div>
<div class="cm-nome" hidden><form>
  <h2>Quem está na sala?</h2>
  <p>Seu nome aparece junto das suas reações e comentários.</p>
  <div class="rap"><button type="button" data-n="Alan">Alan</button><button type="button" data-n="DJ Sparks">DJ Sparks</button></div>
  <label for="cm-nm" style="position:absolute;left:-9999px">Seu nome</label><input id="cm-nm" placeholder="ou escreva seu nome" maxlength="40">
  <button class="ok" type="submit">Entrar</button>
</form></div>`);

const fab=D.querySelector('.cm-fab'),gav=D.getElementById('cm-gaveta'),lista=gav.querySelector('.cm-lista'),form=gav.querySelector('.cm-form'),
  txt=gav.querySelector('textarea'),chip=gav.querySelector('.cm-chip'),eu=gav.querySelector('.eu'),vivo=gav.querySelector('.cm-vivo'),
  toasts=D.querySelector('.cm-toasts'),nomeBox=D.querySelector('.cm-nome');
const carregado=Date.now();let ref=null,lidoEm=carregado,vistos=new Set(),CMS=[],foco=null;

const nomeAtual=()=>(window.SPARKS_NOME&&window.SPARKS_NOME())||'';
const pintaEu=()=>{eu.textContent='como '+(nomeAtual()||'Convidado')+' · trocar'};
function pedeNome(){nomeBox.hidden=false;setTimeout(()=>nomeBox.querySelector('input').focus(),50)}
nomeBox.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b){window.SPARKS_SETNOME(b.dataset.n);fechaNome()}});
nomeBox.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const v=nomeBox.querySelector('input').value.trim();if(v){window.SPARKS_SETNOME(v);fechaNome()}});
function fechaNome(){nomeBox.hidden=true;pintaEu();const s=window.SPARKS&&window.SPARKS.get();if(s&&s.meus){const r=s.meus();if(Object.keys(r).length)s.vota(r).catch(()=>{})}}
eu.addEventListener('click',pedeNome);

function poeRef(id){ref=id||null;if(ref){chip.hidden=false;chip.querySelector('img').src=src(ref);chip.querySelector('span').textContent=code(ref)}else chip.hidden=true}
chip.querySelector('button').addEventListener('click',()=>poeRef(null));

function abre(id){if(id!==undefined)poeRef(id);foco=D.activeElement;gav.classList.add('on');gav.setAttribute('aria-hidden','false');fab.setAttribute('aria-expanded','true');lidoEm=Date.now();marca();
  lista.scrollTop=lista.scrollHeight;setTimeout(()=>txt.focus({preventScroll:true}),200)}
function fecha(){gav.classList.remove('on');gav.setAttribute('aria-hidden','true');fab.setAttribute('aria-expanded','false');try{foco&&foco.focus&&foco.focus({preventScroll:true})}catch(e){}}
window.abreComentarios=id=>abre(id||null);
fab.addEventListener('click',()=>gav.classList.contains('on')?fecha():abre(null));
gav.querySelector('.cm-x').addEventListener('click',fecha);
D.addEventListener('keydown',e=>{if(e.key==='Escape'&&gav.classList.contains('on')&&nomeBox.hidden){e.stopPropagation();fecha()}},true);

function marca(){const n=CMS.filter(c=>!c.meu&&c.t>lidoEm).length;fab.querySelector('b').textContent=n?String(n):''}

function vaiPara(id){const img=D.querySelector(`img[data-id="${id}"]`);if(!img)return;const alvo=img.closest('figure')||img;
  if(D.documentElement.classList.contains('pk-on'))return;alvo.scrollIntoView({behavior:'smooth',block:'center'});alvo.classList.add('alvo-flash');setTimeout(()=>alvo.classList.remove('alvo-flash'),1600)}

function render(){
  if(!CMS.length){lista.innerHTML='<p class="cm-vazio">Nenhum comentário ainda. Comente uma imagem pelo 💬 ou escreva algo geral aqui embaixo.</p>';return}
  const embaixo=lista.scrollHeight-lista.scrollTop-lista.clientHeight<40;
  lista.innerHTML=CMS.map(c=>`<div class="cm-it${vistos.has(c._id)?'':' novo'}" data-id="${esc(c._id)}">
    ${c.ref?`<button class="th" type="button" data-ir="${esc(c.ref)}" aria-label="Ir para ${esc(code(c.ref))}"><img src="${src(c.ref)}" alt=""></button>`:'<span class="sem" aria-hidden="true">💬</span>'}
    <div><div class="cm-meta"><b>${esc(c.nome||'Convidado')}</b>${c.ref?`<button class="ref" type="button" data-ir="${esc(c.ref)}">${esc(code(c.ref))}</button>`:''}<span>${hora(c.t)}</span>${c.meu?`<button class="del" type="button" data-del="${esc(c._id)}">apagar</button>`:''}</div>
    <p class="cm-txt">${esc(c.txt)}</p></div></div>`).join('');
  CMS.forEach(c=>vistos.add(c._id));
  if(embaixo)lista.scrollTop=lista.scrollHeight;
}
lista.addEventListener('click',e=>{const d=e.target.closest('[data-del]');if(d){const s=window.SPARKS.get();s&&s.apaga(d.dataset.del);return}
  const r=e.target.closest('[data-ir]');if(r){if(innerWidth<700)fecha();vaiPara(r.dataset.ir)}});

form.addEventListener('submit',async e=>{e.preventDefault();const t=txt.value.trim();if(!t)return;const s=window.SPARKS&&window.SPARKS.get();if(!s)return;
  if(!nomeAtual()){pedeNome();return}
  txt.value='';const r=ref;poeRef(null);
  try{await s.comenta(r,t)}catch(er){txt.value=t;poeRef(r);avisa('Não foi possível enviar. Tente de novo.')}});
txt.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit()}});

function avisa(html,id){const el=D.createElement('div');el.className='cm-toast';el.innerHTML=(id?`<img src="${src(id)}" alt="">`:'')+`<span>${html}</span>`;
  el.addEventListener('click',()=>{if(id&&!D.documentElement.classList.contains('pk-on'))vaiPara(id);else abre(null)});
  toasts.appendChild(el);while(toasts.children.length>3)toasts.firstChild.remove();
  setTimeout(()=>{el.classList.add('sai');setTimeout(()=>el.remove(),350)},5000)}
window.avisa=avisa;

addEventListener('cms',e=>{const l=e.detail||[];
  {l.forEach(c=>{if(!vistos.has(c._id)&&!c.meu&&c.t>carregado-1500){avisa(`<b>${esc(c.nome||'Convidado')}</b>: ${esc(c.txt.length>90?c.txt.slice(0,90)+'…':c.txt)}`,c.ref);fab.classList.remove('pisca');fab.offsetWidth;fab.classList.add('pisca')}})}
  CMS=l;if(gav.classList.contains('on'))lidoEm=Date.now();marca();render()});

function pronto(on){vivo.classList.toggle('on',!!on);vivo.querySelector('span').textContent=on?'ao vivo':'só neste navegador';
  if(window.SPARKS_SALA&&window.SPARKS_SALA()&&!nomeAtual())pedeNome()}
addEventListener('sync-pronto',e=>pronto(e.detail&&e.detail.aoVivo));
{const s=window.SPARKS&&window.SPARKS.get();if(s)pronto(s.aoVivo)}
pintaEu();render();
})();
