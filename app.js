{
const DEF=[
{q:"O que é a Árvore de Natal?",o:["A festa de fim de ano a bordo","O conjunto de válvulas em cima do poço","As luzes do heliponto","A antena de rádio da plataforma"],c:1,e:"É o conjunto de válvulas na cabeça do poço que controla o que sai lá de baixo. Cheia de válvulas e manômetros, parece uma árvore enfeitada."},
{q:"O que é o Pig (porco)?",o:["O apelido do cozinheiro","Um tanque de lixo","Um equipamento que corre dentro do duto limpando e inspecionando","Um guindaste pequeno"],c:2,e:"O pig é empurrado pelo próprio fluido dentro do duto. Diz a lenda que o nome vem do guincho que ele faz raspando o tubo."},
{q:"O que é o Monkey board?",o:["O quadro de avisos do refeitório","A plataforma no alto da torre onde fica o torrista","A mesa de jogos da sala de lazer","A escada de emergência"],c:1,e:"Fica a dezenas de metros de altura. Dali o torrista guia os tubos, pendurado igual a um macaco."},
{q:"O que é a Doghouse?",o:["O canil do cão farejador","O depósito de ferramentas velhas","A cabine do sondador, no piso da sonda","A cabine do guindasteiro"],c:2,e:"É a cabine pequena ao lado do piso de perfuração. Apertada como uma casinha de cachorro."},
{q:"Na sonda, o que é um peixe?",o:["Qualquer objeto que caiu ou ficou preso dentro do poço","O almoço de sexta-feira","Um sensor de vazamento","O mergulhador da sonda"],c:0,e:"Ferramenta perdida no poço vira peixe, e tirar lá de baixo se chama pescaria. Pode levar dias."},
{q:"Quem é o Roughneck?",o:["Um tipo de broca","O plataformista, que trabalha no piso da sonda","Um tubo torto","O chefe da plataforma"],c:1,e:"É quem faz o trabalho pesado no piso da sonda. Ao pé da letra, pescoço duro."},
{q:"Para que serve a lama de perfuração?",o:["É a sujeira do convés depois da chuva","Resfria a broca e segura a pressão do poço","É um produto de limpeza","É o fundo do mar"],c:1,e:"A lama esfria a broca, traz o cascalho para cima e segura a pressão do poço."},
{q:"O que é um Kick?",o:["A reunião de início do projeto","Um coice da bomba de lama","Uma entrada indesejada de gás ou óleo no poço","O pontapé no fim do turno"],c:2,e:"É o primeiro sinal de alerta de um blowout. A equipe é treinada para fechar o poço rápido."},
{q:"O que é o Mouse hole?",o:["Um furo no piso onde o próximo tubo fica esperando","Um vazamento pequeno","O esconderijo de comida do turno da noite","Um defeito na solda"],c:0,e:"O próximo tubo espera ali a vez de entrar no poço. Agiliza a conexão."},
{q:"O que significa Spud in?",o:["O lanche da madrugada","O momento em que a broca começa a perfurar o poço","A troca de turma","O fim da perfuração"],c:1,e:"É o marco zero do poço. Muita sonda comemora a data."}
];
const AVS=["🐷","🐵","🐶","🐟","🦀","🐙","🦈","🐳","🦭","🐸","🦊","🐻","🐯","🦁","🐼","🐨","🐧","🦉","🐢","🦄","🐰","🐮","🦒","🐝"];
const NICKS=["Torrista Voador","Peixe Perdido","Sondador Raiz","Porquinho do Duto","Rei da Lama","Macaco da Torre","Kick Controlado","Broca Afiada","Rato do Mouse Hole","Capitão Zero Blowout","Roughneck Gourmet","Rainha da Planilha"];
const SH=['<svg viewBox="0 0 40 40"><path d="M20 4 37 35H3z" fill="#fff"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 2 38 20 20 38 2 20z" fill="#fff"/></svg>','<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#fff"/></svg>','<svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" fill="#fff"/></svg>'];
const RX=['❤️','👏','😂','🔥','😮','🎉'];
const INTRO=4500,CDN=5000;
const phaseOf=(q,rem)=>rem<=0?'ans':(q===0&&rem>INTRO?'cd':'intro');
const SEC=20,PFX='inloco-quiz-';
const app=document.getElementById('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const avi=a=>`<span class="av"><b>${esc(AVS.includes(a)?a:'🐷')}</b></span>`;
const opts=q=>q.o.map((t,k)=>[t,k]).filter(x=>String(x[0]).trim());
const base=location.origin+location.pathname;
const room=location.hash.replace('#','').replace(/[^0-9]/g,'');
const isHost=!room;

// ---------- som ----------
let ac,master,mt=null,step=0,nextT=0,bpm=112,musicOn=false,track=null,cur=null;
const TR=[
 {id:'espera-aventura',k:'lobby',n:'Aventura feliz',c:'"Happy Adventure Loop", tinyworlds (CC0)'},
 {id:'espera-arcade',k:'lobby',n:'Fliperama',c:'"Happy Arcade Tune", rezoner (CC-BY 3.0)'},
 {id:'espera-mercado',k:'lobby',n:'Dia agitado',c:'"Busy Day At The Market", virix (CC-BY 3.0)'},
 {id:'pergunta-danca',k:'game',n:'Batida dançante',c:'"Dance Music 1", dogchicken (CC-BY 3.0)'},
 {id:'pergunta-eletronica',k:'game',n:'Eletrônica anos 80',c:'"Shop til you drop, dead!", Ove Melaa (CC-BY 3.0)'},
 {id:'podio-vitoria',k:'end',n:'Fanfarra da vitória',c:'"Lively Meadow (Victory Fanfare and Song)", Matthew Pablo (CC-BY 3.0)'},
 {id:'podio-8bit',k:'end',n:'Vitória 8-bit',c:'"8-bit Victory Loop", wolfgang (CC0)'}
];
let MS=Object.assign({lobby:'espera-aventura',game:'variar',end:'podio-vitoria'},ls.get('quiz-musicas',{}));
let gi=0;
function audio(){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.6;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac}
function tone(f,t,d,type='square',v=.15){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
const mf=n=>440*2**((n-69)/12);
function kick(t){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);g.gain.setValueAtTime(.6,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(master);o.start(t);o.stop(t+.22)}
let nb;function hat(t){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.05,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=7000;s.buffer=nb;g.gain.value=.08;s.connect(f);f.connect(g);g.connect(master);s.start(t)}
const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];
function sched(){while(nextT<ac.currentTime+.12){const st=step%64,c=CH[Math.floor(st/16)],d=60/bpm/4;
 if(st%4===0){kick(nextT);tone(mf(c[0]-12),nextT,d*3,'triangle',.25)}
 if(st%2===1)hat(nextT);
 if(st%2===0)tone(mf(c[(st/2)%3]+12),nextT,d*1.6,'square',.07);
 nextT+=d;step++}}
function stopAll(){clearInterval(mt);mt=null;if(cur){cur.pause();cur=null}}
function synth(kind){bpm=kind==='game'?150:112;nextT=ac.currentTime+.05;mt=setInterval(sched,25)}
function pick(kind){let id=MS[kind];if(kind==='game'&&id==='variar'){const g=TR.filter(t=>t.k==='game');id=g[gi++%g.length].id}return id}
function playMusic(kind){track=kind;if(!musicOn)return;audio();stopAll();const id=pick(kind);
 if(id==='trilha'||!TR.some(t=>t.id===id))return synth(kind);
 const a=new Audio(id+'.mp3');a.loop=true;a.volume=kind==='game'?.65:.8;cur=a;a.play().catch(()=>{if(cur===a){cur=null;synth(kind)}})}
function duck(v){if(cur)cur.volume=v}
function musBtn(){const b=document.getElementById('mus');if(b)b.textContent=musicOn?'🔊 Música':'🔈 Música'}
function preview(id){stopAll();audio();if(id==='trilha'){synth('lobby');setTimeout(()=>{if(!musicOn)stopAll();else playMusic(track||'lobby')},8000);return}
 const a=new Audio(id+'.mp3');cur=a;a.play().catch(()=>{});setTimeout(()=>{if(cur===a){a.pause();cur=null;if(musicOn)playMusic(track||'lobby')}},10000)}
function setMusic(on){musicOn=on;if(on)playMusic(track||'lobby');else stopAll();musBtn()}
function noise(t,dur,f1,f2,v=.3,type='bandpass'){const len=ac.sampleRate*dur,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type=type;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(f2,t+dur);f.Q.value=1.2;
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+dur*.3);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t)}
function sfx(k){if(!ac)return;const t=ac.currentTime;
 if(k==='tick')tone(1200,t,.06,'square',.08);
 if(k==='beep')tone(880,t,.12,'square',.12);
 if(k==='go')[72,79,84].forEach((n,i)=>tone(mf(n),t+i*.06,.25,'square',.12));
 if(k==='rev'){noise(t,.5,400,4000,.25);[60,64,67,72].forEach((n,i)=>tone(mf(n),t+.1+i*.08,.35,'triangle',.25))}
 if(k==='ok')[72,76,79,84].forEach((n,i)=>tone(mf(n),t+i*.08,.3,'square',.12));
 if(k==='bad'){tone(160,t,.45,'sawtooth',.15);tone(120,t+.2,.5,'sawtooth',.15)}
 if(k==='win')[60,64,67,72,67,72,76,79,84].forEach((n,i)=>tone(mf(n),t+i*.13,.4,'triangle',.22));
 if(k==='gong'){[36,43,48].forEach(n=>tone(mf(n),t,1.6,'triangle',.3));noise(t,.4,3000,500,.2)}
 if(k==='fanfare')[[60,0],[64,.12],[67,.24],[72,.36],[72,.7],[76,.82],[79,.94],[84,1.1]].forEach(([n,d])=>{tone(mf(n),t+d,.32,'square',.1);tone(mf(n-12),t+d,.32,'triangle',.18)});
 if(k==='whoosh')noise(t,.6,300,3000,.35);
 if(k==='rumble'){noise(t,2.6,60,240,.5,'lowpass');tone(45,t,2.6,'sine',.35)}
 if(k==='splash')noise(t,1.2,2500,300,.45);
 if(k==='ignite'){noise(t,.8,800,200,.3,'lowpass');tone(mf(48),t,.6,'sawtooth',.06)}
 if(k==='hit'){kick(t);[60,67,72,76].forEach(n=>tone(mf(n),t,.7,'sawtooth',.06))}
 if(k==='join')[76,83].forEach((n,i)=>tone(mf(n),t+i*.07,.15,'square',.08));
 if(k==='drum'){for(let i=0;i<14;i++){kick(t+i*.09)}}
}
function confetti(n=120){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<n;i++){const c=document.createElement('i');c.className='conf';c.style.left=Math.random()*100+'vw';c.style.background=['#3DCF73','#0489C8','#f0a500','#e0303f','#fff'][i%5];c.style.animationDelay=Math.random()*1.2+'s';c.style.animationDuration=2.2+Math.random()*1.6+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),5200)}}
function flash(){const f=document.createElement('div');f.className='flash';document.body.appendChild(f);setTimeout(()=>f.remove(),600)}
function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3200)}
function shake(){app.classList.remove('shake');void app.offsetWidth;app.classList.add('shake')}
function countUp(el,to){const from=+el.dataset.from||0,t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/900);el.textContent=Math.round(from+(to-from)*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)})(t0)}
document.getElementById('fl').innerHTML=Array.from({length:14},(_,i)=>`<span style="left:${(i*71)%96}%;animation-duration:${18+(i%5)*5}s;animation-delay:-${(i*3.3).toFixed(1)}s">${'▲◆●■'[i%4]}</span>`).join('');
let NM=Object.assign({t:'Quiz de Fim de Ano',s:'Confraternização inLoco 2026'},ls.get('quiz-titulo',{}));
const LOGO='<img class="logo-s" src="logo-inloco.svg" alt="inLoco">';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

