import {FESTIVAL_EVENTS,eventPosition} from './carnival.js';
import {W,H,PHASES,SHIPS,ENEMIES,BOSSES,WORLDS,BOSS_PROFILES} from './engine.js';
import {premiumShip,premiumEnemy,premiumScenery,premiumBell,premiumFx,premiumShot,premiumBoss} from './premium-art.js';
// Original hand-authored pixel clusters, 480 x 270 logical pixels.
const ink='#241c3d';
const sets=[
{sky:['#30204e','#594079','#a76e9b','#e6a1a1','#ffd7ac'],far:'#77517d',mid:'#a8698e',lit:'#e5a0a9',dark:'#533b69',land:'#914870',rim:'#ffb6a8',water:'#754d89'},
{sky:['#183858','#245878','#3c849d','#6cb6b4','#a8e1c4'],far:'#315b79',mid:'#48978e',lit:'#a0e3c2',dark:'#234b69',land:'#397e82',rim:'#cce9a5',water:'#347b9f'},
{sky:['#1b183c','#33265c','#62417a','#a35c89','#e6a0a4'],far:'#51406f',mid:'#805178',lit:'#d58aab',dark:'#30264e',land:'#684067',rim:'#ffbf88',water:'#5a447e'}];
const maps={
mochi:['........ooo........','.......oywyo.......','......oyyyyyo......','.....oybbbbbyo.....','..o..obwwwwwbo..o..','.oco.obwbbb wbo.oco.'.replace(' ',''),'occcoobwbbbwbooccco','ocpcobbbbbbbbocpco.','occcoobbbbbboo ccco'.replace(' ',''),'.ocobbbbbbbooco....','..oobbbybbboo......','...oyyyyyyyo.......','....oyyyyyo........','.....oo.oo.........'],
pip:['.........o.........','........oyo........','.......oywyo.......','......oywwyyo......','.....oybbbyyyo.....','....obbwwwbbbyo....','...obbbwbwbbbbbo...','..ommbbbbbbbbmmbo..','.ommmmbbbbbmmmmmmo.','ommmoobbbboommmmo..','.ooo..oyyo..ooo....','......oyyo.........','.......oo..........'],
bruno:['.....ooooooo.......','...ooyyyyyyyoo.....','..oyywwwwwwyyyo....','.oyyobbbbboyyyyo...','oyyobwwwwwboyyyyo..','oyyobwbwbwboyyyyo..','oyyobbbbbbboyyyyo..','oyyobbbbbbboyyyyo..','.oyyoooooooyyyyo...','..oyyrrrrrryyyo....','...ooyyyyyyyoo.....','.....oo...oo.......'],
scout:['......ooooo......','....ooyyyyyoo....','...oyywwyyyyo...','..oyyyyyyyyyyo..','.oyyoyyyyyoyyyo.','oryywwyywwyyyrro','orrywoyywoyyrrro','orrryyyyyyyrrrro','.orrrrooorrrrro.','..orrrwwwrrro...','...oo.....oo....'],
weaver:['...oo.......oo...','..ommo.....ommo..','.ommmmo...ommmmo.','omwmmmooooowmmmo.','ommmmmbbbbbmmmmo.','.ommobwwwwb ommo'.replace(' ',''),'..oobwobowboo...','...obbbbbbbo....','....obrrrbo.....','.....ooooo......'],
tank:['.....ooooooo.....','...ooyyyyyyyoo...','..oyywwwwyyyyyo..','.oyyyyyyyyyyyyyo.','oyyobbbbbbboyyyyo','oyyobwowowboyyyyo','oyyobbbbbbboyyyyo','oyyobrrr rrboyyyyo'.replace(' ',''),'.oyyoooooooyyyyo.','..orrrrrrrrrrro..','...oo.ooo.oo.....']
};
const colors={o:ink,y:'#ffc76b',w:'#fff5d0',b:'#55b8d2',c:'#f78bad',p:'#ffcee2',r:'#dd688d',m:'#a18be4'};
const ships=['mochi','pip','bruno'];
const mod=(a,b)=>((a%b)+b)%b;
function rect(c,x,y,w,h,color){if(w<=0||h<=0)return;c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))}
function disk(c,x,y,rx,ry,color){if(rx<=0||ry<=0)return;const iy=Math.ceil(ry);for(let j=-iy;j<=iy;j++){if(Math.abs(j)>ry)continue;const dx=Math.floor(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry))));rect(c,x-dx,y+j,2*dx+1,1,color)}}
function box(c,x,y,w,h,color,edge=ink){rect(c,x,y,w,h,edge);rect(c,x+1,y+1,w-2,h-2,color)}
// Coalesce equal adjacent pixels once, retaining exact sprite geometry and palette.
const spriteRuns=Object.fromEntries(Object.entries(maps).map(([name,s])=>{const width=Math.max(...s.map(r=>r.length)),runs=[];for(let j=0;j<s.length;j++)for(let i=0;i<s[j].length;){const k=s[j][i];let end=i+1;while(s[j][end]===k)end++;if(colors[k])runs.push([i-Math.floor(width/2),j-Math.floor(s.length/2),end-i,k]);i=end}return [name,runs]}));
function sprite(c,name,x,y,scale,angle,frame=0){c.save();c.translate(Math.round(x),Math.round(y));c.rotate(angle);for(const [i,j,n,k] of spriteRuns[name]){const v=name==='pip'&&k==='b'?'#ad96f0':name==='bruno'&&k==='b'?'#90d99e':colors[k];rect(c,i*scale,j*scale,n*scale,scale,v)}if(name==='weaver'){rect(c,-9*scale,-2*scale,2*scale,scale,frame%2?'#e4b7f5':'#7666c6');rect(c,8*scale,-2*scale,2*scale,scale,frame%2?'#e4b7f5':'#7666c6')}c.restore()}
function newShip(c,q,h,t=0){premiumShip(c,q,h,t)}
function newEnemy(c,e,h){premiumEnemy(c,e,h)}
function miniboss(c,b){const x=b.x,y=b.y,r=b.r,d=BOSSES[b.kind],w=WORLDS[d.world],col=d.world===0?(b.kind===0?'#e7ab62':'#6dc8de'):w.palette[3];disk(c,x,y,r+3,r+3,ink);disk(c,x,y,r,r,col);disk(c,x-5,y-7,r*.65,r*.58,'#fff1cd');for(let i=0;i<6;i++){const a=b.t+i*Math.PI/3;disk(c,x+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7),7,7,ink);disk(c,x+Math.cos(a)*(r+7),y+Math.sin(a)*(r+7),5,5,col)}for(const s of [-1,1]){disk(c,x+s*10,y-4,6,8,ink);disk(c,x+s*10-1,y-6,3,4,'#fff4d0')}box(c,x-10,y+9,20,7,'#b45277');rect(c,x-7,y+10,14,2,'#fff2cd');if(d.world>0)motif(c,w.theme,x,y-r+8,worldPalette(w),d.id,b.t)}
function legendary(c,b){premiumBoss(c,b)}
function groundArt(c,e){const x=e.x,y=e.y;disk(c,x,y+4,15,8,'#252440');box(c,x-12,y-8,24,16,e.type==='bunker'?'#9ba6c8':'#5cbcb1');box(c,x-5,y-12,10,10,e.type==='relay'?'#d8b2ff':'#efd491');rect(c,x-2,y-14,4,8,'#fef4d4');rect(c,x-12,y+11,24*e.hp/e.max,2,'#a5e8d1')}
function drawPilot(c,q,h,t){if(!q)return;if(q.hp<=0){const p=q.p;disk(c,p.x,p.y,11,11,'#30244f');disk(c,p.x,p.y,9,9,'#80638d');rect(c,p.x-6,p.y-2,12,4,'#ffe9a7');rect(c,p.x-2,p.y-6,4,12,'#ffe9a7');box(c,p.x-13,p.y+15,26,4,'#46345e');rect(c,p.x-12,p.y+16,24*q.rescue/2,2,'#8de6ca');return}const p=q.p;if(p.inv<=0||Math.floor(t*14)%2===0)newShip(c,q,h,t);if(q.shield>0){for(let i=0;i<12;i++){const a=i*Math.PI/6+t;rect(c,p.x+Math.cos(a)*22,p.y+Math.sin(a)*22,2,2,'#9de9ef')}}if(q.boost>0)rect(c,p.x-2,p.y+16,4,6,'#fff5b4')}
function cloud(c,x,y,s,p){const a=p.far,b=p.lit,d=p.sky[4];rect(c,x+4*s,y+8*s,43*s,7*s,a);rect(c,x,y+5*s,50*s,7*s,b);rect(c,x+7*s,y+1*s,15*s,8*s,b);rect(c,x+19*s,y-4*s,17*s,13*s,b);rect(c,x+33*s,y+2*s,11*s,7*s,b);rect(c,x+21*s,y-3*s,10*s,3*s,d);rect(c,x+7*s,y+3*s,9*s,2*s,d);rect(c,x+4*s,y+11*s,38*s,2*s,a)}
function tower(c,x,y,w,h,p,flag){box(c,x,y,w,h,p.mid,p.dark);rect(c,x+3,y+4,3,h-6,p.lit);rect(c,x+w-5,y+5,3,h-8,p.dark);for(let j=10;j<h-8;j+=15){rect(c,x+w/2-3,y+j,6,8,p.dark);rect(c,x+w/2-2,y+j+1,2,5,p.sky[4])}for(let j=0;j<12;j++){const a=Math.floor((j+1)*w/24);rect(c,x+w/2-a,y-12+j,a*2,1,j<4?p.rim:p.dark)}if(flag){rect(c,x+w/2,y-22,1,10,p.dark);rect(c,x+w/2+1,y-22,9,5,p.rim)}}
function lollipop(c,x,y,p,i){rect(c,x-3,y-28,6,29,p.dark);rect(c,x-1,y-28,2,29,p.sky[4]);disk(c,x,y-31,13,13,ink);disk(c,x,y-31,11,11,i%2?p.rim:'#b784e0');disk(c,x-3,y-34,6,6,p.sky[4]);disk(c,x-2,y-33,4,4,p.mid);disk(c,x+1,y-30,4,4,p.rim);rect(c,x-8,y-38,4,2,'#fff4d1')}
function sky(c,p,t,phase){for(let y=0;y<H;y+=3){const v=y/(H-1)*(p.sky.length-1),i=Math.min(3,Math.floor(v)),f=v-i;const a=parseInt(p.sky[i].slice(1),16),b=parseInt(p.sky[i+1].slice(1),16);const mix=(shift)=>Math.round(((a>>shift)&255)*(1-f)+((b>>shift)&255)*f);rect(c,0,y,W,3,'rgb('+mix(16)+','+mix(8)+','+mix(0)+')')}disk(c,phase===2?365:348,65,33,33,p.sky[3]);disk(c,phase===2?365:348,65,28,28,p.sky[4]);for(let i=0;i<34;i++){let x=mod(i*83-t*3,W),y=24+mod(i*47,124);rect(c,x,y,i%5===0?2:1,1,i%3?p.sky[3]:p.sky[4])}}
function horizontal(c,p,t,phase){sky(c,p,t,phase);for(let i=-1;i<7;i++)cloud(c,i*94-mod(t*6,94),47+mod(i*21,48),1,p);
for(let i=-1;i<6;i++){let x=i*120-mod(t*12,120);disk(c,x+44,247,83,77+(mod(i,3)*10),p.far);disk(c,x+50,248,78,59+mod(i,3)*10,p.mid)}
for(let i=-1;i<5;i++){let x=i*155-mod(t*19,155);tower(c,x+16,169,22,82,p,false);tower(c,x+48,148,34,103,p,true);tower(c,x+89,179,20,72,p,false);rect(c,x+19,209,93,42,p.dark);for(let k=0;k<8;k++)rect(c,x+20+k*12,205,7,5,p.lit);rect(c,x+24,218,84,31,p.mid)}
for(let i=-1;i<10;i++){let x=i*58-mod(t*37,58);disk(c,x+17,267,39,24+mod(i,3)*3,p.dark);disk(c,x+17,268,36,19+mod(i,3)*3,p.land);rect(c,x-6,252-mod(i,3)*2,26,2,p.rim);if(phase===0)lollipop(c,x+18,263,p,i);else{box(c,x+11,239,14,24,p.mid,p.dark);rect(c,x+14,242,8,7,p.rim);rect(c,x+17,244,2,2,'#fff5cd')}}rect(c,0,265,W,5,p.dark)}
function vertical(c,p,t){rect(c,0,0,W,H,p.water);for(let x=0;x<W;x+=16)rect(c,x,0,4,H,x%32?p.sky[2]:p.sky[1]);for(let i=0;i<36;i++){let x=mod(i*73,360)+60,y=mod(i*47+t*28,H+20)-10;rect(c,x,y,2,10,p.sky[3]);rect(c,x+2,y+5,1,4,p.sky[4])}
for(let i=-1;i<7;i++){const y=i*74+mod(t*23,74)-20;for(let side of [-1,1]){const x=side<0?8:472,offset=side<0?0:26;disk(c,x,y+offset,71,41,p.dark);disk(c,x,y+offset-3,63,36,p.land);disk(c,x+side*7,y+offset-7,53,24,p.mid);rect(c,x-22,y+offset-18,38,3,p.rim);tower(c,x-12,y+offset-10,23,27,p,i%2===0);for(let k=0;k<3;k++)disk(c,x+side*(20+k*9),y+offset+8+k*3,5,6,p.lit)}}
for(let i=-1;i<5;i++){let y=i*93+mod(t*43,93);cloud(c,76,y,1,p);cloud(c,350,y+42,1,p)}}
// Original themed silhouettes, deliberately different geometry for each world.
function worldPalette(w){const s=w.palette;return {sky:s,far:s[1],mid:s[2],lit:s[3],dark:s[0],land:s[2],rim:s[4],water:s[1]}}
function motif(c,theme,x,y,p,k,t){const a=p.dark,b=p.mid,l=p.lit,r=p.rim;switch(theme){
case'ocean':for(let j=0;j<5;j++){let xx=x+(j-2)*9,hh=18+((j*13+k*7)%23);rect(c,xx,y-hh,5,hh,a);rect(c,xx+1,y-hh,3,hh,b);disk(c,xx+2,y-hh,5,5,l)}disk(c,x+18,y-45,4,4,r);break;
case'sky':disk(c,x,y,32,11,a);disk(c,x,y-4,29,9,l);rect(c,x-3,y-36,6,30,a);for(let j=0;j<4;j++){let q=t*1.7+j*Math.PI/2;rect(c,x+Math.cos(q)*14-4,y-36+Math.sin(q)*14-3,9,6,r)}disk(c,x,y-36,4,4,b);break;
case'castle':tower(c,x-20,y-66,40,66,p,k%2===0);box(c,x-8,y-22,16,22,a);for(let j=0;j<3;j++){rect(c,x-18+j*16,y-43,3,10,r)}break;
case'neon':for(let j=0;j<3;j++){let h=34+(j*17+k*11)%48;box(c,x-28+j*19,y-h,18,h,a,b);for(let q=7;q<h-3;q+=8)rect(c,x-24+j*19,y-q,9,2,(q+j)%3?r:l)}rect(c,x-30,y-2,58,2,r);break;
case'space':disk(c,x,y-29,23,23,b);disk(c,x-6,y-35,12,11,l);for(let j=-27;j<=27;j+=3)rect(c,x+j,y-29+j*.27,3,3,r);disk(c,x+26,y-52,6,6,a);break;
case'garden':rect(c,x-5,y-35,10,35,a);disk(c,x,y-37,29,14,a);disk(c,x,y-40,25,11,l);for(let j=0;j<5;j++)disk(c,x-18+j*9,y-42+(j%2)*4,3,3,r);break;
case'circus':for(let j=0;j<32;j++){let dx=Math.floor(j*.95);rect(c,x-dx,y-58+j,dx*2,1,j%6<3?r:b)}box(c,x-28,y-27,56,27,b,a);for(let j=0;j<5;j++)rect(c,x-26+j*11,y-26,5,26,l);box(c,x-7,y-18,14,18,a);break;
case'factory':disk(c,x,y-27,25,25,a);for(let j=0;j<10;j++){let q=t*.8+j*Math.PI/5;rect(c,x+Math.cos(q)*23-4,y-27+Math.sin(q)*23-4,8,8,b)}disk(c,x,y-27,18,18,b);disk(c,x,y-27,8,8,a);rect(c,x-31,y-3,62,3,r);break;
case'prehistoric':for(let j=0;j<42;j++){let dx=Math.floor(j*.8);rect(c,x-dx,y-42+j,dx*2,1,j<10?l:b)}rect(c,x-5,y-42,10,14,r);for(let j=0;j<4;j++)disk(c,x+Math.sin(j+t)*9,y-47-j*6,4,3,l);break;
case'dream':box(c,x-25,y-41,50,41,a,b);for(let j=0;j<6;j++)box(c,x-23+j*8,y-36+(j%3)*3,7,32-(j%3)*3,j%2?l:r,a);disk(c,x+19,y-54,12,12,r);disk(c,x+24,y-58,10,10,p.sky[2]);break;
case'chaos':for(let j=0;j<4;j++){let q=30-j*6;for(let i=0;i<8;i++){let z=i*Math.PI/4+t*.6;rect(c,x+Math.cos(z)*q-3,y-31+Math.sin(z)*q-3,7,7,j%2?l:b)}}disk(c,x,y-31,7,7,r);break;
}}
function themedBackground(c,w,stage,t){const p=worldPalette(w),h=stage.axis==='h',theme=w.theme;sky(c,p,t,stage.sector);const shift=stage.sector*17;for(let i=0;i<24;i++){let x=mod(i*73-(h?t*8:0),W),y=mod(i*37+(h?0:t*12),H);if(theme==='ocean'){disk(c,x,y,3+i%3,3+i%3,p.far);rect(c,x-1,y-2,2,1,p.rim)}else if(theme==='neon'||theme==='space'||theme==='chaos'){rect(c,x,y,2+(i%3),1,p.rim);if(i%5===0)rect(c,x+1,y-2,1,5,p.lit)}else cloud(c,x,y%100+24,1,p)}
if(h){for(let i=-1;i<7;i++){const x=i*102-mod(t*12,102);disk(c,x+40,267,75,28+(i+shift+20)%4*14,p.far)}for(let i=-1;i<9;i++){let x=i*68-mod(t*28,68);motif(c,theme,x,259-((i+shift+20)%3)*8,p,i+shift,t)}rect(c,0,264,W,6,p.dark)}else{for(let i=-1;i<6;i++){const y=i*74+mod(t*23,74);for(const s of [-1,1]){const x=s<0?22:458;disk(c,x,y,49,32,p.far);motif(c,theme,x,y+18+(s>0?19:0),p,i+shift,t)}}for(let i=0;i<14;i++){const y=mod(i*39+t*32,H);rect(c,160+(i%5)*40,y,2,5,p.lit)}}
if(stage.sector===2){for(let i=0;i<12;i++){const x=mod(i*43-t*7,W);rect(c,x,24,2,14,p.lit);rect(c,x-2,37,6,3,p.rim)}}
}
function bell(c,x,y,color,t){y+=Math.round(Math.sin(t*8)*3);disk(c,x,y,7,7,ink);rect(c,x-4,y-5,8,9,({pink:'#ef79b1',gold:'#efad48',green:'#7ee28e',blue:'#66d9ef',white:'#ffffff',violet:'#b49af5'})[color]||'#efad48');rect(c,x-3,y-5,2,6,'#fff5c2');rect(c,x-6,y+2,12,2,'#ffe2a0');rect(c,x-1,y+4,2,2,'#fff1c8');if(Math.floor(t*5)%2===0){rect(c,x+8,y-6,1,5,'#fff5d0');rect(c,x+6,y-4,5,1,'#fff5d0')}}
function duke(c,b){const x=Math.round(b.x),y=Math.round(b.y),ang=b.t*.75,angry=b.hp<b.max*.48;for(let i=0;i<8;i++){const a=i*Math.PI/4+ang,xx=x+Math.round(Math.cos(a)*37),yy=y+Math.round(Math.sin(a)*31);disk(c,xx,yy,13,12,ink);disk(c,xx,yy,11,10,i%2?'#f0a6b0':'#edb75d');disk(c,xx-3,yy-3,4,3,'#fff0c1');rect(c,xx-4,yy+4,8,2,'#a34f82')}
disk(c,x,y,39,35,ink);disk(c,x,y,36,32,angry?'#a84470':'#b95d8a');disk(c,x,y-5,31,24,angry?'#e68184':'#eea1b4');disk(c,x-23,y-13,5,5,'#ffd7bc');
for(const s of [-1,1]){const xx=x+s*13;disk(c,xx,y-6,10,12,ink);disk(c,xx,y-7,8,10,'#fff2d6');disk(c,xx-3,y-5,4,6,angry?'#862e59':ink);rect(c,xx-4,y-8,2,2,'#fff');rect(c,xx-8,y-20+(angry?s*2:0),16,3,ink);disk(c,xx+s*9,y+7,5,3,'#e16e91')}
box(c,x-13,y+10,26,12,ink);rect(c,x-10,y+11,20,3,'#fff1d2');rect(c,x-7,y+18,14,2,'#ee7891');box(c,x-26,y-36,52,7,'#70558d');box(c,x-17,y-49,34,17,'#e8b456');for(let i=0;i<3;i++){rect(c,x-15+i*12,y-53,7,6,'#ffde87');rect(c,x-13+i*12,y-50,3,9,'#fff0ba')}box(c,x-5,y-42,10,7,'#73d7cf');}
function hud(c,g,phase){rect(c,0,0,W,20,'#17132f');rect(c,0,0,W,1,'#e5ad76');rect(c,0,19,W,1,'#dd9b73');for(const x of [112,194,249,354]){rect(c,x,3,1,14,'#5d426e');rect(c,x+1,3,1,14,'#ab7193')}c.font='bold 10px monospace';c.textAlign='left';c.fillStyle='#ffdc8a';c.fillText(String(g.score).padStart(7,'0'),8,13);c.fillStyle='#cfaeec';c.fillText('PTS',84,13);c.fillStyle='#fff4d0';c.fillText('VIDA',119,13);for(let i=0;i<g.hp;i++){const x=149+i*9;rect(c,x,6,3,2,'#ff9bb9');rect(c,x+4,6,3,2,'#ff9bb9');rect(c,x,8,7,3,'#e66c9b');rect(c,x+1,11,5,1,'#e66c9b');rect(c,x+3,12,1,1,'#ffcecf')}disk(c,205,10,5,5,'#996db9');disk(c,204,9,3,3,'#d9baf0');rect(c,207,4,3,2,'#ffcf76');c.fillStyle='#ffe2a1';c.fillText('×'+g.bombs,215,13);c.fillText('P'+g.level,256,13);for(let i=0;i<9;i++){box(c,277+i*8,6,7,8,i<g.energy?['#73d9cf','#eec66d','#f69cb4'][Math.floor(i/3)]:'#493b61','#725b8e');if(i<g.energy)rect(c,278+i*8,7,5,1,'#fff0c1')}c.textAlign='right';c.fillStyle='#fff1ca';c.fillText('M'+(PHASES[phase].world+1)+'/12 · '+(PHASES[phase].sector+1)+'/3',472,13)}

