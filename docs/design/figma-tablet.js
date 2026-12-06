// Csuporka Figma build: TABLET (820x1180) screens, session 9. Prefix with: const PAGE_ID='<page id>'; const SHOT=0.2; const SPEC=[...];
// SPEC items: {own:<light screen id>} single 600 pane | {own,kind:'two',a,b,bDropTop} two columns (370 + rest) | {own,cols:true} shop groups in 2 columns | {own,kind:'whole'} full-bleed (6.5, 7.5). Login 1.x was built with a one-off variant of adaptWhole (Login frame 440 wide, bottom 120, Error y = Buttons.y-70).
// Known follow-ups applied by hand after running: 3.1 sheet HUG (max 86%), dialogs FIXED 345 (now in overlay()).
const PG=await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(PG);
for(const [f,s] of [['Fredoka','SemiBold'],['Nunito','SemiBold'],['Nunito','Bold'],['Nunito','ExtraBold'],['Caveat','Bold']]) await figma.loadFontAsync({family:f,style:s});
const TS={}; for(const s of await figma.getLocalTextStylesAsync()) TS[s.name]=s;
const V={}; for(const v of await figma.variables.getLocalVariablesAsync()) V[v.name]=v;
const COLL=await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:3:63');
const W=820,H=1180,Y0=4224,YD=Y0+H+240,CAPY=Y0+H+20,COLW=920;
const g=id=>figma.getNodeByIdAsync(id);
const CM={rail:await g('54:554'),sb:await g('20:270'),hi:await g('20:273'),paper:await g('20:274'),margin:await g('20:276')};
const variantOf=(set,props)=>set.children.find(c=>props.every(p=>c.name.split(', ').includes(p)));
const paint=(n)=>figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0.9,g:0.85,b:0.8}},'color',V[n]);
const setName=(n)=>{ try{ return n.mainComponent&&(n.mainComponent.parent&&n.mainComponent.parent.type==='COMPONENT_SET'?n.mainComponent.parent.name:n.mainComponent.name);}catch(e){return null;} };
const setSize=(i,val)=>{ const k=Object.keys(i.componentProperties).find(k=>k.split('#')[0]==='Size'); if(k) i.setProperties({[k]:val}); };
const marksOf=(root)=>{ const marks=[]; const walk=(p)=>{ if(!('children'in p)||p.type==='INSTANCE') return; for(const c of p.children){ if(p.layoutMode==='VERTICAL'&&c.layoutPositioning!=='ABSOLUTE'&&c.layoutSizingHorizontal==='FIXED'&&c.type!=='TEXT'){ const inner=p.width-p.paddingLeft-p.paddingRight; if(Math.abs(c.width-inner)<0.6) marks.push([c,0]); else if(Math.abs(c.width-(inner-16))<0.6) marks.push([c,16]); } walk(c);} }; walk(root); return marks; };
const applyMarks=(marks)=>{ for(const [c,m] of marks){ if(c.removed) continue; if(m===0) c.layoutSizingHorizontal='FILL'; else { const p=c.parent; c.resize(p.width-p.paddingLeft-p.paddingRight-16,c.height); } } };
const marginRel=(src)=>{ const ml=src.children.find(n=>n.type==='INSTANCE'&&setName(n)==='Margin Line'); return ml?ml.y-50:null; };
const addMargin=(col,y)=>{ const ml=CM.margin.createInstance(); col.insertChild(0,ml); ml.name='Margin Line'; ml.layoutPositioning='ABSOLUTE'; ml.x=64; ml.y=y; ml.resize(1.5,H-y); ml.constraints={horizontal:'MIN',vertical:'STRETCH'}; };
const railOf=(src)=>{ const bn=src.children.find(n=>n.type==='INSTANCE'&&setName(n)==='Bottom Nav'); if(!bn) return null; const k=Object.keys(bn.componentProperties).find(k=>k.split('#')[0]==='Active'); return bn.componentProperties[k].value; };
const colOf=(own)=>Math.round(own.x/473);
const shell=(own,rail)=>{ const f=figma.createFrame(); f.name=own.name+' · Tablet'; f.layoutMode='HORIZONTAL'; f.primaryAxisSizingMode='FIXED'; f.counterAxisSizingMode='FIXED'; f.resize(W,H); f.itemSpacing=0; f.clipsContent=true; f.fills=[paint('color/bg/paper')]; PG.appendChild(f); f.x=colOf(own)*COLW; f.y=Y0;
  const pb=CM.paper.createInstance(); f.appendChild(pb); pb.name='Paper Background'; pb.layoutPositioning='ABSOLUTE'; pb.x=0; pb.y=0; pb.resize(W,H); pb.constraints={horizontal:'STRETCH',vertical:'STRETCH'};
  if(rail){ const r=variantOf(CM.rail,['Active='+rail]).createInstance(); f.appendChild(r); r.name='Nav Rail'; r.layoutSizingVertical='FILL'; }
  const main=figma.createFrame(); main.name='Main'; main.fills=[]; main.layoutMode='HORIZONTAL'; main.itemSpacing=0; f.appendChild(main); main.layoutSizingHorizontal='FILL'; main.layoutSizingVertical='FILL'; main.clipsContent=true;
  return {f,main}; };
