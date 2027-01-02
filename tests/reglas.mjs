import {Asado,levels,heat} from '../dist/asado.mjs';
import assert from 'node:assert/strict';
function bot(level){
 const a=new Asado(level);a.update(90);assert.equal(a.elapsed,0);a.light();
 for(let i=0;i<20000&&a.state==='play';i++){
   a.setHeat(a.slots.some(s=>s.express&&s.status==='cook')?2:1);
   a.update(.025);
   for(const [i,s] of a.slots.entries())if(a.green(s)&&s.done>=s.target)a.press(i);
   a.events.length=0;
   if(a.served>=100)break;
 }
 return a
}
for(let j=0;j<5;j++){
 const a=bot(j);
 assert.equal(a.state,'won');assert.equal(a.lives,3);
 assert.equal(a.goal,a.served);assert.equal(a.perfect,a.goal);
 console.log(a.level.name,a.served,a.score,a.elapsed.toFixed(1));
}
for(let i=0;i<6;i++){
 const a=bot(5);assert.equal(a.lives,3);assert.equal(a.served,100);assert.equal(a.capacity,4);assert.equal(a.perfect,100);
}
console.log('Supervivencia, 6 partidas de 100 platos OK');
const a=new Asado();a.light();a.press(0);assert.equal(a.slots[0].face,0);
for(let j=0;j<3;j++){a.setHeat(j);const before=a.slots[0].done;a.update(.3);assert.ok(Math.abs(a.slots[0].done-before-.3*heat[j])<.001)}
for(let i=0;i<300;i++)a.update(.1);
assert.equal(a.lives,0);assert.equal(a.state,'lost');assert.equal(a.score,0);
const b=new Asado(4);b.light();b.setHeat(0);const o=b.slots[2];o.remaining=.38;o.wait=0;b.update(.5);
assert.equal(o.status,'miss');assert.equal(o.result,'¡Me cansé!');assert.equal(b.lives,2);
const c=new Asado();c.light();const dish=c.slots[0];c.update(dish.target);c.press(0);c.press(0);assert.equal(dish.face,1);assert.equal(c.served,0);
console.log('Controles, fuego, vidas y paciencia OK');
