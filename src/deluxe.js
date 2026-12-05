import {SHIPS,WORLDS,ENEMIES,BOSSES,BOSS_PROFILES} from './engine.js';
export const STORY=[["Mochi","¡El azúcar flota! Si recuperamos la campana real, el reino volverá a su sitio."],["Pip","El océano está hirviendo té. Almirante, ¡devuelve la tetera!"],["Luma","Los molinos han aprendido a volar. Nosotros también sabemos."],["Vesper","El conde ha perdido sus velas. Que no encuentre nuestros motores."],["Nori","¡El semáforo me ha puesto una multa por existir!"],["Fizz","Saturno ha organizado una fiesta sin invitarnos."],["Bruno","Esa regadera necesita urgentemente un manual de instrucciones."],["Kiki","No mires abajo. El suelo tiene miedo a las alturas."],["Pip","La fábrica produce juguetes que quieren fabricar humanos."],["Bruno","El volcán está hecho de cartón. El fuego, desgraciadamente, no."],["Vesper","Si el reloj se duerme, no habrá mañana."],["Mochi","Último baile. Que el carnaval vuelva a todos los mundos."]];
const FIRST_NAMES=["Explorador","Danzante","Blindado","Dardo","Medusa","Araña","Cometa de papel","Tambor","Abeja","Concha","Cometa","Farol","Calamar","Corona","Espejo"];
export const ACHIEVEMENTS=[
['first','Primer contacto','Destruye un enemigo',g=>g.stats.kills>=1],
['hunter','Cazador de confeti','Destruye 100 enemigos en una partida',g=>g.stats.kills>=100],
['surface','Especialista terrestre','Destruye 10 objetivos terrestres',g=>g.stats.ground>=10],
['bell','Coleccionista','Recoge 25 campanas',g=>g.stats.pickups>=25],
['secret','Cartógrafo imposible','Recoge una campana secreta',g=>g.stats.secrets>=1],
['boss','Rey destronado','Derrota a un jefe',g=>g.stats.bosses>=1],
['rush','Leyenda de los jefes','Completa Boss Rush',g=>g.mode==='bossrush'&&g.status==='won'],
['story','El carnaval salvado','Completa la historia desde cualquier mundo desbloqueado',g=>g.mode==='campaign'&&g.status==='won'],
['arcade','Una moneda','Completa Arcade desde el inicio',g=>g.mode==='arcade'&&g.status==='won'],
['rescue','Amistad estelar','Rescata a tu compañero',g=>g.rescueCount>=1],
['combo','Doble estrella','Lanza cinco ataques conjuntos',g=>g.stats.combos>=5],
['survivor','Sin descanso','Alcanza la oleada 20 de supervivencia',g=>g.mode==='survival'&&g.round>=20],
['score','Estrella de oro','Consigue 25.000 puntos',g=>g.score>=25000],
['hard','Piloto experto','Completa Arcade en Experto',g=>g.mode==='arcade'&&g.difficulty==='hard'&&g.status==='won']
];
export function earned(g){return !g||g.mode==='training'?[]:ACHIEVEMENTS.filter(a=>a[3](g)).map(a=>a[0])}
export function leaderboardKey(mode,difficulty,coop){return ['cosmic404','records',mode,difficulty,coop?'duo':'solo'].join('.')}
export function normalizeBoard(board){return (Array.isArray(board)?board:[]).filter(x=>x&&Number.isFinite(x.score)&&x.score>=0&&Number.isFinite(x.seconds)&&x.seconds>=0).map(x=>({...x})).sort((a,b)=>b.score-a.score||a.seconds-b.seconds).slice(0,5)}
export function updateBoard(board,entry){return normalizeBoard([...(Array.isArray(board)?board:[]),entry])}
export function galleryEntries(){
return [...SHIPS.map((s,id)=>({type:'ship',id,name:s.name,details:s.weapon+' · '+s.special+' · Vida '+s.hp+' · Velocidad '+s.speed})),
...Object.entries(ENEMIES).map(([id,e],i)=>({type:'enemy',id,name:FIRST_NAMES[i]||id[0].toUpperCase()+id.slice(1),details:'Resistencia '+e[0]+' · Velocidad '+e[1]+' · Ráfaga '+e[4]+' · '+e[8]+' puntos · Patrón '+(e[10]||'sine')})),
...BOSSES.map((b,id)=>({type:'boss',id,name:b.name,details:WORLDS[b.world].name+' · '+BOSS_PROFILES[id].title+' · '+b.hp+' PV · '+b.score+' puntos'}))]}
