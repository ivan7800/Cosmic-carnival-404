import {SHIPS,ENEMIES,BOSSES,WORLDS} from './engine.js';
const PX_INK='#20152f',PX_GOLD='#ffca71',PX_WHITE='#fff1ce',PX_GLASS='#173f78';
const pxMix=(a,b,t)=>{const aa=parseInt(a.slice(1),16),bb=parseInt(b.slice(1),16);return '#'+[16,8,0].map(k=>Math.round(((aa>>k)&255)*(1-t)+((bb>>k)&255)*t).toString(16).padStart(2,'0')).join('')};
const pxRect=(c,x,y,w,h,col)=>{if(w<=0||h<=0)return;c.fillStyle=col;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h))};
// Raster surface: artwork drawn into a logical grid, then compressed into horizontal color runs.
class PixelTile{
 constructor(n=48){this.n=n;this.mid=n>>1;this.data=Array(n*n).fill(null)}
 put(x,y,color){x=Math.round(x)+this.mid;y=Math.round(y)+this.mid;if(x>=0&&y>=0&&x<this.n&&y<this.n)this.data[y*this.n+x]=color}
 rect(x,y,w,h,color){for(let j=Math.ceil(y);j<y+h;j++)for(let i=Math.ceil(x);i<x+w;i++)this.put(i,j,color)}
 oval(x,y,rx,ry,col){if(rx<=0||ry<=0)return;for(let j=Math.ceil(y-ry);j<=y+ry;j++)for(let i=Math.ceil(x-rx);i<=x+rx;i++)if(((i-x)/rx)**2+((j-y)/ry)**2<=1)this.put(i,j,col)}
 poly(points,col){let min=Math.ceil(Math.min(...points.map(p=>p[1]))),max=Math.floor(Math.max(...points.map(p=>p[1])));for(let y=min;y<=max;y++){let xs=[];for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)this.rect(Math.ceil(xs[i]),y,Math.max(1,Math.floor(xs[i+1])-Math.ceil(xs[i])+1),1,col)}}
 line(x,y,xx,yy,col,width=1){let steps=Math.max(1,Math.ceil(Math.hypot(xx-x,yy-y)));for(let i=0;i<=steps;i++){let t=i/steps;this.rect(Math.round(x+(xx-x)*t),Math.round(y+(yy-y)*t),width,width,col)}}
 hull(points,col){this.poly(points,PX_INK);const center=points.reduce((s,p)=>[s[0]+p[0]/points.length,s[1]+p[1]/points.length],[0,0]);const inner=points.map(p=>[center[0]+(p[0]-center[0])*.85,center[1]+(p[1]-center[1])*.85]);this.poly(inner,pxMix(col,PX_INK,.25));this.poly(inner.map(p=>[p[0],center[1]+(p[1]-center[1])*.8-1]),col);this.line(inner[0][0],inner[0][1],inner[1][0],inner[1][1],pxMix(col,PX_WHITE,.5))}
 jewel(x,y,rx,ry,col){this.oval(x,y,rx,ry,PX_INK);this.oval(x,y,rx-1,ry-1,pxMix(col,PX_INK,.35));this.oval(x-1,y-1,Math.max(1,rx-2),Math.max(1,ry-2),col);this.rect(x-Math.floor(rx/2),y-Math.floor(ry/2),Math.max(1,Math.floor(rx/2)),1,PX_WHITE)}
 eye(x,y,r=3,iris='#2c5a83'){this.oval(x,y,r,r+1,PX_INK);this.oval(x,y-1,r-1,r,PX_WHITE);this.oval(x,y,Math.max(1,r-1),Math.max(1,r-1),iris);this.put(x-1,y-1,'#ffffff')}
 face(x,y,spread=4,blink=false,angry=false){if(blink){this.line(x-spread-2,y,x-spread+2,y,PX_INK);this.line(x+spread-2,y,x+spread+2,y,PX_INK)}else{this.eye(x-spread,y,3);this.eye(x+spread,y,3)}this.rect(x-2,y+5,5,2,PX_INK);this.put(x,y+5,'#ffb2b1');this.rect(x-spread-3,y+3,2,1,'#fa9cad');this.rect(x+spread+2,y+3,2,1,'#fa9cad');if(angry){this.line(x-spread-3,y-4,x-spread+1,y-2,PX_INK);this.line(x+spread-1,y-2,x+spread+3,y-4,PX_INK)}}
 star(x,y,r,col=PX_GOLD){this.poly([[x,y-r],[x+2,y-2],[x+r,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r,y],[x-2,y-2]],col);this.put(x,y,PX_WHITE)}
 gear(x,y,r,col){for(let i=0;i<8;i++){const a=i*Math.PI/4;this.rect(x+Math.cos(a)*r-2,y+Math.sin(a)*r-2,4,4,PX_INK);this.rect(x+Math.cos(a)*r-1,y+Math.sin(a)*r-1,2,2,col)}this.jewel(x,y,r,r,col);this.oval(x,y,Math.max(2,r*.46),Math.max(2,r*.46),PX_INK);this.oval(x,y,Math.max(1,r*.28),Math.max(1,r*.28),PX_GOLD)}
 runs(){const r=[];for(let y=0;y<this.n;y++){for(let x=0;x<this.n;){const col=this.data[y*this.n+x];let end=x+1;while(end<this.n&&this.data[y*this.n+end]===col)end++;if(col)r.push([x-this.mid,y-this.mid,end-x,col]);x=end}}return r}
}
function scaledTile(tile,scale){if(scale===1)return tile.runs();const n=Math.max(2,Math.round(tile.n*scale/2)*2),out=new PixelTile(n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const col=tile.data[Math.min(tile.n-1,Math.floor(y*tile.n/n))*tile.n+Math.min(tile.n-1,Math.floor(x*tile.n/n))];if(col)out.data[y*n+x]=col}return out.runs()}
// Cache raster surfaces per immutable run array; retain the rectangle renderer as a fallback.
const rasterSurfaces=new WeakMap();
function spriteSurface(runs){if(rasterSurfaces.has(runs))return rasterSurfaces.get(runs);let result=null;
try{const left=Math.min(...runs.map(r=>r[0])),top=Math.min(...runs.map(r=>r[1])),right=Math.max(...runs.map(r=>r[0]+r[2])),bottom=Math.max(...runs.map(r=>r[1]+1)),w=right-left,h=bottom-top;
const image=typeof OffscreenCanvas==='function'?new OffscreenCanvas(w,h):typeof document!=='undefined'?document.createElement('canvas'):null;
if(image){image.width=w;image.height=h;const c=image.getContext('2d');if(c){for(const [x,y,n,col] of runs){c.fillStyle=col;c.fillRect(x-left,y-top,n,1)}result={image,left,top}}}}
catch{}rasterSurfaces.set(runs,result);return result}
function drawTile(c,runs,x,y,angle=0,scale=1){c.save();c.translate(Math.round(x),Math.round(y));c.rotate(angle);const raster=scale===1&&typeof c.drawImage==='function'?spriteSurface(runs):null;if(raster){c.imageSmoothingEnabled=false;c.drawImage(raster.image,raster.left,raster.top)}else for(const [a,b,n,col] of runs)pxRect(c,a*scale,b*scale,n*scale,scale,col);c.restore()}
const shipTiles=new Map(),foeTiles=new Map();
export const SHIP_VISUALS=['Conejo estelar','Delfín de lluvia','Pingüino carguero','Gata lunar','Cohete de feria','Dragón meteoro','Carrusel feérico','Tanuki orbital'];
function makeShip(id,frame){const p=new PixelTile(48),col=SHIPS[id].color,f=frame%4,hot='#52d9ff',dark=pxMix(col,PX_INK,.5),shine=pxMix(col,PX_WHITE,.5);
const thruster=(x,y,n=8)=>{p.rect(x-2,y-2,5,4,PX_INK);p.poly([[x-3,y],[x+3,y],[x+1,y+n+f],[x-1,y+n+f]],'#2675ca');p.poly([[x-2,y],[x+2,y],[x,y+n-1+f]],hot);p.rect(x-1,y,3,3,PX_WHITE)};
const cockpit=(x,y,rx=4,ry=7)=>{p.jewel(x,y,rx,ry,'#3299d7');p.rect(x-1,y-ry+3,2,3,'#c7ffff')};
const wing=(s,points,base=col)=>p.hull(points.map(([x,y])=>[x*s,y]),base);
switch(id){
case 0: // bunny ears, split swept wings, rose and cream plating
for(const s of [-1,1]){wing(s,[[3,-6],[8,-13],[18,8],[12,11],[5,7]],'#ef7ead');wing(s,[[3,-8],[4,-23],[7,-22],[9,-11]],'#fbe5da');p.line(s*5,-19,s*6,-12,'#dc79aa',2);thruster(s*8,11,7);p.star(s*13,5,3)}
p.hull([[0,-16],[7,-7],[6,9],[3,15],[-3,15],[-6,9],[-7,-7]],'#f598ba');cockpit(0,-5);p.star(0,7,3);break;
case 1: // streamlined dolphin, swept fins
for(const s of [-1,1]){wing(s,[[3,-3],[10,-5],[18,5],[15,9],[5,7]],'#49b6e3');wing(s,[[2,6],[9,15],[3,13]],'#9fe9fc')}
p.hull([[0,-21],[4,-13],[7,-2],[5,10],[0,15],[-5,10],[-7,-2],[-4,-13]],'#72cbea');p.rect(-2,-18,4,4,PX_WHITE);cockpit(0,-6,4,8);p.line(-3,6,3,6,'#e1f4ef',2);thruster(0,14,9);break;
case 2: // bulky penguin cargo with gold engines and cargo crates
for(const s of [-1,1]){p.jewel(s*12,2,7,12,'#b6904d');p.rect(s*12-4,-2,8,5,PX_GOLD);p.rect(s*12-3,-8,6,2,PX_WHITE);thruster(s*12,13,6)}
p.jewel(0,0,10,16,'#637ab5');p.oval(0,4,8,10,PX_WHITE);p.jewel(0,-8,7,7,'#28456e');p.eye(-3,-8,2);p.eye(3,-8,2);p.poly([[-3,-4],[3,-4],[0,1]],PX_GOLD);p.rect(-4,8,9,5,'#d3a557');p.line(-4,9,4,9,PX_WHITE);thruster(0,15,4);break;
case 3: // feline lunar interceptor
for(const s of [-1,1]){wing(s,[[4,-7],[8,-19],[14,-10],[20,12],[11,8],[5,12]],'#8b65cf');wing(s,[[5,-9],[8,-16],[11,-8]],'#f192c9');p.line(s*12,2,s*15,8,'#bd90ee',2);thruster(s*6,12,8)}
p.hull([[0,-16],[8,-4],[6,12],[0,16],[-6,12],[-8,-4]],'#a88ce7');cockpit(0,-4,5,7);p.star(0,8,4,PX_GOLD);break;
case 4: // clown rocket, spherical striped engine pods
for(const s of [-1,1]){p.jewel(s*13,3,7,9,'#69cfc8');p.rect(s*13-4,-1,8,3,'#f37788');p.star(s*13,5,3);thruster(s*13,12,6)}
p.jewel(0,2,10,12,'#f9d1c5');p.hull([[-6,-8],[0,-21],[6,-8]],'#e66b8c');p.jewel(0,-21,3,3,PX_GOLD);cockpit(0,-3,6,5);p.jewel(0,5,4,4,'#e44f74');thruster(0,13,6);break;
case 5: // dragon head and angular scales
for(const s of [-1,1]){wing(s,[[3,-8],[12,-16],[20,-10],[15,1],[19,12],[9,8],[5,13]],'#ec7953');wing(s,[[7,-5],[13,-11],[13,0],[17,8],[9,4]],'#ffbf61');p.line(s*9,-3,s*13,2,'#9f3c51',2);thruster(s*8,12,9)}
p.hull([[0,-20],[5,-12],[7,2],[5,13],[0,17],[-5,13],[-7,2],[-5,-12]],'#f17e54');cockpit(0,-5);p.rect(-4,6,9,2,PX_GOLD);p.star(0,10,3);break;
case 6: // fairy carousel, petal wings and golden canopy
for(const s of [-1,1]){wing(s,[[4,-5],[13,-16],[19,-13],[17,-3],[9,3]],'#f2a6d7');wing(s,[[5,1],[18,1],[18,7],[9,12]],'#b2e3dd');p.line(s*8,-4,s*14,-10,PX_WHITE);p.star(s*13,5,3);thruster(s*6,12,6)}
p.jewel(0,1,9,13,'#6ac9c6');p.hull([[-10,-9],[0,-20],[10,-9]],'#e9af72');p.rect(-8,-9,16,2,PX_GOLD);p.star(0,-19,3);cockpit(0,-3,5,5);p.jewel(0,7,4,4,'#ef8eb2');break;
case 7: // tanuki saucer with leaf, circular rim and lanterns
p.jewel(0,2,19,10,'#9477d1');p.jewel(0,-5,11,11,'#4596d0');p.jewel(0,-6,7,6,'#b27b51');p.jewel(-5,-11,3,3,'#b27b51');p.jewel(5,-11,3,3,'#b27b51');p.eye(-3,-6,2);p.eye(3,-6,2);p.rect(-1,-3,3,2,PX_INK);p.hull([[-2,-16],[8,-19],[5,-14]],'#86c87b');p.rect(-15,3,31,2,PX_GOLD);for(const s of [-1,1]){p.jewel(s*13,9,4,4,'#e6ae62');thruster(s*10,10,5)}thruster(0,12,7);break;
}
return p.runs()}
export function premiumShip(c,q,h,t=0){const id=q.ship,frame=Math.floor(t*12)%4,key=id+':'+frame;if(!shipTiles.has(key))shipTiles.set(key,makeShip(id,frame));drawTile(c,shipTiles.get(key),q.p.x,q.p.y,h?Math.PI/2:0)}
// One individually specified design per enemy. Forms share raster helpers, not a generic body.
const ENEMY_DESIGN={
 scout:['jet','beak',0],weaver:['butterfly','antennae',1],tank:['armor','treads',2],dart:['arrow','stripe',0],jelly:['jelly','spots',1],spider:['spider','fangs',2],kite:['kite','ribbon',0],drum:['drum','straps',1],bee:['bee','honey',2],shell:['shell','spiral',0],comet:['comet','tail',1],lantern:['lantern','tassel',2],squid:['squid','tentacles',0],crown:['crown','jewels',1],mirror:['mirror','frame',2],
 urchin:['urchin','spines',0],ray:['ray','spots',1],clam:['clam','pearl',2],seahorse:['seahorse','crest',0],gull:['gull','beak',1],balloon:['balloon','basket',2],propeller:['propeller','rivets',0],storm:['storm','lightning',1],bat:['bat','fangs',2],candle:['candle','wax',0],armor:['knight','visor',1],ghost:['ghost','wisp',2],taxi:['taxi','checker',0],signal:['signal','lights',1],pixel:['pixel','glitch',2],drone:['drone','antenna',0],satellite:['satellite','panels',1],rocket:['rocket','exhaust',2],meteor:['meteor','craters',0],ufo:['ufo','dome',1],snail:['snail','spiral',2],moth:['moth','eyespots',0],seed:['seed','leaf',1],frog:['frog','tongue',2],clown:['clown','nose',0],ball:['ball','stripe',1],hoop:['hoop','studs',2],acrobat:['acrobat','hat',0],spring:['spring','coil',1],robot:['robot','bolts',2],gear:['gear','cogs',0],train:['train','windows',1],ptero:['ptero','crest',2],egg:['egg','cracks',0],raptor:['raptor','teeth',1],lava:['lava','cracks',2],pillow:['pillow','seams',0],clock:['clock','hands',1],moon:['moon','craters',2],book:['book','pages',0],mask:['mask','tears',1],prism:['prism','facets',2],void:['void','eye',0],jester:['jester','bells',1],core:['core','rings',2]
};
export const PREMIUM_ENEMY_IDS=Object.keys(ENEMY_DESIGN);
function makeFoe(id,frame){const d=ENEMIES[id],r=d[7],p=new PixelTile(48),[shape,detail,variant]=ENEMY_DESIGN[id],col=d[9],light=pxMix(col,PX_WHITE,.55),shade=pxMix(col,PX_INK,.42),f=frame%4,flap=[0,3,1,-2][f],blink=frame===3&&variant===1;
const J=(x,y,a,b,k=col)=>p.jewel(x,y,a,b,k),R=(x,y,w,h,k=col)=>p.rect(x,y,w,h,k),P=(pts,k=col)=>p.hull(pts,k),F=(x=0,y=0,sp=4)=>p.face(x,y,sp,blink),G=(x,y,a)=>p.gear(x,y,a,col),L=(x,y,xx,yy,k=light,w=1)=>p.line(x,y,xx,yy,k,w);
const wings=(w,h)=>{for(const s of [-1,1])P([[s*3,-5],[s*w,-h+flap],[s*(w-2),5+flap],[s*4,7]],light)};
const legs=(n=3)=>{for(const s of [-1,1])for(let i=0;i<n;i++){let y=-3+i*5;L(s*5,y,s*(r+3),y-3+((i+f)%3),PX_INK,3);L(s*5,y,s*(r+2),y-3+((i+f)%3),col,1)}};
switch(shape){
case'jet': P([[0,-13],[8,-3],[12,8],[4,6],[0,11],[-4,6],[-12,8],[-8,-3]]);J(0,-2,4,6,'#58a9df');p.star(0,6,3);break;
case'butterfly':wings(14,11);for(const s of [-1,1]){J(s*9,-3,4,5,shade);J(s*9,-3,2,2,PX_GOLD)}J(0,0,5,10);F(0,-2,2);break;
case'armor':for(const s of [-1,1]){J(s*12,2,5,11,shade);for(let y=-6;y<=8;y+=4)R(s*12-3,y,6,2,light)}P([[-10,-11],[10,-11],[12,8],[7,13],[-7,13],[-12,8]]);J(0,-4,8,6);R(-3,-14,6,12,PX_INK);R(-1,-15,2,9,light);F(0,2);break;
case'arrow':P([[0,-14],[12,8],[4,4],[0,11],[-4,4],[-12,8]]);J(0,-2,3,5,light);L(-7,6,0,-8,PX_WHITE);break;
case'jelly':for(let i=-2;i<=2;i++){let x=i*4;L(x,2,x+Math.round(Math.sin(i+f)*3),13,shade,3);L(x,3,x+Math.round(Math.sin(i+f)*3),12,light,1)}J(0,-4,12,9);F(0,-4);break;
case'spider':legs(4);J(0,-4,8,8,shade);J(0,4,9,7);F(0,1);R(-5,7,2,4,PX_WHITE);R(4,7,2,4,PX_WHITE);break;
case'kite':P([[0,-14],[12,-1],[0,12],[-12,-1]]);L(-7,-1,7,-1,light,2);L(0,-11,0,9,shade,2);F(0,-2,3);L(0,10,flap,18,light,2);break;
case'drum':J(0,1,13,10);R(-11,-5,23,11,shade);for(let x=-10;x<=10;x+=5)L(x,-6,x+2,7,light,2);J(0,-7,12,5,light);F(0,-5,4);break;
case'bee':wings(15,9);J(0,2,8,12);for(let y=-2;y<9;y+=5)R(-6,y,13,2,shade);J(0,-6,7,5,PX_GOLD);F(0,-7,3);break;
case'shell':J(0,0,14,11);for(let i=0;i<16;i++){let a=i*.5,r0=i*.46;p.put(Math.cos(a)*r0,Math.sin(a)*r0,shade)}J(-5,5,5,4,light);F(-5,3,2);break;
case'comet':P([[-6,4],[-10,17],[0,13],[8,19],[5,3]],'#ffb460');J(0,-3,10,10);J(-3,-6,3,3,light);F(0,-2);break;
case'lantern':P([[-7,-11],[7,-11],[11,0],[7,10],[-7,10],[-11,0]]);for(let x=-6;x<=6;x+=4)R(x,-7,2,15,shade);R(-8,-12,16,2,PX_GOLD);R(-5,10,10,2,PX_GOLD);L(0,11,flap,17,PX_GOLD,2);F(0,-1);break;
case'squid':P([[0,-14],[10,-3],[7,6],[-7,6],[-10,-3]]);for(let i=-2;i<=2;i++)L(i*4,3,i*4+flap,15-Math.abs(i)*2,light,2);F(0,-3);break;
case'crown':P([[-13,-11],[-7,-4],[0,-14],[7,-4],[13,-11],[11,9],[-11,9]]);for(let i=-1;i<=1;i++)J(i*7,4,3,3,['#e67ba3','#73d8df','#efad75'][i+1]);F(0,-4,4);break;
case'mirror':P([[-10,-11],[10,-11],[14,0],[10,11],[-10,11],[-14,0]]);J(0,0,10,9,'#87b6d5');L(-6,6,6,-6,'#e9ffff',2);p.star(5,-5,3);F(0,0,3);break;
case'urchin':for(let i=0;i<12;i++){let a=i*Math.PI/6;P([[Math.cos(a)*6,Math.sin(a)*6],[Math.cos(a+.18)*15,Math.sin(a+.18)*15],[Math.cos(a+.42)*7,Math.sin(a+.42)*7]],shade)}J(0,0,9,9);F();break;
case'ray':P([[0,-10],[17,-3+flap],[13,7],[5,3],[0,11],[-5,3],[-13,7],[-17,-3+flap]]);for(const s of [-1,1]){J(s*9,0,3,2,light);p.put(s*12,2,PX_WHITE)}F(0,-2,3);L(0,7,flap,17,shade,2);break;
case'clam':J(0,-2,14,10);for(let i=-2;i<=2;i++)L(0,-8,i*5,3,shade,1);J(0,5,14,6,shade);J(0,3,8,4,light);J(0,1,4,4,PX_WHITE);break;
case'seahorse':J(-3,3,8,11);J(3,-8,8,6);P([[2,-13],[-3,-17],[-7,-5]]);R(7,-9,6,4,light);J(-2,12,5,5,shade);J(-2,12,2,2,PX_INK);p.eye(4,-9,3);break;
case'gull':for(const s of [-1,1])P([[s*3,-1],[s*16,-10+flap],[s*13,1],[s*7,6]],light);J(0,1,5,9);P([[-3,-6],[3,-6],[0,-14]],PX_GOLD);p.eye(0,-4,2);break;
case'balloon':J(0,-5,12,12);R(-2,-14,2,17,light);J(0,11,5,4,shade);L(-6,4,-4,10,PX_GOLD);L(6,4,4,10,PX_GOLD);F(0,-5);break;
case'propeller':J(0,1,8,11);for(let i=0;i<2;i++){let a=f*Math.PI/4+i*Math.PI;L(Math.cos(a)*-11,-9+Math.sin(a)*-4,Math.cos(a)*11,-9+Math.sin(a)*4,light,3)}J(0,-9,4,3,PX_GOLD);F(0,0);break;
case'storm':for(let i=-2;i<=2;i++)J(i*5,-3-(i%2)*2,7,8,shade);P([[-1,0],[7,0],[2,7],[8,7],[-4,17],[-1,8],[-7,8]],PX_GOLD);F(0,-5);break;
case'bat':for(const s of [-1,1])P([[s*3,-3],[s*15,-11+flap],[s*14,7],[s*9,2],[s*5,8]]);J(0,0,7,10);P([[-6,-5],[-5,-14],[-1,-6]],shade);P([[6,-5],[5,-14],[1,-6]],shade);F(0,-1);R(-3,5,2,3,PX_WHITE);R(2,5,2,3,PX_WHITE);break;
case'candle':P([[-7,-6],[7,-6],[7,12],[-7,12]],light);J(0,-10,5,7,'#ffb96a');J(0,-10,2,4,PX_WHITE);R(-5,-3,3,6,col);F(0,3,3);break;
case'knight':P([[-12,-10],[-6,-15],[6,-15],[12,-10],[13,8],[0,14],[-13,8]],shade);J(0,-5,9,7,light);R(-8,-5,17,4,PX_INK);for(let x=-6;x<7;x+=4)R(x,-4,2,1,'#ff9b80');R(-9,6,18,3,col);p.star(0,9,3,PX_GOLD);break;
case'ghost':J(0,-4,11,10,light);P([[-10,-3],[10,-3],[10,12],[5,7],[0,13],[-5,8],[-10,12]],light);F(0,-5);break;
case'taxi':P([[-13,-5],[-8,-11],[8,-11],[13,-5],[14,9],[-14,9]]);J(0,-5,8,4,'#438eaf');R(-11,2,23,3,PX_INK);for(let x=-10;x<12;x+=5)R(x,2,2,3,PX_WHITE);J(-9,9,4,4,shade);J(9,9,4,4,shade);break;
case'signal':P([[-7,-15],[7,-15],[8,14],[-8,14]],shade);for(let i=0;i<3;i++){J(0,-9+i*9,4,4,['#f56c83','#f0cd6d','#75d7a4'][i]);if(f%3===i)p.star(0,-9+i*9,3,PX_WHITE)}break;
case'pixel':P([[-10,-10],[10,-10],[10,10],[-10,10]],shade);for(let i=0;i<5;i++)R(-8+(i*7+f)%14,-8+i*3,5,2,i%2?light:col);F(0,0,3);break;
case'drone':for(const s of [-1,1]){L(s*5,0,s*13,0,shade,3);J(s*13,0,5,5,light)}J(0,0,8,8);L(0,-7,0,-14,light,2);J(0,-14,2,2,PX_GOLD);F();break;
case'satellite':for(const s of [-1,1]){P([[s*5,-5],[s*17,-7],[s*17,6],[s*5,5]],'#5384bc');for(let i=0;i<3;i++)L(s*(7+i*4),-5,s*(7+i*4),5,light)}J(0,0,7,10);J(0,-5,5,4,light);F(0,2,3);break;
case'rocket':P([[0,-17],[7,-5],[7,8],[12,13],[5,11],[-5,11],[-12,13],[-7,8],[-7,-5]]);J(0,-3,4,5,'#65cde0');P([[-4,10],[4,10],[0,19+flap]],'#ffb367');break;
case'meteor':P([[-10,-12],[6,-14],[14,-4],[10,12],[-4,15],[-14,5]],shade);for(let i=0;i<4;i++){let x=[-5,6,-8,4][i],y=[-7,-3,6,8][i];J(x,y,3+i%2,3,light)}p.eye(0,-1,4);break;
case'ufo':J(0,1,16,7);J(0,-6,9,8,'#65b9ce');J(0,-6,5,5,light);F(0,-5,3);for(let i=-2;i<=2;i++)R(i*5,4,3,2,(i+f)%2?PX_GOLD:shade);break;
case'snail':J(-3,0,12,12);for(let i=0;i<24;i++){let a=i*.47,rr=i*.36;p.put(-3+Math.cos(a)*rr,Math.sin(a)*rr,shade)}J(7,6,9,6,light);L(9,0,13,-8,col,2);L(4,0,5,-8,col,2);p.eye(13,-8,2);p.eye(5,-8,2);break;
case'moth':wings(16,12);for(const s of [-1,1]){J(s*10,-3,5,5,shade);J(s*10,-3,3,3,PX_GOLD);J(s*8,6,3,3,light)}J(0,1,5,11);F(0,-5,2);break;
case'seed':P([[0,-13],[9,-5],[6,9],[0,14],[-6,9],[-9,-5]]);P([[0,-8],[11,-15],[13,-7],[2,-3]],'#7fc38b');L(-2,-9,-2,10,shade);F(0,0,3);break;
case'frog':J(0,2,13,10);J(-8,-6,6,6);J(8,-6,6,6);p.eye(-8,-7,4);p.eye(8,-7,4);R(-7,5,15,3,PX_INK);R(-2,6,7,2,'#ef86b0');break;
case'clown':J(0,0,12,11,light);for(const s of [-1,1])J(s*11,-3,5,6,shade);P([[-8,-10],[0,-17],[8,-10]],col);F(0,-2);J(0,3,4,4,'#f26e88');break;
case'ball':J(0,0,12,12);for(let i=-8;i<=8;i++)R(i,-2+Math.round(Math.sin(i/6+f)*3),1,4,shade);p.star(-5,-5,3);F(0,1,3);break;
case'hoop':J(0,0,15,15);p.oval(0,0,10,10,PX_INK);p.oval(0,0,8,8,'#6c467c');for(let i=0;i<8;i++){let a=i*Math.PI/4+f*.12;J(Math.cos(a)*12,Math.sin(a)*12,2,2,PX_GOLD)}p.eye(0,0,5);break;
case'acrobat':P([[-6,-6],[0,-12],[6,-6],[9,8],[0,12],[-9,8]]);for(const s of [-1,1]){L(s*5,0,s*15,-7+flap,light,3);J(s*15,-7+flap,3,3,PX_GOLD)}J(0,-8,6,6,light);F(0,-8,3);break;
case'spring':for(let y=-9;y<=11;y+=4){L(-8,y,8,y+3,shade,3);L(-7,y,7,y+3,light)}J(0,-9,8,6);F(0,-9,3);J(0,13,8,3,shade);break;
case'robot':P([[-11,-10],[11,-10],[12,10],[-12,10]],shade);for(const s of [-1,1]){J(s*13,1,5,6);R(s*10-2,-7,3,3,PX_GOLD)}R(-8,-6,17,8,light);F(0,-4);R(-6,7,12,2,PX_GOLD);break;
case'gear':G(0,0,13);J(0,0,6,6,shade);F(0,-1,3);break;
case'train':P([[-14,-8],[9,-8],[15,-2],[15,10],[-14,10]],shade);R(-10,-5,21,6,col);for(let x=-9;x<10;x+=6)R(x,-4,4,4,'#c1e9e9');for(let x=-10;x<=10;x+=10)J(x,9,4,4,PX_INK);J(10,0,3,3,PX_GOLD);break;
case'ptero':for(const s of [-1,1])P([[s*3,-4],[s*15,-13+flap],[s*14,5],[s*7,1],[s*4,7]],col);J(0,0,6,9);P([[-3,-8],[0,-17],[5,-8]],light);p.eye(0,-5,3);break;
case'egg':J(0,0,10,15,light);L(-8,0,-3,-3,shade,2);L(-3,-3,0,1,shade,2);L(0,1,7,-2,shade,2);F(0,4,3);break;
case'raptor':J(-2,4,9,10);P([[0,-10],[12,-10],[15,-3],[7,3],[-1,1]]);p.eye(6,-6,3);R(5,-1,10,2,PX_INK);for(let i=0;i<4;i++)R(5+i*2,-1,1,2,PX_WHITE);P([[-5,6],[-15,12],[-11,1]],shade);break;
case'lava':P([[-11,10],[-8,-2],[-11,-9],[-2,-7],[0,-16],[5,-7],[11,-10],[12,10]]);for(let i=0;i<4;i++)L(-7+i*4,9,-4+i*3,-3,'#ffd174',2);F(0,0,4);break;
case'pillow':P([[-13,-9],[-8,-6],[8,-6],[13,-9],[11,9],[7,7],[-7,7],[-13,9]],light);for(let x=-8;x<=8;x+=4){p.put(x,-4,shade);p.put(x,5,shade)}F(0,0);break;
case'clock':J(0,0,14,14);J(0,0,11,11,light);for(let i=0;i<12;i++){let a=i*Math.PI/6;p.put(Math.cos(a)*9,Math.sin(a)*9,PX_INK)}L(0,0,0,-8,shade,2);L(0,0,Math.cos(f*Math.PI/2)*6,Math.sin(f*Math.PI/2)*6,PX_INK,2);F(0,3,3);break;
case'moon':J(-2,0,13,13,light);p.oval(6,-5,10,10,PX_INK);for(const [x,y] of [[-8,-4],[-6,7],[1,8]])J(x,y,3,3,shade);p.eye(-7,-1,3);p.star(7,7,3);break;
case'book':for(const s of [-1,1])P([[0,-8],[s*13,-11],[s*12,9],[0,12]],light);L(0,-8,0,12,shade,2);for(let y=-5;y<7;y+=4)for(const s of [-1,1])L(s*3,y,s*10,y-2,shade);F(0,-1,3);break;
case'mask':P([[-12,-10],[0,-7],[12,-10],[10,4],[0,14],[-10,4]],light);F(0,-3,5);L(5,3,7,10,'#63cfe7',2);p.star(-8,-7,3,PX_GOLD);break;
case'prism':P([[0,-16],[14,0],[0,16],[-14,0]],shade);p.poly([[0,-13],[0,0],[-11,0]],light);p.poly([[0,0],[11,0],[0,13]],col);p.poly([[0,-13],[11,0],[0,0]],'#b7e5df');p.star(0,0,4,PX_WHITE);break;
case'void':for(let i=0;i<8;i++){let a=i*Math.PI/4+f*.2;P([[Math.cos(a)*7,Math.sin(a)*7],[Math.cos(a+.15)*15,Math.sin(a+.15)*15],[Math.cos(a+.55)*8,Math.sin(a+.55)*8]],shade)}J(0,0,10,9);p.eye(0,0,6,'#b855aa');break;
case'jester':for(const s of [-1,1])P([[0,-5],[s*11,-15],[s*16,-5],[s*7,-7]],s===1?light:shade);for(const s of [-1,1])J(s*15,-5,3,3,PX_GOLD);J(0,0,9,11,light);F(0,-3);break;
case'core':for(let i=0;i<6;i++){let a=i*Math.PI/3+f*.15;J(Math.cos(a)*12,Math.sin(a)*12,5,5,i%2?light:shade)}J(0,0,11,11);p.star(0,0,7,PX_GOLD);p.eye(0,0,4,'#ad4f89');break;
}
// Each design has a dedicated silhouette and the decoration is baked into the tile.
// All remain within the original logical collision sizes; ornamental wings are visual only.
return scaledTile(p,Math.min(1,r/12))}
export function premiumEnemy(c,e,h){const id=e.kind,frame=Math.floor((e.t||0)*8)%4,key=id+':'+frame;if(!foeTiles.has(key))foeTiles.set(key,makeFoe(id,frame));drawTile(c,foeTiles.get(key),e.x,e.y,h?-Math.PI/2:Math.PI)}
// Background ornaments are authored per world; low contrast in the central play lane.
// Draw using pixel rectangles and stepped silhouettes rather than gradients at sprite edges.
const envR=(c,x,y,w,h,col)=>pxRect(c,x,y,w,h,col);
function envDisk(c,x,y,rx,ry,col){for(let j=-Math.floor(ry);j<=ry;j++){const q=Math.floor(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry))));envR(c,x-q,y+j,2*q+1,1,col)}}
function envPoly(c,points,col){let lo=Math.ceil(Math.min(...points.map(p=>p[1]))),hi=Math.floor(Math.max(...points.map(p=>p[1])));for(let y=lo;y<=hi;y++){let xs=[];for(let i=0;i<points.length;i++){let a=points[i],b=points[(i+1)%points.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)envR(c,Math.ceil(xs[i]),y,Math.max(1,Math.floor(xs[i+1])-Math.ceil(xs[i])+1),1,col)}}
const envMod=(a,b)=>((a%b)+b)%b;
export const WORLD_LANDMARKS=['Puentes de oblea','Ruinas de coral','Islas con cascadas','Rosetones y murallas','Trenes de neón','Planetas y estaciones','Flores gigantes','Carpas y norias','Cadenas y engranajes','Volcanes y fósiles','Bibliotecas de luna','Prismas imposibles'];
function landmark(c,world,x,y,t,sector,side=1){const p=WORLDS[world].palette,dark=pxMix(p[0],PX_INK,.25),base=p[2],lit=pxMix(p[3],p[2],.2),rim=pxMix(p[4],p[3],.3),R=(a,b,w,h,k=base)=>envR(c,x+a,y+b,w,h,k),D=(a,b,rx,ry,k=base)=>envDisk(c,x+a,y+b,rx,ry,k),P=(pts,k=base)=>envPoly(c,pts.map(([a,b])=>[x+a,y+b]),k);
switch(world){
case 0: // icing arches and wafer stonework
R(-30,-18,60,18,dark);for(let q=-27;q<29;q+=14){R(q,-16,11,4,lit);R(q+3,-10,8,4,base);R(q,-4,12,2,rim)}D(0,-23,18,12,lit);D(0,-24,12,8,dark);for(let i=0;i<8;i++){let a=i*Math.PI/4;R(Math.cos(a)*15-1,-23+Math.sin(a)*9,3,2,rim)}R(-24,-37,4,19,dark);D(-22,-40,9,9,base);D(-24,-42,5,5,lit);break;
case 1: // submerged arch with shells, coral and bubbles
for(let s of [-1,1]){R(s*19-6,-39,12,39,dark);R(s*19-3,-38,3,33,lit);D(s*19,-40,8,4,base)}D(0,-42,25,11,base);D(0,-39,17,7,dark);for(let i=0;i<7;i++){let a=-28+i*8,h=8+(i*13+sector*7)%21;R(a,-h,3,h,lit);D(a+1,-h,4,3,rim)}break;
case 2: // floating cliff and waterfall
D(0,-19,31,10,dark);P([[-28,-17],[25,-17],[14,7],[-5,18],[-18,4]],base);R(-25,-20,51,4,lit);for(let i=0;i<6;i++)R(-19+i*7,-12,2,8+i%3*3,dark);R(5,-18,8,32,lit);R(7,-16,2,27,rim);D(9,14,14,3,base);break;
case 3: // gothic masonry, stained glass
R(-29,-54,58,54,dark);for(let i=0;i<5;i++){R(-27+i*13,-58,7,9,base);R(-25+i*13,-43,3,40,base)}D(0,-35,16,16,base);D(0,-35,12,12,dark);for(let i=0;i<8;i++){let a=i*Math.PI/4;D(Math.cos(a)*7,-35+Math.sin(a)*7,3,3,lit)}D(0,-35,3,3,rim);for(let i=0;i<4;i++)R(-27,-9-i*9,54,1,base);break;
case 4: // elevated transit and neon store fronts
R(-34,-11,68,11,dark);R(-34,-15,68,3,lit);for(let i=-28;i<30;i+=14)R(i,-9,4,9,base);R(-25,-27,50,11,base);R(-23,-25,46,3,lit);for(let i=-21;i<23;i+=8)R(i,-22,5,4,dark);R(-29,-16,58,2,rim);break;
case 5: // orbital station
D(0,-26,24,24,base);D(-6,-31,17,16,lit);D(-11,-36,8,7,rim);for(let i=-33;i<=33;i+=3)R(i,-24+Math.round(i*.24),3,3,dark);for(let i=-31;i<=31;i+=3)R(i,-22+Math.round(i*.24),3,1,lit);D(25,-50,5,5,lit);break;
case 6: // leaves, layered petals, pollen
R(-2,-40,5,40,dark);P([[-2,-16],[-25,-25],[-19,-10],[0,-4]],base);P([[1,-10],[25,-21],[20,-7],[1,-1]],lit);for(let i=0;i<7;i++){let a=i*Math.PI*2/7;D(Math.cos(a)*14,-38+Math.sin(a)*11,10,8,base);D(Math.cos(a)*14-2,-40+Math.sin(a)*11,6,4,lit)}D(0,-38,9,9,dark);D(0,-40,7,6,rim);break;
case 7: // striped tent and ferris wheel
P([[-30,-20],[0,-56],[30,-20]],base);for(let i=-2;i<=2;i++)P([[0,-55],[i*12-3,-20],[i*12+3,-20]],lit);R(-28,-20,56,20,dark);for(let i=-24;i<=24;i+=12)R(i,-19,6,19,base);D(0,-10,9,9,lit);R(-2,-62,3,8,rim);break;
case 8: // machinery and conveyor
R(-32,-12,64,12,dark);for(let i=-26;i<=26;i+=13){D(i,-4,5,5,base);D(i,-4,2,2,lit)}for(const [a,b,rr] of [[-17,-27,15],[12,-39,19]]){D(a,b,rr,rr,base);D(a,b,rr-4,rr-4,dark);for(let i=0;i<8;i++){let q=i*Math.PI/4+t*.4;R(a+Math.cos(q)*rr-3,b+Math.sin(q)*rr-3,6,6,lit)}D(a,b,5,5,rim)}break;
case 9: // layered volcano, fossils in rock
P([[-35,0],[-15,-40],[-8,-58],[11,-58],[21,-25],[35,0]],dark);P([[-27,0],[-10,-39],[-5,-54],[6,-54],[15,-21],[27,0]],base);R(-5,-55,11,6,lit);for(let i=0;i<8;i++)R(-4+i,-51+i*5,4,4,rim);for(let i=0;i<4;i++)D(-23+i*10,-7,4,3,lit);break;
case 10: // floating books and crescent arch
R(-30,-33,60,33,dark);for(let i=0;i<8;i++){let h=17+(i*7+sector)%13;R(-27+i*7,-h,6,h,i%2?lit:base);R(-26+i*7,-h+3,4,2,rim)}D(0,-50,17,17,lit);D(8,-54,13,13,dark);R(-28,-2,56,2,base);break;
case 11: // fractured prism monument
P([[0,-62],[30,-24],[0,8],[-30,-24]],dark);P([[0,-57],[25,-24],[0,-22]],lit);P([[0,-57],[-25,-24],[0,-22]],base);P([[0,-22],[25,-24],[0,4]],base);P([[0,-22],[-25,-24],[0,4]],lit);D(0,-24,6,6,rim);break;
}}
export function premiumScenery(c,stage,t){const world=stage.world,sector=stage.sector,h=stage.axis==='h',p=WORLDS[world].palette,low=pxMix(p[1],p[0],.35);
// Distant silhouettes: separate movement speed, sector-specific arrangement.
for(let i=0;i<6;i++){let x=envMod(i*105-t*5+sector*31,630)-70,y=h?195+(i*13+sector*9)%28:envMod(i*61+t*8+sector*23,320)-20;
if(h){envDisk(c,x,y+34,48,29,low);envR(c,x-4,y-8,8,30,low);envR(c,x-12,y+5,24,24,low)}else{envR(c,i%2?432:22,y,26,17,low);envDisk(c,i%2?449:30,y+14,21,14,low)}}
if(h){for(let i=-1;i<6;i++){const x=i*108-envMod(t*22,108)+sector*9;landmark(c,world,x,263-((i+sector+10)%3)*3,t,sector)}envR(c,0,266,480,4,p[0]);for(let i=0;i<48;i++){let x=envMod(i*11-t*37,480);envR(c,x,265-(i%3),3,1,p[3])}}
else{for(let i=-1;i<5;i++){const y=i*91+envMod(t*27,91)+sector*9;landmark(c,world,12,y+35,t,sector,-1);landmark(c,world,468,y+60,t,sector,1)}}
}
const bellTiles=new Map();
function makeBell(color,frame){const p=new PixelTile(24),col=({pink:'#ec79b1',gold:'#e9ae4a',green:'#73d68b',blue:'#66c9ef',white:'#e4f2f4',violet:'#b49af5'})[color]||PX_GOLD;const w=[7,6,5,6][frame];p.jewel(0,-1,w,7,col);p.rect(-w,-1,w*2+1,5,col);p.rect(-w-1,3,w*2+3,2,PX_INK);p.rect(-w,3,w*2+1,1,PX_WHITE);p.jewel(0,5,3,2,PX_GOLD);p.jewel(0,-8,2,2,PX_GOLD);p.rect(-w+2,-4,2,5,pxMix(col,PX_WHITE,.65));if(color==='rainbow'){const stripe=['#ff8fa8','#ffca71','#93e1a2','#79d9ee','#ae9ce8'];for(let j=0;j<5;j++)p.rect(-w+1,-4+j,w*2-1,1,stripe[(j+frame)%5]);p.star(w+3,-5,3,PX_WHITE)}else if(frame===0)p.star(w+4,-5,3,PX_WHITE);return p.runs()}
export function premiumBell(c,x,y,color,t){const frame=Math.floor(t*9)%4,key=color+':'+frame;if(!bellTiles.has(key))bellTiles.set(key,makeBell(color,frame));drawTile(c,bellTiles.get(key),x,y+Math.sin(t*7)*2)}
export function premiumFx(c,f){const n=Math.max(1,Math.ceil(f.life*10)),x=f.x,y=f.y;envR(c,x-n,y-1,n*2+1,3,PX_INK);envR(c,x-1,y-n,3,n*2+1,PX_INK);envR(c,x-n+1,y,n*2-1,1,f.color);envR(c,x,y-n+1,1,n*2-1,f.color);envR(c,x,y,1,1,PX_WHITE);if(f.life>.24){envR(c,x+3,y-3,2,2,f.color);envR(c,x-4,y+2,2,1,PX_GOLD)}}
export function premiumShot(c,s,h){const x=s.x,y=s.y,col=s.color||PX_GOLD,wide=s.kind==='heavy'||s.kind==='combo',len=wide?14:10,w=wide?5:3;envR(c,x-(h?len/2:w/2),y-(h?w/2:len/2),h?len:w,h?w:len,PX_INK);envR(c,x-(h?len/2-2:1),y-(h?1:len/2-2),h?len-3:3,h?3:len-3,col);envR(c,x-(h?2:0),y-(h?0:2),h?5:1,h?1:5,PX_WHITE)}
// Boss detailing is attached to each original silhouette, with its own motif, not a new collision shape.
export const BOSS_EMBLEMS=['wafer','pearl','crown','anchor','wind','flame','bat','signal','rhythm','orbit','leaf','gem','star','gear','fossil','clock','moon','prism'];
export function premiumBossFinish(c,b){const x=b.x,y=b.y,r=b.r,id=b.kind,emblem=BOSS_EMBLEMS[id],p=new PixelTile(32),col=WORLDS[BOSSES[id].world].palette[3],rage=b.hp<b.max*.48,hot=rage?'#ff8b89':PX_GOLD;const glow=(a,z)=>p.jewel(a,z,3,3,hot);
switch(emblem){case'wafer':for(let i=-2;i<=2;i++){p.rect(i*4,-3,3,6,hot);p.rect(i*4,-3,3,1,PX_WHITE)}break;case'pearl':p.jewel(0,0,7,6,'#a4d5e5');break;case'crown':p.hull([[-9,-4],[-5,0],[0,-8],[5,0],[9,-4],[8,5],[-8,5]],hot);p.jewel(0,1,3,3,'#7cd6cb');break;case'anchor':p.rect(-1,-8,3,13,hot);p.line(-7,3,0,7,hot,2);p.line(0,7,7,3,hot,2);p.jewel(0,-7,3,3,hot);break;case'wind':for(let i=0;i<4;i++){let a=i*Math.PI/2+b.t*2;p.line(0,0,Math.cos(a)*8,Math.sin(a)*8,hot,3)}p.jewel(0,0,3,3,PX_WHITE);break;case'flame':p.hull([[0,-9],[6,0],[3,7],[-4,7],[-6,1]],hot);p.jewel(0,2,3,4,PX_WHITE);break;case'bat':p.hull([[0,-3],[9,-7],[7,5],[3,2],[0,7],[-3,2],[-7,5],[-9,-7]],hot);break;case'signal':for(let i=0;i<3;i++)p.jewel(-6+i*6,0,3,4,['#fa7895',PX_GOLD,'#8fe5ac'][i]);break;case'rhythm':p.rect(-6,-5,12,10,hot);for(let i=-4;i<5;i+=4)p.rect(i,-4,1,8,PX_INK);break;case'orbit':p.jewel(0,0,6,6,col);p.line(-11,3,11,-3,hot,2);break;case'leaf':p.hull([[-8,7],[-4,-7],[9,-9],[6,4]],'#95d994');p.line(-5,5,6,-6,PX_WHITE);break;case'gem':p.hull([[0,-9],[9,0],[0,9],[-9,0]],hot);p.star(0,0,4,PX_WHITE);break;case'star':p.star(0,0,9,hot);break;case'gear':p.gear(0,0,8,hot);break;case'fossil':for(let i=-2;i<=2;i++)p.jewel(i*4,0,3,4,PX_WHITE);break;case'clock':p.jewel(0,0,9,9,hot);p.line(0,0,0,-6,PX_INK,2);p.line(0,0,5,3,PX_INK,2);break;case'moon':p.jewel(0,0,8,8,hot);p.oval(4,-3,6,6,PX_INK);break;case'prism':p.hull([[0,-10],[10,0],[0,10],[-10,0]],col);p.eye(0,0,5,'#e78ac4');break}
const ay=id===5?20:id===7?30:id===14?19:Math.min(24,r*.62);
drawTile(c,p.runs(),x,y+ay,0,.8);
// Beaded trim along upper arc, two-phase color and separate four-frame glints.
for(let i=0;i<5;i++){const a=Math.PI+(i+1)*Math.PI/6,xx=x+Math.cos(a)*(r*.8),yy=y+Math.sin(a)*(r*.72);envR(c,xx,yy,2,2,hot);if((Math.floor(b.t*8)+i)%4===0)envR(c,xx,yy-1,1,1,PX_WHITE)}
}

// Large original boss raster designs. Each normal/rage state has four cached poses.
// The shared helpers only provide pixel shading, faces and metal details.
const bossTiles=new Map();
function makeBoss(id,frame,rage){
 const p=new PixelTile(112),r=BOSSES[id].r,world=BOSSES[id].world,raw=WORLDS[world].palette[3],base=rage?pxMix(raw,'#e4456b',.55):raw,
 hi=pxMix(base,PX_WHITE,.55),sh=pxMix(base,PX_INK,.55),metal='#d3a66d',cream='#ffe4b2',f=[0,2,4,2][frame];
 const J=(x,y,a,b,col=base)=>p.jewel(x,y,a,b,col),H=(pts,col=base)=>p.hull(pts,col),R=(x,y,w,h,col=base)=>p.rect(x,y,w,h,col),L=(x,y,xx,yy,col=hi,w=1)=>p.line(x,y,xx,yy,col,w),S=(x,y,rr,col=PX_GOLD)=>p.star(x,y,rr,col);
 const plate=(x,y,w,h,col=base)=>{H([[x,y],[x+w,y],[x+w+2,y+h-5],[x+w-5,y+h],[x+5,y+h],[x-2,y+h-5]],col);R(x+3,y+3,w-6,2,pxMix(col,PX_WHITE,.5));R(x+3,y+h-5,w-6,2,pxMix(col,PX_INK,.4));for(const a of [x+4,x+w-5]){J(a,y+6,2,2,metal);J(a,y+h-7,2,2,metal)}};
 const bigEye=(x,y,rr=8)=>{p.oval(x,y,rr+2,rr+4,PX_INK);p.oval(x,y-1,rr,rr+2,cream);p.oval(x-2,y+1,Math.max(3,rr*.55),rr*.7,rage?'#b82e5a':'#3677b7');p.oval(x-2,y+2,Math.max(2,rr*.3),rr*.42,PX_INK);R(x-4,y-4,3,3,'#ffffff');if(rage)L(x-rr,y-rr-3,x+rr,y-rr+2,PX_INK,3)};
 const face=(x,y,spread=11)=>{bigEye(x-spread,y,7);bigEye(x+spread,y,7);p.oval(x,y+15,12,rage?8:6,PX_INK);R(x-8,y+12,17,3,cream);p.oval(x+2,y+18,5,3,'#f77ca7');for(const s of [-1,1]){p.oval(x+s*(spread+7),y+9,4,2,'#d96991');if(rage)L(x+s*(spread-4),y-13,x+s*(spread+5),y-18,PX_INK,2)}};
 const jewel=(x,y,col=PX_GOLD)=>{J(x,y,5,5,metal);J(x,y,3,3,col)};
 const band=(x,y,w,col=metal)=>{R(x,y,w,5,PX_INK);R(x+1,y+1,w-2,3,col);R(x+2,y+1,w-4,1,cream)};
 const gear=(x,y,rr)=>{p.gear(x,y,rr,metal);for(let k=0;k<8;k++){let a=k*Math.PI/4+frame*.16;R(x+Math.cos(a)*rr-1,y+Math.sin(a)*rr-1,2,2,hi)}};
 switch(id){
 case 0: // Barón Barquillo — stacked wafer aviator, chocolate wings.
  for(const s of [-1,1]){H([[s*19,-10],[s*37,-19],[s*42,-5],[s*26,13]],'#9e5e55');for(let j=0;j<4;j++)L(s*(24+j*3),-10,s*(28+j*3),5,cream,2)}
  plate(-26,-23,52,47,'#dca56f');for(let y=-20;y<23;y+=10){R(-22,y,44,3,'#805052');R(-21,y+3,42,2,cream);for(let x=-20;x<23;x+=8)R(x,y+5,3,2,'#ab735b')}J(0,-6,20,19,'#ebbb7e');face(0,-10,10);H([[-23,-24],[-15,-39],[18,-35],[24,-22]],'#824d78');band(-26,-25,53);jewel(0,-29);break;
 case 1: // Reina Burbuja — luminous pearl queen, scalloped shell.
  for(let i=0;i<8;i++){let a=i*Math.PI/4+frame*.12;J(Math.cos(a)*34,Math.sin(a)*27,8,8,'#75c6db')}
  J(0,0,31,29,'#80cbdc');J(-7,-8,23,20,'#a4dfdf');J(0,-1,20,18,'#c7e9db');face(0,-8);H([[-23,-24],[-18,-38],[-9,-29],[0,-42],[9,-29],[18,-38],[23,-24]],metal);for(let i=-1;i<=1;i++)jewel(i*13,-30,i===0?'#ab91ed':'#81e3df');break;
 case 2: // Duque del Azúcar — frosting, confectionery crown, peppermint satellites.
  for(let i=0;i<8;i++){let a=i*Math.PI/4+frame*.09,x=Math.cos(a)*36,y=Math.sin(a)*31;J(x,y,10,9,i%2?'#e98ea7':'#dfa56a');for(let j=-4;j<=4;j+=4)L(x+j,y-4,x+j+4,y+4,cream,2)}
  J(0,3,33,29,'#c35d88');J(0,-5,30,24,'#ed9caa');for(let i=-3;i<=3;i++)J(i*9,-20+Math.abs(i)*2,7,5,cream);face(0,-7,12);H([[-24,-24],[-20,-43],[-10,-34],[0,-45],[10,-34],[20,-43],[24,-24]],metal);band(-25,-27,50);for(let i=-1;i<=1;i++)jewel(i*14,-33,'#77cbd2');break;
 case 3: // Almirante Pulpo — articulated sucker tentacles and officer's bicorne.
  for(let k=0;k<8;k++){let x=-28+k*8;for(let j=0;j<6;j++){let xx=x+Math.sin(k+j*.9+frame*.9)*(4+j*.7),y=8+j*6;J(xx,y,6,6,j%2?sh:base);J(xx-1,y+1,3,3,'#f0b5b1')}}
  J(0,-10,28,26,base);J(-9,-17,13,9,hi);face(0,-15,11);H([[-32,-24],[-21,-42],[0,-36],[21,-42],[32,-24],[19,-22],[-19,-22]],'#4e4c78');band(-25,-26,50);S(0,-32,7);break;
 case 4: // Capitana Vendaval — feathered gyrocopter and segmented brass vanes.
  for(let k=0;k<4;k++){let a=k*Math.PI/2+frame*.27;for(let j=0;j<6;j++){let rr=23+j*4,x=Math.cos(a)*rr,y=Math.sin(a)*rr;J(x,y,8,5,j%2?metal:hi);L(x-3,y,x+3,y,cream)}}
  J(0,0,24,25,base);J(0,-7,19,17,'#7db7d0');face(0,-8,10);H([[-17,-19],[0,-35],[17,-19]],metal);jewel(0,-24);band(-19,22,38);break;
 case 5: // Conde Candelabro — gilded Gothic branches and wax flames.
  for(let k=-1;k<=1;k++){let x=k*25,top=-30-Math.abs(k)*3;plate(x-7,top+7,14,44,'#e3b978');R(x-4,top+9,8,16,cream);R(x-4,top+23,3,8,cream);J(x,top,7,10+f/2,'#f18a5c');J(x,top-1,4,7,'#ffd77f');R(x-1,top-3,3,6,cream)}
  J(0,16,25,19,'#8e5c72');face(0,4,9);band(-34,29,68);for(const s of [-1,1])J(s*24,23,10,6,metal);break;
 case 6: // Rey Medianoche — vampire mantle, gold crown, bat collar.
  H([[-8,-17],[-38,-27],[-44,19],[-21,12],[0,38],[21,12],[44,19],[38,-27],[8,-17]],'#644b8d');for(const s of [-1,1]){H([[s*13,-10],[s*35,-20],[s*27,12],[s*13,5]],'#b5659d');L(s*15,-11,s*31,-15,hi,2)}
  J(0,-5,26,26,'#d3a6cd');J(0,-3,20,20,'#edd3d6');face(0,-12);R(-7,12,3,7,cream);R(5,12,3,7,cream);H([[-21,-27],[-18,-42],[-8,-34],[0,-44],[8,-34],[18,-42],[21,-27]],metal);jewel(0,-35,'#c774a5');break;
 case 7: // Alcalde Semáforo — city automaton, checker shoulder panels.
  for(const s of [-1,1]){plate(s*29-9,-8,18,24,'#799dbb');for(let k=0;k<4;k++)R(s*29-6+k*3,0,2,7,k%2?cream:PX_INK)}
  plate(-20,-38,40,76,'#52668e');band(-20,-33,40);for(let i=0;i<3;i++){let y=-22+i*23,col=['#f36c84','#f0c967','#6ed5a5'][i];J(0,y,14,12,sh);J(0,y,10,9,col);if(frame%3===i)J(-2,y-2,5,5,cream);else R(-5,y-4,7,2,hi)}band(-18,32,36);break;
 case 8: // Satélite Tambor — brass drum with radial strings and antenna cymbals.
  for(const s of [-1,1]){L(s*18,-19,s*34,-35,metal,4);J(s*35,-36+f,10,5,metal);J(s*32,-36+f,5,3,cream)}
  J(0,5,32,27,base);plate(-29,-14,58,37,'#bc7185');for(let k=-24;k<25;k+=8){L(k,-12,k+5,17,metal,3);L(k+5,17,k+9,-11,cream,1)}J(0,-15,30,13,metal);J(0,-16,26,10,cream);bigEye(-10,-17,6);bigEye(10,-17,6);band(-25,22,50);break;
 case 9: // Maestra Órbita — ringed planet, crescent helm, satellite jewels.
  for(let i=0;i<36;i++){let a=i*Math.PI/18;J(Math.cos(a)*42,Math.sin(a)*18,3,2,i%2?metal:hi)}
  J(0,0,29,29,'#8f88c7');J(-7,-8,20,19,'#b3bde5');for(let i=0;i<4;i++){let a=i*Math.PI/2+frame*.3;J(Math.cos(a)*40,Math.sin(a)*33,7,7,'#8bd6d3');S(Math.cos(a)*40,Math.sin(a)*33,3)}
  face(0,-9,10);J(0,-27,12,11,metal);p.oval(5,-30,9,8,sh);jewel(0,24,'#87d5cc');break;
 case 10: // Coloso Regadera — copper watering machine with floral spray.
  J(-29,-1,17,22,metal);p.oval(-29,-1,10,15,PX_INK);p.oval(-29,-1,7,11,sh);H([[18,-15],[42,-29],[48,-14],[24,3]],'#83baa0');J(43,-22,9,12,metal);for(let j=0;j<4;j++)J(45+f+j*2,-25+j*5,2,3,'#8cd4df');
  J(0,6,29,30,'#75bca0');J(-7,-2,21,21,hi);plate(-16,-32,32,14,metal);face(0,-7);for(let i=0;i<5;i++){let a=i*Math.PI*2/5;J(Math.cos(a)*7,25+Math.sin(a)*5,4,4,'#efb4c0')}jewel(0,25);break;
 case 11: // Arlequín Espejo — dual masks, opposing expressions, filigree.
  for(const s of [-1,1]){J(s*20,0,21,34,metal);J(s*20,0,17,30,s<0?'#a4c4e7':'#e9adc8');L(s*20-9,-19,s*20-12,9,cream,3);bigEye(s*20,-8,8);p.oval(s*20,15,8,s<0?5:3,PX_INK);S(s*20,-28,5);J(s*20,25,3,3,hi)}
  H([[-9,-12],[0,-22],[9,-12],[9,17],[0,25],[-9,17]],'#83609d');jewel(0,0,'#83d9e3');break;
 case 12: // Maestro Trapecio — circus strongman, ruff, trapeze and swinging gloves.
  plate(-35,-43,70,9,metal);for(const s of [-1,1]){L(s*22,-34,s*25,0,metal,3);J(s*31,-5+f*(s===1?1:-1),11,9,cream);J(s*29,-7+f,5,4,hi)}
  H([[-22,2],[0,-8],[22,2],[27,27],[0,37],[-27,27]],'#9258a0');for(let k=-2;k<=2;k++)J(k*9,8,6,4,cream);J(0,-13,22,24,'#e7b0b5');face(0,-18,10);H([[-19,-31],[0,-45],[19,-31]],'#b8658f');S(0,-36,5);band(-22,25,44);break;
 case 13: // General Cuerda — riveted wind-up toy, keyed mechanism and piston fists.
  for(const s of [-1,1]){plate(s*32-9,-11,18,27,'#91a7c7');J(s*33,11+f,11,10,cream);for(let j=0;j<3;j++)R(s*33-6+j*5,8,2,7,sh)}
  plate(-25,-28,50,59,'#7898bb');plate(-19,-41,38,18,'#a5668b');band(-25,-24,50);face(0,-10,10);for(let i=-1;i<=1;i++)jewel(i*13,25,'#98c9d4');gear(25,-29,9);break;
 case 14: // Reina Fósil — dinosaur skull, fossil plates, teeth and lava crown.
  H([[-30,20],[-38,-3],[-25,-18],[-13,-8],[1,-10],[17,-16],[29,7],[20,28]],'#b69b83');
  for(let k=0;k<6;k++){J(-26+k*10,3+Math.sin(k)*8,7,7,cream);J(-26+k*10,3+Math.sin(k)*8,3,3,sh)}
  H([[-12,-23],[5,-38],[30,-31],[42,-14],[35,0],[12,3],[-5,-6]],'#e4c4a0');bigEye(12,-23,8);R(13,-6,25,8,PX_INK);for(let k=0;k<6;k++)R(14+k*4,-5,3,4,cream);H([[-10,-22],[-8,-43],[1,-33],[7,-44],[15,-35],[18,-42],[24,-28]],metal);break;
 case 15: // Reloj Sonámbulo — ornate clock dial and pendulum.
  for(const s of [-1,1]){gear(s*29,-3,12);J(s*29,-3,4,4,'#78c4d2')}
  J(0,-3,33,33,metal);J(0,-3,27,27,'#ead2a2');for(let i=0;i<12;i++){let a=i*Math.PI/6;R(Math.cos(a)*22-1,-3+Math.sin(a)*22-1,3,3,sh)}let a=frame*Math.PI/8;L(0,-3,Math.sin(a)*21,-3-Math.cos(a)*21,PX_INK,2);L(0,-3,12,8,PX_INK,3);jewel(0,-3);bigEye(-10,6,5);bigEye(10,6,5);L(0,24,Math.sin(a)*9,40,metal,3);J(Math.sin(a)*9,40,8,6,metal);break;
 case 16: // Dama Luna — crescent, star coronet and layered celestial gown.
  H([[-12,8],[-34,28],[-13,36],[0,30],[13,36],[34,28],[12,8]],'#8263b2');for(const s of [-1,1]){L(s*8,12,s*26,29,metal,2);S(s*19,22,4)}
  J(0,-6,34,34,'#e4be84');p.oval(15,-14,27,27,PX_INK);p.oval(19,-17,23,23,'#30244f');J(-12,-5,17,22,'#f0d7b6');bigEye(-15,-10,7);p.oval(-10,7,7,5,PX_INK);R(-13,6,8,2,cream);for(let k=0;k<4;k++){let a=k*Math.PI/2+frame*.3;S(Math.cos(a)*39,Math.sin(a)*32,5,metal)}H([[-22,-32],[-17,-45],[-8,-36],[0,-44],[6,-30]],metal);break;
 case 17: // El Carnaval del Caos — angular crystalline eye, rotating prismatic shards.
  for(let k=0;k<10;k++){let a=k*Math.PI/5+frame*.18,x=Math.cos(a)*42,y=Math.sin(a)*38;H([[x,y-8],[x+10,y-2],[x+3,y+8],[x-9,y+3]],k%2?'#9c7bd4':'#63c3d2');L(x-4,y-2,x+4,y-5,cream,2)}
  H([[0,-43],[15,-20],[38,-15],[25,7],[33,28],[8,26],[0,42],[-8,26],[-33,28],[-25,7],[-38,-15],[-15,-20]],rage?'#d1588e':'#8c68ca');H([[0,-32],[28,0],[0,32],[-28,0]],'#65bdcc');p.poly([[0,-29],[25,0],[0,0]],'#e4b7ed');p.poly([[0,0],[-25,0],[0,29]],'#b17ecc');J(0,0,24,13,metal);p.oval(0,0,19,9,cream);p.oval(0,0,8,10,rage?'#d64c83':'#7776d6');p.oval(0,0,4,9,PX_INK);R(-4,-5,3,3,cream);break;
 }
 // Small animated finishing pixels are integrated in the cached frame, not collision code.
 for(let k=0;k<3;k++){let x=[-18,18,0][k],y=[-19,-12,21][k];if((frame+k)%4===0)S(x,y,3,cream)}
 return scaledTile(p,Math.min(1,r/35));
}
export function premiumBoss(c,b){const rage=b.rage||b.hp<b.max*.48,frame=Math.floor((b.t||0)*6)%4,key=b.kind+':'+frame+':'+Number(rage);if(!bossTiles.has(key))bossTiles.set(key,makeBoss(b.kind,frame,rage));drawTile(c,bossTiles.get(key),b.x,b.y);if(b.visualBreak){const y=b.y-b.r*.5;for(let k=0;k<b.visualBreak;k++){const x=b.x+(k?1:-1)*b.r*.38;pxRect(c,x-3,y+1,7,2,PX_INK);pxRect(c,x-1,y-2,2,7,'#d96f8c')}}if(b.flash>0){for(let i=0;i<8;i++){let a=i*Math.PI/4;pxRect(c,b.x+Math.cos(a)*(b.r+6)-1,b.y+Math.sin(a)*(b.r+6)-1,3,3,PX_GOLD)}}}
