// Csuporka Figma build: helper prelude.
// Paste this at the top of EVERY use_figma script on the Design System page.
// No state persists between use_figma calls, so each script must redefine these.
// For feature pages, replace the first line with the target page id (see figma-build-state.json)
// and keep CM pointing at DS components (load the DS page node by id, without switching to it:
//   const DSN = await figma.getNodeByIdAsync('0:1'); then DSN.findAllWithCriteria(...)).
// NOTE: findAllWithCriteria on a page you have not switched to may return nothing (pages load lazily).
// If so, instead resolve components with figma.getNodeByIdAsync(<id from figma-build-state.json>).

const DS=await figma.getNodeByIdAsync('0:1'); await figma.setCurrentPageAsync(DS);
const V={}; for(const v of await figma.variables.getLocalVariablesAsync()) V[v.name]=v;
const TS={}; for(const s of await figma.getLocalTextStylesAsync()) TS[s.name]=s;
const ES={}; for(const s of await figma.getLocalEffectStylesAsync()) ES[s.name]=s;
for(const [f,s] of [['Fredoka','SemiBold'],['Nunito','SemiBold'],['Nunito','Bold'],['Nunito','ExtraBold'],['Caveat','Bold']]) await figma.loadFontAsync({family:f,style:s});
// CM: top-level components and component sets by name ('Icon/cart', 'Button', 'Day Row', ...)
const CM={}; for(const n of DS.findAllWithCriteria({types:['COMPONENT','COMPONENT_SET']})) if(n.parent.type!=='COMPONENT_SET') CM[n.name]=n;
// resolved Light-mode color per variable name (session 4: a bound paint whose base color is black can keep rendering black
// in main components, so the base color is always the resolved value; the binding still drives Dark mode)
const VI={}; for(const v of Object.values(V)) VI[v.id]=v;
const RES={}; for(const [k,v] of Object.entries(V)){ if(v.resolvedType!=='COLOR') continue; let val=v.valuesByMode['3:1']??Object.values(v.valuesByMode)[0]; let g=0; while(val&&val.type==='VARIABLE_ALIAS'&&g++<5){const t=VI[val.id]; val=t?(t.valuesByMode['3:1']??Object.values(t.valuesByMode)[0]):null;} if(val) RES[k]=val; }
// paint bound to a color variable
const paint=(n,o)=>{const c=RES[n]||{r:0,g:0,b:0}; const p=figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:c.r,g:c.g,b:c.b}},'color',V[n]); if(o!=null)p.opacity=o; return p;};
// bind a numeric field: a string is a variable name, a number maps to space/<n> when that exists, otherwise it is set raw
const bind=(n,k,v)=>{if(v==null)return; const x=typeof v==='string'?V[v]:V['space/'+v]; if(x) n.setBoundVariable(k,x); else n[k]=v;};
const pad=(n,t,r=t,b=t,l=r)=>{bind(n,'paddingTop',t);bind(n,'paddingRight',r);bind(n,'paddingBottom',b);bind(n,'paddingLeft',l);};
// 'hand' = CSS 12/14/12/15, 'field' = CSS 10/13/11/12 (approximated 10/13/10/12)
const RAD={hand:['radius/md','radius/lg','radius/md','radius/lg-alt'],field:['radius/sm','radius/md-alt','radius/sm','radius/md']};
const rad=(n,r)=>{const a=RAD[r]||[r,r,r,r]; ['topLeftRadius','topRightRadius','bottomRightRadius','bottomLeftRadius'].forEach((k,i)=>bind(n,k,a[i]));};
const strk=(n,c,w='stroke/default')=>{n.strokes=[paint(c)]; n.strokeAlign='INSIDE'; bind(n,'strokeWeight',w);};
const AL=(dir,name,parent)=>{const f=figma.createAutoLayout(dir); f.fills=[]; if(name)f.name=name; if(parent)parent.appendChild(f); return f;};
const comp=(name,dir='HORIZONTAL')=>{const c=figma.createComponent(); c.name=name; c.layoutMode=dir; c.primaryAxisSizingMode='AUTO'; c.counterAxisSizingMode='AUTO'; c.fills=[]; return c;};
const T=async(s,style,color,parent,name)=>{const t=figma.createText(); await t.setTextStyleIdAsync(TS[style].id); t.characters=s; t.fills=[paint(color)]; if(name)t.name=name; if(parent)parent.appendChild(t); return t;};
const sec=n=>DS.children.find(x=>x.type==='SECTION'&&x.name===n);
// lay out all direct children of a Section left-to-right with wrapping, then size the section
const flow=(s,maxW=1700,g=48)=>{let x=64,y=96,rh=0; for(const n of s.children){ if(x>64&&x+n.width>maxW){x=64;y+=rh+g;rh=0;} n.x=x;n.y=y;x+=n.width+g;rh=Math.max(rh,n.height);} s.resizeWithoutConstraints(maxW+64,y+rh+80);};
// grid the variants of a component set (they stack at 0,0 after combineAsVariants)
const grid=(cs,cols,g=24)=>{const ch=[...cs.children]; const w=Math.max(...ch.map(c=>c.width)); let y=g,i=0; while(i<ch.length){const row=ch.slice(i,i+cols); const h=Math.max(...row.map(c=>c.height)); row.forEach((c,j)=>{c.x=g+j*(w+g);c.y=y;}); y+=h+g; i+=cols;} cs.resizeWithoutConstraints(g+Math.min(cols,ch.length)*(w+g),y);};
// recolor an icon instance (strokes and non-empty fills) to a color variable
const tint=(node,color)=>{ for(const v of node.findAll(n=>n.type==='VECTOR'||n.type==='ELLIPSE'||n.type==='RECTANGLE')){ if(v.strokes.length) v.strokes=[paint(color)]; if(v.fills.length) v.fills=[paint(color)]; } };
// icon instance; icons are 24px components with SCALE constraints, so resize() scales them
const icon=(name,size,color,parent,nm='Icon')=>{const i=CM[name].createInstance(); i.name=nm; i.resize(size,size); if(color) tint(i,color); if(parent) parent.appendChild(i); return i;};
const fillW=n=>{n.layoutSizingHorizontal='FILL';};
const wrapText=(t)=>{t.layoutSizingHorizontal='FILL'; t.textAutoResize='HEIGHT';};
// variant instance: vinst('Button','Variant=Primary, Size=Default',parent)
const vinst=(set,props,parent)=>{const c=CM[set].children.find(x=>x.name===props); const i=c.createInstance(); if(parent)parent.appendChild(i); return i;};
// set a component property on an instance by its NAME (keys carry a #id suffix)
const setP=(inst,props)=>{const defs=inst.componentProperties; const m={}; for(const [name,val] of Object.entries(props)){ const key=Object.keys(defs).find(k=>k===name||k.split('#')[0]===name); if(key) m[key]=val; } inst.setProperties(m); return inst;};
// SVG hex -> variable map used for icons and illustrations (light-mode hex)
const HEX={'3A2418':'color/text/ink','E8A33D':'color/accent/honey','B4451F':'color/text/rust','DCCAB2':'color/border/line-2','C9822A':'color/accent/pot-lid','F6C46A':'color/accent/honey-light','FCEFD6':'color/bg/honey','FFFFFF':'color/bg/surface','866A56':'color/text/faint'};
// --- added in session 3 ---
// fixed width on the main axis that matches the frame's direction, hug on the other axis
const fixedW=(c,w)=>{c.resize(w,Math.max(c.height,1)); if(c.layoutMode==='VERTICAL'){c.counterAxisSizingMode='FIXED';c.primaryAxisSizingMode='AUTO';} else {c.primaryAxisSizingMode='FIXED';c.counterAxisSizingMode='AUTO';}};
// bottom border only (stroke/line, color/border/line)
const bot=(n,c='color/border/line')=>{n.strokes=[paint(c)]; n.strokeAlign='INSIDE'; n.strokeTopWeight=0;n.strokeLeftWeight=0;n.strokeRightWeight=0; n.setBoundVariable('strokeBottomWeight',V['stroke/line']);};
// 64px margin column with right-aligned content (padding-right 11, as in the CSS .dm)
const marg=(parent,dir='HORIZONTAL')=>{const m=AL(dir,'Margin',parent); m.layoutSizingHorizontal='FIXED'; m.setBoundVariable('width',V['layout/margin-line']); m.paddingRight=11; if(dir==='HORIZONTAL') m.primaryAxisAlignItems='MAX'; else m.counterAxisAlignItems='MAX'; return m;};
// add a component property on a set or standalone component and link it to layers by exact name in every variant
// field: 'characters' | 'visible' | 'mainComponent'
const inInst=(x,root)=>{let p=x.parent; while(p&&p!==root){ if(p.type==='INSTANCE') return true; p=p.parent;} return false;};
const linkP=(owner,name,type,def,layer,opts)=>{const key=owner.addComponentProperty(name,type,def,opts); const field=type==='TEXT'?'characters':type==='BOOLEAN'?'visible':'mainComponent'; const vs=owner.type==='COMPONENT_SET'?owner.children:[owner]; let n=0; for(const v of vs){ for(const l of v.findAll(x=>x.name===layer&&!inInst(x,v)&&(type!=='TEXT'||x.type==='TEXT')&&(type!=='INSTANCE_SWAP'||x.type==='INSTANCE'))){ l.componentPropertyReferences={...(l.componentPropertyReferences||{}),[field]:key}; n++; } } if(!n) throw new Error('linkP: no layer '+layer+' for '+name); return key;};
const prefs=names=>names.map(n=>({type:'COMPONENT',key:CM[n].key}));
const CATS=['fozelek','hus','hal','rizs','krumpli','teszta'].map(k=>'Icon/Category/'+k);
