// Csuporka Figma build: SCREEN prelude for feature pages (session 5).
// Assemble with docs/design/assemble-screen.sh <PAGE_ID> <body.js> > run.js
// The assembler prepends `const PAGE_ID=...;` and `const LEDGER={...};` (from figma-build-state.json).
// Components live on the DS page; they are resolved by id, so the DS page is never switched to.

const PG=await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(PG);
const V={}; for(const v of await figma.variables.getLocalVariablesAsync()) V[v.name]=v;
const TS={}; for(const s of await figma.getLocalTextStylesAsync()) TS[s.name]=s;
const ES={}; for(const s of await figma.getLocalEffectStylesAsync()) ES[s.name]=s;
for(const [f,s] of [['Fredoka','SemiBold'],['Nunito','SemiBold'],['Nunito','Bold'],['Nunito','ExtraBold'],['Caveat','Bold']]) await figma.loadFontAsync({family:f,style:s});
const COLL=await figma.variables.getVariableCollectionByIdAsync(LEDGER.collections.Color);
// CM: components by DS name, resolved from the ledger
const CM={}; const _ids={...LEDGER.components,...LEDGER.decor,...LEDGER.illustrations};
for(const [k,id] of Object.entries(LEDGER.icons)) _ids['Icon/'+k]=id;
for(const [k,id] of Object.entries(LEDGER.categoryIcons)) _ids['Icon/Category/'+k]=id;
await Promise.all(Object.entries(_ids).map(async([k,id])=>{CM[k]=await figma.getNodeByIdAsync(id);}));
const VI={}; for(const v of Object.values(V)) VI[v.id]=v;
const RES={}; for(const [k,v] of Object.entries(V)){ if(v.resolvedType!=='COLOR') continue; let val=v.valuesByMode['3:1']??Object.values(v.valuesByMode)[0]; let g=0; while(val&&val.type==='VARIABLE_ALIAS'&&g++<5){const t=VI[val.id]; val=t?(t.valuesByMode['3:1']??Object.values(t.valuesByMode)[0]):null;} if(val) RES[k]=val; }
const paint=(n,o)=>{const c=RES[n]||{r:0,g:0,b:0}; const p=figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:c.r,g:c.g,b:c.b}},'color',V[n]); if(o!=null)p.opacity=o; return p;};
const bind=(n,k,v)=>{if(v==null)return; const x=typeof v==='string'?V[v]:V['space/'+v]; if(x) n.setBoundVariable(k,x); else n[k]=v;};
const pad=(n,t,r=t,b=t,l=r)=>{bind(n,'paddingTop',t);bind(n,'paddingRight',r);bind(n,'paddingBottom',b);bind(n,'paddingLeft',l);};
const RAD={hand:['radius/md','radius/lg','radius/md','radius/lg-alt'],field:['radius/sm','radius/md-alt','radius/sm','radius/md']};
const rad=(n,r)=>{const a=RAD[r]||[r,r,r,r]; ['topLeftRadius','topRightRadius','bottomRightRadius','bottomLeftRadius'].forEach((k,i)=>bind(n,k,a[i]));};
const AL=(dir,name,parent)=>{const f=figma.createAutoLayout(dir); f.fills=[]; if(name)f.name=name; if(parent)parent.appendChild(f); return f;};
const T=async(s,style,color,parent,name)=>{const t=figma.createText(); await t.setTextStyleIdAsync(TS[style].id); t.characters=s; t.fills=[paint(color)]; if(name)t.name=name; if(parent)parent.appendChild(t); return t;};
const tint=(node,color)=>{ for(const v of node.findAll(n=>n.type==='VECTOR'||n.type==='ELLIPSE'||n.type==='RECTANGLE')){ if(v.strokes.length) v.strokes=[paint(color)]; if(v.fills.length) v.fills=[paint(color)]; } };
const fillW=n=>{n.layoutSizingHorizontal='FILL';};
const wrapText=(t)=>{t.layoutSizingHorizontal='FILL'; t.textAutoResize='HEIGHT';};
const inst=(name,props,parent)=>{const c=CM[name]; const _vm=(x,props)=>{const want=props.split(',').map(t=>t.trim()); const have=x.name.split(',').map(t=>t.trim()); return want.every(w=>have.includes(w));}; const m=c.type==='COMPONENT_SET'?(props?(c.children.find(x=>x.name===props)||c.children.find(x=>_vm(x,props))):(c.defaultVariant||c.children[0])):c; if(!m) throw new Error('no variant '+name+' '+props); const i=m.createInstance(); if(parent)parent.appendChild(i); return i;};
const setP=(i,props)=>{const defs=i.componentProperties; const m={}; for(const [name,val] of Object.entries(props)){ const key=Object.keys(defs).find(k=>k===name||k.split('#')[0]===name); if(key) m[key]=val; else throw new Error('no prop '+name+' on '+i.name); } i.setProperties(m); return i;};
// nested instance driven by an INSTANCE_SWAP property of `i`
const swapTarget=(i,prop)=>{const key=Object.keys(i.componentProperties).find(k=>k.split('#')[0]===prop); return i.findOne(n=>n.type==='INSTANCE'&&n.componentPropertyReferences&&n.componentPropertyReferences.mainComponent===key);};
const firstVar=(n)=>{const v=n&&n.findOne(x=>(x.type==='VECTOR'||x.type==='ELLIPSE')&&x.strokes.length&&x.strokes[0].boundVariables&&x.strokes[0].boundVariables.color); return v?VI[v.strokes[0].boundVariables.color.id].name:null;};
// swap an icon through an INSTANCE_SWAP property and keep the color the variant gave it
const swapIcon=(i,prop,compName)=>{const before=firstVar(swapTarget(i,prop)); setP(i,{[prop]:CM[compName].id}); const after=swapTarget(i,prop); if(before&&after&&firstVar(after)!==before) tint(after,before); return after;};
const CATNAME={fozelek:'Főzelék',hus:'Hús',hal:'Hal',rizs:'Rizs',krumpli:'Krumpli',teszta:'Tészta'};

