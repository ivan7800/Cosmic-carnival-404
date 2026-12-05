import test from 'node:test';import assert from 'node:assert/strict';import {Game,PHASES} from '../src/engine.js';import {render} from '../src/art.js';
function ctx(){let depth=0,draws=0;const c={fillRect(...a){assert.ok(a.every(Number.isFinite));assert.ok(a[2]>0&&a[3]>0);draws++},save(){depth++},restore(){depth--;assert.ok(depth>=0)},translate(...a){assert.ok(a.every(Number.isFinite))},rotate(a){assert.ok(Number.isFinite(a))},fillText(s,...a){assert.equal(typeof s,'string');assert.ok(a.every(Number.isFinite))}};return {c,check(){assert.equal(depth,0);assert.ok(draws>100)}}}
test('menu renderer',()=>{const {c,check}=ctx();render(c,null,1,true);check()});
for(let phase=0;phase<3;phase++)for(let ship=0;ship<8;ship++)test('render sector '+phase+' ship '+ship,()=>{const g=new Game(ship);for(let i=0;i<phase;i++)g.next();g.spawn('scout',0,1);g.spawn('weaver',0,1);g.spawn('tank',0,1);g.spawn('mirror',0,1);g.spawn('bee',0,1);g.items.push({x:100,y:100,t:1,color:'pink'});g.fireEnemy({x:100,y:100});g.burst(100,100);g.step(1/60,{fire:true});const before=JSON.stringify(g);const {c,check}=ctx();render(c,g,2);check();assert.equal(JSON.stringify(g),before)});
test('boss rage renderer',()=>{const g=new Game();g.next();g.next();g.boss.hp=50;g.boss.x=390;const {c,check}=ctx();render(c,g,3);check()});

test('co-op and miniboss render',()=>{const g=new Game(7,'normal',6);g.startBoss();g.second.shield=4;g.second.p.inv=0;const {c,check}=ctx();render(c,g,3);check()});

for(const stage of PHASES)test('world art '+stage.id,()=>{const g=new Game(7,'normal',6,stage.world);while(g.phase<stage.id)g.next();g.startBoss();g.p.inv=0;g.second.p.inv=0;g.banner=0;for(const [kind] of stage.waves)g.spawn(kind,0,1);const {c,check}=ctx();render(c,g,4);check()});
