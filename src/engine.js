export const W=480,H=270,STEP=1/60;
export const SHIPS=[
{name:'Mochi',speed:145,hp:3,delay:.13,weapon:'Pulso',color:'#ffe29a',pattern:'pulse',special:'Nova'},
{name:'Pip',speed:180,hp:2,delay:.105,weapon:'Aguja',color:'#c6a7ff',pattern:'needle',special:'Escudo'},
{name:'Bruno',speed:117,hp:4,delay:.16,weapon:'Cañón',color:'#a5e5a0',pattern:'heavy',special:'Megabomba'},
{name:'Luma',speed:152,hp:3,delay:.23,weapon:'Abanico',color:'#ff9cbe',pattern:'fan',special:'Nova'},
{name:'Nori',speed:139,hp:3,delay:.24,weapon:'Gemelo',color:'#7adfdf',pattern:'twin',special:'Escudo'},
{name:'Fizz',speed:165,hp:2,delay:.18,weapon:'Ondas',color:'#ffb17a',pattern:'wave',special:'Megabomba'},
{name:'Vesper',speed:128,hp:4,delay:.28,weapon:'Perforador',color:'#d8c5ff',pattern:'pierce',special:'Escudo'},
{name:'Kiki',speed:156,hp:3,delay:.25,weapon:'Buscador',color:'#ffe576',pattern:'seek',special:'Nova'}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const near=(a,b,r)=>(a.x-b.x)**2+(a.y-b.y)**2<r*r;
export const PHASES=[{name:'01 · Colinas de caramelo',axis:'h',length:32},{name:'02 · Cascada de limonada',axis:'v',length:32},{name:'03 · El duque del azúcar',axis:'h',length:Infinity}];
// hp, speed, lateral amplitude, angular frequency, volley, shot speed, interval, radius, score, color
export const ENEMIES={
scout:[2,66,9,1.6,1,75,2.3,10,100,'#ffc76b'],
weaver:[3,66,27,3,1,75,2.3,10,130,'#a18be4'],
tank:[7,35,9,1.6,3,75,2.3,15,250,'#dd688d'],
dart:[1,119,4,2,1,90,2,8,90,'#63d6cc'],
jelly:[3,45,38,2.2,2,64,2.6,11,140,'#f39bcf'],
spider:[4,52,15,4.4,3,66,2.6,12,170,'#8bd29a'],
kite:[2,82,44,1.8,1,95,2,9,120,'#ffe177'],
drum:[5,39,5,1.2,5,56,3,13,220,'#ee986b'],
bee:[2,94,18,5,1,86,1.7,9,110,'#f4cb64'],
shell:[8,32,12,1,2,105,3,15,280,'#72b7eb'],
comet:[3,105,24,1.1,2,100,2.5,10,180,'#f78a83'],
lantern:[4,43,33,1.3,3,70,2.5,12,190,'#e3acfa'],
squid:[5,54,22,3.8,4,63,2.8,13,210,'#6dd0bd'],
crown:[6,47,10,2.5,3,110,2.7,14,240,'#ffb96c'],
mirror:[4,78,32,2.8,2,88,2.2,12,200,'#b3c9f8']};
export const WAVES=[['scout',3,5],['weaver',7,4],['tank',12,3],['dart',15,4],['jelly',18,4],['spider',21,3],['kite',24,4],['drum',27,2]];
export const VERTICAL_WAVES=[['bee',3,5],['shell',7,3],['comet',10,4],['lantern',13,3],['squid',17,3],['crown',21,3],['mirror',24,4],['tank',27,2]];
export const PICKUPS=['gold','pink','green','blue','white','violet'];
export const BOSSES=[{name:'Barón Barquillo',hp:64,r:29,score:1000},{name:'Reina Burbuja',hp:82,r:32,score:1500},{name:'Duque del Azúcar',hp:165,r:40,score:2500}];
function pilot(ship,x,y){const id=SHIPS[ship]?ship:0,spec=SHIPS[id];return {ship:id,spec,hp:spec.hp,bombs:3,energy:0,level:0,shield:0,boost:0,p:{x,y,inv:1,cool:0}}}
export class Game{
constructor(ship=0,difficulty='normal',secondShip=null){Object.assign(this,pilot(ship,65,135));this.second=secondShip===null?null:pilot(secondShip,65,190);this.diff=({easy:.75,normal:1,hard:1.3})[difficulty]||1;this.phase=0;this.clock=0;this.time=0;this.wave=0;this.status='playing';this.score=0;this.enemies=[];this.shots=[];this.hostile=[];this.items=[];this.fx=[];this.events=[];this.boss=null;this.bossStarted=false;this.uid=0;this.banner=2;}
get axis(){return PHASES[this.phase].axis}
pilots(){return [this,this.second].filter(q=>q&&q.hp>0)}
emit(type){this.events.push(type)}
drain(){return this.events.splice(0)}
burst(x,y,color='#ffd77d'){for(let i=0;i<12;i++){let a=i*Math.PI/6;this.fx.push({x,y,vx:Math.cos(a)*55,vy:Math.sin(a)*55,life:.45,color})}}
spawn(kind,i,n){const d=ENEMIES[kind];if(!d)return;const h=this.axis==='h',lane=38+i*(h?190:400)/Math.max(1,n-1);let id=++this.uid;this.enemies.push({id,kind,x:h?W+20+16*i:lane,y:h?lane:-20-16*i,base:lane,t:0,hp:d[0],cool:1.25+i*.23,r:d[7]})}
startBoss(){if(this.bossStarted)return;this.bossStarted=true;const d=BOSSES[this.phase],h=this.axis==='h',hp=d.hp*(this.second?1.55:1);this.boss={kind:this.phase,x:h?W+65:W/2,y:h?H/2:-55,hp,max:hp,t:0,cool:1.5,r:d.r};this.emit('transition')}
next(){if(this.phase>=2)return;this.phase++;this.clock=0;this.wave=0;this.banner=2;this.boss=null;this.bossStarted=false;this.enemies=[];this.hostile=[];this.shots=[];this.items=[];let i=0;for(const q of this.pilots()){q.p.x=this.axis==='h'?65:W/2+(i?48:-24)*(this.second?1:0);q.p.y=this.axis==='h'?135+i*55:H-35;q.p.inv=2;i++}this.emit('transition');if(this.phase===2)this.startBoss()}
target(e){return this.pilots().sort((a,b)=>Math.hypot(a.p.x-e.x,a.p.y-e.y)-Math.hypot(b.p.x-e.x,b.p.y-e.y))[0]?.p??this.p}
fireEnemy(e,count=1,speed=75,spread=.24){const p=this.target(e),a=Math.atan2(p.y-e.y,p.x-e.x);for(let i=0;i<count;i++){let angle=a+(i-(count-1)/2)*spread;this.hostile.push({x:e.x,y:e.y,vx:Math.cos(angle)*speed*this.diff,vy:Math.sin(angle)*speed*this.diff,r:3})}}
hurt(q=this){if(q.hp<=0||q.p.inv>0||this.status!=='playing')return;if(q.shield>0){q.shield=0;q.p.inv=.8;this.emit('pickup');return}q.hp--;q.p.inv=2;this.burst(q.p.x,q.p.y,'#ff779c');this.emit('hurt');if(!this.pilots().length){this.status='lost';this.emit('lost')}}
pickup(q,i){switch(i.color){case'pink':q.bombs=Math.min(5,q.bombs+1);break;case'green':q.hp=Math.min(q.spec.hp,q.hp+1);break;case'blue':q.shield=12;break;case'white':q.boost=8;break;case'violet':q.energy=Math.min(9,q.energy+2);break;default:q.energy=Math.min(9,q.energy+1)}this.score+=50;this.emit('pickup')}
fire(q,h){const p=q.p,base=h?0:-Math.PI/2,kind=q.spec.pattern;let angles=[0],offsets=[0],speed=310,dmg=1,pierce=0;
switch(kind){case'needle':speed=430;break;case'heavy':speed=260;dmg=2;break;case'fan':angles=[-.24,0,.24];break;case'twin':angles=[0,0];offsets=[-7,7];break;case'wave':speed=290;break;case'pierce':speed=345;dmg=2;pierce=2;break;case'seek':speed=270;break}
if(q.level>0){angles=[...angles,-.12*q.level,.12*q.level];offsets=[...offsets,0,0]}for(let i=0;i<angles.length;i++){const a=base+angles[i],offset=offsets[i]||0;this.shots.push({x:p.x+(h?13:offset),y:p.y+(h?offset:-13),vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,dmg:dmg+(q.level===3?1:0),kind,color:q.spec.color,pierce,hit:[],t:0,base:base,owner:q===this?1:2})}this.emit('fire')}
updatePilot(q,dt,input,h){const p=q.p;p.inv=Math.max(0,p.inv-dt);p.cool-=dt;q.shield=Math.max(0,q.shield-dt);q.boost=Math.max(0,q.boost-dt);let x=(+!!input.right)-(+!!input.left),y=(+!!input.down)-(+!!input.up),mag=Math.hypot(x,y)||1;p.x=clamp(p.x+x/mag*q.spec.speed*dt,12,W-12);p.y=clamp(p.y+y/mag*q.spec.speed*dt,23,H-12);
if(input.power&&q.energy>=3&&q.level<3){q.energy-=3;q.level++;this.emit('power')}
if(input.bomb&&q.bombs>0){q.bombs--;this.hostile=[];for(const e of this.enemies)e.hp-=q.spec.special==='Megabomba'?12:8;if(this.boss)this.boss.hp-=q.spec.special==='Megabomba'?24:15;if(q.spec.special==='Escudo')q.shield=Math.max(q.shield,6);if(q.spec.special==='Nova')p.inv=Math.max(p.inv,1.5);this.burst(p.x,p.y,q.spec.color);this.emit('bomb')}
if(input.fire&&p.cool<=0){p.cool=q.spec.delay*(q.boost>0?.55:1);this.fire(q,h)}}
step(dt,input={}){if(this.status!=='playing')return;dt=clamp(dt,0,.05);this.time+=dt;this.clock+=dt;this.banner=Math.max(0,this.banner-dt);const h=this.axis==='h';
for(const q of this.pilots())this.updatePilot(q,dt,q===this?input:input.p2||{},h);
if(this.phase<2){const waves=h?WAVES:VERTICAL_WAVES;while(this.wave<waves.length&&this.clock>=waves[this.wave][1]){let [kind,,n]=waves[this.wave++];for(let i=0;i<n;i++)this.spawn(kind,i,n)}if(this.clock>=PHASES[this.phase].length)this.startBoss()}
for(const e of this.enemies){const d=ENEMIES[e.kind];e.t+=dt;e.cool-=dt;const drift=Math.sin(e.t*d[3])*d[2];if(h){e.x-=d[1]*dt;e.y=e.base+drift}else{e.y+=d[1]*dt;e.x=e.base+drift}if(e.cool<=0&&e.x>0&&e.x<W&&e.y>20&&e.y<H){this.fireEnemy(e,d[4],d[5]);e.cool=d[6]/this.diff}if(e.hp>0)for(const q of this.pilots())if(near(e,q.p,e.r+5))this.hurt(q)}
if(this.boss){const b=this.boss;b.t+=dt;b.cool-=dt;const rage=b.hp<b.max*.48;if(h){b.x=Math.max(390,b.x-65*dt);b.y=135+Math.sin(b.t*(b.kind===0?.85:1.15))*58}else{b.y=Math.min(76,b.y+48*dt);b.x=240+Math.sin(b.t*1.1)*105}if(b.cool<=0&&(h?b.x<450:b.y>20)){if(b.kind===0)this.fireEnemy(b,rage?5:3, rage?90:70,.33);else if(b.kind===1){const n=rage?12:8;for(let i=0;i<n;i++){const a=i*Math.PI*2/n+b.t*.5;this.hostile.push({x:b.x,y:b.y,vx:Math.cos(a)*72*this.diff,vy:Math.sin(a)*72*this.diff,r:3})}}else this.fireEnemy(b,rage?7:5,rage?105:82);b.cool=(rage?.8:1.3)/this.diff}if(b.hp>0)for(const q of this.pilots())if(near(b,q.p,b.r-3))this.hurt(q)}
for(const s of this.shots){s.t+=dt;if(s.kind==='wave'){const d=Math.sin(s.t*20)*100;s.x+=(s.vx-Math.sin(s.base)*d)*dt;s.y+=(s.vy+Math.cos(s.base)*d)*dt}else{if(s.kind==='seek'){const targets=[...this.enemies,this.boss].filter(e=>e&&e.hp>0&&(h?e.x>=s.x-4:e.y<=s.y+4));const e=targets.sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];if(e){const a=Math.atan2(e.y-s.y,e.x-s.x);s.vx+=(Math.cos(a)*270-s.vx)*dt*4;s.vy+=(Math.sin(a)*270-s.vy)*dt*4}}s.x+=s.vx*dt;s.y+=s.vy*dt}
for(const e of this.enemies){if(!s.dead&&e.hp>0&&!s.hit.includes(e.id)&&near(s,e,e.r+2)){e.hp-=s.dmg;s.hit.push(e.id);if(s.pierce<=0)s.dead=true;else s.pierce--;if(s.dead)break}}if(!s.dead&&this.boss&&near(s,this.boss,this.boss.r)){this.boss.hp-=s.dmg;s.dead=true}}
for(const e of this.enemies)if(e.hp<=0){this.score+=ENEMIES[e.kind][8];this.burst(e.x,e.y,ENEMIES[e.kind][9]);if(e.id%2===0)this.items.push({x:e.x,y:e.y,t:0,color:PICKUPS[(e.id/2-1)%PICKUPS.length]});this.emit('pop')}
this.enemies=this.enemies.filter(e=>e.hp>0&&e.x>-35&&e.x<W+150&&e.y<H+35&&e.y>-150);this.shots=this.shots.filter(s=>!s.dead&&s.x<W+10&&s.x>-10&&s.y>-10&&s.y<H+10&&s.t<4);
for(const b of this.hostile){b.x+=b.vx*dt;b.y+=b.vy*dt;for(const q of this.pilots())if(!b.dead&&near(b,q.p,7)){b.dead=true;this.hurt(q)}}this.hostile=this.hostile.filter(b=>!b.dead&&b.x>-10&&b.x<W+10&&b.y>-10&&b.y<H+10);
for(const i of this.items){i.t+=dt;i.x-=h?22*dt:0;i.y+=h?0:22*dt;for(const q of this.pilots())if(!i.dead&&near(i,q.p,18)){i.dead=true;this.pickup(q,i)}}this.items=this.items.filter(i=>!i.dead&&i.t<9&&i.x>-12&&i.y<H+12);
for(const f of this.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.life-=dt}this.fx=this.fx.filter(f=>f.life>0);
if(this.boss&&this.boss.hp<=0&&this.status==='playing'){this.score+=BOSSES[this.phase].score;this.burst(this.boss.x,this.boss.y);this.boss=null;if(this.phase===2){this.status='won';this.emit('won')}else this.next()}
}}