const statusBar=(f,type='Default')=>{ const sb=variantOf(CM.sb,['Type='+type,'Size=Tablet']).createInstance(); f.appendChild(sb); sb.name='Status Bar'; sb.layoutPositioning='ABSOLUTE'; sb.x=0; sb.y=0; sb.resize(W,30); sb.constraints={horizontal:'STRETCH',vertical:'MIN'}; };
const homeInd=(f,type='Default')=>{ const hi=variantOf(CM.hi,['Type='+type,'Size=Tablet']).createInstance(); f.appendChild(hi); hi.name='Home Indicator'; hi.layoutPositioning='ABSOLUTE'; hi.x=(W-200)/2; hi.y=H-8-5; hi.constraints={horizontal:'CENTER',vertical:'MAX'}; };
// put a cloned phone "Screen" into a column; hook(c) may restructure before the width marks are applied
const fillCol=(col,src,top,{dropTop,hook}={})=>{ const s=src.children.find(n=>n.name==='Screen'); const c=s.clone(); const marks=marksOf(c); let topH=0;
  if(dropTop){ const tb=c.children.find(n=>n.name==='Top Bar'); topH=tb.height; tb.remove(); }
  col.appendChild(c); c.layoutSizingHorizontal='FILL'; c.layoutSizingVertical='FILL'; if(hook) hook(c); applyMarks(marks);
  for(const lc of c.findAll(n=>n.type==='INSTANCE'&&n.name==='Link Card')) lc.layoutSizingHorizontal='FILL';
  const rel=marginRel(src); if(rel!=null) addMargin(col,top+rel-topH); return c; };
const twoColGroups=(c)=>{ const sheet=c.children.find(n=>n.name==='Sheet'); const groups=sheet.children.filter(n=>n.name.startsWith('Group ')); const wrap=figma.createAutoLayout('HORIZONTAL'); wrap.name='Two Columns'; wrap.fills=[]; sheet.insertChild(sheet.children.indexOf(groups[0]),wrap); wrap.layoutSizingHorizontal='FILL'; wrap.paddingRight=16; bindGap(wrap,'space/24');
  const cols=[0,1].map(i=>{ const k=figma.createAutoLayout('VERTICAL'); k.name='Column '+(i+1); k.fills=[]; wrap.appendChild(k); k.layoutSizingHorizontal='FILL'; return k; });
  const total=groups.reduce((a,x)=>a+x.height,0); let acc=0, second=false; for(const x of groups){ if(!second&&acc+x.height<=total/2+1){ cols[0].appendChild(x); acc+=x.height; } else { second=true; cols[1].appendChild(x); } x.layoutSizingHorizontal='FILL'; } };
const bindGap=(n,v)=>{ n.setBoundVariable('itemSpacing',V[v]); };
const overlay=(f,src)=>{ const s=src.children.find(n=>n.name==='Scrim'); if(!s) return; const c=s.clone(); f.appendChild(c); c.layoutPositioning='ABSOLUTE'; c.x=0; c.y=0; c.resize(W,H); c.constraints={horizontal:'STRETCH',vertical:'STRETCH'}; c.primaryAxisAlignItems='CENTER'; c.counterAxisAlignItems='CENTER';
  const bs=c.children.find(n=>n.name==='Bottom Sheet'); if(!bs) return;
  const marks=marksOf(bs); const full=bs.height>700; bs.layoutSizingHorizontal='FIXED'; bs.resize(520,bs.height); applyMarks(marks);
  for(const k of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) bs.setBoundVariable(k,V['radius/2xl']);
  bs.paddingBottom=22; if(full){ bs.layoutSizingVertical='FIXED'; bs.resize(520,Math.round(0.86*H)); } else bs.layoutSizingVertical='HUG';
  const pb=bs.children.find(n=>n.name==='Paper Background'); if(pb){ pb.resize(520,Math.max(Math.round(0.86*H),852)); } };
