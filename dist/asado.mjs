export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const guests=['Pili','Nico','Rolo','Sol','Beto','Mili','Leo','Rosa'];
export const cuts=[
 {name:'Bife',base:5.9,points:['Jugoso','A punto','Cocido']},
 {name:'Chorizo',base:4.4,points:['Dorado','Crocante']},
 {name:'Tira de asado',base:7.2,points:['Jugosa','A punto','Cocida']},
 {name:'Pollo',base:6.45,points:['Dorado','Crocante']}
];
export const levels=[
 {name:'El patio',goal:3,spots:2,window:2.22,pace:1,patience:1.8},
 {name:'La terraza',goal:5,spots:2,window:1.73,pace:1.06,patience:1.52},
 {name:'El quincho',goal:7,spots:3,window:1.49,pace:1.1,patience:1.4},
 {name:'La peña',goal:9,spots:4,window:1.31,pace:1.12,patience:1.34},
 {name:'La final',goal:12,spots:4,window:1.1,pace:1.23,patience:1.25},
 {name:'Supervivencia',goal:Infinity,spots:2,window:1.72,pace:1.06,patience:1.46}
];
export const heat=[.61,1,1.57];
const menus=[
 [[0,1],[1,0],[2,2]],[[0,0],[2,2],[1,1],[3,0],[0,2]],
 [[1,1],[0,2],[2,0],[3,1],[0,0],[1,0],[2,1]],
 [[2,0],[0,1],[3,0],[1,1],[2,2],[3,1],[0,2],[1,0],[2,1]],
 [[0,2],[3,0],[1,0],[2,1],[1,1],[0,0],[2,2],[3,1],[0,1],[3,0],[2,0],[1,1]]
];
const faces=[1,3,2,5,0,7,4,6];
export class Asado{
 constructor(index=0,random=Math.random){
  this.random=random;
  this.index=index;this.level=levels[index];this.endless=index===5;
  this.goal=this.level.goal;
  this.fire=1;this.elapsed=0;this.served=0;this.perfect=0;this.streak=0;
  this.score=0;this.lives=3;this.state='play';this.started=false;
  this.events=[];this.total=0;this.slots=[];this.note='';this.noteTime=0;
  this.fill();
 }
 get pressure(){return this.endless?Math.min(1,this.served/29):0}
 get capacity(){return this.endless?this.served>=6?4:this.served>=2?3:2:this.level.spots}
 get active(){return this.slots.filter(o=>o.status==='cook').length}
 get busy(){return this.slots.some(o=>o.status==='cook'&&o.wait<=0)}
 get visible(){return this.slots.filter(o=>o.status!=='empty').length}
 emit(key){this.events.push(key)}
 message(s,d=1.7){this.note=s;this.noteTime=d}
 create(wait=0){
  const j=this.total++,level=this.level,p=this.pressure;
  const cut=this.endless?Math.floor(this.random()*4):menus[this.index][j%this.goal][0];
  const point=this.endless?Math.floor(this.random()*cuts[cut].points.length):menus[this.index][j%this.goal][1];
  const spec=cuts[cut],goal=spec.points.length===2?[.61,.774][point]:[.47,.632,.79][point];
  const scale=level.pace+.41*p,base=spec.base/scale;
  const target=base*goal;
  const halfWidth=Math.min(.187*base,(level.window-.99*p)/2);
  const express=this.endless?(j>3&&j%4===0):(this.index>=2&&j>=2&&(j-2)%(this.index===4?3:4)===0);
  const maxWait=express?(target*2*.872+.62):target*2*(level.patience-.24*p)+1.55;
  let id=faces[(j+this.index*2)%8];
  if(this.endless)id=Math.floor(this.random()*8);
  while(this.slots.some(x=>x.status!=='empty'&&x.id===id))id=(id+1)%8;
  return {serial:j+1,id,cut,point,express,wait,face:0,done:0,base,target,halfWidth,remaining:maxWait,maxWait,
   status:'cook',transition:0,elapsed:0,flash:0,result:'',accurate:0,said:false,earlyLock:0};
 }
 fill(){
  const before=this.slots.length;
  while(this.slots.length<this.capacity)this.slots.push({status:'empty'});
  if(before&&this.slots.length>before)this.message('¡Se suma otro pedido!',1.8);
  for(let i=0;i<this.slots.length;i++){
   if(this.served+this.active>=this.goal)break;
   if(this.slots[i].status==='empty')this.slots[i]=this.create(before?.24:[0,.47,1.01,1.56][i]);
  }
 }
 light(){
  if(this.state!=='play'||this.started)return;
  this.started=true;this.emit('fire');this.message('Tocá el corte cuando llegue al verde',2.7);
 }
 setHeat(n){
  if(n<0||n>2||this.state!=='play'||!this.started||!Number.isInteger(n))return;
  if(this.fire!==n){this.fire=n;this.emit('fire');this.message(['Fuego bajo · Ganás precisión','Fuego medio · Ritmo normal','Fuego fuerte · ¡Ojo que se pasa!'][n],1)}
 }
 green(o){return o.status==='cook'&&o.wait<=0&&o.transition<=0&&Math.abs(o.done-o.target)<=o.halfWidth+1e-8}
 press(i){
  if(this.state!=='play'||!this.lives||this.served>=this.goal)return;
  if(!this.started){this.light();return}
  const o=this.slots[i];
  if(!o||o.status!=='cook'||o.transition>0||o.wait>0||o.earlyLock>0)return;
  if(!this.green(o)){
   o.flash=.49;o.earlyLock=Math.min(.32,Math.max(.03,(o.target-o.halfWidth-o.done)/heat[this.fire]));
   o.remaining-=this.index===0?0:.87;this.emit('early');
   this.message(this.index===0?'Todavía falta. Esperá al verde.':'Muy pronto. El invitado pierde paciencia.',1.1);
   if(o.remaining<=0)this.fail(o,'¡Me cansé!');
   return;
  }
  const perfect=Math.abs(o.done-o.target)<=o.halfWidth*.35;
  if(perfect)o.accurate++;
  o.flash=0;
  if(o.face===0){
   o.face=1;o.done=0;o.transition=.41;this.emit('flip');
   if(this.index===0&&o.serial===1)this.message('Tocá otra vez en verde para servir',2);
  }else{
   const full=o.accurate===2;
   this.streak++;this.served++;if(full)this.perfect++;
   const pts=100+o.accurate*25+Math.min(5,this.streak-1)*10+(o.express?30:0);
   this.score+=pts;o.result=(full?'¡Perfecto!':'¡Qué rico!');o.pts=pts;o.transition=1.11;o.status='served';
   this.emit('serve');
   if(this.streak>=3)this.message('¡Racha de '+this.streak+' platos!',1);
  }
 }
 fail(o,reason){
  if(o.status!=='cook'||this.lives<1)return;
  this.lives--;this.streak=0;o.result=reason;
  o.status='miss';o.transition=1.49;this.lastLoss=reason;this.emit('miss');
  this.message(reason==='¡Se quemó!'?'Bajá el fuego para ganar tiempo':'Subí el fuego si están apurados',1.6);
 }
 update(dt){
  if(!this.started||this.state!=='play'||dt<=0)return;
  if(!this.lives||this.served>=this.goal){
   this.endTime=(this.endTime||0)+dt;
   if(this.endTime>1.12){this.state=this.lives?'won':'lost';this.emit(this.state)}
   return;
  }
  this.noteTime=Math.max(0,this.noteTime-dt);this.elapsed+=dt;
  for(const o of this.slots){
   if(o.status==='empty')continue;
   if(o.status!=='cook'){
    o.transition-=dt;if(o.transition<=0)o.status='empty';
    continue;
   }
   let delta=dt;
   if(o.wait>0){o.wait-=dt;if(o.wait>0)continue;delta=-o.wait}
   o.remaining-=delta;o.elapsed+=delta;
   o.flash=Math.max(0,o.flash-delta);o.earlyLock=Math.max(0,o.earlyLock-delta);
   if(o.transition>0){
    o.transition-=delta;delta=Math.max(0,-o.transition);
   }
   const prev=o.done;
   o.done+=delta*heat[this.fire];
   if(o.done>o.target+o.halfWidth+1e-8)this.fail(o,'¡Se quemó!');
   else if(o.remaining<=0)this.fail(o,'¡Me cansé!');
   else if(prev<o.target-o.halfWidth&&this.green(o))this.emit('ready');
   if(!this.lives)break;
  }
  if(this.lives)this.fill();
 }
}
