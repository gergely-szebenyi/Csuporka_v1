// Csuporka Figma build: SMALL PHONE (360x780) rows, session 9. Prefix with: const PAGE_ID='<page id>';
// Clones every light 393 screen on the page (row y=0) to y=2184, adapts it, adds caption and a Dark clone at y=3164.
const PG=await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(PG);
for(const [f,s] of [['Fredoka','SemiBold'],['Nunito','SemiBold'],['Nunito','Bold'],['Nunito','ExtraBold'],['Caveat','Bold']]) await figma.loadFontAsync({family:f,style:s});
const TS={}; for(const s of await figma.getLocalTextStylesAsync()) TS[s.name]=s;
const V={}; for(const v of await figma.variables.getLocalVariablesAsync()) V[v.name]=v;
const COLL=await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:3:63');
const W=360,H=780, Y0=2184, YD=Y0+H+200, SBD=12;
const setSize=(i,val)=>{ const k=Object.keys(i.componentProperties).find(k=>k.split('#')[0]==='Size'); if(k) i.setProperties({[k]:val}); };
const setName=(n)=>n.mainComponent&&(n.mainComponent.parent&&n.mainComponent.parent.type==='COMPONENT_SET'?n.mainComponent.parent.name:n.mainComponent.name);
const label=async(text,y,x=0)=>{ const ex=PG.children.find(n=>n.type==='TEXT'&&n.name==='Label · '+text); if(ex) return ex; const t=figma.createText(); t.name='Label · '+text; await t.setTextStyleIdAsync(TS['Display/Hero'].id); t.characters=text; t.fills=[figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0.23,g:0.14,b:0.09}},'color',V['color/text/ink'])]; PG.appendChild(t); t.x=x; t.y=y; return t; };
const out={created:[],fixes:[]};
await label('Nagy telefon · 393 × 852',-90);
await label('Kis telefon · 360 × 780',Y0-90);
const light=PG.children.filter(n=>n.type==='FRAME'&&/^\d\.\d /.test(n.name)&&!n.name.includes(' · ')&&n.y===0&&n.width===393);
for(const src of light){
  const nm=src.name+' · Kis telefon';
  if(PG.children.some(n=>n.name===nm)) continue;
  const f=src.clone(); PG.appendChild(f); f.name=nm; f.x=Math.round(src.x/473)*(W+80); f.y=Y0;
  const marks=[]; { const walk=(p)=>{ if(!('children'in p)||p.type==='INSTANCE') return; for(const c of p.children){ if(p.layoutMode==='VERTICAL'&&c.layoutPositioning!=='ABSOLUTE'&&c.layoutSizingHorizontal==='FIXED'&&c.type!=='TEXT'){ const inner=p.width-p.paddingLeft-p.paddingRight; if(Math.abs(c.width-inner)<0.6) marks.push([c,0]); else if(Math.abs(c.width-(inner-16))<0.6) marks.push([c,16]); } walk(c);} }; walk(f); }
  f.resize(W,H);
  for(const [c,m] of marks){ if(m===0) c.layoutSizingHorizontal='FILL'; else { const p=c.parent; c.resize(p.width-p.paddingLeft-p.paddingRight-16,c.height); } }
  for(const c of [...f.children]){
    if(c.type==='INSTANCE'){
      const s=setName(c);
      if(s==='Status Bar') setSize(c,'Small');
      else if(s==='Bottom Nav') setSize(c,'Small');
      else if(s==='Home Indicator') { c.remove(); continue; }
      else if(s==='Margin Line'){ c.y=c.y-SBD; c.resize(c.width,H-c.y); }
      else if(s==='Toast'){ c.y=H-88-c.height; }
    }
    if(c.layoutPositioning==='ABSOLUTE'&&c.name!=='Scrim'&&c.name!=='Paper Background'&&c.constraints.horizontal==='MIN'&&c.x>=0&&Math.abs((c.x+c.width)-(393-c.x))<2&&c.width>200){ c.resize(W-2*c.x,c.height); out.fixes.push(nm+': stretch '+c.name); }
    if(c.name==='Camera Text') c.y=Math.round(0.64*H);
    if(c.name==='Viewfinder'){ c.x=Math.round((W-236)/2); c.y=Math.round(0.44*H-118); }
  }
  for(const i of f.findAll(n=>n.type==='INSTANCE'&&(n.name==='Page Title'||n.name==='Variety Block'))){
    if(i.removed) continue; let s; try{ s=setName(i); }catch(e){ continue; }
    if(s==='Page Title'){ const cur=i.componentProperties[Object.keys(i.componentProperties).find(k=>k.split('#')[0]==='Size')].value; if(!cur.includes('Compact')) setSize(i,cur+' Compact'); }
    else if(s==='Variety Block') setSize(i,'Compact');
  }
  const scrim=f.children.find(n=>n.name==='Scrim');
  if(scrim){ const bs=scrim.children.find(n=>n.name==='Bottom Sheet'); if(bs){ bs.paddingBottom=22; out.fixes.push(nm+': sheet '+Math.round(bs.height)+' '+bs.layoutSizingVertical+' max '+bs.maxHeight+' pt '+scrim.paddingTop); if(bs.height>0.94*H+1){ bs.layoutSizingVertical='FIXED'; bs.resize(bs.width,Math.round(0.94*H)); out.fixes.push(nm+': full sheet 94%'); } } }
  out.created.push(f.id);
  // caption
  const cap=PG.children.find(n=>n.name===src.name.split(' ')[0]+' caption'&&n.y===872);
  if(cap){ const cc=cap.clone(); PG.appendChild(cc); cc.name=src.name.split(' ')[0]+' caption · Kis telefon'; cc.x=f.x; cc.y=Y0+H+20; cc.resize(W,cc.height); cc.layoutSizingVertical='HUG'; out.created.push(cc.id); }
  // dark
  const d=f.clone(); PG.appendChild(d); d.name=nm+' · Dark'; d.y=YD; d.setExplicitVariableModeForCollection(COLL,'3:2'); out.created.push(d.id);
}
const frames=PG.children.filter(n=>n.type==='FRAME'&&n.name.endsWith('· Kis telefon'));
out.frames=frames.map(f=>[f.name.split(' ')[0],f.id]);
const fr=figma.createFrame(); fr.name='tmp shot'; fr.layoutMode='HORIZONTAL'; fr.itemSpacing=20; fr.x=0; fr.y=-3000; fr.fills=[];
for(const x of frames) fr.appendChild(x.clone());
fr.primaryAxisSizingMode='AUTO'; fr.counterAxisSizingMode='AUTO';
await fr.screenshot({scale:0.4}); fr.remove();
return out;