const toastFrom=(f,src)=>{ const t=src.children.find(n=>n.type==='INSTANCE'&&setName(n)==='Toast'); if(!t) return; const c=t.clone(); f.appendChild(c); c.layoutPositioning='ABSOLUTE'; c.resize(380,c.height); c.x=W-28-380; c.y=H-28-c.height; c.constraints={horizontal:'MAX',vertical:'MAX'}; };
const caption=(own,f)=>{ const cap=PG.children.find(n=>n.name===own.name.split(' ')[0]+' caption'&&n.y===872); if(!cap) return; const cc=cap.clone(); PG.appendChild(cc); cc.name=own.name.split(' ')[0]+' caption · Tablet'; cc.x=f.x; cc.y=CAPY; cc.resize(W,cc.height); cc.layoutSizingVertical='HUG'; return cc; };
// whole-frame adaptation for login and full-bleed raw screens
const adaptWhole=(own)=>{ const f=own.clone(); PG.appendChild(f); f.name=own.name+' · Tablet'; f.x=colOf(own)*COLW; f.y=Y0; const marks=marksOf(f); f.resize(W,H); applyMarks(marks);
  for(const c of [...f.children]){ const s=c.type==='INSTANCE'?setName(c):null;
    if(s==='Status Bar') setSize(c,'Tablet');
    else if(s==='Home Indicator'){ setSize(c,'Tablet'); c.x=(W-200)/2; c.y=H-13; }
    else if(c.layoutPositioning==='ABSOLUTE'&&c.name!=='Paper Background'&&c.constraints.horizontal==='MIN'&&c.x>=0&&Math.abs((c.x+c.width)-(393-c.x))<2&&c.width>200) c.resize(W-2*c.x,c.height);
    if(c.name==='Close') c.y=40;
    if(c.name==='Camera Text') c.y=Math.round(0.68*H);
    if(c.name==='Viewfinder'){ c.x=Math.round((W-236)/2); c.y=Math.round(0.44*H-118); }
  }
  const scr=f.children.find(n=>n.name==='Screen'); const lg=scr&&scr.children.find(n=>n.name==='Login');
  if(lg){ scr.counterAxisAlignItems='CENTER'; lg.layoutSizingHorizontal='FIXED'; lg.resize(440,lg.height); lg.layoutSizingVertical='FILL'; lg.paddingBottom=120; const er=lg.children.find(n=>n.name==='Error'); if(er){ const b=lg.children.find(n=>n.name==='Buttons'); er.y=b.y-70; } }
  return f; };
const out={frames:{},errors:[]};
const build=async(s)=>{ const own=await g(s.own); const nm=own.name+' · Tablet'; if(PG.children.some(n=>n.name===nm)) return;
  let f;
  if(s.kind==='whole') f=adaptWhole(own);
  else { const rail=s.noRail?null:railOf(own); const sh=shell(own,rail); f=sh.f; const main=sh.main;
    if(s.kind==='two'){ const a=await g(s.a), b=await g(s.b);
      const c1=figma.createAutoLayout('VERTICAL'); c1.name='Column 1'; c1.fills=[]; main.appendChild(c1); c1.resize(370,H); c1.layoutSizingVertical='FILL'; c1.paddingTop=34; c1.clipsContent=true;
      const c2=figma.createAutoLayout('VERTICAL'); c2.name='Column 2'; c2.fills=[]; main.appendChild(c2); c2.layoutSizingHorizontal='FILL'; c2.layoutSizingVertical='FILL'; c2.paddingTop=34; c2.clipsContent=true;
      c2.strokes=[paint('color/border/line-2')]; c2.strokeAlign='INSIDE'; c2.strokeTopWeight=0; c2.strokeRightWeight=0; c2.strokeBottomWeight=0; c2.strokeLeftWeight=1.5; c2.dashPattern=[6,4];
      fillCol(c1,a,34); fillCol(c2,b,34,{dropTop:s.bDropTop});
    } else { main.primaryAxisAlignItems='CENTER'; const p=figma.createAutoLayout('VERTICAL'); p.name='Pane'; p.fills=[]; main.appendChild(p); p.resize(600,H); p.layoutSizingVertical='FILL'; p.paddingTop=44; p.clipsContent=true;
      fillCol(p,own,44,{hook:s.cols?twoColGroups:null}); }
    statusBar(f); toastFrom(f,own); overlay(f,own); homeInd(f);
  }
  out.frames[s.own]=f.id; const cc=caption(own,f);
  const d=f.clone(); PG.appendChild(d); d.name=f.name+' · Dark'; d.y=YD; d.setExplicitVariableModeForCollection(COLL,'3:2'); out.frames[s.own+' dark']=d.id;
};
{ const ex=PG.children.find(n=>n.type==='TEXT'&&n.name==='Label · Tablet · 820 × 1180'); if(!ex){ const t=figma.createText(); t.name='Label · Tablet · 820 × 1180'; await t.setTextStyleIdAsync(TS['Display/Hero'].id); t.characters='Tablet · 820 × 1180'; t.fills=[paint('color/text/ink')]; PG.appendChild(t); t.x=0; t.y=Y0-90; } }
for(const s of SPEC){ try{ await build(s); }catch(e){ out.errors.push(s.own+': '+String(e)); } }
const shots=SPEC.map(s=>out.frames[s.own]).filter(Boolean);
const fr=figma.createFrame(); fr.name='tmp shot'; fr.layoutMode='HORIZONTAL'; fr.itemSpacing=20; fr.x=0; fr.y=-4000; fr.fills=[];
for(const id of shots){ const x=await g(id); fr.appendChild(x.clone()); }
fr.primaryAxisSizingMode='AUTO'; fr.counterAxisSizingMode='AUTO';
await fr.screenshot({scale:SHOT}); fr.remove();
return out;
