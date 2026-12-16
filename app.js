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
const AVS=["🐷","🐵","🐶","🐟","🦀","🐙","🦈","🐳","🦭","🐸","🦊","🐻"];
const NICKS=["Torrista Voador","Peixe Perdido","Sondador Raiz","Porquinho do Duto","Rei da Lama","Macaco da Torre","Kick Controlado","Broca Afiada","Rato do Mouse Hole","Capitão Zero Blowout","Roughneck Gourmet","Rainha da Planilha"];
const SH=['<svg viewBox="0 0 40 40"><path d="M20 4 37 35H3z" fill="#fff"/></svg>','<svg viewBox="0 0 40 40"><path d="M20 2 38 20 20 38 2 20z" fill="#fff"/></svg>','<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#fff"/></svg>','<svg viewBox="0 0 40 40"><rect x="4" y="4" width="32" height="32" fill="#fff"/></svg>'];
const SEC=20,PFX='inloco-quiz-';
const app=document.getElementById('app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ls={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const avi=a=>`<span class="av">${esc(AVS.includes(a)?a:'🐷')}</span>`;
const opts=q=>q.o.map((t,k)=>[t,k]).filter(x=>String(x[0]).trim());
const base=location.origin+location.pathname;
const room=location.hash.replace('#','').replace(/[^0-9]/g,'');
const isHost=!room;

// fundo
document.getElementById('bgfx').innerHTML=Array.from({length:12},(_,i)=>`<span style="left:${(i*83)%100}%;animation-delay:-${i*1.7}s;animation-duration:${14+i%5*3}s">${'▲◆●■'[i%4]}</span>`).join('');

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
 const a=new Audio('musicas/'+id+'.mp3');a.loop=true;a.volume=kind==='game'?.7:.8;cur=a;a.play().catch(()=>{if(cur===a){cur=null;synth(kind)}})}
function preview(id){musicOn=false;stopAll();audio();const a=new Audio('musicas/'+id+'.mp3');cur=a;a.play().catch(()=>{});setTimeout(()=>{if(cur===a){a.pause();cur=null}},12000);const b=document.getElementById('mus');if(b)b.textContent='🔈 Ligar música'}
function setMusic(on){musicOn=on;if(on)playMusic(track||'lobby');else stopAll();const b=document.getElementById('mus');if(b)b.textContent=on?'🔊 Música ligada':'🔈 Ligar música'}
function sfx(k){if(!ac)return;const t=ac.currentTime;
 if(k==='tick')tone(1200,t,.06,'square',.08);
 if(k==='rev')[60,64,67,72].forEach((n,i)=>tone(mf(n),t+i*.09,.35,'triangle',.25));
 if(k==='ok')[72,76,79,84].forEach((n,i)=>tone(mf(n),t+i*.08,.3,'square',.12));
 if(k==='bad'){tone(160,t,.45,'sawtooth',.15);tone(120,t+.2,.5,'sawtooth',.15)}
 if(k==='win')[60,64,67,72,67,72,76,79].forEach((n,i)=>tone(mf(n),t+i*.13,.4,'triangle',.22))}