// =============== APRESENTADOR ===============
if(isHost){
 let Q=ls.get('quiz-perguntas',null)||JSON.parse(JSON.stringify(DEF));
 const pin=ls.get('quiz-pin',null)||String(100000+Math.floor(Math.random()*900000));ls.set('quiz-pin',pin);
 const LINK=base+'#'+pin;
 let screen='boot',G={ph:'lobby',q:-1,t:0},P={},peer=null,peerOk=false,last='';
 const saveQ=()=>ls.set('quiz-perguntas',Q);
 const players=()=>Object.values(P);
 const score=p=>Object.values(p.p||{}).reduce((s,x)=>s+x,0);
 const ranking=()=>players().map(p=>({...p,s:score(p)})).sort((a,b)=>b.s-a.s);
 const answered=()=>players().filter(p=>p.a[G.q]!=null).length;
 const left=()=>Math.max(0,Math.min(SEC,Math.ceil(SEC-(Date.now()-G.t)/1000)));
 const hud=(l,r='')=>`<div class="hud"><div class="r">${LOGO}${l}</div><div class="r">${r}<button class="btn ghost sm" id="mus">${musicOn?'🔊 Música':'🔈 Música'}</button></div></div>`;

 function floatRx(e,name){if(screen!=='game')return;const d=document.createElement('div');d.className='rx';d.style.left=(6+Math.random()*88)+'%';d.style.setProperty('--sw',(Math.random()*60-30)+'px');d.innerHTML=`<span>${esc(e)}</span><small>${esc(name)}</small>`;document.body.appendChild(d);setTimeout(()=>d.remove(),4200);if(ac)tone(mf(84+Math.floor(Math.random()*5)),ac.currentTime,.08,'sine',.05)}
 const conns=new Set();const taken=()=>players().map(p=>p.av);const bcastTaken=()=>{const l=taken();conns.forEach(c=>{try{c.open&&c.send({t:'taken',l})}catch(e){}})};
 function startPeer(){
  if(peer)return;
  peer=new Peer(PFX+pin);
  peer.on('open',()=>{peerOk=true;patch()});
  peer.on('error',e=>{if(e.type==='unavailable-id'){peer.destroy();peer=null;ls.set('quiz-pin',null);toast('Gerando um novo PIN…');setTimeout(()=>location.reload(),1200)}else{peerOk=false;patch();setTimeout(()=>{if(peer&&peer.disconnected)peer.reconnect()},2000)}});
  peer.on('disconnected',()=>{peerOk=false;patch();setTimeout(()=>peer&&peer.reconnect(),1500)});
  peer.on('connection',c=>{
   c.on('open',()=>{conns.add(c);try{c.send({t:'info',title:NM.t,sub:NM.s});c.send({t:'taken',l:taken()})}catch(e){}});
   c.on('close',()=>conns.delete(c));
   c.on('data',m=>{
    if(!m||typeof m!=='object')return;
    if(m.t==='join'){const id=String(m.pid).slice(0,40);const name=String(m.name||'').trim().slice(0,24)||'Sem nome';const isNew=!P[id];const want=AVS.includes(m.av)?m.av:'🐷';const owner=players().find(p=>p.av===want&&p.id!==id);if(owner&&AVS.some(a=>!taken().includes(a))){try{c.send({t:'avtaken',l:taken()})}catch(e){}return}
     P[id]=Object.assign(P[id]||{a:{},p:{},st:0},{id,name,av:AVS.includes(m.av)?m.av:'🐷',conn:c});c.pid=id;send(id);bcastTaken();if(isNew&&screen==='game'&&G.ph==='lobby')sfx('join');draw()}
    if(m.t==='rx'&&c.pid&&P[c.pid]&&RX.includes(m.e)){const p=P[c.pid],n=Date.now();if(n-(p.rxT||0)>350){p.rxT=n;floatRx(m.e,p.name)}return}
    if(m.t==='ans'&&c.pid&&P[c.pid]&&G.ph==='q'&&m.q===G.q&&Date.now()>=G.t&&P[c.pid].a[G.q]==null){
     const k=+m.k,q=Q[G.q],el=Date.now()-G.t,p=P[c.pid];p.a[G.q]=k;
     if(k===q.c){p.st=(p.st||0)+1;p.p[G.q]=Math.round(500+500*Math.max(0,1-el/(SEC*1000)))+Math.min(500,(p.st-1)*100)}else{p.st=0;p.p[G.q]=0}
     send(c.pid);patch()}
   });
  });
 }
 function send(id){const p=P[id];if(!p||!p.conn||!p.conn.open)return;const q=Q[G.q],r=ranking(),pos=r.findIndex(x=>x.id===id)+1;
  const m={t:'st',ph:G.ph,q:G.q,total:Q.length,name:p.name,av:p.av,score:score(p),pos,n:r.length};
  if(q&&G.ph!=='end'&&G.ph!=='lobby'){m.title=q.q;m.opts=opts(q).map(x=>x[1]);m.wait=Math.max(0,G.t-Date.now());m.left=left();m.mine=p.a[G.q];}
  if(q&&(G.ph==='rev'||G.ph==='board')){m.ok=p.a[G.q]===q.c;m.pts=p.p[G.q]||0;m.answer=q.o[q.c];m.st=p.a[G.q]===q.c?p.st:0;const ab=r[pos-2];if(ab){m.behind=ab.s-score(p);m.ahead=ab.name}}
  try{p.conn.send(m)}catch(e){}}
 const sendAll=()=>Object.keys(P).forEach(send);
 let preTimer=null;
 function go(n){const prev=G;G=n;
  if(n.ph==='q'){playMusic('game');sfx('whoosh')}
  if(n.ph==='lobby'||n.ph==='board')playMusic('lobby');
  if(n.ph==='end'){stopAll();sfx('drum');setTimeout(()=>playMusic('end'),1500)}
  if(n.ph==='rev'){stopAll();sfx('gong');setTimeout(()=>{sfx('rev');playMusic('lobby');duck(.35)},700);flash()}
  draw(true);sendAll();
  clearTimeout(preTimer);
  if(n.ph==='q'){const pre=G.t-Date.now();if(n.q===0){for(let i=5;i>=1;i--)setTimeout(()=>{if(G===n)sfx('beep')},pre-INTRO-i*1000)}setTimeout(()=>{if(G===n){sfx('whoosh');draw(true);sendAll()}},Math.max(0,pre-INTRO));preTimer=setTimeout(()=>{if(G!==n)return;sfx('go');draw(true);sendAll()},Math.max(0,pre))}
 }

 function draw(force){
  const key=screen+'|'+G.ph+'|'+G.q+'|'+(G.ph==='rev'?answered():G.ph==='q'?phaseOf(G.q,G.t-Date.now()):'');
  if(key===last&&!force){patch();return}const changed=last.split('|').slice(0,3).join()!==key.split('|').slice(0,3).join();last=key;
  document.body.classList.toggle('game',screen!=='boot'&&screen!=='intro');
  if(screen==='boot'){app.innerHTML=`<div class="boot"><button id="boot">▶ Iniciar</button></div>`;return}
  if(screen==='intro'){app.innerHTML=`<div class="intro"><img src="logo-inloco.svg" alt="inLoco Solutions"><div class="slogan" id="slg"></div><h1 class="title">${esc(NM.t)}</h1>${NM.s?`<div class="subt">${esc(NM.s)}</div>`:''}<div class="press">Clique para continuar</div></div>`;return}
  if(screen==='prep')return prep();
  if(screen==='edit')return editor();
  const q=Q[G.q];
  if(G.ph==='lobby'){app.innerHTML=hud(`<span class="tag" id="net"></span>`,`<button class="btn ghost sm" id="back">Voltar</button>`)+`<div class="lobby"><div class="joinbar"><div><small>Entre pelo celular em</small><span class="url">${esc(LINK.replace(/^https?:\/\//,''))}</span><small style="margin-top:6px">ou leia o QR Code</small></div><div><small>PIN do jogo:</small><span class="pin">${pin.slice(0,3)} ${pin.slice(3)}</span></div><div><div class="qr" id="qr"></div></div></div><div class="roombar"><span class="cnt">👤 <b id="np">0</b></span><div class="room"><h1>${esc(NM.t)}</h1>${NM.s?`<div class="sub">${esc(NM.s)}</div>`:''}</div><button class="btn big" id="go">Começar</button></div><div class="players" id="pl"></div></div>`;
   try{const qr=qrcode(0,'M');qr.addData(LINK);qr.make();document.getElementById('qr').innerHTML=qr.createSvgTag({cellSize:6,margin:1,scalable:true})}catch(e){document.getElementById('qr').textContent='QR indisponível, use o link'}
   return patch()}
  if(G.ph==='end'){const r=ranking();app.innerHTML=hud(`<span class="tag">Pódio</span>`,`<button class="btn ghost sm" id="reset">Jogar de novo</button>`)+`<div class="champ">${r[0]?'🏆 '+esc(r[0].name):'Fim de jogo'}</div><div class="pod">${r.slice(0,3).map((x,i)=>`<div class="p${i+1}">${avi(x.av)}<span>${esc(x.name)}</span><small>${x.s} pts</small><i>${i+1}</i></div>`).join('')}</div>`;if(changed){setTimeout(()=>{sfx('win');confetti(220);flash()},2300)}return}
  const os=opts(q);
  const tiles=(cls='',mark)=>`<div class="tiles ${cls}">${os.map(([t,k])=>`<div class="tile c${k} ${mark?(k===q.c?'win':'dim'):''}">${SH[k]}<span>${esc(t)}</span></div>`).join('')}</div>`;
  const tagQ=`<span class="tag">${G.q+1} de ${Q.length}</span>`;
  if(G.ph==='q'){const rem=G.t-Date.now(),ph=phaseOf(G.q,rem);
   if(ph==='cd'){app.innerHTML=hud(`<span class="tag">${esc(NM.t)}</span>`)+`<div class="startcd"><h1>Vai começar!</h1><div class="cd big"><b id="cdn">${Math.ceil((rem-INTRO)/1000)}</b></div><div class="sub">${Q.length} perguntas · ${players().length} ${players().length===1?'jogador':'jogadores'}</div></div>`;return}
   if(ph==='intro'){app.innerHTML=hud(tagQ)+`<div class="qintro"><span class="tag">Pergunta ${G.q+1} de ${Q.length}</span><h1 class="qbig">${esc(q.q)}</h1><div class="prebar"><i style="animation-duration:${rem}ms"></i></div></div>`;return}
   app.innerHTML=hud(tagQ)+`<div class="qwrap"><div class="qcard">${esc(q.q)}</div><div class="mid"><div class="ring" id="ring"><b id="tm">${SEC}</b></div><div class="logo-mid"><img src="logo-inloco.svg" alt=""></div><div class="answ"><b id="cnt">0</b>respostas</div></div>${tiles()}</div>`;return patch()}
  if(G.ph==='rev'){const c={};os.forEach(([,k])=>c[k]=0);players().forEach(p=>{const a=p.a[G.q];if(a!=null&&a in c)c[a]++});const mx=Math.max(1,...Object.values(c));
   app.innerHTML=hud(tagQ,`<button class="btn sm" id="brd">Ver placar ▸</button>`)+`<div class="qwrap"><div class="qcard" style="font-size:clamp(20px,2.4vw,34px);animation:none">${esc(q.q)}</div><div class="chart">${os.map(([,k])=>`<div class="colm ${k===q.c?'':'no'}"><span class="cv">${k===q.c?'✔ ':''}${c[k]}</span><i class="c${k}" style="--h:${4+c[k]/mx*82}%">${SH[k]}</i></div>`).join('')}</div>${q.e?`<div class="expbar">💡 ${esc(q.e)}</div>`:''}${tiles('sm',1)}</div>`;if(changed)confetti(50);return}
  if(G.ph==='board'){const all=ranking(),prevPos={};all.slice().sort((a,b)=>(b.s-(b.p[G.q]||0))-(a.s-(a.p[G.q]||0))).forEach((x,i)=>prevPos[x.id]=i);const r=all.slice(0,5);app.innerHTML=hud(`<span class="tag">${G.q+1} de ${Q.length}</span>`,`<button class="btn sm" id="next">${G.q+1<Q.length?'Próxima pergunta ▸':'Ver o pódio ▸'}</button>`)+`<div class="board"><h1>Placar</h1><div class="rows">${r.map((x,i)=>`<div class="rowp" style="animation-delay:${i*.1}s"><span class="pos">${i+1}º</span><span class="nm">${avi(x.av)}${esc(x.name)}${G.q>0&&prevPos[x.id]>i?`<em class="up">▲ ${prevPos[x.id]-i}</em>`:''}${x.st>=3?`<em class="fire">🔥 ${x.st}</em>`:''}</span><span class="sc" data-to="${x.s}" data-from="${x.s-(x.p[G.q]||0)}">${x.s-(x.p[G.q]||0)}</span></div>`).join('')||'<div class="empty">Ninguém jogou ainda</div>'}</div></div>`;
   document.querySelectorAll('.sc').forEach((el,i)=>setTimeout(()=>countUp(el,+el.dataset.to),500+i*100))}
 }
 function prep(){
  app.innerHTML=hud(`<span class="tag">Modo apresentador</span>`)+`<div class="prep"><div class="panel"><h2>Antes de começar</h2><div class="steps">
<div class="st"><span class="n">1</span><span><b>Revise as perguntas e as músicas</b><p>Ao lado. Tudo fica salvo neste navegador, então apresente neste mesmo computador.</p></span></div>
<div class="st"><span class="n">2</span><span><b>Compartilhe a tela no Teams com som</b><p>Em Compartilhar, ligue "Incluir áudio do computador" e escolha esta janela. Deixe o navegador em tela cheia (F11).</p></span></div>
<div class="st"><span class="n">3</span><span><b>Abra a sala</b><p>Aparece o QR Code. O pessoal lê com o celular, escolhe um bichinho e um apelido. Ninguém precisa de conta.</p></span></div>
<div class="st"><span class="n">4</span><span><b>Não feche esta aba</b><p>É ela que comanda o jogo, do começo ao fim.</p></span></div>
</div></div><div class="col"><div class="panel"><div class="lbl">Nome do quiz</div><div class="names"><input id="nt" maxlength="40" value="${esc(NM.t)}" placeholder="Nome do quiz"><input id="ns" maxlength="50" value="${esc(NM.s)}" placeholder="Subtítulo (opcional)"></div></div><div class="panel"><div class="lbl">Perguntas</div><div class="qcount"><strong>${Q.length}</strong><button class="btn ghost" id="edit">Editar perguntas</button></div></div>
<div class="panel"><div class="lbl">Músicas</div>${[['lobby','Sala de espera'],['game','Perguntas'],['end','Pódio']].map(([k,l])=>`<div class="msel"><span>${l}</span><select data-ms="${k}">${k==='game'?`<option value="variar" ${MS.game==='variar'?'selected':''}>Variar a cada pergunta</option>`:''}${TR.filter(t=>t.k===k).map(t=>`<option value="${t.id}" ${MS[k]===t.id?'selected':''}>${t.n}</option>`).join('')}<option value="trilha" ${MS[k]==='trilha'?'selected':''}>Trilha 8-bit do jogo</option></select><button class="btn ghost sm" data-pv="${k}">▶ Ouvir</button></div>`).join('')}</div></div></div>
<div class="cta"><button class="btn big" id="open">Abrir a sala ▸</button></div><div class="credits">Músicas livres de OpenGameArt.org: ${TR.map(t=>esc(t.c)).join(' · ')}</div>`}
 function editor(){
  app.innerHTML=hud(`<span class="tag">Editar perguntas</span>`,`<button class="btn ghost sm" id="restore">Voltar às originais</button><button class="btn ghost sm" id="add">+ Nova pergunta</button><button class="btn sm" id="done">Pronto</button>`)+`<div class="ed">${Q.map((q,i)=>`<div class="panel eq" data-i="${i}"><div class="eh"><b>Pergunta ${i+1}</b><span><button class="btn ghost sm" data-up="${i}" aria-label="Subir">↑</button><button class="btn ghost sm" data-del="${i}">Apagar</button></span></div>
<textarea data-f="q" rows="2" placeholder="Escreva a pergunta">${esc(q.q)}</textarea>
${q.o.map((o,k)=>`<div class="eo c${k}">${SH[k]}<input type="text" data-f="o${k}" value="${esc(o)}" placeholder="${k<2?'Resposta':'Resposta (opcional)'}"><label><input type="radio" name="c${i}" data-f="c" value="${k}" ${q.c===k?'checked':''}>certa</label></div>`).join('')}
<textarea data-f="e" rows="2" placeholder="Curiosidade que aparece depois da resposta (opcional)">${esc(q.e)}</textarea></div>`).join('')}</div>`}
 function patch(){
  const pl=document.getElementById('pl');
  if(pl){const ps=players();const sig=ps.map(p=>p.id+p.name+p.av).join();if(pl.dataset.sig!==sig){const had=new Set([...pl.children].map(c=>c.dataset.id));pl.dataset.sig=sig;
    pl.innerHTML=ps.length?ps.map(p=>`<button class="pl" data-id="${esc(p.id)}" style="${had.has(p.id)?'animation:none':''}" title="Clique para remover">${avi(p.av)}${esc(p.name)}</button>`).join(''):'<div class="empty"><span class="waitbox">Aguardando jogadores…</span></div>'}
   const np=document.getElementById('np');if(np)np.textContent=ps.length}
  const cn=document.getElementById('cnt');if(cn)cn.textContent=answered();
  const net=document.getElementById('net');if(net)net.innerHTML=peerOk?'● Sala aberta':'Abrindo a sala…';
 }
 let lastLeft=-1;
 let lastCd=-1;
 setInterval(()=>{if(screen==='game'&&G.ph==='q'&&Date.now()<G.t){const n=Math.ceil((G.t-Date.now()-INTRO)/1000),el=document.getElementById('cdn');if(el&&n!==lastCd){lastCd=n;el.textContent=n;el.parentNode.classList.remove('tick');void el.parentNode.offsetWidth;el.parentNode.classList.add('tick')}return}
  if(screen!=='game'||G.ph!=='q'||Date.now()<G.t)return;const l=left(),tm=document.getElementById('tm'),rg=document.getElementById('ring');
  if(tm)tm.textContent=l;if(rg){rg.style.setProperty('--p',(l/SEC*100)+'%');rg.classList.toggle('hot',l<=5)}
  if(l!==lastLeft&&l<=5&&l>0)sfx('tick');lastLeft=l;
  if(l<=0||(players().length&&answered()>=players().length))go({...G,ph:'rev'})},250);
 async function intro(){screen='intro';draw(true);audio();sfx('whoosh');
  await sleep(1150);sfx('hit');sfx('fanfare');shake();await sleep(200);const s='Safety first, innovation always.',el=document.getElementById('slg');for(let i=0;el&&i<=s.length;i++){el.textContent=s.slice(0,i);await sleep(22)}
  await sleep(600);musicOn=true;playMusic('lobby');musBtn()}
 function toPrep(){if(screen!=='intro')return;sfx('whoosh');screen='prep';draw(true)}
 document.addEventListener('keydown',e=>{if(screen==='intro'&&(e.key===' '||e.key==='Enter')){e.preventDefault();toPrep()}});
 app.addEventListener('click',e=>{
  if(screen==='intro'){if(!e.target.closest('button'))toPrep();return}
  const ch=e.target.closest('.pl');if(ch){const p=P[ch.dataset.id];if(p){try{p.conn.send({t:'kick'})}catch(x){}delete P[ch.dataset.id];bcastTaken();draw(true)}return}
  const b=e.target.closest('button');if(!b)return;audio();
  if(b.id==='boot')return intro();
  if(b.id==='mus')return setMusic(!musicOn);
  if(b.dataset.pv){let id=MS[b.dataset.pv];if(id==='variar')id='pergunta-danca';return preview(id)}
  if(b.id==='edit'){screen='edit';return draw(true)}
  if(b.id==='done'){Q=Q.filter(q=>q.q.trim()&&opts(q).length>=2);Q.forEach(q=>{if(!String(q.o[q.c]||'').trim())q.c=opts(q)[0][1]});saveQ();screen='prep';return draw(true)}
  if(b.id==='restore'){Q=JSON.parse(JSON.stringify(DEF));saveQ();toast('Perguntas originais de volta');return draw(true)}
  if(b.id==='add'){Q.push({q:'',o:['','','',''],c:0,e:''});saveQ();draw(true);const t=document.querySelectorAll('.eq textarea[data-f=q]');t[t.length-1].scrollIntoView({behavior:'smooth',block:'center'});t[t.length-1].focus();return}
  if(b.dataset.del!=null){Q.splice(+b.dataset.del,1);saveQ();return draw(true)}
  if(b.dataset.up!=null){const i=+b.dataset.up;if(i>0){[Q[i-1],Q[i]]=[Q[i],Q[i-1]];saveQ();draw(true)}return}
  if(b.id==='open'){if(!Q.length)return toast('Crie pelo menos uma pergunta');screen='game';sfx('whoosh');startPeer();if(!musicOn)setMusic(true);go({ph:'lobby',q:-1,t:0});return}
  if(b.id==='back'){screen='prep';return draw(true)}
  if(b.id==='go'){if(!players().length)return toast('Espere pelo menos uma pessoa entrar');go({ph:'q',q:0,t:Date.now()+INTRO+CDN})}
   if(b.id==='brd')go({...G,ph:'board'});
  if(b.id==='next')go(G.q+1<Q.length?{ph:'q',q:G.q+1,t:Date.now()+INTRO}:{ph:'end',q:G.q,t:0});
  if(b.id==='reset'){Object.values(P).forEach(p=>{p.a={};p.p={};p.st=0});go({ph:'lobby',q:-1,t:0})}
 });
 app.addEventListener('input',e=>{const el=e.target;if(el.id==='nt'||el.id==='ns'){NM[el.id==='nt'?'t':'s']=el.value.trim();if(!NM.t)NM.t='Quiz';ls.set('quiz-titulo',NM);return}const box=el.closest('.eq');if(!box)return;const q=Q[+box.dataset.i],f=el.dataset.f;
  if(f==='q')q.q=el.value;else if(f==='e')q.e=el.value;else if(f==='c')q.c=+el.value;else if(f&&f[0]==='o')q.o[+f[1]]=el.value;saveQ()});
 app.addEventListener('change',e=>{const el=e.target;if(!el.dataset.ms)return;MS[el.dataset.ms]=el.value;ls.set('quiz-musicas',MS);if(musicOn&&track===el.dataset.ms)playMusic(track)});
 window.addEventListener('beforeunload',e=>{if(screen==='game'&&G.ph!=='lobby'){e.preventDefault();e.returnValue=''}});
 draw(true);
}

