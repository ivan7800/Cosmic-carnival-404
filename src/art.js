import {W,H,PHASES} from './engine.js';
const palettes=[['#312346','#69446b','#b46d94','#ffc09c','#ffe6ab'],['#182b4b','#365c82','#5ba8b5','#a2e3cc','#f6e8aa'],['#211b45','#58467d','#9c649d','#ef8eae','#ffdca0']];
const sprites={ship:[
'.......oo.......','......oyyo......','.....oywwyo.....','..o..obbbbo..o..','.ocoobbbbbbooco.','occcoowwwwooccco','occcobbbbbboccco','.ocobbbbbbbooco.','..oobyyyybboo...','...oyyyyyyyo....','....oo..oo......'],scout:['.....oooo.....','...oorr rroo...'.replace(' ', 'r'),'..orryyyyrroo.','.orrywyywyrr o'.replace(' ',''),'orryyyyyyyy rro'.replace(' ',''),'orrrrddrrrrro.','.oorrrrrrroo..','...oo..oo.....'],weaver:['...oo....oo...','..ommo..ommo..','.ommmmoommmmo.','ommmmbbbmmmmo.','..obwwwwbo....','..obwbbwbo....','...obbbbo.....','....oooo......'],tank:['....oooooo....','...oyyyyyyo...','..oywyyyywyo..','.oyyyyyyyyyyo.','oyyobbbbobyyyo','oyyobwwbobyyyo','oyyobbbbobyyyo','.oyyyyyyyyyyo.','..oorrrroo....','...oo..oo.....']};
const colors={o:'#292039',y:'#ffca67',w:'#fff4cd',b:'#67c6d6',c:'#f28da5',r:'#ed778e',d:'#8e486e',m:'#a69aee'};
function sprite(ctx,name,x,y,scale=2,angle=0,variant=0){let s=sprites[name];ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(angle);for(let j=0;j<s.length;j++)for(let i=0;i<s[j].length;i++){let c=s[j][i];if(colors[c]){ctx.fillStyle=name==='ship'&&c==='b'?['#67c6d6','#b5a2ff','#93d99a'][variant]:colors[c];ctx.fillRect((i-8)*scale,(j-s.length/2)*scale,scale,scale)}}ctx.restore()}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)}
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(Math.round(x),Math.round(y),rx,ry,0,0,Math.PI*2);c.fill()}
function cloud(c,x,y,s,p){rect(c,x,y+7*s,46*s,10*s,p[1]);rect(c,x+3*s,y+3*s,38*s,11*s,p[2]);rect(c,x+10*s,y,13*s,8*s,p[3]);rect(c,x+23*s,y+2*s,11*s,7*s,p[3]);rect(c,x+6*s,y+7*s,31*s,3*s,p[4]);}
function candy(c,x,y,p,i){rect(c,x-2,y-14,4,36,p[1]);rect(c,x-1,y-14,2,34,p[4]);ellipse(c,x,y-19,13,13,p[0]);ellipse(c,x,y-19,11,11,i%2?p[3]:p[2]);ellipse(c,x-3,y-22,5,5,p[4]);ellipse(c,x+2,y-17,5,5,p[1]);ellipse(c,x+1,y-18,3,3,p[3]);}
export function render(c,g,t,menu=false){let phase=g?.phase||0,p=palettes[phase],h=phase!==1,scroll=(g?.time||t)*15;c.imageSmoothingEnabled=false;
 for(let y=0;y<H;y+=5)rect(c,0,y,W,5,p[Math.min(2,Math.floor(y/95))]);
 for(let i=0;i<35;i++){let x=(i*83+W-(h?scroll*.25:0)%W)%W,y=(i*47+(h?0:scroll*.25))%H;rect(c,x,y,i%4===0?2:1,1,p[3]);}
 if(h){for(let i=-1;i<7;i++){let x=i*93-scroll*.45%93;cloud(c,x,45+(i*19+100)%40,1,p);ellipse(c,x+45,245,65,57+((i+2)%3)*12,p[1]);ellipse(c,x+48,242,58,43+((i+2)%3)*10,p[2]);rect(c,x+10,245,50,25,p[1]);}for(let i=-1;i<9;i++){let x=i*65-scroll%65;candy(c,x,250,p,i);rect(c,x-12,260,32,10,p[0]);}}
 else{for(let i=-1;i<6;i++){let y=i*65+scroll%65;cloud(c,13+(i%2)*18,y,1,p);cloud(c,390-(i%2)*24,y+22,1,p);rect(c,0,y,10,39,p[3]);rect(c,470,y+16,10,39,p[3]);}for(let j=0;j<7;j++){let y=(j*49+scroll*1.6)%H;rect(c,220+(j%3)*16,y,2,12,p[3]);}}
 if(menu||!g){sprite(c,'ship',91,131,3,Math.PI/2);sprite(c,'weaver',389,92,3);sprite(c,'tank',390,195,3);return;}
 for(const i of g.items){let y=i.y+Math.sin(i.t*8)*3;rect(c,i.x-5,y-6,10,9,'#3b284c');rect(c,i.x-4,y-5,8,7,i.color==='pink'?'#ff8bab':'#ffce65');rect(c,i.x-2,y-7,4,3,'#fff2b0');rect(c,i.x-6,y+1,12,2,'#fff2b0');rect(c,i.x-1,y+3,2,2,'#ffb35a');}
 for(const e of g.enemies)sprite(c,e.kind,e.x,e.y,e.kind==='tank'?2:1.6,h?-Math.PI/2:Math.PI);
 if(g.boss){const b=g.boss,x=b.x,y=b.y;ellipse(c,x,y,42,38,'#2d2043');ellipse(c,x,y,38,34,'#bd628d');ellipse(c,x,y-4,33,27,'#f3a5b5');for(let i=0;i<8;i++){let a=i*Math.PI/4+b.t*.5;ellipse(c,x+Math.cos(a)*39,y+Math.sin(a)*31,8,8,'#ffd77e');ellipse(c,x+Math.cos(a)*39-2,y+Math.sin(a)*31-2,3,3,'#fff3c3')}rect(c,x-24,y-37,48,8,'#6d447d');rect(c,x-17,y-49,34,14,'#ffd77e');rect(c,x-13,y-48,5,10,'#fff4cd');for(let s of [-1,1]){ellipse(c,x+s*14,y-7,9,10,'#fff2cf');ellipse(c,x+s*14-3,y-6,4,6,'#392c50');}rect(c,x-13,y+13,26,8,'#653856');rect(c,x-10,y+13,20,3,'#fff3cd');rect(c,130,24,220,7,'#302341');rect(c,132,26,216*Math.max(0,b.hp/b.max),3,'#ff90b1');}
 for(const b of g.hostile){rect(c,b.x-3,b.y-3,6,6,'#783659');rect(c,b.x-2,b.y-2,4,4,'#ff7799');rect(c,b.x-1,b.y-1,2,2,'#fff5b4')}
 for(const s of g.shots){rect(c,s.x-(h?5:1),s.y-(h?1:5),h?10:3,h?3:10,'#ffdf7b');rect(c,s.x,s.y,2,2,'#fff')}
 if(g.p.inv<=0||Math.floor(g.time*14)%2===0){let q=g.p;rect(c,q.x-(h?18:2),q.y+(h?-2:12),h?8:4,h?4:8,'#ffbe72');sprite(c,'ship',q.x,q.y,2,h?Math.PI/2:0,g.ship)}
 for(const f of g.fx)rect(c,f.x,f.y,2,2,f.color);
 rect(c,0,0,W,20,'#211b37');c.fillStyle='#fff4cd';c.font='bold 10px monospace';c.textAlign='left';c.fillText('PTS '+String(g.score).padStart(6,'0'),8,13);c.fillText('VIDA '+g.hp+'  B '+g.bombs,120,13);c.fillText('MEJORA '+g.level+' ['+g.energy+'/3]',264,13);c.textAlign='right';c.fillText((phase+1)+'/3',472,13);
 if(g.banner>0){rect(c,86,111,308,45,'#241d3f');c.textAlign='center';c.fillStyle='#ffd78c';c.font='bold 14px monospace';c.fillText(PHASES[phase].name,240,130);c.font='10px monospace';c.fillText(h?'COMBATE HORIZONTAL':'COMBATE VERTICAL',240,145)}
}