function festivalArt(c,g){const s=g.carnival;if(!s)return;const e=s.event;if(e){const spec=FESTIVAL_EVENTS[e.id],p=eventPosition(spec,e.age,g.axis==='h'),color=spec.color,x=p.x,y=p.y,phase=Math.floor(e.age*8);for(let i=0;i<16;i++){const a=i*Math.PI/8,xx=x+Math.cos(a)*15,yy=y+Math.sin(a)*15;rect(c,xx-2,yy-2,5,5,'#241c3d');rect(c,xx-1,yy-1,3,3,(phase+i)%4===0?'#fff0c1':color)}
const x2=x+(g.axis==='h'?28:0),y2=y+(g.axis==='v'?-27:0);
switch(spec.world){
case 0:for(let j=0;j<3;j++){disk(c,x2+j*9,y2+10,5,5,'#e58bb4');rect(c,x2+j*9-2,y2+8,4,2,'#fff0ce')}break;
case 1:for(let j=0;j<4;j++){disk(c,x2+j*6,y2-12+Math.sin(e.age*6+j)*4,4,4,'#589bb6');rect(c,x2+j*6-1,y2-14+Math.sin(e.age*6+j)*4,2,1,'#b5e7db')}break;
case 2:box(c,x2-13,y2-9,24,12,'#ba9fd1');rect(c,x2-8,y2-7,14,3,'#f0d7b6');rect(c,x2-16,y2-4,6,3,'#bfe4de');break;
case 3:for(let j=0;j<3;j++){rect(c,x2+j*7-4,y2-14,4,9,'#dcc4b5');disk(c,x2+j*7-2,y2-17,2,4,'#f8cb7c')}break;
case 4:box(c,x2-15,y2+4,30,9,'#4a608d');for(let j=0;j<4;j++)rect(c,x2-12+j*7,y2+6,4,3,'#adf0d3');break;
case 5:disk(c,x2,y2-10,9,7,'#8e78bc');for(let j=-10;j<=10;j+=3)rect(c,x2+j,y2-10+j*.25,3,1,'#f4cba2');break;
case 6:for(let j=0;j<6;j++){const a=j*Math.PI/3+e.age;disk(c,x2+Math.cos(a)*7,y2+Math.sin(a)*7,4,3,'#efa6bd')}disk(c,x2,y2,4,4,'#ffd77d');break;
case 7:for(let j=0;j<8;j++){const a=j*Math.PI/4+e.age;rect(c,x2+Math.cos(a)*11-2,y2+Math.sin(a)*11-2,4,4,'#f2c57d')}disk(c,x2,y2,3,3,'#9b75ba');break;
case 8:for(let j=0;j<8;j++){const a=j*Math.PI/4+e.age;rect(c,x2+Math.cos(a)*9-2,y2+Math.sin(a)*9-2,4,4,'#a69ac8')}disk(c,x2,y2,7,7,'#c79878');disk(c,x2,y2,3,3,'#342541');break;
case 9:for(let j=0;j<3;j++){disk(c,x2+j*8,y2+8,4,6,'#cfbca0');rect(c,x2+j*8-1,y2+5,2,1,'#fff2c4')}break;
case 10:for(let j=0;j<3;j++){box(c,x2+j*9-12,y2-6,9,13,'#9a82be');rect(c,x2+j*9-10,y2-4,5,2,'#e2cbad')}break;
case 11:for(let j=0;j<3;j++){disk(c,x2+j*9-8,y2+8,4,6,'#73cbd4');rect(c,x2+j*9-9,y2+4,2,4,'#d9b6ee')}break;
}
c.textAlign='center';c.font='bold 8px monospace';c.fillStyle='#fff0c1';c.fillText(spec.kind==='relay'?(e.hits?'2/2':'1/2'):'BONUS',x,y-20)}
if(g.boss&&g.boss.cool<.42&&g.boss.cool>0&&g.boss.t>1){const b=g.boss;for(let i=0;i<8;i++){const a=i*Math.PI/4;rect(c,b.x+Math.cos(a)*(b.r+5)-1,b.y+Math.sin(a)*(b.r+5)-1,3,3,'#ffe5ac')}}
if(s.curtain){const x=s.curtain.x,y=s.curtain.y;for(let j=0;j<12;j++){const a=j*Math.PI/6,rr=(2.4-s.curtain.life)*26;rect(c,x+Math.cos(a)*rr,y+Math.sin(a)*rr,2,2,j%2?'#ffb2c9':'#ffe6ad')}}
}
function carnivalHUD(c,g){const s=g.carnival;if(!s)return;if(s.chain>=2){box(c,5,223,105,14,'#241c3d');c.textAlign='left';c.font='bold 9px monospace';c.fillStyle='#ffe2a1';c.fillText('CAMPANAS ×'+s.chain,8,232);rect(c,8,234,96*Math.min(1,s.expires/7),1,'#8de6ca')}if(s.notice||s.curtain){box(c,48,253,384,15,'#241c3d');c.textAlign='center';c.font='9px monospace';c.fillStyle='#ffe2a1';c.fillText((s.notice||s.curtain).text,240,263)}}