// =============== JOGADOR ===============
else{
 document.body.classList.add('player','game');
 let GT={t:'Quiz',s:''},TK=[];
 let pid=ls.get('quiz-pid',null);if(!pid){pid=Math.random().toString(36).slice(2,12);ls.set('quiz-pid',pid)}
 let name=ls.get('quiz-nome',''),av=ls.get('quiz-av',AVS[Math.floor(Math.random()*AVS.length)]),joined=false,S=null,conn=null,peer=null,recvAt=0,last='',status='Conectando à sala…',retry=null;
 function connect(){
  clearTimeout(retry);if(peer)try{peer.destroy()}catch(e){}
  peer=new Peer();
  peer.on('open',()=>{conn=peer.connect(PFX+room,{reliable:true});
   conn.on('open',()=>{status='';if(joined)conn.send({t:'join',pid,name,av});draw(true)});
   conn.on('data',m=>{if(m.t==='taken'||m.t==='avtaken'){TK=Array.isArray(m.l)?m.l:[];if(m.t==='avtaken'){joined=false;status='Esse bichinho acabou de ser escolhido. Escolha outro!'}if(!joined){const i=document.getElementById('nm');if(i)name=i.value;if(TK.includes(av)){const f=AVS.find(a=>!TK.includes(a));if(f)av=f}last='';draw(true)}return}if(m.t==='info'){GT={t:String(m.title||'Quiz').slice(0,40),s:String(m.sub||'').slice(0,50)};last='';draw(true);return}if(m.t==='kick'){joined=false;S=null;status='Você foi removido da sala. Pode entrar de novo.';return draw(true)}if(m.t==='st'){S=m;recvAt=Date.now();draw()}});
   conn.on('close',()=>{status='Conexão perdida, reconectando…';draw(true);retry=setTimeout(connect,2000)});
  });
  peer.on('error',e=>{status=e.type==='peer-unavailable'?'Sala não encontrada. Confira se o apresentador já abriu a sala.':'Problema de conexão, tentando de novo…';draw(true);retry=setTimeout(connect,3000)});
 }
 let preT=null,lastRx=0;
 const rxBar=()=>`<div class="rxbar">${RX.map(e=>`<button data-rx="${e}" aria-label="Reagir ${e}">${e}</button>`).join('')}</div>`;
 function draw(force){
  const prem=S&&S.ph==='q'?S.wait-(Date.now()-recvAt):0,pre=prem>0,pph=S&&S.ph==='q'?phaseOf(S.q,prem):'';
  const key=[joined,status,S&&S.ph,S&&S.q,S&&S.mine!=null,pph].join('|');
  if(key===last&&!force)return;const changed=!last||last.split('|').slice(2,4).join()!==key.split('|').slice(2,4).join();last=key;
  if(!joined){app.innerHTML=`<div class="pj"><img src="logo-inloco.svg" alt="inLoco"><h1>${esc(GT.t)}</h1>${status?`<div class="tag">${esc(status)}</div>`:''}<p style="margin:0">Escolha seu bichinho</p><div class="avs">${AVS.map(a=>`<button type="button" data-av="${a}" class="${a===av?'on':''}" ${TK.includes(a)?'disabled':''}>${a}</button>`).join('')}</div><form id="f" class="pj" style="padding:0;gap:14px;width:100%"><div class="namerow"><input id="nm" maxlength="24" value="${esc(name)}" placeholder="Seu apelido" autocomplete="off" required><button type="button" id="dice" aria-label="Sugerir apelido">🎲</button></div><button class="btn big">Entrar no jogo</button></form></div>`;return}
  if(status||!S){app.innerHTML=`<div class="pj"><div class="spin"></div><h1 style="font-size:24px">${esc(status||'Entrando…')}</h1></div>`;return}
  if(S.ph==='lobby'){app.innerHTML=`<div class="pj"><div class="bigav">${esc(S.av)}</div><h1>Você está dentro!</h1><div class="tag"><b>${esc(S.name)}</b></div><p>Procure seu nome na tela. O jogo já vai começar.</p></div>`+rxBar();return}
  if(S.ph==='end'){app.innerHTML=`<div class="pj"><div class="bigav">${esc(S.av)}</div><h1>${S.pos===1?'CAMPEÃO!':S.pos<=3?'NO PÓDIO!':'FIM DE JOGO'}</h1><div class="tag">${S.pos}º LUGAR · <b>${S.score} PTS</b></div></div>`+rxBar();if(changed&&S.pos<=3){audio();sfx('win');confetti(150)}return}
  if(S.ph==='q'){
   if(pre){app.innerHTML=pph==='cd'?`<div class="pj"><h1>Vai começar!</h1><div class="cd big"><b id="pcd">${Math.ceil((prem-INTRO)/1000)}</b></div></div>`+rxBar():`<div class="pj"><div class="tag">Pergunta ${S.q+1} de ${S.total}</div><h1>Prepare-se!</h1><div class="spin"></div><p>Olhe a pergunta na tela</p></div>`+rxBar();return}
   if(S.mine!=null){app.innerHTML=`<div class="pj"><div class="spin"></div><h1 style="font-size:28px">Resposta enviada!</h1><p>Será que você acertou?</p></div>`+rxBar();return}
   app.innerHTML=`<div class="hud"><span class="tag">${S.q+1}/${S.total}</span><span class="tag" id="tm"></span></div><div class="ptiles">${S.opts.map(k=>`<button class="c${k}" data-k="${k}" aria-label="Opção ${k+1}">${SH[k]}</button>`).join('')}</div>`;return}
  if(S.ph==='rev'){app.innerHTML=`<div class="full ${S.ok?'ok':'bad'}"><h1>${S.mine==null?'TEMPO ESGOTADO!':S.ok?'CORRETO!':'ERROU!'}</h1><div class="pts">+${S.pts}</div>${S.st>1?`<div class="streak">🔥 SEQUÊNCIA DE ${S.st}!</div>`:''}<p>A resposta era: ${esc(S.answer)}</p><div class="rank">${S.pos===1?'🥇 Você está em 1º lugar!':`Você está em ${S.pos}º lugar${S.behind!=null?`, ${S.behind} pts atrás de ${esc(S.ahead)}`:''}`}</div></div>`+rxBar();if(changed){audio();sfx(S.ok?'ok':'bad');if(S.ok)confetti(80)}return}
  if(S.ph==='board'){app.innerHTML=`<div class="pj"><div class="bigav">${esc(S.av)}</div><h1>${S.pos}º lugar</h1><div class="tag"><b>${S.score} PTS</b></div><p>Olhe o placar na tela!</p></div>`+rxBar()}
 }
 setInterval(()=>{if(S&&S.ph==='q')draw();const pc=document.getElementById('pcd');if(pc&&S)pc.textContent=Math.max(1,Math.ceil((S.wait-(Date.now()-recvAt)-INTRO)/1000));const tm=document.getElementById('tm');if(tm&&S){const el=Date.now()-recvAt-(S.wait||0);tm.textContent=Math.max(0,Math.ceil(S.left-Math.max(0,el)/1000))}},250);
 app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audio();
  if(b.dataset.rx){const n=Date.now();if(n-lastRx<350||!conn||!conn.open)return;lastRx=n;conn.send({t:'rx',e:b.dataset.rx});b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');return}
  if(b.dataset.av){av=b.dataset.av;document.querySelectorAll('.avs button').forEach(x=>x.classList.toggle('on',x===b));return}
  if(b.id==='dice'){document.getElementById('nm').value=NICKS[Math.floor(Math.random()*NICKS.length)];return}
  if(b.dataset.k!=null&&S&&S.ph==='q'&&S.mine==null&&conn&&conn.open){S.mine=+b.dataset.k;conn.send({t:'ans',q:S.q,k:+b.dataset.k});draw()}
 });
 app.addEventListener('submit',e=>{e.preventDefault();name=document.getElementById('nm').value.trim();if(!name)return;ls.set('quiz-nome',name);ls.set('quiz-av',av);joined=true;
  if(conn&&conn.open){conn.send({t:'join',pid,name,av});status=''}draw(true)});
 connect();draw(true);
}
}
