import {clamp} from './asado.mjs';
const PI=Math.PI, Q=PI/2;
const sheets=[];
function canvas(w,h){const a=document.createElement('canvas');a.width=Math.ceil(w);a.height=Math.ceil(h);return a}
export async function load(){
 const face=new Image();face.src='art/amigos.webp';
 await Promise.all(['cortes.webp','quincho.webp'].map(async(n,i)=>{
   const a=new Image();a.src='art/'+n;await a.decode();
   const side=a.width/(4);
   const shade=canvas(a.width*.55,a.height*.55),c=shade.getContext('2d');
   c.filter='blur(2.3px)';c.drawImage(a,0,0,shade.width,shade.height);c.filter='none';
   c.globalCompositeOperation='source-in';c.fillStyle='#150e13';c.fillRect(0,0,shade.width,shade.height);
   sheets[i]={a,shade,side};await face.decode();
 }));
}
function rect(c,x,y,w,h,fill,r=0){
 c.fillStyle=fill;
 if(!r)c.fillRect(x,y,w,h);
 else{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
}
function dot(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
function glow(c,x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
 rect(c,x-r,y-r,r*2,r*2,g);
}
function tile(c,source,col,row,x,y,size,w){
 c.drawImage(source,col*size+.8,row*size+.8,size-1.6,size-1.6,x-w/2,y-w/2,w,w);
}
function piece(c,sheet,id,x,y,w,angle=0,offset=.071){
 const {a,shade,side}=sheets[sheet],n=4,i=id%n,j=Math.floor(id/n);
 c.save();c.translate(x,y);c.rotate(angle);
 const dx=(Math.cos(angle)+Math.sin(angle))*offset*w,dy=(Math.cos(angle)-Math.sin(angle))*offset*w;
 const alpha=c.globalAlpha;
 c.globalAlpha=alpha*.30;
 tile(c,shade,i,j,dx,dy,shade.width/n,w*1.018);
 c.globalAlpha=alpha;
 tile(c,a,i,j,0,0,side,w);c.restore();
}
function oval(c,x,y,rx,ry,col){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,PI*2);c.fillStyle=col;c.fill()
}
function line(c,x,y,X,Y,w,col){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=col;c.stroke()
}
function rand(seed){
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
}
const TAU=PI*2;
const prop=(c,...args)=>piece(c,1,...args);
function grad(c,x,y,X,Y,stops){
 const g=c.createLinearGradient(x,y,X,Y);
 stops.forEach((col,i)=>g.addColorStop(i/(stops.length-1),col));return g;
}
function wood(c,w,h){
 const r=rand(3271),u=Math.min(w,h),stride=u*.145;
 const reach=Math.hypot(w,h)*.63;
 c.save();c.translate(w*.5,h*.5);c.rotate(-.105);
 const colors=[['#d58643','#b35429'],['#c56c38','#a84e26'],['#d48241','#b4552d'],['#d88745','#c36835']];
 rect(c,-reach,-reach,reach*2,reach*2,'#632515');
 for(let i=-Math.ceil(reach/stride);i<reach/stride;i++){
  const y=stride*i;
  rect(c,-reach,y,reach*2,stride*.971,grad(c,0,y,0,y+stride,colors[(i+100)%4]),stride*.021);
  rect(c,-reach,y,reach*2,stride*.023,'#ffc671b5');
  rect(c,-reach,y+.931*stride,reach*2,stride*.042,'#7b351976');
  c.lineCap='round';
  for(let j=0;j<Math.ceil(74*reach/u);j++){
   const x=(r()*2-1.1)*reach,d=stride*(.19+2.72*r()),t=y+stride*(.073+r()*.803);
   c.beginPath();c.moveTo(x,t);c.bezierCurveTo(x+d*.331,t+(r()-.5)*stride*.12,x+d*.62,t+(r()-.5)*stride*.187,x+d,t);
   c.strokeStyle=j%2?'#5d1e111d':'#ffc2702c';c.lineWidth=stride*(.007+r()*.024);c.stroke();
  }
  for(let j=0;j<2;j++){
   const x=(r()*2-1)*reach,py=y+(.24+r()*.52)*stride;
   for(let k=0;k<4;k++){
    c.beginPath();c.ellipse(x,py,stride*(.123+k*.13),stride*(.048+k*.024),0,0,TAU);c.strokeStyle='#68251138';c.lineWidth=.016*stride;c.stroke();
   }
   oval(c,x,py,stride*.124,stride*.042,'#78311373');
  }
 }
 c.restore();
 const g=c.createRadialGradient(w*.48,h*.41,u*.2,w*.5,h*.51,Math.hypot(w,h)*.591);
 g.addColorStop(0,'#ffb73838');g.addColorStop(.54,'#ff8d2000');g.addColorStop(1,'#52140366');rect(c,0,0,w,h,g);
}
function cloth(c,x,y,size,angle,color){
 c.save();c.translate(x,y);c.rotate(angle);
 c.shadowColor='#3b141469';c.shadowBlur=size*.055;c.shadowOffsetY=size*.033;
 rect(c,-size/2,-size/2,size,size,'#fff4da',size*.055);
 c.shadowColor='transparent';c.shadowOffsetY=0;c.clip();
 c.globalAlpha=.43;
 for(let i=0;i<10;i++){
  const v=size*(-.5+i*.108);
  rect(c,v,-size/2,size*.054,size,color);rect(c,-size/2,v,size,size*.054,color);
 }
 c.globalAlpha=.7;c.strokeStyle='#fff6d7';c.lineWidth=.006*size;c.setLineDash([size*.02,size*.012]);
 c.beginPath();c.roundRect(-.472*size,-.472*size,size*.944,size*.944,size*.036);c.stroke();c.restore()
}
function handle(c,x,y,w,h,flip){
 c.save();c.translate(x,y);c.scale(flip,1);
 rect(c,-w*.86,-h*.5,w*.93,h,'#201c21',w*.24);
 rect(c,-w*.82,-h*.48,w*.92,h*.87,grad(c,0,-h*.44,0,h*.42,['#d9d2bf','#746359','#c7bda9']),w*.23);
 rect(c,-w*.59,-h*.345,w*.72,h*.63,'#453128',w*.157);
 rect(c,-w*1.06,-h*.5,w*.61,h,'#5c2715',w*.24);
 rect(c,-w*1.05,-h*.51,w*.582,h*.96,grad(c,-w*1.05,0,-w*.42,0,['#8b361c','#ec8843','#b34820','#773113']),w*.24);
 for(const f of [-1,1])dot(c,-w*.77,h*.371*f,w*.081,'#ffe1a4');
 c.restore();
}
function coal(c,x,y,u,r,level){
 const size=u*(.57+r()*.24),length=.712+r()*.461;
 const fire=r(),lit=fire<level;
 const ring=lit?(r()<.74?'#da3d0a':'#fc790e'):'#422632';
 const skin=lit?(r()<.55?'#873020':'#582426'):'#2c252c';
 c.save();c.translate(x,y);c.scale(length,1);c.rotate(r()*3);
 const p=new Path2D(),pts=[];
 for(let k=0;k<7;k++){
  const a=k*TAU/7,s=size*(.78+r()*.31);pts.push([Math.cos(a)*s,Math.sin(a)*s]);
  if(!k)p.moveTo(...pts[0]);else p.lineTo(...pts[k]);
 }
 p.closePath();c.fillStyle=ring;c.fill(p);
 c.scale(.91,.924);c.fillStyle=skin;c.fill(p);
 c.translate(-size*.046,-size*.098);c.scale(.857,.884);
 c.fillStyle=grad(c,0,-size,0,size,lit?['#39232a','#592329','#be3a15']:['#51414a','#29232b','#211a22']);c.fill(p);
 for(let j=0;j<3;j++){
  const i=Math.floor(r()*7),k=pts[i],l=pts[(i+1)%7];line(c,k[0],k[1],l[0],l[1],size*.083,lit?'#f96719':'#7b5651aa');
 }
 if(lit){
  const x1=-size*.19,y1=.104*size;
  line(c,pts[3][0],pts[3][1],x1,y1,.051*size,'#f86718');
  line(c,pts[5][0],pts[5][1],x1,y1,.065*size,'#ee6916');
  dot(c,pts[5][0],pts[5][1],size*.09,'#ffda55');
 }
 c.restore();
}
function grill(c,x,y,w,h,circle,heat,accent='#d93412'){
 const u=Math.min(w,h),r=rand(60),edge=circle?u*.053:Math.min(26,u*.055);
 const ringRad=circle?u*.5:edge*1.83;
 const rim=(d,col,down=0)=>rect(c,-w*.5+d,-h*.5+d+down,w-2*d,h-2*d,col,Math.max(4,ringRad-d));
 c.save();c.translate(x,y);
 c.shadowColor='#1f0c0caa';c.shadowBlur=u*.056;c.shadowOffsetY=u*.053;
 rim(-.027*edge,'#2d191c',edge*.61);c.shadowColor='transparent';c.shadowOffsetY=0;
 if(!circle||w<innerWidth*.9){
  for(const side of [-1,1])handle(c,w*-.495*side,0,u*.066,u*.29,side)
 }
 rim(-.026*edge,'#251922',edge*.59);
 rim(0,grad(c,-w/2,0,w/2,0,['#7e180c','#ff5523',accent,'#932110']),edge*.46);
 rim(0,'#3b1f22',edge*.19);
 rim(0,grad(c,-w/2,-h/2,w/2,h/2,['#ffac58',accent,'#f6591e',accent,'#ff6f28']));
 rim(edge*.168,'#511c18');
 rim(edge*.236,grad(c,-w/2,0,w/2,0,['#f7fae6','#887f7a','#605e65','#f8efd9','#7d797a','#e3dfcf']));
 rim(edge*.561,'#2c2430');rim(edge*.793,'#504046');
 rim(edge,'#221b25');
 c.save();c.clip();
 if(circle)c.rotate(.195);
 const intensity=heat<0?.044:[.275,.565,.85][heat],base=heat<0?'#482c26':['#b72a0e','#ff6310','#ff9b14'][heat];
 rect(c,-w/2,-h/2,w,h,base);
 const unit=circle?u*.056:clamp(u*.106,28,81);
 for(let k=0;k<h/unit+1;k++)for(let j=0;j<w/unit+1;j++){
  const x=-w/2+unit*(j+.26*r()),y=-h/2+unit*(k+.3*r());
  coal(c,x,y,unit,r,intensity)
 }
 if(heat>=0){
  for(let i=0;i<w*h/(unit*unit)*.33;i++){
   const ox=w*(r()-.5),oy=h*(r()-.5),rd=unit*(.33+r()*.76);
   glow(c,ox,oy,rd,heat===2?'#ff580598':'#ff410972');dot(c,ox,oy,unit*.043,'#ffcb63');
  }
 }
 rect(c,-w/2,-h/2,w,h,circle?'#1d111963':'#170d164d');
 const pitch=circle?u*.041:clamp(u*.057,17,37),bar=pitch*.408;
 for(const k of [-.326,.326]){
  rect(c,-w/2,h*k-bar*.7,w,bar*1.45,'#1e1b23');
  rect(c,-w/2,h*k-bar*.61,w,bar*.3,'#514047')
 }
 for(let i=-w/2;i<w/2+pitch;i+=pitch){
  rect(c,i+bar*.34,-h/2,bar*1.13,h,'#09091199');
  rect(c,i,-h/2,bar,h,grad(c,i,0,i+bar,0,['#171721','#5f555a','#4a4147','#2a2730','#1e1b29']));
  rect(c,i+bar*.21,-h/2,bar*.06,h,'#ffe0b14a')
 }
 c.restore();
 if(!circle){
  for(const sx of [-1,1])for(const sy of [-1,1]){
   const ox=sx*(w*.5-edge*.77),oy=sy*(h*.5-edge*.77);
   dot(c,ox,oy,edge*.186,'#2a2027');dot(c,ox-edge*.026,oy-edge*.027,edge*.135,'#bdaea3');dot(c,ox-edge*.08,oy-edge*.087,edge*.042,'#fff8d1');
  }
 }
 c.restore()
}
function cover(c,w,h){
 const u=Math.min(w,h),por=w<h*.83,mid=w/2,tall=w<h*.651;
 wood(c,w,h);
 const rad=por?Math.min(.65*w,.435*h):Math.min(w*.55,h*.595),y=h*.497;
 if(por){
  cloth(c,.055*w,h*.889,u*.643,-.34,'#209ee5');
  cloth(c,.934*w,h*.023,u*.52,.21,'#ec3324');
 }else{
  cloth(c,w*.043,h*.256,h*.47,-.26,'#189dd5');
  cloth(c,w*.965,h*.916,h*.52,.37,'#da301e');
 }
 grill(c,mid,y,rad*2,rad*2,true,1);
 const add=(id,x,y,d,a)=>prop(c,id,mid+rad*x,h*.497+rad*y,rad*d,a);
 const food=(id,x,y,d,a)=>piece(c,0,id,mid+rad*x,h*.497+rad*y,rad*d,a,.038);
 if(por){
  const f=tall?.81:.76;
  food(5,.012,-f,.64,-.076);
  food(8,-.128,f,.64,-.115);
  add(9,.491,f*.943,.277,.187);
  prop(c,6,w*.282,y+rad*.642,u*.2,-.783);
  if(tall){
   prop(c,3,w*.016,h*.879,u*.448,-.148);
   prop(c,11,w*.856,h*.962,u*.42,.289);
   prop(c,0,w*.735,h*.935,u*.579,.42);prop(c,1,w*.92,h*.92,u*.576,.406);
   prop(c,2,w*.908,h*.144,u*.343,.11);
   prop(c,7,w*.055,h*.153,u*.379,-.311);
   prop(c,6,w*.287,h*.153,u*.258,.8)
  }else{
   prop(c,2,w*1.007,h*.854,u*.35,.141);prop(c,1,w*.112,h*.914,u*.434,-.51);
   prop(c,7,w*.032,h*.148,u*.298,-.226);prop(c,6,w*.74,h*.122,u*.243,.638)
  }
 }else{
  food(8,-.668,-.197,.505,-.43);food(5,-.644,.253,.424,.85);
  food(6,.67,-.27,.518,.604);food(7,.641,.236,.489,-.78);
  add(9,.007,.656,.318,.052);
  add(6,-.856,.029,.232,-.431);
  if(w/h>1.18){
   prop(c,3,mid-h*.633,h*.272,h*.324,-.2);prop(c,11,mid+h*.643,h*.68,h*.332,.178);
   prop(c,0,mid+.571*h,h*.644,h*.483,.19);prop(c,1,mid+.686*h,h*.645,h*.46,.213);
   prop(c,2,mid-h*.619,h*.689,h*.213);prop(c,5,mid-h*.537,h*.809,h*.128,-.292);
   prop(c,7,mid+h*.622,h*.259,h*.249,-.15);prop(c,6,mid+h*.489,h*.201,h*.231,-.591);
   if(w>h*1.61){
    prop(c,4,mid-.797*h,h*.497,h*.21);prop(c,8,mid+.875*h,h*.654,h*.308,.15);
    prop(c,10,mid-.82*h,h*.924,h*.286,-.759)
   }
  }
 }
}
function patio(c,w,h,b,g){
 wood(c,w,h);
 const u=Math.min(w,h),room=Math.max(0,b.x);
 const side=b.x>u*.104;
 const sz=side?clamp(room*.97,.22*u,.376*u):u*.32;
 cloth(c,0,h*.18,u*.482,.359,['#1991db','#32ab75','#ed472e','#f45024','#1db7cc','#d53222'][g.index]);
 cloth(c,w*.993,h*.923,u*.5,-.373,'#219add');
 if(side){
  const a=room*.455,z=w-a;
  prop(c,3,a,h*.28,sz,-.564);
  prop(c,5,a*.786,h*.28+sz*.581,sz*.304,.128);
  prop(c,2,a,h*.72,sz*.718,-.173);
  prop(c,6,a+.083*sz,h*.874,sz*.547,.957);
  prop(c,7,z,h*.235,sz*.767,.234);
  prop(c,11,z+.103*sz,h*.71,sz,.163);
  prop(c,1,z+.17*sz,h*.67,sz*1.32,.253);
  prop(c,0,z-.161*sz,h*.69,sz*1.39,.248);
  if(room>.38*u){
   prop(c,4,-u*.044,h*.529,u*.241,.3);
   prop(c,8,w+.036*u,h*.388,u*.302,-.44);
  }
 }else{
  prop(c,6,w*.01,h*.126,u*.243,.936);
  prop(c,7,w*.94,h*.111,sz*.795,.45);
  prop(c,5,w*.113,h*.877,sz*.522,.477);
  prop(c,2,w-.016*u,h*.859,sz*.924,.122)
 }
}
function steam(c,x,y,d,t,amount=1){
 c.save();c.lineCap='round';
 for(let i=0;i<4;i++){
  const f=(t*.73+i*.257)%1,alpha=Math.sin(PI*f)*amount;
  if(alpha<.02)continue;
  let u=x+d*.43*(Math.sin(3.9*i)*.76+.12*Math.sin(t*2))-d*.066*f,v=y-d*(.041+.42*f);
  const k=d*.053;
  c.beginPath();c.moveTo(u,v);
  c.bezierCurveTo(u-k,v-.05*d,u+k,v-.122*d,u-k*.33,v-.219*d);
  c.strokeStyle='rgba(255,241,212,'+(.45*alpha)+')';c.lineWidth=d*(.017+f*.021);c.stroke()
 }
 c.restore();
}
function embers(c,x,y,w,h,t,lev,circle=false){
 if(lev<0)return;
 const n=15+lev*19,k=Math.min(w,h);
 c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){
  const f=(t*(.36+.37*(i%7)/6)+i*.31)%1;
  const u=Math.sin(i*1.718),v=Math.cos(i*2.866);
  const xx=x+u*w*(circle?.395:.411)+k*.019*Math.sin(i+t*5);
  const yy=y+v*h*(circle?.395:.384)-k*.219*f;
  if(circle&&Math.hypot(xx-x,yy-y)>.51*w)continue;
  c.globalAlpha=Math.sin(f*PI)*.83;
  const r=k*(.0018+.0016*(i%4)/3);
  glow(c,xx,yy,r*4.1,'#fc5d1870');
  oval(c,xx,yy,r,r*(1.4+f),'#ffac45');
 }
 c.restore();
}
function plate(c,o,area,i,t,now,ready,ending){
 const {x,y,w,h}=area;
 const raw=o.cut;
 const side=o.face===1,miss=o.status==='miss',won=o.status==='served';
 const on=o.status==='cook',flipping=on&&o.transition>0;
 const a=flipping?clamp(1-o.transition/.41,0,1):1;
 const f=won?1-Math.max(0,o.transition-ending)/1.11:0;
 const dim=Math.min(w*.933,h*(raw===1?1.826:raw===2?1.512:1.282));
 let angle=[-.214,.235,-.172,.193][i];
 let size=dim;
 if(ready)glow(c,x,y,dim*.676,'#00e88197');
 if(on&&!side&&now&&o.wait<=0&&o.elapsed<.26)size*=.73+.27*clamp(o.elapsed/.26,0,1);
 if(won){
  const d=Math.min(w*.946,h*1.22);
  prop(c,13,x,y,d,0);size=Math.min(d*.759,dim);
  prop(c,6,x-d*.201,y-d*.224,d*.207,-.88);
  prop(c,5,x+d*.19,y+d*.224,d*.174,.176)
 }
 const p=clamp(o.done/o.target,0,1);
 if(now&&on)glow(c,x,y+.134*dim,dim*.68,'#ff611049');
 c.save();
 const hop=Math.sin(a*PI);
 const oy=flipping?-Math.min(.266*dim,.27*h)*hop:0;
 const shake=miss?Math.max(0,o.transition-1.06)*w*.082*Math.sin(t*51):0;
 c.translate(x+shake,y+oy);c.rotate(angle+hop*.149);
 if(flipping)c.scale(1+.12*hop,Math.cos(a*PI));
 else if(side)c.scale(1,-1);
 const stage=miss&&o.result==='¡Se quemó!'?3:won?2:(side&&(!flipping||a>.5))?1:0;
 const s=stage*4+raw;
 piece(c,0,s,0,0,size,0,.052);
 if(on&&!flipping&&p>.125){
  c.globalAlpha=clamp((p-.125)/.87,0,1);
  const src=sheets[0];tile(c,src.a,raw,side?2:1,0,0,src.side,size)
 }
 c.restore();
 if(!flipping&&((now&&o.wait<=0)||won)){
  steam(c,x,y-dim*.114,size,t+i*.443,miss?.92:won?.74:.26+.37*p)
 }
 if(won&&f<.87){
  for(let k=0;k<12;k++){
   const phi=k*TAU/12,dist=.29+f*.304;
   dot(c,x+Math.cos(phi)*size*dist,y+Math.sin(phi)*size*dist,size*.041*(1-f),['#ffd428','#19cfa5','#fffce4','#ff7049'][k%4])
  }
 }
}
export class GrillView{
 constructor(el){
  this.el=el;this.canvas=el.getContext('2d');
  this.bg=canvas(1,1);
  this.board=document.getElementById('grill');
  this.arena=document.getElementById('arena');
  this.low=matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.fire=-1;
 }
 size(g){
  const w=this.w=this.el.clientWidth,h=this.h=this.el.clientHeight;
  if(!w||!h)return;
  const px=this.px=Math.min(2,devicePixelRatio||1,2520/Math.max(w,h));
  this.el.width=this.bg.width=Math.ceil(w*px);
  this.el.height=this.bg.height=Math.ceil(h*px);
  if(g){
   const n=g.slots.length,arena=this.arena.getBoundingClientRect();
   const aw=arena.width,ah=arena.height,oneRow=n===2||aw/ah>1.49||aw>910;
   const cols=oneRow?n:2,rows=oneRow?1:2;
   const bw=Math.min(aw*.967,cols*Math.min(461,ah*.917)+36);
   const bh=Math.min(ah*.935,Math.max(286,(bw/cols)*(oneRow?2.899:2.01))*rows,oneRow?702:965);
   const ex=Math.min(26,.055*Math.min(bw,bh));
   const cw=(bw-2*ex)/cols,ch=(bh-ex*2)/rows;
   const fs=clamp(Math.min(cw*.093,ch*.0665),10.2,24);
   const roomy=ch>=fs*20.28&&ch>310;
   this.board.style.cssText='width:'+Math.round(bw)+'px;height:'+Math.round(bh)+'px;--fs:'+fs+'px;--edge2:'+clamp(.162*fs,2,3.6)+'px';
   this.board.className=roomy?'roomy':cw<208?'narrow':'';
   const spot=Array.from(this.board.children);
   spot.forEach((b,i)=>{
    const offset=(!oneRow&&i===2&&n===3)?.5:0,ix=i%cols,iy=Math.floor(i/cols);
    b.style.width=cw*.956+'px';b.style.height=ch*.927+'px';
    b.style.left=ex+cw*(ix+.022+offset)+'px';b.style.top=ex+ch*(iy+.046)+'px';
   });
   this.areas=spot.map(b=>{const r=b.querySelector('.pic').getBoundingClientRect();
    return{x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:Math.max(8,r.height)}});
   this.box=this.board.getBoundingClientRect();this.cw=cw;this.ch=ch;this.cols=cols;this.ex=ex;
  }
  this.back(g)
 }
 back(g){
  const w=this.w,h=this.h,c=this.bg.getContext('2d');
  c.setTransform(this.px,0,0,this.px,0,0);
  if(g){
   const b=this.box,ex=this.ex;
   this.fire=g.started?g.fire:-1;
   patio(c,w,h,b,g);
   grill(c,b.x+b.width/2,b.y+b.height/2,b.width,b.height,false,this.fire);
   if(this.cols===2&&g.slots.length>2)rect(c,b.x+ex,b.y+ex+this.ch-2,2*this.cw,4,'#101520ee',1);
   for(let i=1;i<this.cols;i++){
    const ht=b.height-2*ex;
    rect(c,b.x+ex+this.cw*i-2,b.y+ex,4,g.slots.length===3&&this.cols===2?ht*.5:ht,'#0c0c14a8')
   }
   if(g.slots.length===3&&this.cols===2){
    prop(c,9,b.left+ex+this.cw*.255,b.top+ex+this.ch*1.55,this.cw*.421,.28);
    prop(c,10,b.left+ex+this.cw*1.764,b.top+ex+this.ch*1.51,this.cw*.39,-.27)
   }
  }else cover(c,w,h);
 }
 draw(g,t){
  if(!this.w||!this.h)return;
  if(this.low)t=0;
  if(g&&this.fire!==(g.started?g.fire:-1))this.back(g);
  const c=this.canvas,w=this.w,h=this.h;
  c.drawImage(this.bg,0,0);c.save();c.scale(this.px,this.px);
  if(!g){
   const por=w<h*.83,r=por?Math.min(.65*w,.435*h):Math.min(w*.55,h*.595),x=w/2,y=.497*h;
   embers(c,x,y,2*r,2*r,t,2,true);
   if(por){
    steam(c,x-r*.1,y+r*.67,r*.567,t);
    steam(c,x,y-r*.83,r*.476,t+.7)
   }else{
    steam(c,x-.673*r,y-.283*r,.509*r,t);
    steam(c,x+.683*r,y-.34*r,.517*r,t+.6)
   }
  }else{
   const b=this.box;
   embers(c,b.left+b.width/2,b.top+b.height/2,b.width,b.height,t,this.fire);
   for(let i=0;i<g.slots.length;i++){
    const o=g.slots[i],area=this.areas[i];
    if(o.status==='empty'){
     prop(c,i%2?10:9,area.x,area.y,Math.min(area.w,area.h)*.67,-.061);
    }else plate(c,o,area,i,t,g.started,g.green(o),g.endTime||0)
   }
  }
  c.restore();
 }
}
