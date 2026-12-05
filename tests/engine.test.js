import test from 'node:test';import assert from 'node:assert/strict';import {Game,W,H,STEP} from '../src/engine.js';
function advance(g,t,input={}){for(let i=0;i<Math.ceil(t/STEP);i++)g.step(STEP,input)}
test('ships and difficulty',()=>{assert.equal(new Game(1).hp,2);assert.equal(new Game(2,'hard').diff,1.3)});
test('bounds and diagonal movement',()=>{let g=new Game();advance(g,2,{left:true,up:true});assert.equal(g.p.x,12);assert.equal(g.p.y,23)});
test('horizontal fire',()=>{let g=new Game();g.step(STEP,{fire:true});assert.ok(g.shots[0].vx>300);assert.equal(g.shots[0].vy,0)});
test('scripted waves and transition',()=>{let g=new Game();advance(g,3.1);assert.equal(g.enemies.length,5);g.clock=31.99;g.step(STEP);assert.equal(g.axis,'h');assert.equal(g.boss.kind,0);g.boss.hp=1;g.step(STEP,{bomb:true});assert.equal(g.axis,'v');assert.equal(g.enemies.length,0);assert.equal(g.p.x,W/2)});
test('vertical fire',()=>{let g=new Game();g.next();g.step(STEP,{fire:true});assert.ok(g.shots[0].vy< -300)});
test('energy upgrade requires three',()=>{let g=new Game();g.energy=2;g.step(STEP,{power:true});assert.equal(g.level,0);g.energy=3;g.step(STEP,{power:true});assert.equal(g.level,1);assert.equal(g.energy,0)});
test('bomb clears bullets and damages enemies',()=>{let g=new Game();g.spawn('tank',0,1);g.hostile.push({x:100,y:100,vx:0,vy:0});g.step(STEP,{bomb:true});assert.equal(g.hostile.length,0);assert.equal(g.bombs,2);assert.equal(g.enemies.length,0);assert.equal(g.score,250)});
test('invulnerability and defeat',()=>{let g=new Game();g.p.inv=0;g.hurt();g.hurt();assert.equal(g.hp,2);g.p.inv=0;g.hurt();g.p.inv=0;g.hurt();assert.equal(g.status,'lost')});
test('boss victory and score',()=>{let g=new Game();g.next();g.next();g.boss.hp=1;g.step(STEP,{bomb:true});assert.equal(g.phase,3);assert.equal(g.status,'playing');assert.equal(g.score,2500)});
test('determinism',()=>{let a=new Game(),b=new Game();advance(a,10,{fire:true});advance(b,10,{fire:true});assert.deepEqual(a,b)});
test('defeat freezes simulation',()=>{let g=new Game();g.status='lost';let t=g.time;advance(g,1,{fire:true});assert.equal(g.time,t)});