export function render(c,g,t,menu=false){const phase=g?.phase||0,stage=PHASES[phase],w=WORLDS[stage.world],p=sets[stage.sector],h=stage.axis==='h',scroll=g?.time??t;c.imageSmoothingEnabled=false;if(stage.world===0){if(h)horizontal(c,p,scroll,stage.sector);else vertical(c,p,scroll)}else themedBackground(c,w,stage,scroll);premiumScenery(c,stage,scroll);
if(menu||!g){premiumShip(c,{ship:0,p:{x:66,y:127+Math.sin(t*2)*4}},true,t);premiumShip(c,{ship:1,p:{x:92,y:184}},true,t);premiumEnemy(c,{kind:'weaver',x:410,y:82,t},true);premiumEnemy(c,{kind:'tank',x:420,y:188,t},true);return}
festivalArt(c,g);
for(const i of g.items)premiumBell(c,i.x,i.y,i.color,i.t);
for(const e of g.ground)groundArt(c,e);for(const s of g.surfaceShots){disk(c,s.x,s.y,6,6,'#283655');disk(c,s.x,s.y,4,4,'#a5e8d1');rect(c,s.x-2,s.y-2,4,4,'#fff5ce')}for(const e of g.enemies)newEnemy(c,e,h);
if(g.boss){legendary(c,g.boss);box(c,130,24,220,8,'#492848');rect(c,132,26,216*Math.max(0,g.boss.hp/g.boss.max),4,g.boss.hp<g.boss.max*.48?'#ff785f':'#ffb0ca');c.fillStyle='#fff2cd';c.font='9px monospace';c.textAlign='center';c.fillText(BOSSES[g.boss.kind].name.toUpperCase()+(g.boss.hp<g.boss.max*.48?' · FURIA':''),240,43)}
for(const b of g.hostile){disk(c,b.x,b.y,4,4,ink);disk(c,b.x,b.y,3,3,'#ff7292');rect(c,b.x-1,b.y-1,2,2,'#fff2bd')}
for(const s of g.shots)premiumShot(c,s,h);
if(g.second&&g.hp>0&&g.second.hp>0&&(g.link>0||g.comboFlash>0)){const a=g.p,b=g.second.p;for(let i=0;i<15;i++){let k=i/14;rect(c,a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,2,2,g.comboFlash>0?'#fff5ce':'#8de6ca')}}drawPilot(c,g,h,g.time);drawPilot(c,g.second,h,g.time);
for(const f of g.fx)premiumFx(c,f);
hud(c,g,phase);carnivalHUD(c,g);if(g.mode!=='campaign'){box(c,365,22,110,15,'#30244f');c.textAlign='right';c.font='9px monospace';c.fillStyle='#a5e8d1';c.fillText(g.mode==='bossrush'?'JEFES '+(g.rushIndex+1)+'/18':g.mode==='survival'?'OLEADA '+g.round:g.mode==='arcade'?'ARCADE':'ENTRENAMIENTO',471,32)}if(g.encounter){box(c,85,48,310,16,'#30244f');c.textAlign='center';c.font='bold 10px monospace';c.fillStyle='#ffdc91';c.fillText(g.encounter.text,240,59)}if(g.joke){box(c,110,239,260,17,'#30244f');c.textAlign='center';c.font='9px monospace';c.fillStyle='#a5e8d1';c.fillText(g.joke.text,240,250)}if(g.second){box(c,5,22,112,13,'#30244f');c.textAlign='left';c.font='9px monospace';c.fillStyle=g.second.spec.color;c.fillText('P2 '+g.second.spec.name+' V'+g.second.hp+' B'+g.second.bombs,8,32);box(c,5,36,112,23,'#30244f');c.fillStyle='#ffdc91';c.fillText('P1 '+g.points+' / P2 '+g.second.points,8,45);c.fillStyle='#8de6ca';c.fillText(g.hp<=0||g.second.hp<=0?'ACÉRCATE + ENLACE':g.linkCool>0?'RECARGA '+Math.ceil(g.linkCool):'ENLACE '+Math.floor(g.link*100)+'%',8,55)}
if(g.banner>0){const x=86,y=110;rect(c,x-4,y-4,316,52,'#dca27f');box(c,x,y,308,44,'#30244f');rect(c,x+3,y+3,302,1,'#996fa8');c.textAlign='center';c.fillStyle='#ffdc91';c.font='bold 14px monospace';c.fillText(PHASES[phase].name,240,129);c.font='10px monospace';c.fillStyle='#a5e8d1';c.fillText(stage.boss!==null?'JEFE: '+BOSSES[stage.boss].name:h?'COMBATE HORIZONTAL':'COMBATE VERTICAL',240,145)}
}

export function previewShip(c,ship,t){const q={ship,spec:SHIPS[ship],p:{x:40,y:25+Math.sin(t*3)*3}};rect(c,0,0,80,54,'#221b3a');for(let i=0;i<8;i++)rect(c,mod(i*13-t*13,80),5+i*6,2,1,'#a5e8d1');newShip(c,q,true,t)}

export function previewGallery(c,type,id,t){rect(c,0,0,120,100,'#30244f');if(type==='ship')newShip(c,{ship:id,spec:SHIPS[id],p:{x:60,y:50}},true,t);if(type==='enemy')newEnemy(c,{kind:id,x:60,y:50,t,hp:ENEMIES[id][0]},true);if(type==='boss'){const b=BOSSES[id];legendary(c,{kind:id,x:60,y:52,r:b.r,hp:b.hp,max:b.hp,t,rage:false,flash:0})}}
