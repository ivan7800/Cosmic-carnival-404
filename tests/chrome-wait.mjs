import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
const profile=await mkdtemp(join(tmpdir(),'cosmic-chrome-'));
const url=process.argv[2];if(!url)throw Error('Missing URL');
const chrome=spawn('google-chrome',['--headless','--no-sandbox','--disable-dev-shm-usage','--remote-debugging-address=127.0.0.1','--remote-debugging-port=9222','--user-data-dir='+profile,url],{stdio:'ignore'});
let ws;
try{
 let target;
 for(let i=0;i<100&&!target;i++){try{target=(await(await fetch('http://127.0.0.1:9222/json/list')).json()).find(x=>x.type==='page'&&x.url===url)}catch{}if(!target)await delay(100)}
 if(!target)throw Error('Chrome page unavailable');
 ws=new WebSocket(target.webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('WebSocket timeout')),5000);ws.addEventListener('open',()=>{clearTimeout(timer);resolve()},{once:true});ws.addEventListener('error',()=>{clearTimeout(timer);reject(Error('WebSocket connection failed'))},{once:true})});
 let id=0;const pending=new Map();ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(pending.has(m.id)){const r=pending.get(m.id);pending.delete(m.id);r(m)}});
 const command=async(method,params)=>{const n=++id;const result=await new Promise((resolve,reject)=>{let timer=setTimeout(()=>{pending.delete(n);reject(Error('CDP timeout'))},5000);pending.set(n,m=>{clearTimeout(timer);resolve(m)});ws.send(JSON.stringify({id:n,method,params}))});if(result.error||result.result?.exceptionDetails)throw Error(JSON.stringify(result));return result.result};
 const evaluate=async(expression)=>(await command('Runtime.evaluate',{expression,returnByValue:true})).result.value;
 let offline=false;
 let state;
 for(let i=0;i<200;i++){state=await evaluate("({status:document.body?.dataset.result,log:document.querySelector('#log')?.textContent})");if(state.status==='ready'&&process.argv.includes('--offline')&&!offline){offline=true;await command('Network.enable',{});await command('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});await evaluate('window.checkOffline(); true')}if(state.status==='pass'||state.status==='fail')break;await delay(100)}
 console.log(JSON.stringify(state));if(state?.status!=='pass')throw Error('Browser test did not pass');
}finally{ws?.close();chrome.kill();await delay(200);await rm(profile,{recursive:true,force:true,maxRetries:3}).catch(()=>{})}