// ---------- screen scaffolding ----------
const SB_H=50, TOPBAR_H=52, NAV_H=88;
// phone(name, col, row, {nav:'Tervező'|'Bevásárlás'|'Profil'|null, statusBar:'Default'|'On-photo', paper:true, marginTop:<y or null>})
const phone=(name,col,row=0,o={})=>{
  const f=figma.createAutoLayout('VERTICAL'); f.name=name; f.primaryAxisSizingMode='FIXED'; f.counterAxisSizingMode='FIXED'; f.resize(393,852); f.itemSpacing=0; f.clipsContent=true;
  f.fills=[paint('color/bg/paper')]; f.cornerRadius=0;
  f.x=col*(393+80); f.y=row*(852+200);
  PG.appendChild(f);
  if(o.paper!==false){ const pb=inst('Paper Background',null,f); pb.layoutPositioning='ABSOLUTE'; pb.x=0; pb.y=0; pb.constraints={horizontal:'STRETCH',vertical:'STRETCH'}; }
  if(o.marginTop!==null){ const mt=o.marginTop??(SB_H+TOPBAR_H+22); const ml=inst('Margin Line',null,f); ml.layoutPositioning='ABSOLUTE'; ml.resize(1.5,852-mt); ml.x=64; ml.y=mt; ml.constraints={horizontal:'MIN',vertical:'STRETCH'}; }
  const sb=inst('Status Bar','Type='+(o.statusBar||'Default'),f); sb.name='Status Bar';
  const scr=AL('VERTICAL','Screen',f); scr.layoutSizingHorizontal='FILL'; scr.layoutSizingVertical='FILL'; scr.clipsContent=true;
  if(o.nav){ const n=inst('Bottom Nav','Active='+o.nav,f); n.name='Bottom Nav'; n.layoutSizingHorizontal='FILL'; }
  const hi=inst('Home Indicator','Type='+(o.statusBar==='On-photo'?'On-photo':'Default'),f); hi.layoutPositioning='ABSOLUTE'; hi.x=Math.round((393-134)/2); hi.y=839; hi.constraints={horizontal:'CENTER',vertical:'MAX'};
  return {f,scr};
};
const caption=async(f,id,title,note)=>{ const c=AL('VERTICAL',id+' caption',PG); c.x=f.x; c.y=f.y+852+20; c.resize(393,10); c.layoutSizingVertical='HUG'; c.itemSpacing=4; c.counterAxisSizingMode='FIXED';
  const a=await T(id+'  '+title,'Body/Strong Small','color/text/ink',c,'Title'); wrapText(a); const b=await T(note,'Body/Small','color/text/muted',c,'Note'); wrapText(b); return c; };
