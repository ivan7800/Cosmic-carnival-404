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
Object.assign(ENEMIES,Object.fromEntries([["urchin",4,42,12,2,3,68,2.4,11,160,"#a6b0e8","orbit"],["ray",3,88,45,1.3,1,86,2,12,140,"#70d6d5","sine"],["clam",8,30,4,1,2,100,2.6,14,230,"#efb4cc","hold"],["seahorse",3,62,18,3,2,74,2.3,9,130,"#f5cb70","zig"],["gull",2,103,23,2,1,86,2,9,110,"#f2e6d0","dive"],["balloon",4,37,44,1,3,60,2.8,13,170,"#f38eb6","orbit"],["propeller",3,93,13,5,2,83,2,10,140,"#9fe0cf","zig"],["storm",6,45,30,2,4,75,2.7,14,210,"#9d98e3","hold"],["bat",2,96,39,4,1,82,1.9,9,120,"#a89bd6","zig"],["candle",4,43,9,1,3,78,2.5,10,150,"#ffd77b","hold"],["armor",9,29,6,1,3,92,3,15,250,"#a8b7c8","sine"],["ghost",4,63,38,1.6,2,62,2.6,12,180,"#d8c6f4","orbit"],["taxi",4,95,11,1.2,2,96,2,12,160,"#f8ce60","dash"],["signal",6,35,7,1,4,70,2.8,11,200,"#f67b9d","hold"],["pixel",2,108,33,5,1,90,1.8,8,120,"#7ce4d9","zig"],["drone",5,62,24,2.1,3,80,2.4,12,190,"#a1a5ff","dive"],["satellite",5,45,28,2.3,3,78,2.3,13,190,"#b7d9e8","orbit"],["rocket",2,125,5,1,1,106,2.1,9,140,"#fa996f","dash"],["meteor",7,57,24,1,2,88,2.7,14,220,"#d79c7e","dive"],["ufo",4,78,44,2,3,78,2.3,12,190,"#91e0af","sine"],["snail",10,24,4,1,3,79,3,15,260,"#b9df8b","hold"],["moth",3,87,38,3.8,2,76,2,10,150,"#f2b3cf","zig"],["seed",2,101,24,2,1,93,1.9,8,120,"#f6d97e","dive"],["frog",6,55,34,2,3,75,2.6,13,210,"#8cdd93","dash"],["clown",5,50,24,2.3,3,80,2.4,12,200,"#ff9b9f","zig"],["ball",4,95,46,2,2,91,2.4,11,180,"#f7d677","orbit"],["hoop",7,38,12,1,4,70,2.7,14,230,"#a3b1f1","hold"],["acrobat",3,106,36,3.2,2,88,2.1,9,160,"#7edbd8","dive"],["spring",3,79,38,4,2,80,2,10,160,"#b8d5e0","zig"],["robot",8,35,8,1,4,86,2.6,14,250,"#9db8d3","hold"],["gear",5,61,24,2,3,74,2.4,13,210,"#e8b77c","orbit"],["train",7,85,5,1,2,98,2.5,14,240,"#e38d8c","dash"],["ptero",3,104,34,2.8,2,92,2.1,11,170,"#ccafec","dive"],["egg",5,40,9,1,3,70,2.5,12,180,"#ffe2a0","hold"],["raptor",6,86,19,3,3,89,2.4,12,210,"#9bd27c","dash"],["lava",8,42,27,1.3,4,84,2.7,14,260,"#ff9165","orbit"],["pillow",5,42,39,1.6,3,65,2.5,13,200,"#d6b7ef","sine"],["clock",7,38,22,2.5,4,78,2.7,13,240,"#e7cc88","hold"],["moon",4,72,44,1.7,2,90,2.2,12,190,"#b7d9f7","orbit"],["book",3,94,28,4,3,84,2.1,10,170,"#f6acb4","zig"],["mask",6,76,29,3,3,92,2.2,12,230,"#e9a1b8","zig"],["prism",7,48,38,2,4,88,2.5,13,260,"#b4a8f4","orbit"],["void",8,37,12,1,5,85,2.8,14,280,"#92a9e3","hold"],["jester",5,112,26,2,3,102,2.2,11,240,"#ffc175","dash"],["core",10,46,20,2.4,5,96,2.7,15,320,"#f48b91","dive"]].map(([name,...d])=>[name,d])));
export const WAVES=[['scout',3,5],['weaver',7,4],['tank',12,3],['dart',15,4],['jelly',18,4],['spider',21,3],['kite',24,4],['drum',27,2]];
export const VERTICAL_WAVES=[['bee',3,5],['shell',7,3],['comet',10,4],['lantern',13,3],['squid',17,3],['crown',21,3],['mirror',24,4],['tank',27,2]];
export const PICKUPS=['gold','pink','green','blue','white','violet'];
export const WORLDS=[{"name":"Reino de azúcar","sectors":["Colinas de caramelo","Cascada de limonada","Palacio del duque"],"theme":"candy","palette":["#30204e","#594079","#a76e9b","#e6a1a1","#ffd7ac"],"foes":["scout","weaver","tank","dart","jelly","spider","kite","drum","bee","shell","comet","lantern","squid","crown","mirror"],"story":"El reino ha perdido la gravedad."},{"name":"Océano imposible","sectors":["Arrecife de los relojes","Fosa de las tazas","Trono de coral"],"theme":"ocean","palette":["#102e4c","#20547b","#287d97","#65b8b8","#a0e2c5"],"foes":["urchin","ray","clam","seahorse"],"story":"Las mareas han empezado a subir hacia el cielo."},{"name":"Archipiélago celestial","sectors":["Islas de algodón","Ruta de los molinetes","Faro del viento"],"theme":"sky","palette":["#2b527a","#487eae","#77b9d1","#badfdc","#fff1c2"],"foes":["gull","balloon","propeller","storm"],"story":"El viento ha robado los mapas."},{"name":"Castillo de medianoche","sectors":["Bosque de las velas","Torre sin escalera","Salón de los fantasmas"],"theme":"castle","palette":["#15182f","#34325e","#625080","#9b749e","#d4b8c5"],"foes":["bat","candle","armor","ghost"],"story":"Los fantasmas reclaman una fiesta de cumpleaños."},{"name":"Neónópolis","sectors":["Avenida de los píxeles","Autopista del revés","Antena central"],"theme":"neon","palette":["#161936","#323065","#62467e","#b8589c","#ffc68d"],"foes":["taxi","signal","pixel","drone"],"story":"Los semáforos se han declarado emperadores."},{"name":"Carnaval galáctico","sectors":["Órbita de confeti","Anillos del planeta tambor","Carpa orbital"],"theme":"space","palette":["#10152e","#242e55","#53467e","#9465a5","#e5a5c1"],"foes":["satellite","rocket","meteor","ufo"],"story":"Un planeta entero gira al ritmo de una polca."},{"name":"Jardín de gigantes","sectors":["Setas gigantes","Río de rocío","Invernadero del coloso"],"theme":"garden","palette":["#153d43","#356855","#639460","#a8c77a","#e9e9a1"],"foes":["snail","moth","seed","frog"],"story":"Una regadera amenaza con inundar el mundo."},{"name":"Circo dimensional","sectors":["Pista de los espejos","Trapecios infinitos","Gran carpa imposible"],"theme":"circus","palette":["#332044","#79406b","#b65e86","#e3a18a","#ffe2a6"],"foes":["clown","ball","hoop","acrobat"],"story":"El maestro de ceremonias no sabe dónde está la salida."},{"name":"Fábrica de juguetes","sectors":["Cinta de los autómatas","Ascensor de engranajes","Sala de montaje"],"theme":"factory","palette":["#262e43","#4b536b","#817d91","#b4a39a","#f1d5a5"],"foes":["spring","robot","gear","train"],"story":"Los juguetes quieren fabricar humanos de cuerda."},{"name":"Imperio prehistórico","sectors":["Valle de los fósiles","Géiseres de gelatina","Volcán de cartón"],"theme":"prehistoric","palette":["#402b43","#795050","#b17859","#dfab76","#ffe3ac"],"foes":["ptero","egg","raptor","lava"],"story":"Los dinosaurios han descubierto el microondas."},{"name":"Universo de sueños","sectors":["Biblioteca dormida","Escalera lunar","Reloj de las pesadillas"],"theme":"dream","palette":["#28234c","#51447e","#8a70aa","#c8a4c9","#f6d5dc"],"foes":["pillow","clock","moon","book"],"story":"Alguien sueña con apagar todas las estrellas."},{"name":"Fortaleza del caos","sectors":["Puente de la paradoja","Laberinto de portales","Corazón del carnaval"],"theme":"chaos","palette":["#231b38","#51315d","#89476b","#c87182","#f5b2a1"],"foes":["mask","prism","void","jester","core"],"story":"El caos exige el último baile."}];
const BOSS_ROWS=[[0,0,"Barón Barquillo",64,29,1000,"fan"],[0,1,"Reina Burbuja",82,32,1500,"ring"],[0,2,"Duque del Azúcar",165,40,2500,"fan"],[1,2,"Almirante Pulpo",112,35,2200,"spiral"],[2,2,"Capitana Vendaval",118,34,2300,"cross"],[3,1,"Conde Candelabro",85,29,1500,"ring"],[3,2,"Rey Medianoche",125,36,2400,"fan"],[4,2,"Alcalde Semáforo",132,35,2500,"cross"],[5,1,"Satélite Tambor",92,31,1700,"spiral"],[5,2,"Maestra Órbita",140,37,2600,"ring"],[6,2,"Coloso Regadera",145,38,2700,"fan"],[7,1,"Arlequín Espejo",100,30,1900,"cross"],[7,2,"Maestro Trapecio",152,37,2800,"spiral"],[8,2,"General Cuerda",158,38,2900,"cross"],[9,2,"Reina Fósil",165,39,3000,"fan"],[10,1,"Reloj Sonámbulo",110,31,2100,"ring"],[10,2,"Dama Luna",175,38,3200,"spiral"],[11,2,"El Carnaval del Caos",220,42,5000,"chaos"]];
export const BOSSES=BOSS_ROWS.map(([world,sector,name,hp,r,score,attack],id)=>({id,world,sector,name,hp,r,score,attack}));
const WAVE_PATTERNS=[[[0,5],[1,4],[2,3],[3,4],[0,3],[2,2]],[[1,4],[3,3],[0,4],[2,2],[1,3],[3,4]],[[2,3],[0,5],[3,3],[1,4],[2,2],[0,4]],[[3,3],[1,5],[2,3],[0,4],[3,2],[1,3]],[[0,4],[2,3],[1,5],[3,3],[2,2],[1,4]],[[1,3],[0,4],[3,4],[2,3],[0,5],[3,2]]];
export const PHASES=WORLDS.flatMap((w,world)=>w.sectors.map((name,sector)=>{
 const id=world*3+sector,boss=BOSSES.find(b=>b.world===world&&b.sector===sector),axis=sector===1?'v':'h';
 const length=world===0?(sector===2?0:32):sector===2?24:42+world;
 const times=sector===2?[2,6,10,14,18,21]:[3,9,15,21,28,35];
 const sequence=WAVE_PATTERNS[(world+sector*2)%WAVE_PATTERNS.length];
 const waves=world===0?(sector===0?WAVES:sector===1?VERTICAL_WAVES:[]):sequence.map(([i,n],k)=>[w.foes[(i+(sector===2&&w.foes.length===5?1:0))%w.foes.length],times[k],n]);
 return {id,world,sector,name:(id+1).toString().padStart(2,'0')+' · '+name,axis,length,waves,boss:boss?.id??null};
}));
export const BOSS_PROFILES=[["barquillo","Abanico de obleas",["fan","ladder"],["ladder","fan"],0.95,39,1.3],["burbuja","Burbujas concéntricas",["ring","bubble"],["bubble","ring","cross"],1.15,87,1],["duque","Corona de azúcar",["crown","fan"],["crown","spiral","fan"],1,58,1.15],["pulpo","Tentáculos de marea",["tentacle","spiral"],["tentacle","bubble","spiral"],1.13,54,0.85],["vendaval","Ráfagas de hélice",["wind","cross"],["wind","ladder","cross"],0.95,69,1.4],["candelabro","Llamas errantes",["flame","ring"],["flame","ladder"],1.2,68,0.65],["medianoche","Cortejo espectral",["ghost","fan"],["ghost","cross","flame"],1.1,47,0.9],["semaforo","Cruce prohibido",["traffic","ladder"],["traffic","cross","wind"],1,32,0.8],["tambor","Ritmo orbital",["beat","spiral"],["beat","ring","spiral"],0.92,84,1.25],["orbita","Satélites danzantes",["orbit","ring"],["orbit","spiral","cross"],1.08,60,1.1],["regadera","Lluvia de semillas",["rain","fan"],["rain","bubble","ladder"],1.12,45,0.8],["espejo","Reflejo invertido",["mirror","cross"],["mirror","ghost","cross"],0.99,90,1.3],["trapecio","Salto mortal",["arc","spiral"],["arc","wind","spiral"],0.98,68,1.6],["cuerda","Marcha mecánica",["gear","ladder"],["gear","traffic","cross"],1.05,34,0.75],["fosil","Huevos volcánicos",["egg","fan"],["egg","rain","flame"],1.1,49,0.95],["reloj","Minutos perdidos",["clock","ring"],["clock","mirror","beat"],1.14,76,0.7],["luna","Creciente lunar",["crescent","spiral"],["crescent","orbit","bubble"],1.06,56,1.1],["caos","Final de carnaval",["chaos","prism"],["prism","chaos","clock","tentacle"],1.04,65,1.45]].map(([shape,title,normal,rage,cadence,amplitude,frequency])=>({shape,title,normal,rage,cadence,amplitude,frequency}));
export const GROUND_TYPES=['turret','bunker','relay'];
function pilot(ship,x,y){const id=SHIPS[ship]?ship:0,spec=SHIPS[id];return {ship:id,spec,hp:spec.hp,bombs:3,energy:0,level:0,shield:0,boost:0,p:{x,y,inv:1,cool:0,groundCool:0}}}
export class Game{
constructor(ship=0,difficulty='normal',secondShip=null,startWorld=0){Object.assign(this,pilot(ship,65,135));this.second=secondShip===null?null:pilot(secondShip,65,190);this.diff=({easy:.75,normal:1,hard:1.3})[difficulty]||1;this.phase=clamp(Number.isInteger(startWorld)?startWorld:0,0,WORLDS.length-1)*3;this.clock=0;this.time=0;this.wave=0;this.status='playing';this.score=0;this.enemies=[];this.ground=[];this.surfaceShots=[];this.shots=[];this.hostile=[];this.items=[];this.fx=[];this.events=[];this.boss=null;this.bossStarted=false;this.uid=0;this.banner=2;this.secretFound=false;this.worldCleared=-1;this.groundWave=0;this.encounter=null;this.joke=null;}
get axis(){return PHASES[this.phase].axis}
get stage(){return PHASES[this.phase]}
pilots(){return [this,this.second].filter(q=>q&&q.hp>0)}
emit(type){this.events.push(type)}
drain(){return this.events.splice(0)}
burst(x,y,color='#ffd77d'){for(let i=0;i<12;i++){let a=i*Math.PI/6;this.fx.push({x,y,vx:Math.cos(a)*55,vy:Math.sin(a)*55,life:.45,color})}}
spawn(kind,i,n){const d=ENEMIES[kind];if(!d)return;const h=this.axis==='h',lane=38+i*(h?190:400)/Math.max(1,n-1);let id=++this.uid;this.enemies.push({id,kind,x:h?W+20+16*i:lane,y:h?lane:-20-16*i,base:lane,t:0,hp:d[0],cool:1.25+i*.23,r:d[7]})}
startBoss(){if(this.bossStarted)return;this.bossStarted=true;const d=BOSSES[this.stage.boss];if(!d){this.bossStarted=false;return}const h=this.axis==='h',hp=d.hp*(this.second?1.55:1);this.boss={kind:d.id,x:h?W+65:W/2,y:h?H/2:-55,hp,max:hp,t:0,cool:1.5,r:d.r,volley:0,rage:false,flash:0};this.encounter={text:d.name+' ¡DESAFÍO!',life:1.7};this.emit('transition')}
next(){if(this.phase>=PHASES.length-1)return;const previousWorld=this.stage.world;this.phase++;if(this.stage.world!==previousWorld){this.worldCleared=previousWorld;for(const q of [this,this.second].filter(Boolean)){q.hp=q.spec.hp;q.bombs=Math.max(q.bombs,2);q.shield=0;q.boost=0}this.emit('worldclear')}this.secretFound=false;this.clock=0;this.wave=0;this.groundWave=0;this.banner=2;this.boss=null;this.bossStarted=false;this.enemies=[];this.ground=[];this.surfaceShots=[];this.hostile=[];this.shots=[];this.items=[];let i=0;for(const q of this.pilots()){q.p.x=this.axis==='h'?65:W/2+(i?48:-24)*(this.second?1:0);q.p.y=this.axis==='h'?135+i*55:H-35;q.p.inv=2;i++}this.emit('transition');if(this.stage.length===0)this.startBoss()}
spawnGround(type='turret',lane=0){const h=this.axis==='h',hp=type==='bunker'?8:type==='relay'?4:5;this.ground.push({id:++this.uid,type,x:h?W+18:90+lane*140,y:h?H-24:-18,hp,max:hp,cool:1.4,r:12,t:0})}
fireSurface(q,h){const p=q.p;this.surfaceShots.push({x:p.x,y:p.y,vx:h?190:0,vy:h?Math.max(0,(H-24-p.y)/.55):-220,life:1.05,owner:q===this?1:2,dmg:3});this.emit('surface')}
bossVolley(b,d,profile,rage){const n=b.volley++,list=rage?profile.rage:profile.normal,key=list[n%list.length],target=this.target(b),aim=Math.atan2(target.y-b.y,target.x-b.x),scale=1+d.world*.018;
const shoot=(a,s,x=b.x,y=b.y)=>this.hostile.push({x,y,vx:Math.cos(a)*s*this.diff*scale,vy:Math.sin(a)*s*this.diff*scale,r:3});
const fan=(count,spread,s,angle=aim,x=b.x,y=b.y)=>{for(let i=0;i<count;i++)shoot(angle+(i-(count-1)/2)*spread,s,x,y)};
const ring=(count,offset,s)=>{for(let i=0;i<count;i++)shoot(i*Math.PI*2/count+offset,s)};
const k=rage?2:0;
switch(key){
case'fan':fan(5+k,.24,85);break;
case'ladder':for(let i=0;i<5+k;i++)shoot(aim,63+i*12);break;
case'ring':ring(8+k*2,n*.35,74);break;
case'bubble':ring(7+k,n*.44,51);fan(3,.19,105);break;
case'crown':fan(3+k,.22,92,aim,b.x-17,b.y-16);fan(3+k,.22,92,aim,b.x+17,b.y+16);break;
case'spiral':ring(5+k,n*1.16,84);break;
case'tentacle':for(let i=0;i<5+k;i++)shoot(aim+Math.sin(i*1.4+n)*.58,72+i*5);break;
case'wind':fan(4+k,.14,118,aim+Math.sin(n*1.4)*.36);break;
case'cross':ring(4+k*2,Math.PI/4+n*.4,98);shoot(aim,76);break;
case'flame':fan(3+k,.31,68,aim-.22);fan(3,.18,99,aim+.22);break;
case'ghost':ring(6+k,n*.7,57);shoot(aim,123);break;
case'traffic':for(let i=-2;i<=2;i++)shoot(aim,95,b.x+Math.sin(aim)*i*15,b.y-Math.cos(aim)*i*15);break;
case'beat':ring(n%2?10+k:5+k,n*.3,n%2?65:108);break;
case'orbit':for(let i=0;i<6+k;i++){let a=i*Math.PI*2/(6+k)+b.t;shoot(a+.6,82,b.x+Math.cos(a)*25,b.y+Math.sin(a)*25)}break;
case'rain':fan(7+k,.14,65,aim-.35);break;
case'mirror':fan(3+k,.21,93,aim-.55);fan(3+k,.21,93,aim+.55);break;
case'arc':fan(5+k,.36,78,aim+Math.sin(n)*.45);break;
case'gear':ring(8+k,n*.2,72);ring(4,n*.2+.2,108);break;
case'egg':fan(3+k,.42,58);fan(3,.15,112);break;
case'clock':ring(12,n*Math.PI/6,68+k*8);break;
case'crescent':fan(7+k,.19,83,aim+Math.cos(n)*.35);break;
case'prism':for(let i=0;i<3;i++)fan(3+k,.13,78+i*17,aim+(i-1)*.52);break;
case'chaos':ring(10+k*2,n*.73,76);fan(3+k,.22,108);break;
}
}
target(e){return this.pilots().sort((a,b)=>Math.hypot(a.p.x-e.x,a.p.y-e.y)-Math.hypot(b.p.x-e.x,b.p.y-e.y))[0]?.p??this.p}
fireEnemy(e,count=1,speed=75,spread=.24){const p=this.target(e),a=Math.atan2(p.y-e.y,p.x-e.x);for(let i=0;i<count;i++){let angle=a+(i-(count-1)/2)*spread;this.hostile.push({x:e.x,y:e.y,vx:Math.cos(angle)*speed*this.diff,vy:Math.sin(angle)*speed*this.diff,r:3})}}
hurt(q=this){if(q.hp<=0||q.p.inv>0||this.status!=='playing')return;if(q.shield>0){q.shield=0;q.p.inv=.8;this.emit('pickup');return}q.hp--;q.p.inv=2;this.burst(q.p.x,q.p.y,'#ff779c');this.emit('hurt');if(!this.pilots().length){this.status='lost';this.emit('lost')}}
pickup(q,i){switch(i.color){case'pink':q.bombs=Math.min(5,q.bombs+1);break;case'green':q.hp=Math.min(q.spec.hp,q.hp+1);break;case'blue':q.shield=12;break;case'white':q.boost=8;break;case'violet':q.energy=Math.min(9,q.energy+2);break;default:q.energy=Math.min(9,q.energy+1)}this.score+=50;this.emit('pickup')}
fire(q,h){const p=q.p,base=h?0:-Math.PI/2,kind=q.spec.pattern;let angles=[0],offsets=[0],speed=310,dmg=1,pierce=0;
switch(kind){case'needle':speed=430;break;case'heavy':speed=260;dmg=2;break;case'fan':angles=[-.24,0,.24];break;case'twin':angles=[0,0];offsets=[-7,7];break;case'wave':speed=290;break;case'pierce':speed=345;dmg=2;pierce=2;break;case'seek':speed=270;break}
if(q.level>0){angles=[...angles,-.12*q.level,.12*q.level];offsets=[...offsets,0,0]}for(let i=0;i<angles.length;i++){const a=base+angles[i],offset=offsets[i]||0;this.shots.push({x:p.x+(h?13:offset),y:p.y+(h?offset:-13),vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,dmg:dmg+(q.level===3?1:0),kind,color:q.spec.color,pierce,hit:[],t:0,base:base,owner:q===this?1:2})}this.emit('fire')}
updatePilot(q,dt,input,h){const p=q.p;p.inv=Math.max(0,p.inv-dt);p.cool-=dt;p.groundCool-=dt;q.shield=Math.max(0,q.shield-dt);q.boost=Math.max(0,q.boost-dt);let x=(+!!input.right)-(+!!input.left),y=(+!!input.down)-(+!!input.up),mag=Math.hypot(x,y)||1;p.x=clamp(p.x+x/mag*q.spec.speed*dt,12,W-12);p.y=clamp(p.y+y/mag*q.spec.speed*dt,23,H-12);
if(input.power&&q.energy>=3&&q.level<3){q.energy-=3;q.level++;this.emit('power')}
if(input.bomb&&q.bombs>0){q.bombs--;this.hostile=[];for(const e of [...this.enemies,...this.ground])e.hp-=q.spec.special==='Megabomba'?12:8;if(this.boss)this.boss.hp-=q.spec.special==='Megabomba'?24:15;if(q.spec.special==='Escudo')q.shield=Math.max(q.shield,6);if(q.spec.special==='Nova')p.inv=Math.max(p.inv,1.5);this.burst(p.x,p.y,q.spec.color);this.emit('bomb')}
if(input.surface&&p.groundCool<=0){p.groundCool=.42;this.fireSurface(q,h)}if(input.fire&&p.cool<=0){p.cool=q.spec.delay*(q.boost>0?.55:1);this.fire(q,h)}}
step(dt,input={}){if(this.status!=='playing')return;dt=clamp(dt,0,.05);this.time+=dt;this.clock+=dt;this.banner=Math.max(0,this.banner-dt);const h=this.axis==='h';if(this.encounter){this.encounter.life-=dt;if(this.encounter.life<=0)this.encounter=null}if(this.joke){this.joke.life-=dt;if(this.joke.life<=0)this.joke=null}
for(const q of this.pilots())this.updatePilot(q,dt,q===this?input:input.p2||{},h);
{const stage=this.stage,waves=stage.waves;while(this.wave<waves.length&&this.clock>=waves[this.wave][1]){let [kind,,n]=waves[this.wave++];for(let i=0;i<n;i++)this.spawn(kind,i,n)}if(stage.world>0&&!this.secretFound&&this.clock>=stage.length*.58&&this.enemies.length===0){this.secretFound=true;this.items.push({x:h?W-35:W/2,y:h?H/2:45,t:0,color:'violet'});this.emit('pickup')}if(this.clock>=stage.length){if(stage.boss!==null)this.startBoss();else{this.next();return}}}
if(this.stage.world>0&&this.stage.length>0&&this.groundWave<3&&this.clock>=7+this.groundWave*8){const k=this.groundWave++;this.spawnGround(GROUND_TYPES[(this.stage.world+k)%3],k);if(k===1)this.joke={text:['¡Prohibido aparcar naves!','¡La gravedad está de vacaciones!','¡Cuidado con el confeti!','¡Oferta: dos sustos por uno!'][this.stage.world%4],life:2.5}}
for(const e of this.ground){e.t+=dt;e.cool-=dt;if(h)e.x-=28*dt;else e.y+=28*dt;if(e.hp>0&&e.cool<=0&&e.x>12&&e.x<W-12&&e.y>24&&e.y<H-10){this.fireEnemy(e,e.type==='bunker'?3:1,68);e.cool=3.1/this.diff}}
for(const s of this.surfaceShots){s.x+=s.vx*dt;s.y+=s.vy*dt;if(h&&s.y>=H-24){s.y=H-24;s.vy=0}s.life-=dt;for(const e of this.ground)if(!s.dead&&e.hp>0&&near(s,e,e.r+8)){e.hp-=s.dmg;s.dead=true;this.burst(e.x,e.y,'#a5e8d1')}}
this.surfaceShots=this.surfaceShots.filter(s=>!s.dead&&s.life>0&&s.x>-20&&s.x<W+20&&s.y>-20&&s.y<H+20);
for(const e of this.ground)if(e.hp<=0){this.score+=e.type==='bunker'?400:250;this.burst(e.x,e.y,'#8de6ca');this.items.push({x:e.x,y:e.y,t:0,color:e.type==='relay'?'violet':'gold'});this.emit('pop')}
this.ground=this.ground.filter(e=>e.hp>0&&e.x>-25&&e.y<H+25);
for(const e of this.enemies){const d=ENEMIES[e.kind];e.t+=dt;e.cool-=dt;const mode=d[10]||'sine',a=e.t*d[3];let drift=Math.sin(a)*d[2],speed=d[1];if(mode==='zig')drift=Math.asin(Math.sin(a))*d[2]*.637;if(mode==='orbit'){drift=(Math.sin(a)+.32*Math.sin(a*2))*d[2];speed*=.83+.28*Math.cos(a)}if(mode==='dash')speed*=Math.sin(a)>0?1.55:.55;if(mode==='hold'&&e.t>1.8&&e.t<3.6)speed*=.18;if(mode==='dive')drift=Math.sin(a*.7)*d[2]+Math.sin(a*1.7)*d[2]*.35;if(h){e.x-=speed*dt;e.y=clamp(e.base+drift,25,H-13)}else{e.y+=speed*dt;e.x=clamp(e.base+drift,12,W-12)}if(e.cool<=0&&e.x>0&&e.x<W&&e.y>20&&e.y<H){this.fireEnemy(e,d[4],d[5]);e.cool=d[6]/this.diff}if(e.hp>0)for(const q of this.pilots())if(near(e,q.p,e.r+5))this.hurt(q)}
if(this.boss){const b=this.boss,d=BOSSES[b.kind],profile=BOSS_PROFILES[b.kind];b.t+=dt;b.cool-=dt;b.flash=Math.max(0,b.flash-dt);const rage=b.hp<b.max*.48;if(rage&&!b.rage&&b.hp>0){b.rage=true;b.flash=.65;this.encounter={text:'¡'+profile.title.toUpperCase()+'!',life:1.5};this.burst(b.x,b.y,'#ffb4dc');this.emit('transition')}const a=b.t*profile.frequency;
if(h){b.x=Math.max(390,b.x-65*dt);b.y=clamp(135+Math.sin(a)*Math.min(70,profile.amplitude),55,H-53)}else{b.y=Math.min(76,b.y+48*dt);b.x=240+Math.sin(a)*profile.amplitude}
if(b.hp>0&&b.cool<=0&&(h?b.x<450:b.y>20)){this.bossVolley(b,d,profile,rage);b.cool=profile.cadence*(rage?.72:1.18)/this.diff}
if(b.hp>0)for(const q of this.pilots())if(near(b,q.p,b.r-3))this.hurt(q)}

for(const s of this.shots){s.t+=dt;if(s.kind==='wave'){const d=Math.sin(s.t*20)*100;s.x+=(s.vx-Math.sin(s.base)*d)*dt;s.y+=(s.vy+Math.cos(s.base)*d)*dt}else{if(s.kind==='seek'){const targets=[...this.enemies,this.boss].filter(e=>e&&e.hp>0&&(h?e.x>=s.x-4:e.y<=s.y+4));const e=targets.sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];if(e){const a=Math.atan2(e.y-s.y,e.x-s.x);s.vx+=(Math.cos(a)*270-s.vx)*dt*4;s.vy+=(Math.sin(a)*270-s.vy)*dt*4}}s.x+=s.vx*dt;s.y+=s.vy*dt}
for(const e of this.enemies){if(!s.dead&&e.hp>0&&!s.hit.includes(e.id)&&near(s,e,e.r+2)){e.hp-=s.dmg;s.hit.push(e.id);if(s.pierce<=0)s.dead=true;else s.pierce--;if(s.dead)break}}if(!s.dead&&this.boss&&near(s,this.boss,this.boss.r)){this.boss.hp-=s.dmg;s.dead=true}}
for(const e of this.enemies)if(e.hp<=0){this.score+=ENEMIES[e.kind][8];this.burst(e.x,e.y,ENEMIES[e.kind][9]);if(e.id%2===0)this.items.push({x:e.x,y:e.y,t:0,color:PICKUPS[(e.id/2-1)%PICKUPS.length]});this.emit('pop')}
this.enemies=this.enemies.filter(e=>e.hp>0&&e.x>-35&&e.x<W+150&&e.y<H+35&&e.y>-150);this.shots=this.shots.filter(s=>!s.dead&&s.x<W+10&&s.x>-10&&s.y>-10&&s.y<H+10&&s.t<4);
for(const b of this.hostile){b.x+=b.vx*dt;b.y+=b.vy*dt;for(const q of this.pilots())if(!b.dead&&near(b,q.p,7)){b.dead=true;this.hurt(q)}}this.hostile=this.hostile.filter(b=>!b.dead&&b.x>-10&&b.x<W+10&&b.y>-10&&b.y<H+10);
for(const i of this.items){i.t+=dt;i.x-=h?22*dt:0;i.y+=h?0:22*dt;for(const q of this.pilots())if(!i.dead&&near(i,q.p,18)){i.dead=true;this.pickup(q,i)}}this.items=this.items.filter(i=>!i.dead&&i.t<9&&i.x>-12&&i.y<H+12);
for(const f of this.fx){f.x+=f.vx*dt;f.y+=f.vy*dt;f.life-=dt}this.fx=this.fx.filter(f=>f.life>0);
if(this.boss&&this.boss.hp<=0&&this.status==='playing'){this.score+=BOSSES[this.boss.kind].score;for(let i=0;i<5;i++){let a=i*Math.PI*2/5;this.burst(this.boss.x+Math.cos(a)*18,this.boss.y+Math.sin(a)*18,i%2?'#ff8eaf':'#ffd77d')}this.encounter={text:BOSSES[this.boss.kind].name+' ¡DERROTADO!',life:1.8};this.boss=null;if(this.phase===PHASES.length-1){this.worldCleared=this.stage.world;this.emit('worldclear');this.status='won';this.emit('won')}else this.next()}
}}
