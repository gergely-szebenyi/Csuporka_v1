// Overlay + form helpers for feature pages (session 6). Prepend after figma-screens-plan.js:
//   cat figma-screens-plan.js figma-overlays.js mybody.js > body.js; ./assemble-screen.sh <PAGE_ID> body.js > run.js
// scrim(f,center)    full-frame scrim, inserted under the Home Indicator (HTML order: nav, toast, overlay, homebar)
// bsheet(f,o)        bottom sheet in a scrim: paper + grid, top radius/sheet, Shadow/Sheet, padding 10 0 34, Sheet Header
//                    o={date,title,full}  (full = 94% of the frame height, like .bsheet.full)
// bp(parent,top)     content column with 22 side padding (.bsheet .bp); top = space token for padding-top
// gap(parent,top,o)  vertical wrapper with a space-token top padding (replaces CSS margin-top); o.center centers children
// catLine(parent,c,name)  category icon 26 + bold recipe name (HTML: ico(c,26,1.5) + <b> 16px 800)
// recipeRows(parent,list,o)  Recipe Row list grouped by letter (HTML pickerList); o={sel,q}; adds a Margin Line at x=64
const RECIPES=[
 ['B',[['Bableves','fozelek'],['Brassói aprópecsenye','hus']]],
 ['G',[['Gombapaprikás galuskával','teszta'],['Gulyásleves','hus']]],
 ['L',[['Lecsó kolbásszal','fozelek'],['Lencsefőzelék fasírttal','fozelek']]],
 ['P',[['Paprikás csirke nokedlivel','hus']]],
 ['R',[['Rakott krumpli','krumpli'],['Rántott hal krumplipürével','hal',1],['Rizibizi csirkemellel','rizs']]],
 ['S',[['Sajtos tészta','teszta'],['Spenótfőzelék tükörtojással','fozelek']]],
 ['T',[['Tejfölös hal','hal',1],['Töltött paprika','hus']]],
];
const scrim=(f,center=false)=>{ const s=figma.createAutoLayout('VERTICAL'); s.name='Scrim'; const hi=f.children[f.children.length-1]; f.insertChild(f.children.indexOf(hi),s);
  s.layoutPositioning='ABSOLUTE'; s.resize(393,852); s.x=0; s.y=0; s.constraints={horizontal:'STRETCH',vertical:'STRETCH'}; s.fills=[paint('color/bg/scrim')];
  s.primaryAxisAlignItems=center?'CENTER':'MAX'; s.counterAxisAlignItems='CENTER'; s.itemSpacing=0; if(center) pad(s,24); return s; };
const bsheet=async(f,o={})=>{ const s=scrim(f); const b=figma.createAutoLayout('VERTICAL'); b.name='Bottom Sheet'; s.appendChild(b);
  b.fills=[paint('color/bg/paper')]; bind(b,'topLeftRadius','radius/sheet'); bind(b,'topRightRadius','radius/sheet'); pad(b,10,0,34,0); b.itemSpacing=0; b.clipsContent=true;
  await b.setEffectStyleIdAsync(ES['Shadow/Sheet'].id);
  const pb=inst('Paper Background',null,b); pb.layoutPositioning='ABSOLUTE'; pb.x=0; pb.y=0;
  if(o.full){ b.resize(393,Math.round(852*0.94)); } fillW(b); if(!o.full) b.layoutSizingVertical='HUG';
  const h=inst('Sheet Header',null,b); h.name='Sheet Header'; fillW(h); const p={Title:o.title}; if(o.date) p.Date=o.date; else p['Show date']=false; setP(h,p);
  return b; };
const bp=(parent,top)=>{ const c=AL('VERTICAL','Content',parent); fillW(c); pad(c,top||0,22,0,22); return c; };
const gap=(parent,top,o={})=>{ const g=AL('VERTICAL',o.name||'Gap',parent); fillW(g); if(top) bind(g,'paddingTop',top); if(o.center) g.counterAxisAlignItems='CENTER'; if(o.spacing) bind(g,'itemSpacing',o.spacing); return g; };
const catIcon=(parent,c,size=26)=>{ const i=inst('Icon/Category/'+c,null,parent); i.resize(size,size); if(firstVar(i)!=='color/text/ink') tint(i,'color/text/ink'); return i; };
const catLine=async(parent,c,name)=>{ const l=AL('HORIZONTAL','Recipe',parent); l.counterAxisAlignItems='CENTER'; bind(l,'itemSpacing',10); catIcon(l,c); await T(name,'Body/Strong','color/text/ink',l,'Name'); return l; };
const recipeRows=(parent,o={})=>{ const box=AL('VERTICAL','Recipe List',parent); fillW(box); bind(box,'paddingRight',16);
  for(const [L,list] of RECIPES){ let first=true; for(const [n,c,link] of list){ if(o.q&&!n.toLowerCase().includes(o.q)) continue;
    const r=inst('Recipe Row','State='+(n===o.sel?'Selected':'Default'),box); r.name='Recipe Row '+n; fillW(r);
    setP(r,{Letter:L,'Show letter':first,Recipe:n,'Show link':!!link}); swapIcon(r,'Category icon','Icon/Category/'+c); first=false; } }
  return box; };
// Margin Line inside a container (absolute at x=64 from top `top` to the container bottom); call after the container is filled
const innerMargin=(box,top=0)=>{ const ml=inst('Margin Line',null,box); ml.layoutPositioning='ABSOLUTE'; ml.resize(1.5,Math.max(10,box.height-top)); ml.x=64; ml.y=top; ml.constraints={horizontal:'MIN',vertical:'STRETCH'}; return ml; };