const topBar=(scr,type,o={})=>{ const t=inst('Top Bar','Type='+type,scr); t.name='Top Bar'; fillW(t); if(o.action){ setP(t,{'Show action':true}); } return t; };
const sheet=(scr)=>{ const s=AL('VERTICAL','Sheet',scr); fillW(s); bind(s,'paddingBottom',24); return s; };
const pageTitle=(parent,props,size='Hero')=>{ const t=inst('Page Title','Size='+size,parent); t.name='Page Title'; fillW(t); const p={...props}; if(p.Date===undefined) p['Show date']=false; setP(t,p); return t; };
const variety=(parent,cover,none=false)=>{ const w=AL('VERTICAL','Variety',parent); fillW(w); pad(w,16,20,0,'layout/content-inset'); const vb=inst('Variety Block',null,w); fillW(vb);
  for(const [k,nm] of Object.entries(CATNAME)){ const chip=vb.findOne(n=>n.type==='INSTANCE'&&n.name===nm); if(chip) chip.setProperties({State:none?'None':(cover[k]?'Covered':'Missing')}); } return w; };
// day rows (data shape from the HTML WEEK/PAST constants)
const dayRow=(rows,d,o={})=>{
  if(d.brk&&!o.nobrk){ const b=inst('Week Break',null,rows); fillW(b); setP(b,{Label:d.brk[0],Range:d.brk[1]}); }
  if(d.today){ const t=inst('Today Row','Type='+(d.empty?'Empty':'Filled'),rows); fillW(t); t.name='Today Row'; const p={Date:String(d.d)}; if(!d.empty) p.Recipe=d.r; setP(t,p); if(!d.empty) swapIcon(t,'Category icon','Icon/Category/'+d.c); return t; }
  let ty='Filled'; if(d.empty) ty=o.past?'Past Empty':(o.hi?'Empty New':'Empty'); else if(d.swiped) ty='Swiped'; else if(d.just) ty='Just Added'; else if(o.past) ty='Past'; else if(d.cont) ty='Continued';
  const r=inst('Day Row','Type='+ty,rows); r.name='Day Row '+d.s+' '+d.d; const p={Day:d.s,Date:String(d.d)}; if(!d.empty) p.Recipe=d.r; setP(r,p); if(!d.empty&&d.c) swapIcon(r,'Category icon','Icon/Category/'+d.c); return r;
};
const rowsBox=(parent)=>{ const r=AL('VERTICAL','Rows',parent); fillW(r); return r; };
const block=(parent,name,comp,props)=>{ const i=inst(comp,props?props.variant:null,parent); i.name=name; fillW(i); if(props&&props.p) setP(i,props.p); return i; };
const toast=(f,text,action)=>{ const t=inst('Toast',null,f); t.layoutPositioning='ABSOLUTE'; const p={Text:text}; if(action) p.Action=action; else p['Show action']=false; setP(t,p); t.x=16; t.y=852-100-t.height; t.constraints={horizontal:'STRETCH',vertical:'MAX'}; return t; };
const darkClone=(f,rowOffset=1)=>{ const c=f.clone(); c.name=f.name+' · Dark'; c.y=f.y+rowOffset*(852+200); c.setExplicitVariableModeForCollection(COLL,LEDGER.colorModes.Dark); return c; };