function confetti(n=120){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<n;i++){const c=document.createElement('i');c.className='conf';c.style.left=Math.random()*100+'vw';c.style.background=['#e21b3c','#1368ce','#d89e00','#26890c','#fff','#ffd400'][i%6];c.style.animationDelay=Math.random()*1.2+'s';c.style.animationDuration=2.2+Math.random()*1.6+'s';document.body.appendChild(c);setTimeout(()=>c.remove(),5200)}}
// =============== APRESENTADOR ===============
if(isHost){
 let Q=ls.get('quiz-perguntas',null)||JSON.parse(JSON.stringify(DEF));
 const pin=ls.get('quiz-pin',null)||String(100000+Math.floor(Math.random()*900000));ls.set('quiz-pin',pin);
 const LINK=base+'#'+pin;
 let screen='prep',G={ph:'lobby',q:-1,t:0},P={},peer=null,peerOk=false;
 const saveQ=()=>ls.set('quiz-perguntas',Q);
 const players=()=>Object.values(P).filter(p=>!p.gone);
 const score=p=>Object.values(p.p||{}).reduce((s,x)=>s+x,0);
 const ranking=()=>players().map(p=>({...p,s:score(p)})).sort((a,b)=>b.s-a.s);
 const answered=()=>players().filter(p=>p.a[G.q]!=null).length;
 const left=()=>Math.max(0,Math.ceil(SEC-(Date.now()-G.t)/1000));
 const musicBtn=()=>`<button class="ghost" id="mus">${musicOn?'🔊 Música ligada':'🔈 Ligar música'}</button>`;

 function startPeer(){
  if(peer)return;
  peer=new Peer(PFX+pin);
  peer.on('open',()=>{peerOk=true;draw()});
  peer.on('error',e=>{if(e.type==='unavailable-id'){peer.destroy();peer=null;ls.set('quiz-pin',null);location.reload()}else{console.log(e);document.getElementById('net')&&(document.getElementById('net').textContent='Problema de conexão, tentando de novo…');setTimeout(()=>{if(peer&&peer.disconnected)peer.reconnect()},2000)}});
  peer.on('disconnected',()=>setTimeout(()=>peer&&peer.reconnect(),1500));
  peer.on('connection',c=>{
   c.on('data',m=>{
    if(!m||typeof m!=='object')return;
    if(m.t==='join'){const id=String(m.pid).slice(0,40);const name=String(m.name||'').trim().slice(0,24)||'Sem nome';
     P[id]=Object.assign(P[id]||{a:{},p:{}},{id,name,av:AVS.includes(m.av)?m.av:'🐷',conn:c,gone:false});c.pid=id;send(id);draw()}
    if(m.t==='ans'&&c.pid&&P[c.pid]&&G.ph==='q'&&m.q===G.q&&P[c.pid].a[G.q]==null){
     const k=+m.k,q=Q[G.q],el=Date.now()-G.t,p=P[c.pid];p.a[G.q]=k;
     p.p[G.q]=k===q.c?Math.round(500+500*Math.max(0,1-el/(SEC*1000))):0;send(c.pid);patch()}
   });
   c.on('close',()=>{if(c.pid&&P[c.pid]&&P[c.pid].conn===c&&G.ph==='lobby'){P[c.pid].gone=true;draw()}});
  });
 }
 function send(id){const p=P[id];if(!p||!p.conn||!p.conn.open)return;const q=Q[G.q],r=ranking(),pos=r.findIndex(x=>x.id===id)+1;
  const m={t:'st',ph:G.ph,q:G.q,total:Q.length,name:p.name,av:p.av,score:score(p),pos,n:r.length};
  if(q&&G.ph!=='end'){m.title=q.q;m.opts=opts(q).map(x=>x[1]);m.left=left();m.mine=p.a[G.q];}
  if(q&&(G.ph==='rev'||G.ph==='board')){m.ok=p.a[G.q]===q.c;m.pts=p.p[G.q]||0;m.answer=q.o[q.c]}
  try{p.conn.send(m)}catch(e){}}
 const sendAll=()=>Object.keys(P).forEach(send);
 function go(n){G=n;if(n.ph==='q')playMusic('game');if(n.ph==='lobby'||n.ph==='board')playMusic('lobby');if(n.ph==='end')playMusic('end');if(n.ph==='rev'&&cur)cur.volume=.35;draw(true);sendAll()}

 let last='';
 function draw(force){
  const key=screen+'|'+G.ph+'|'+G.q+'|'+(G.ph==='rev'?answered():'');
  if(key===last&&!force){patch();return}const changed=last.split('|').slice(0,3).join()!==key.split('|').slice(0,3).join();last=key;
  if(screen==='prep')return prep();
  if(screen==='edit')return editor();
  const q=Q[G.q];
  if(G.ph==='lobby'){app.innerHTML=`<div class="top"><span class="pill">PIN do jogo: ${pin}</span><span><button class="ghost" id="back">Voltar</button> ${musicBtn()}</span></div><div class="lobby"><div class="join"><h3 style="font-size:28px">Entre pelo celular</h3><div class="qr" id="qr"></div><p style="margin:0">Aponte a câmera para o QR Code ou abra:</p><code>${esc(LINK)}</code><small id="net" style="color:#666">${peerOk?'Sala aberta, pode entrar':'Abrindo a sala…'}</small></div><div class="center"><h1 class="logo" style="font-size:clamp(36px,5vw,64px)">Que bicho é esse?</h1><h2 id="np" style="font-size:34px"></h2><div class="chips kick" id="pl"></div><button class="go" id="go">Começar!</button><small style="opacity:.8">Clique num nome para remover o jogador</small></div></div>`;
   try{const qr=qrcode(0,'M');qr.addData(LINK);qr.make();document.getElementById('qr').innerHTML=qr.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){document.getElementById('qr').textContent='(QR indisponível, use o link)'}
   return patch()}
  if(G.ph==='end'){const r=ranking();app.innerHTML=`<div class="top"><span class="pill">Pódio</span>${musicBtn()}</div><div class="center"><h1 class="logo">Campeões!</h1><div class="pod">${r.slice(0,3).map((x,i)=>`<div class="p${i+1}"><span style="font-size:46px">${avi(x.av)}</span><br>${esc(x.name)}<small>${x.s} pts</small><i>${i+1}</i></div>`).join('')}</div><button class="ghost" id="reset">Jogar de novo</button></div>`;if(changed){sfx('win');setTimeout(()=>confetti(200),1300)}return}
  const os=opts(q);
  const head=`<div class="top"><span class="pill">Pergunta ${G.q+1} de ${Q.length}</span>${musicBtn()}</div><div class="term">${esc(q.q)}</div>`;
  if(G.ph==='q'){app.innerHTML=head+`<div class="mid"><div class="ring" id="ring"><b id="tm"></b></div><button class="ghost" id="rev">Revelar agora</button><div class="cnt"><b id="cnt">0</b><small>respostas</small></div></div><div class="tiles">${os.map(([t,k])=>`<div class="tile c${k}">${SH[k]}<span>${esc(t)}</span></div>`).join('')}</div>`;return patch()}
  if(G.ph==='rev'){const c={};os.forEach(([,k])=>c[k]=0);players().forEach(p=>{const a=p.a[G.q];if(a!=null&&a in c)c[a]++});const mx=Math.max(1,...Object.values(c));
   app.innerHTML=head+`<div class="chart">${os.map(([,k])=>`<div class="col ${k===q.c?'':'no'}">${c[k]}<i class="c${k}" style="--h:${8+c[k]/mx*80}%">${SH[k]}</i></div>`).join('')}</div><div class="tiles">${os.map(([t,k])=>`<div class="tile c${k} ${k===q.c?'win':'dim'}">${SH[k]}<span>${esc(t)}</span></div>`).join('')}</div><div class="center" style="margin-top:20px">${q.e?`<div class="exp"><b>${esc(q.o[q.c])}.</b> ${esc(q.e)}</div>`:''}<button class="go" id="brd">Ver placar</button></div>`;if(changed){sfx('rev');confetti(60)}return}
  if(G.ph==='board'){const r=ranking().slice(0,5);app.innerHTML=`<div class="top"><span class="pill">Placar após ${G.q+1} de ${Q.length}</span>${musicBtn()}</div><div class="center"><h1 class="logo" style="font-size:56px">Placar</h1><div class="board">${r.map((x,i)=>`<div style="animation-delay:${i*.12}s"><span style="display:flex;gap:12px;align-items:center">${avi(x.av)}${i+1}. ${esc(x.name)}</span><span>${x.s}</span></div>`).join('')||'<div>Ninguém jogou ainda</div>'}</div><button class="go" id="next">${G.q+1<Q.length?'Próxima pergunta':'Ver pódio'}</button></div>`}
 }
 function prep(){
  app.innerHTML=`<div class="top"><span class="pill">Modo apresentador</span>${musicBtn()}</div><div class="center"><h1 class="logo" style="font-size:clamp(34px,6vw,60px)">Antes de começar</h1><div class="steps">
<div><b class="n">1</b><span>Confira as perguntas<p>${Q.length} perguntas prontas. Dá para editar, apagar ou criar as suas, sobre qualquer assunto.</p><button id="edit" style="margin-top:10px;background:#46178f;color:#fff">Editar perguntas</button></span></div>
<div style="animation-delay:.1s"><b class="n">2</b><span>Escolha as músicas<p>Já vêm músicas livres para usar. Os sons de acerto, erro, contagem e vitória tocam sozinhos.</p><div class="mrow"><label class="msel"><b>Sala de espera e placar</b><select data-ms="lobby">${TR.filter(t=>t.k==='lobby').map(t=>`<option value="${t.id}" ${MS.lobby===t.id?'selected':''}>${t.n}</option>`).join('')}<option value="trilha" ${MS.lobby==='trilha'?'selected':''}>Trilha simples do jogo</option></select><button class="ghost sm" data-pv="lobby" aria-label="Ouvir">▶ Ouvir</button></label><label class="msel"><b>Durante as perguntas</b><select data-ms="game"><option value="variar" ${MS.game==='variar'?'selected':''}>Variar a cada pergunta</option>${TR.filter(t=>t.k==='game').map(t=>`<option value="${t.id}" ${MS.game===t.id?'selected':''}>${t.n}</option>`).join('')}<option value="trilha" ${MS.game==='trilha'?'selected':''}>Trilha simples do jogo</option></select><button class="ghost sm" data-pv="game" aria-label="Ouvir">▶ Ouvir</button></label><label class="msel"><b>Pódio</b><select data-ms="end">${TR.filter(t=>t.k==='end').map(t=>`<option value="${t.id}" ${MS.end===t.id?'selected':''}>${t.n}</option>`).join('')}<option value="trilha" ${MS.end==='trilha'?'selected':''}>Trilha simples do jogo</option></select><button class="ghost sm" data-pv="end" aria-label="Ouvir">▶ Ouvir</button></label></div></span></div>
<div style="animation-delay:.2s"><b class="n">3</b><span>Compartilhe a tela no Teams com som<p>Em Compartilhar, ligue "Incluir áudio do computador" e escolha esta janela. Clique em "Ligar música" lá em cima para testar.</p></span></div>
<div style="animation-delay:.3s"><b class="n">4</b><span>Abra a sala<p>Aparece um QR Code. O pessoal lê com o celular, escolhe um bichinho e um apelido. Ninguém precisa de conta.</p></span></div>
</div><button class="go" id="open">Abrir a sala</button><small style="opacity:.75;max-width:760px">Músicas de OpenGameArt.org: ${TR.map(t=>esc(t.c)).join(' · ')}</small></div>`}
 function editor(){
  app.innerHTML=`<div class="top"><span class="pill">Editar perguntas</span><span><button class="ghost" id="restore">Voltar às originais</button> <button id="done">Pronto</button></span></div><div class="ed" id="ed">${Q.map((q,i)=>`<div class="eq" data-i="${i}"><div class="eh"><b>Pergunta ${i+1}</b><span><button class="ghost sm" data-up="${i}" aria-label="Subir">↑</button><button class="ghost sm" data-del="${i}">Apagar</button></span></div>
<textarea data-f="q" rows="2" placeholder="Escreva a pergunta">${esc(q.q)}</textarea>
${q.o.map((o,k)=>`<label class="eo c${k}">${SH[k]}<input data-f="o${k}" value="${esc(o)}" placeholder="${k<2?'Resposta':'Resposta (opcional)'}"><span class="rc"><input type="radio" name="c${i}" data-f="c" value="${k}" ${q.c===k?'checked':''}> certa</span></label>`).join('')}
<textarea data-f="e" rows="2" placeholder="Curiosidade que aparece depois da resposta (opcional)">${esc(q.e)}</textarea></div>`).join('')}</div><div class="center" style="margin:20px 0"><button class="go" id="add">+ Nova pergunta</button></div>`}
 function patch(){
  const pl=document.getElementById('pl');
  if(pl){const ps=players();const sig=ps.map(p=>p.id+p.name).join();if(pl.dataset.sig!==sig){pl.dataset.sig=sig;pl.innerHTML=ps.map(p=>`<span data-id="${esc(p.id)}">${avi(p.av)}${esc(p.name)}</span>`).join('')}document.getElementById('np').textContent=ps.length+(ps.length===1?' jogador':' jogadores')}
  const cn=document.getElementById('cnt');if(cn)cn.textContent=answered();
  const net=document.getElementById('net');if(net&&peerOk)net.textContent='Sala aberta, pode entrar';
 }
 let lastLeft=-1;
 setInterval(()=>{if(screen!=='game'||G.ph!=='q')return;const l=left(),tm=document.getElementById('tm'),rg=document.getElementById('ring');
  if(tm)tm.textContent=l;if(rg){rg.style.setProperty('--p',(l/SEC*100)+'%');rg.classList.toggle('hot',l<=5)}
  if(l!==lastLeft&&l<=5&&l>0)sfx('tick');lastLeft=l;
  if(l<=0||(players().length&&answered()>=players().length))go({...G,ph:'rev'})},250);
 app.addEventListener('click',e=>{
  const ch=e.target.closest('#pl span');if(ch){const p=P[ch.dataset.id];if(p){try{p.conn.send({t:'kick'})}catch(x){}delete P[ch.dataset.id];draw(true)}return}
  const b=e.target.closest('button');if(!b)return;audio();
  if(b.id==='mus')return setMusic(!musicOn);
  if(b.dataset.pv){const k=b.dataset.pv;let id=MS[k];if(id==='variar')id='pergunta-danca';if(id==='trilha'){musicOn=true;track=k;stopAll();synth(k);setTimeout(()=>{if(!cur)stopAll()},8000);return}return preview(id)}
  if(b.id==='edit'){screen='edit';return draw(true)}
  if(b.id==='done'){Q=Q.filter(q=>q.q.trim()&&opts(q).length>=2);Q.forEach(q=>{if(!String(q.o[q.c]||'').trim())q.c=opts(q)[0][1]});saveQ();screen='prep';return draw(true)}
  if(b.id==='restore'){Q=JSON.parse(JSON.stringify(DEF));saveQ();return draw(true)}
  if(b.id==='add'){Q.push({q:'',o:['','','',''],c:0,e:''});saveQ();draw(true);const t=document.querySelectorAll('.eq textarea[data-f=q]');t[t.length-1].focus();return}
  if(b.dataset.del!=null){Q.splice(+b.dataset.del,1);saveQ();return draw(true)}
  if(b.dataset.up!=null){const i=+b.dataset.up;if(i>0){[Q[i-1],Q[i]]=[Q[i],Q[i-1]];saveQ();draw(true)}return}
  if(b.id==='open'){if(!Q.length){alertBox('Crie pelo menos uma pergunta.');return}screen='game';startPeer();if(!musicOn)setMusic(true);go({ph:'lobby',q:-1,t:0});return}
  if(b.id==='back'){screen='prep';return draw(true)}
  if(b.id==='go'){if(!players().length)return;go({ph:'q',q:0,t:Date.now()})}
  if(b.id==='rev')go({...G,ph:'rev'});
  if(b.id==='brd')go({...G,ph:'board'});
  if(b.id==='next')go(G.q+1<Q.length?{ph:'q',q:G.q+1,t:Date.now()}:{ph:'end',q:G.q,t:0});
  if(b.id==='reset'){Object.values(P).forEach(p=>{p.a={};p.p={}});go({ph:'lobby',q:-1,t:0})}
 });
 function alertBox(t){const d=document.createElement('div');d.className='pill';d.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),3000)}
 app.addEventListener('input',e=>{const el=e.target,box=el.closest('.eq');if(!box)return;const q=Q[+box.dataset.i],f=el.dataset.f;
  if(f==='q')q.q=el.value;else if(f==='e')q.e=el.value;else if(f==='c')q.c=+el.value;else if(f&&f[0]==='o')q.o[+f[1]]=el.value;saveQ()});
 app.addEventListener('change',e=>{const el=e.target;if(!el.dataset.ms)return;MS[el.dataset.ms]=el.value;ls.set('quiz-musicas',MS)});
 draw(true);

 window.addEventListener('beforeunload',e=>{if(screen==='game'&&G.ph!=='lobby'){e.preventDefault();e.returnValue=''}});
}

