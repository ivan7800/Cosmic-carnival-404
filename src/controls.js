// Physical sources are independent: releasing one binding cannot cancel another.
const EDGE_ACTIONS=new Set(['bomb','power']);
export class ControlLatch{
 constructor(){this.sources=new Map();this.pending=new Set();this.padSuppressed=new Set()}
 press(source,action){if(!action||this.sources.get(source)===action)return;const already=[...this.sources.values()].includes(action);this.sources.set(source,action);if(!already)this.pending.add(action)}
 release(source){this.sources.delete(source)}
 clear(prefix=null){if(prefix===null)this.sources.clear();else for(const k of this.sources.keys())if(k.startsWith(prefix))this.sources.delete(k);this.pending.clear()}
 snapshot(){const out={};for(const action of this.sources.values())if(!EDGE_ACTIONS.has(action))out[action]=true;for(const action of this.pending)out[action]=true;return out}
 consume(){this.pending.clear()}
 // Require release before a held controller edge can fire after pause/start/focus loss.
 suppressPadEdges(){for(const action of EDGE_ACTIONS){this.padSuppressed.add(action);this.pending.delete(action);this.sources.delete('pad:'+action)}}
 syncPad(pad){const a=pad?.axes||[],b=pad?.buttons||[],pressed=i=>!!b[i]?.pressed;const states={left:a[0]<-.25||pressed(14),right:a[0]>.25||pressed(15),up:a[1]<-.25||pressed(12),down:a[1]>.25||pressed(13),fire:pressed(0),bomb:pressed(1),power:pressed(2),surface:pressed(3),link:pressed(4)};for(const [action,value] of Object.entries(states)){if(!value){this.padSuppressed.delete(action);this.release('pad:'+action)}else if(!this.padSuppressed.has(action))this.press('pad:'+action,action)}return pressed(9)}
}
export class PadSlots{
 constructor(){this.ids=[null,null]}
 assign(raw){const pads=Array.from(raw||[]).filter(Boolean);for(let i=0;i<2;i++)if(this.ids[i]!==null&&!pads.some(p=>p.index===this.ids[i]))this.ids[i]=null;for(const p of pads)if(!this.ids.includes(p.index)){const slot=this.ids.indexOf(null);if(slot>=0)this.ids[slot]=p.index}return this.ids.map(id=>id===null?null:pads.find(p=>p.index===id)||null)}
}
