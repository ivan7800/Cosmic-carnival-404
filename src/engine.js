export const W=480,H=270, STEP=1/60;
export const SHIPS=[{speed:145,hp:3,delay:.13},{speed:180,hp:2,delay:.105},{speed:117,hp:4,delay:.16}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const near=(a,b,r)=> (a.x-b.x)**2+(a.y-b.y)**2<r*r;
export const PHASES=[{name:'01 · Colinas de caramelo',axis:'h',length:32},{name:'02 · Cascada de limonada',axis:'v',length:32},{name:'03 · El duque del azúcar',axis:'h',length:Infinity}];
export const WAVES=[['scout',3,5],['weaver',7,4],['tank',12,3],['scout',17,6],['weaver',22,5],['tank',27,3]];
export class Game {
 constructor(ship=0,difficulty='normal'){this.ship=SHIPS[ship]?ship:0;this.spec=SHIPS[this.ship];this.diff=({easy:.75,normal:1,hard:1.3})[difficulty]||1;this.phase=0;this.clock=0;this.time=0;this.wave=0;this.status='playing';this.score=0;this.hp=this.spec.hp;this.bombs=3;this.energy=0;this.level=0;this.p={x:65,y:135,inv:1,cool:0};this.enemies=[];this.shots=[];this.hostile=[];this.items=[];this.fx=[];this.events=[];this.boss=null;this.uid=0;this.banner=2;}
 get axis(){return PHASES[this.phase].axis}
 emit(type){this.events.push(type)}
 drain(){return this.events.splice(0)}
 burst(x,y,color='#ffd77d'){for(let i=0;i<12;i++){let a=i*Math.PI/6;this.fx.push({x,y,vx:Math.cos(a)*55,vy:Math.sin(a)*55,life:.45,color})}}
 spawn(kind,i,n){const h=this.axis==='h', lane=38+i*(h?190:400)/Math.max(1,n-1);let id=++this.uid;this.enemies.push({id,kind,x:h?W+20+16*i:lane,y:h?lane:-20-16*i,base:lane,t:0,hp:kind==='tank'?7:kind==='weaver'?3:2,cool:1.25+i*.23,r:kind==='tank'?15:10});}
 next(){this.phase++;this.clock=0;this.wave=0;this.banner=2;this.enemies=[];this.hostile=[];this.shots=[];this.items=[];this.p.x=this.axis==='h'?65:W/2;this.p.y=this.axis==='h'?135:H-35;this.p.inv=2;this.emit('transition');if(this.phase===2)this.boss={x:W+65,y:H/2,hp:165,max:165,t:0,cool:1.5,r:40};}
 fireEnemy(e,count=1,speed=75){let a=Math.atan2(this.p.y-e.y,this.p.x-e.x);for(let i=0;i<count;i++){let angle=a+(i-(count-1)/2)*.24;this.hostile.push({x:e.x,y:e.y,vx:Math.cos(angle)*speed*this.diff,vy:Math.sin(angle)*speed*this.diff,r:3});}}
 hurt(){if(this.p.inv>0||this.status!=='playing')return;this.hp--;this.p.inv=2;this.burst(this.p.x,this.p.y,'#ff779c');this.emit('hurt');if(this.hp<=0){this.status='lost';this.emit('lost')}}
 step(dt,input={}){if(this.status!=='playing')return;dt=clamp(dt,0,.05);this.time+=dt;this.clock+=dt;this.banner=Math.max(0,this.banner-dt);const p=this.p,h=this.axis==='h';p.inv=Math.max(0,p.inv-dt);p.cool-=dt;let x=(+!!input.right)-(+!!input.left),y=(+!!input.down)-(+!!input.up);let mag=Math.hypot(x,y)||1;p.x=clamp(p.x+x/mag*this.spec.speed*dt,12,W-12);p.y=clamp(p.y+y/mag*this.spec.speed*dt,23,H-12);
 if(input.power&&this.energy>=3&&this.level<3){this.energy-=3;this.level++;this.emit('power')}
 if(input.bomb&&this.bombs>0){this.bombs--;this.hostile=[];for(const e of this.enemies)e.hp-=8;if(this.boss)this.boss.hp-=15;this.burst(p.x,p.y,'#fff2ba');this.emit('bomb')}
 if(input.fire&&p.cool<=0){p.cool=this.spec.delay;for(let i=-Math.floor(this.level/2);i<=Math.ceil(this.level/2);i++){let a=(h?0:-Math.PI/2)+i*.12;this.shots.push({x:p.x+(h?13:0),y:p.y-(h?0:13),vx:Math.cos(a)*310,vy:Math.sin(a)*310,dmg:1+(this.level===3?1:0)})}this.emit('fire')}
 if(this.phase<2){while(this.wave<WAVES.length&&this.clock>=WAVES[this.wave][1]){let [kind,,n]=WAVES[this.wave++];for(let i=0;i<n;i++)this.spawn(kind,i,n)}if(this.clock>=PHASES[this.phase].length){this.next();return}}
 for(const e of this.enemies){e.t+=dt;e.cool-=dt;let s=e.kind==='tank'?35:66;if(h){e.x-=s*dt;e.y=e.base+(e.kind==='weaver'?Math.sin(e.t*3)*27:Math.sin(e.t*1.6)*9)}else{e.y+=s*dt;e.x=e.base+(e.kind==='weaver'?Math.sin(e.t*3)*27:Math.sin(e.t*1.6)*9)}if(e.cool<=0&&e.x>0&&e.x<W&&e.y>20&&e.y<H){this.fireEnemy(e,e.kind==='tank'?3:1);e.cool=2.3/this.diff}if(near(e,p,e.r+5))this.hurt()}
 if(this.boss){let b=this.boss;b.t+=dt;b.x=Math.max(390,b.x-65*dt);b.y=135+Math.sin(b.t*1.15)*58;b.cool-=dt;if(b.cool<=0&&b.x<450){this.fireEnemy(b,b.hp<80?7:5,b.hp<80?105:82);b.cool=(b.hp<80?.72:1.15)/this.diff}if(near(b,p,37))this.hurt()}
 for(const s of this.shots){s.x+=s.vx*dt;s.y+=s.vy*dt;for(const e of this.enemies){if(!s.dead&&e.hp>0&&near(s,e,e.r+2)){e.hp-=s.dmg;s.dead=true;break}}if(!s.dead&&this.boss&&near(s,this.boss,40)){this.boss.hp-=s.dmg;s.dead=true}}
 for(const e of this.enemies){if(e.hp<=0){this.score+=e.kind==='tank'?250:100;this.burst(e.x,e.y);if(e.id%2===0)this.items.push({x:e.x,y:e.y,t:0,color:e.id%6===0?'pink':'gold'});this.emit('pop')}}
 this.enemies=this.enemies.filter(e=>e.hp>0&&e.x>-35&&e.y<H+35);this.shots=this.shots.filter(s=>!s.dead&&s.x<W+10&&s.x>-10&&s.y>-10&&s.y<H+10);
 for(const b of this.hostile){b.x+=b.vx*dt;b.y+=b.vy*dt;if(near(b,p,7)){b.dead=true;this.hurt()}}this.hostile=this.hostile.filter(b=>!b.dead&&b.x>-10&&b.x<W+10&&b.y>-10&&b.y<H+10);
 for(const i of this.items){i.t+=dt;i.x-=h?22*dt:0;i.y+=h?0:22*dt;if(near(i,p,18)){i.dead=true;this.score+=50;if(i.color==='pink')this.bombs=Math.min(5,this.bombs+1);else this.energy=Math.min(9,this.energy+1);this.emit('pickup')}}this.items=this.items.filter(i=>!i.dead&&i.t<9&&i.x>-12&&i.y<H+12);
 for(const f of this.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.life-=dt}this.fx=this.fx.filter(f=>f.life>0);
 if(this.boss&&this.boss.hp<=0&&this.status==='playing'){this.score+=2500;this.burst(this.boss.x,this.boss.y);this.boss=null;this.status='won';this.emit('won')}
 }
}