// =============== JOGADOR ===============
else{
 let pid=ls.get('quiz-pid',null);if(!pid){pid=Math.random().toString(36).slice(2,12);ls.set('quiz-pid',pid)}
 let name=ls.get('quiz-nome',''),av=ls.get('quiz-av',AVS[Math.floor(Math.random()*AVS.length)]),joined=false,S=null,conn=null,peer=null,recvAt=0,last='',status='Conectando à sala…';
 function connect(){
  if(peer)peer.destroy();
  peer=new Peer();
  peer.on('open',()=>{conn=peer.connect(PFX+room,{reliable:true});
   conn.on('open',()=>{status='';if(joined)conn.send({t:'join',pid,name,av});draw(true)});
   conn.on('data',m=>{if(m.t==='kick'){joined=false;S=null;status='Você saiu da sala. Pode entrar de novo.';return draw(true)}if(m.t==='st'){S=m;recvAt=Date.now();draw()}});
   conn.on('close',()=>{status='Conexão perdida, reconectando…';draw(true);setTimeout(connect,2000)});
  });
  peer.on('error',e=>{status=e.type==='peer-unavailable'?'Sala não encontrada. Confira se o apresentador já abriu a sala.':'Problema de conexão, tentando de novo…';draw(true);setTimeout(connect,3000)});
 }
 function draw(force){
  const key=[joined,status,S&&S.ph,S&&S.q,S&&S.mine!=null].join('|');
  if(key===last&&!force)return;const changed=!last||last.split('|').slice(2,4).join()!==key.split('|').slice(2,4).join();last=key;
  if(!joined){app.innerHTML=`<div class="center"><h1 class="logo" style="font-size:44px">Que bicho é esse?</h1>${status?`<p class="pill">${esc(status)}</p>`:''}<p>Escolha seu bichinho</p><div class="avs">${AVS.map(a=>`<button type="button" data-av="${a}" class="${a===av?'on':''}">${a}</button>`).join('')}</div><form id="f" class="center" style="flex:none;gap:14px"><div class="namerow"><input id="nm" maxlength="24" value="${esc(name)}" placeholder="Seu apelido" autocomplete="off" required><button type="button" id="dice" aria-label="Sugerir apelido">🎲</button></div><button class="go">Entrar no jogo</button></form></div>`;return}
  if(status||!S){app.innerHTML=`<div class="center"><h1 class="logo" style="font-size:40px">${esc(status||'Entrando…')}</h1><div class="spin"></div></div>`;return}
  if(S.ph==='lobby'){app.innerHTML=`<div class="center"><h1 class="logo">Você está dentro!</h1><p class="pill" style="font-size:22px;display:flex;gap:10px;align-items:center">${avi(S.av)} ${esc(S.name)}</p><p>Procure seu nome na tela. O jogo já vai começar.</p><div class="spin"></div></div>`;return}
  if(S.ph==='end'){app.innerHTML=`<div class="center"><h1 class="logo">${S.pos===1?'Campeão!':S.pos<=3?'No pódio!':'Fim de jogo'}</h1><p class="pill">Você ficou em ${S.pos}º lugar com ${S.score} pontos</p></div>`;if(changed&&S.pos<=3)confetti(150);return}
  if(S.ph==='q'){
   if(S.mine!=null){app.innerHTML=`<div class="center"><h1 class="logo" style="font-size:44px">Resposta enviada!</h1><div class="spin"></div><p>Será que você acertou?</p></div>`;return}
   app.innerHTML=`<div class="top"><span class="pill">${S.q+1}/${S.total}</span><span class="pill" id="tm"></span></div><p style="text-align:center;font-size:19px;margin:12px 0 0">${esc(S.title)}</p><div class="ptiles">${S.opts.map(k=>`<button class="c${k}" data-k="${k}" aria-label="Opção ${k+1}">${SH[k]}</button>`).join('')}</div>`;return}
  if(S.ph==='rev'){app.innerHTML=`<div class="full ${S.ok?'ok':'bad'}"><h1>${S.mine==null?'Tempo esgotado!':S.ok?'Correto!':'Errou!'}</h1><div class="pts">+${S.pts}</div><p>A resposta era: ${esc(S.answer)}</p></div>`;if(changed){audio();sfx(S.ok?'ok':'bad');if(S.ok)confetti(80)}return}
  if(S.ph==='board'){app.innerHTML=`<div class="center"><h1 class="logo" style="font-size:50px">${S.pos}º lugar</h1><p class="pill">${S.score} pontos</p><p>Olhe o placar na tela!</p></div>`}
 }
 setInterval(()=>{const tm=document.getElementById('tm');if(tm&&S)tm.textContent=Math.max(0,Math.ceil(S.left-(Date.now()-recvAt)/1000))},250);
 app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;audio();
  if(b.dataset.av){av=b.dataset.av;document.querySelectorAll('.avs button').forEach(x=>x.classList.toggle('on',x===b));return}
  if(b.id==='dice'){document.getElementById('nm').value=NICKS[Math.floor(Math.random()*NICKS.length)];return}
  if(b.dataset.k!=null&&S&&S.ph==='q'&&S.mine==null&&conn&&conn.open){S.mine=+b.dataset.k;conn.send({t:'ans',q:S.q,k:+b.dataset.k});draw()}
 });
 app.addEventListener('submit',e=>{e.preventDefault();name=document.getElementById('nm').value.trim();if(!name)return;ls.set('quiz-nome',name);ls.set('quiz-av',av);joined=true;
  if(conn&&conn.open){conn.send({t:'join',pid,name,av});status=''}draw(true)});
 connect();draw(true);
}
}
