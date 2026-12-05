import test from 'node:test';import assert from 'node:assert/strict';import {Game,STEP} from '../src/engine.js';
test('Relax story only: one health restored and at least one bomb at sector boundary',()=>{const g=new Game(0,'easy');g.hp=1;g.bombs=0;g.next();assert.equal(g.hp,2);assert.equal(g.bombs,1);g.hp=3;g.next();assert.equal(g.hp,3)});
test('Normal and Arcade do not receive Relax sector assistance',()=>{for(const g of [new Game(0,'normal'),new Game(0,'easy',null,0,'arcade')]){g.hp=1;g.bombs=0;g.next();assert.equal(g.hp,1);assert.equal(g.bombs,0)}});
test('Relax does not resurrect fallen partner between sectors',()=>{const g=new Game(0,'easy',1);g.second.hp=0;g.next();assert.equal(g.second.hp,0)});
test('invalid difficulty defaults safely to Normal',()=>{const g=new Game(0,'__proto__');assert.equal(g.diff,1);assert.equal(g.difficulty,'normal')});
