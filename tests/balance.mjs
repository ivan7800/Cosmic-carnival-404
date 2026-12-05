import {runPilot} from './pilot.mjs';import {writeFileSync,mkdirSync} from 'node:fs';
const rows=[];for(const d of ['easy','normal','hard'])for(let ship=0;ship<8;ship++){const r=runPilot(ship,d);rows.push(r);console.log('BALANCE '+JSON.stringify(r))}
for(const d of ['easy','normal','hard']){const group=rows.filter(r=>r.difficulty===d);console.log('SUMMARY '+d+' '+group.filter(r=>r.result==='won').length+'/'+group.length+' victories; median bosses '+group.map(r=>r.bosses).sort((a,b)=>a-b)[4])}
mkdirSync('dist',{recursive:true});writeFileSync('dist/BALANCE.json',JSON.stringify(rows,null,2)+'\n');
