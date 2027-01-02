import {Asado,levels,clamp,guests,cuts} from './asado.mjs';
import {GrillView,load} from './parrilla.mjs';
const $=id=>document.getElementById(id);
const icon=(id,c='')=>'<svg class="ico '+c+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
const put=(id,text)=>{const el=$(id);if(el.textContent!==String(text))el.textContent=text};
const saved='el-asador-v1';
let record={unlocked:0,scores:[0,0,0,0,0,0],sound:true,plates:0};
try{
 const value=JSON.parse(localStorage.getItem(saved));
 if(value&&Array.isArray(value.scores)&&value.scores.length===6){
   record.scores=value.scores.map(n=>Math.max(0,Number(n)||0));
   record.unlocked=clamp(value.unlocked|0,0,4);
   record.sound=value.sound!==false;record.plates=value.plates|0;
 }
}catch{}
function save(){try{localStorage.setItem(saved,JSON.stringify(record))}catch{}}
let audio;
function wake(){
 if(!record.sound)return;
 try{
   audio??=new (window.AudioContext||window.webkitAudioContext)();
   if(audio.state==='suspended')audio.resume().catch(()=>{});
 }catch{}
}
function tone(a,b,len,amp,delay=0,type='sine'){
 const t=audio.currentTime+delay,src=audio.createOscillator(),vol=audio.createGain();
 src.type=type;
 src.frequency.setValueAtTime(a,t);src.frequency.exponentialRampToValueAtTime(b,t+len*.82);
 vol.gain.setValueAtTime(.0001,t);vol.gain.exponentialRampToValueAtTime(amp,t+.01);vol.gain.exponentialRampToValueAtTime(.0001,t+len);
 src.connect(vol);vol.connect(audio.destination);src.start(t);src.stop(t+len+.015);
 src.onended=()=>{src.disconnect();vol.disconnect()};
}
function hiss(seconds,freq,volume){
 const buf=audio.createBuffer(1,Math.floor(audio.sampleRate*seconds),audio.sampleRate);
 const a=buf.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 const t=audio.currentTime,noise=audio.createBufferSource(),band=audio.createBiquadFilter(),v=audio.createGain();
 noise.buffer=buf;band.type='bandpass';band.frequency.value=freq;
 v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(volume,t+seconds*.08);v.gain.exponentialRampToValueAtTime(.0001,t+seconds);
 noise.connect(band);band.connect(v);v.connect(audio.destination);noise.start();
 noise.onended=()=>{noise.disconnect();band.disconnect();v.disconnect()};
}
let stream=null;
function stopSound(){
 if(!stream)return;
 const {src,vol}=stream;
 vol.gain.cancelScheduledValues(audio.currentTime);vol.gain.setTargetAtTime(.00001,audio.currentTime,.02);
 src.stop(audio.currentTime+.12);stream=null;
}
function soundBed(){
 const want=record.sound&&audio&&game?.started&&game.state==='play'&&!modal;
 if(!want){stopSound();return}
 if(stream){stream.vol.gain.setTargetAtTime([.023,.049,.088][game.fire],audio.currentTime,.118);return}
 const buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*3.4),audio.sampleRate);
 const s=buffer.getChannelData(0);
 let burst=0;
 for(let i=0;i<s.length;i++){
  if(Math.random()<.00096)burst=Math.random()*.98;
  burst*=.982;
  s[i]=(Math.random()*2-1)*(.165+burst);
 }
 const src=audio.createBufferSource(),vol=audio.createGain(),eq=audio.createBiquadFilter();
 src.buffer=buffer;src.loop=true;eq.type='highpass';eq.frequency.value=1900;
 src.connect(eq);eq.connect(vol);vol.connect(audio.destination);
 vol.gain.value=.0001;src.start();stream={src,vol};
 src.onended=()=>{src.disconnect();eq.disconnect();vol.disconnect()};soundBed()
}
function sfx(k){
 if(!audio||!record.sound)return;
 if(k==='click')tone(526,771,.071,.042);
 if(k==='early')tone(385,198,.093,.074,0,'triangle');
 if(k==='fire'){hiss(.4,476,.19);hiss(.27,1688,.089);soundBed()}
 if(k==='flip'){hiss(.38,3103,.244);tone(249,76,.129,.09,0,'triangle')}
 if(k==='ready')tone(900,1290,.19,.043);
 if(k==='miss'){tone(260,97,.35,.091,0,'triangle');hiss(.46,425,.174)}
 if(k==='serve'||k==='won'){tone(960,1865,.22,.063);tone(1595,1760,.26,.035,.093);hiss(.24,3110,.061)}
 if(k==='lost')tone(189,63,.55,.126,0,'triangle')
}
function showSound(){
 $('sound').innerHTML=icon(record.sound?'audio':'silent');
 $('sound').setAttribute('aria-label',record.sound?'Desactivar sonido':'Activar sonido');
}
function toggle(){record.sound=!record.sound;save();showSound();wake();soundBed();sfx('click')}
const view=new GrillView($('fondo'));
let game=null,modal='',backTo=null,last=0,lastFrame=0,clock=0,loaded=false;
const ui=[],fires=Array.from($('heat').children);
const on=(el,name,enabled)=>{if(el.classList.contains(name)!==!!enabled)el.classList.toggle(name,!!enabled)};
const set=(el,name,value)=>{if(el.getAttribute(name)!==String(value))el.setAttribute(name,value)};
const write=(el,text)=>{if(el.textContent!==text)el.textContent=text};
const pct=x=>(100*x).toFixed(2)+'%';
function bar(active){
 for(const id of ['title','record','help'])$(id).hidden=active;
 for(const id of ['game','hud','pauseBtn'])$(id).hidden=!active;
 $('bar').classList.toggle('run',active);
}
function release(){stopSound()}
function resize(){
 if(!loaded)return;
 view.size(game);view.draw(game,clock);
}
function home(){
 close(false);game=null;clock=0;bar(false);stopSound();
 put('best',Math.max(...record.scores).toLocaleString('es-AR')+' pts');resize();
}
function spots(){
 const el=$('grill');el.replaceChildren();ui.length=0;
 game.slots.forEach((o,i)=>{
  const b=document.createElement('button');b.className='spot';
  b.innerHTML='<span class="ticket"><span class="diner"><span class="person"><span class="face"></span></span>'+
  '<span class="details"><span class="who"></span><strong class="what"></strong><span class="point"></span></span></span>'+
  '<span class="patience"><i></i></span></span><span class="pic"><span class="reward" hidden></span></span>'+
  '<span class="readout"><span class="meter"><span class="green"></span><i class="cursor"></i></span><span class="tap"></span></span>';
  b.style.setProperty('--delay',-i*.89+'s');
  const q=k=>b.querySelector('.'+k);
  const ref={b,who:q('who'),what:q('what'),point:q('point'),face:q('face'),tap:q('tap'),bar:q('patience').firstElementChild,
    green:q('green'),needle:q('cursor'),reward:q('reward')};
  b.onclick=()=>touch(i);el.append(b);ui.push(ref)
 });
}
function start(i){
 close(false);stopSound();game=new Asado(i);last=performance.now();clock=0;bar(true);
 $('number').innerHTML=game.endless?icon('infinite'):String(i+1);put('zone',game.level.name);
 $('lives').innerHTML=icon('life').repeat(3);
 $('ignite').hidden=false;$('heat').hidden=true;spots();renderUI();resize();
}
function renderUI(){
 const g=game;if(!g)return;
 const change=g.slots.length!==ui.length;
 if(change)spots();
 for(const e of g.events)sfx(e);
 g.events.length=0;
 put('score',g.served+(g.endless?'':'/'+g.goal)+(g.endless&&g.served===1?' plato':' platos')+' · '+g.score+' pts');
 set($('lives'),'aria-label',g.lives+(g.lives===1?' vida':' vidas'));
 [...$('lives').children].forEach((el,i)=>on(el,'off',i>=g.lives));
 if($('ignite').hidden!==g.started){$('ignite').hidden=g.started;$('heat').hidden=!g.started}
 fires.forEach((el,i)=>set(el,'aria-pressed',g.fire===i));
 let urgent=false,green=0;
 g.slots.forEach((o,i)=>{
  const u=ui[i],b=u.b,ok=o.status==='served',miss=o.status==='miss',idle=o.status==='empty',zone=g.green(o);
  on(b,'idle',idle);
  if(b.disabled!==(ok||miss||idle))b.disabled=ok||miss||idle;
  if(idle)return;
  if(u.serial!==o.serial){
   u.serial=o.serial;
   u.face.style.setProperty('--x',o.id%4);
   write(u.what,cuts[o.cut].name);on(u.what,'wide',o.cut===2);write(u.point,cuts[o.cut].points[o.point]);
   u.green.style.left=pct((o.target-o.halfWidth)/o.base);
   u.green.style.width=pct(o.halfWidth*2/o.base);
  }
  const rush=!miss&&!ok&&o.remaining<o.maxWait*.274;
  const early=o.flash>0&&!zone&&!ok&&!miss;
  urgent=urgent||o.express&&!miss&&!ok;
  green+=Number(zone);
  on(b,'served',ok);on(b,'go',zone);on(b,'done',ok||miss);on(b,'miss',miss);
  on(b,'urgent',o.express&&!miss&&!ok);on(b,'rush',rush);on(b,'early',early);
  const row=(o.id>>2)+(ok?2:0);if(row!==u.y){u.y=row;u.face.style.setProperty('--y',row)}
  const who=ok||miss?guests[o.id]:rush?'¡Dale!':o.express?'¡Apurate!':guests[o.id];
  write(u.who,who);
  const action=!g.started?'Lado 1':ok||miss?o.result:early?'¡Falta!':o.face?'Servir':'Dar vuelta';
  const symbol=!g.started?'fire':ok?'check':early||miss?'':o.face?'serve':'flip';
  if(action!==u.action){
   u.action=action;u.tap.innerHTML=(symbol?icon(symbol):'')+action;
  }
  set(b,'aria-label','Puesto '+(i+1)+', '+guests[o.id]+', '+cuts[o.cut].name+', '+cuts[o.cut].points[o.point]+'. '+(g.started?action+(zone?' ahora':''):'Prender fuego'));
  if(u.reward.hidden!==!(ok||miss))u.reward.hidden=!(ok||miss);
  if(ok||miss)write(u.reward,ok?'+'+o.pts:'−1 ♥');
  const p=clamp(o.done/o.base,0,1),remain=clamp(o.remaining/o.maxWait,0,1);
  if(p!==u.p){u.needle.style.left=pct(p);u.p=p}
  if(remain!==u.remain){u.bar.style.transform='scaleX('+remain.toFixed(4)+')';u.remain=remain}
 });
 const hint=!g.started?'Tocá en verde para girar y después servir':g.noteTime>0?g.note:
  urgent&&g.fire<2?'¡Hay apuro! Subí el fuego':green?'¡En verde! Tocá el corte':g.endless?Math.floor(g.elapsed)+' s · '+g.active+' pedidos · '+g.streak+' en racha':
  g.fire===2?'Fuego fuerte · Todos se cocinan más rápido':'Tocá cada corte cuando llegue al verde';
 put('hint',hint);
 if(change)resize();
}
function advance(){
 const now=performance.now(),dt=Math.max(0,(now-last)*.001);last=now;
 if(!game||modal)return;
 game.update(dt);
 if(game.state!=='play'){renderUI();finish()}
}
function play(fn){
 if(!game||modal)return;
 advance();if(modal)return;
 wake();const lighting=!game.started;
 fn(game);renderUI();
 if(lighting&&game.started){resize();last=performance.now()}else view.draw(game,clock)
}
function touch(i){play(g=>g.press(i))}
function fire(i){play(g=>{g.light();g.setHeat(i)})}
function loop(now){
 requestAnimationFrame(loop);if(modal||document.hidden)return;
 const active=game?.started;
 if(now-lastFrame<(active?10:view.low?220:41))return;
 const dt=Math.min(.13,Math.max(0,(now-lastFrame)*.001));lastFrame=now;clock+=dt;
 if(active){advance();if(modal)return;renderUI()}
 view.draw(game,clock);
}
function keyboard(e){
 if(!loaded||e.ctrlKey||e.metaKey||e.altKey)return;
 const key=e.key.length===1?e.key.toLowerCase():e.key;
 if(modal){
  if(key==='Tab'){
   const options=[...$('panel').querySelectorAll('button:enabled')];
   if(e.shiftKey&&document.activeElement===options[0]){e.preventDefault();options.at(-1)?.focus()}
   else if(!e.shiftKey&&document.activeElement===options.at(-1)){e.preventDefault();options[0]?.focus()}
  }
  if(!e.repeat&&(key==='Escape'||(key==='p'&&modal==='pause'))){e.preventDefault();dismiss()}
  return;
 }
 if(key==='m'&&!e.repeat){toggle();return}
 if(!game){
  if((key==='Enter'||key===' ')&&document.activeElement.tagName!=='BUTTON'&&!e.repeat){e.preventDefault();wake();start(record.unlocked)}
  return;
 }
 if(['Escape','p'].includes(key)&&!e.repeat){e.preventDefault();pause();return}
 if(/^[1-4]$/.test(key)){e.preventDefault();if(!e.repeat)touch(Number(key)-1);return}
 if(['a','s','d'].includes(key)){e.preventDefault();if(!e.repeat)fire('asd'.indexOf(key));return}
 if(key===' '&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();if(!game.started)fire(1)}
}
function setupControls(){
 $('ignite').onclick=()=>fire(1);
 fires.forEach((el,i)=>{el.firstElementChild.innerHTML=icon('fire').repeat(i+1);el.onclick=()=>fire(i)});
 document.addEventListener('keydown',keyboard);
 const auto=()=>{if(game&&!modal&&game.state==='play')pause()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)auto()});
 window.addEventListener('blur',auto);
}
function action(id,label,ico,style='primary'){
 return '<button data-cmd="'+id+'" class="'+style+'">'+(ico?icon(ico):'')+label+'</button>';
}
function dialog(type,html,x=false){
 if(!modal)backTo=document.activeElement;
 modal=type;release();$('scene').inert=true;$('overlay').hidden=false;
 const p=$('panel');p.className='';
 p.innerHTML=(x?'<button class="round" data-cmd="close" aria-label="Cerrar">'+icon('close')+'</button>':'')+html;
 p.scrollTop=0;void p.offsetHeight;p.className='reveal';
 (p.querySelector('.primary,.levels button:enabled')||p.querySelector('button'))?.focus({preventScroll:true});
}
function close(focus=true){
 $('overlay').hidden=true;$('scene').inert=false;modal='';
 if(focus&&backTo?.isConnected)backTo.focus({preventScroll:true});
 backTo=null;last=performance.now();soundBed();
}
function dismiss(){
 if(modal==='help'&&game){pause();return}
 if(modal==='result'){home();return}
 close();
}
function actionMenu(){
 let html='<div class="eyebrow">El asador</div><h2 id="panelTitle">Niveles</h2><div class="levels">';
 levels.forEach((l,i)=>{
   const bonus=i===5,locked=!bonus&&i>record.unlocked;
   const pts=record.scores[i];
   const right=locked?icon('lock'):pts?pts+' pts':bonus?'Sin fin':l.goal+' platos';
   html+='<button '+(locked?'disabled ':'')+'data-cmd="level'+i+'" class="'+(bonus?'bonus':'')+'"><span>'+(bonus?icon('infinite'):i+1)+'</span>'+l.name+'<small>'+right+'</small></button>';
 });
 dialog('levels',html+'</div><p class="fine">Serví todos los platos para desbloquear el siguiente nivel.</p>',true);
}
function help(){
 dialog('help','<div class="eyebrow">El asador</div><h2 id="panelTitle">Cómo jugar</h2>'+
 '<div class="helpRows"><p><span class="num">1</span>Prendé el fuego. Cada invitado pide un corte y un punto. La barra bajo su nombre indica su <b>paciencia</b>.</p>'+
 '<p><span class="num">2</span>Cuando la aguja entre en <b>verde</b>, tocá la carne para darla vuelta. Hacé lo mismo del otro lado para servir. El centro da más puntos.</p>'+
 '<p><span class="num">3</span>El <b>fuego</b> afecta a toda la parrilla. Subilo si tienen apuro y bajalo cuando coincidan varios cortes.</p>'+
 '<p><span class="num sale">'+icon('life')+'</span>Si se quema un corte o se cansan de esperar, perdés una vida. Desde el nivel 2, tocar antes de tiempo les resta paciencia.</p></div>'+
 '<p class="footnote">En la compu usá 1 a 4 de izquierda a derecha, A, S y D para el fuego y P para pausar.</p>'+action('close','Entendido','check'),true);
}
const goHome=()=>action('home','Volver al inicio','home','textlink');
function pause(){
 if(!game||game.state!=='play')return;
 const g=game;
 dialog('pause','<div class="eyebrow">'+g.level.name+'</div><h2 id="panelTitle">Pausa</h2>'+
 '<p>Tiempo '+Math.floor(g.elapsed)+' s · '+g.served+(g.served===1?' plato':' platos')+' · '+g.score+' puntos</p>'+
 action('resume','Seguir','play')+action('again','Reiniciar','retry','secondary')+action('help','Cómo jugar','question','secondary')+
 action('mute',record.sound?'Desactivar sonido':'Activar sonido',record.sound?'audio':'silent','textlink')+goHome(),true);
}
const stat=(n,word)=>'<span><b>'+n+'</b><small>'+word+'</small></span>';
function finish(){
 if(!game||modal)return;
 const g=game,won=g.state==='won',end=g.endless,best=g.score>record.scores[g.index],final=g.index===4&&won;
 if(won)record.unlocked=Math.max(record.unlocked,Math.min(4,g.index+1));
 if((end||won)&&best)record.scores[g.index]=g.score;
 if(end)record.plates=Math.max(record.plates,g.served);
 save();
 const heading=final?'¡Aplauso para el asador!':won?'¡Todos a la mesa!':end?'¡Se apagó el fuego!':'¡Se terminó el asado!';
 const lead=final?'Completaste los cinco niveles. Probá cuánto aguantás en <b>Supervivencia</b>.':
 won?'Serviste todos los platos y desbloqueaste <b>'+levels[g.index+1].name+'</b>.':
 end?'Aguantaste <b>'+Math.floor(g.elapsed)+' segundos</b>. Tu mejor marca es de '+record.plates+(record.plates===1?' plato.':' platos.'):
 'Te quedaste sin vidas. '+(g.lastLoss==='¡Me cansé!'?'Usá el fuego fuerte cuando los invitados se apuren.':'Bajá el fuego si llegan varios cortes al verde a la vez.');
 const metrics='<div class="stats">'+stat(g.score,'Puntos')+stat(g.served,'Platos')+stat(g.perfect,'Perfectos')+'</div>';
 const ctas=won?action('next',final?'Supervivencia':'Siguiente nivel',final?'infinite':'play')+action('again','Volver a jugar','retry','secondary'):
 action('again','Reintentar','retry')+action('levels','Niveles','grid','secondary');
 dialog('result','<span class="resultIcon"></span><div class="eyebrow">'+g.level.name+((end||won)&&best?' · Récord':'')+'</div><h2 id="panelTitle">'+heading+'</h2><p>'+lead+'</p>'+metrics+ctas+goHome());
}
function handle(e){
 const btn=e.target.closest('button[data-cmd]');if(!btn||btn.disabled)return;
 const cmd=btn.dataset.cmd;
 wake();sfx('click');
 if(cmd==='close')dismiss();
 else if(cmd==='resume')close();
 else if(cmd==='next')start(game.index+1);
 else if(cmd==='again')start(game.index);
 else if(cmd==='home')home();
 else if(cmd==='help')help();
 else if(cmd==='levels'){home();actionMenu()}
 else if(cmd==='mute'){toggle();pause()}
 else if(cmd.startsWith('level'))start(Number(cmd.slice(5)));
}
async function init(){
 showSound();
 try{await Promise.all([load(),document.fonts.ready])}
 catch{put('start','Reintentar');$('start').disabled=false;$('start').onclick=()=>location.reload();return}
 loaded=true;home();
 for(const [id,fn] of Object.entries({help,choose:actionMenu,start:()=>start(record.unlocked),survive:()=>start(5),pauseBtn:pause})){
   $(id).disabled=false;$(id).onclick=()=>{wake();sfx('click');fn()};
 }
 $('sound').onclick=toggle;
 $('panel').onclick=handle;
 $('overlay').onclick=e=>{if(e.target===$('overlay')&&modal!=='result')dismiss()};
 setupControls();
 let pending;
 new ResizeObserver(()=>{cancelAnimationFrame(pending);pending=requestAnimationFrame(resize)}).observe($('app'));
 requestAnimationFrame(loop);
}
init();
