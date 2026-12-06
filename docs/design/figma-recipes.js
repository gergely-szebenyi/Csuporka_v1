// Recipes page helpers (session 6): recipe detail, recipe form, top bar actions.
// Prepend after figma-screens-plan.js + figma-overlays.js. Used by 4 · Receptek and screen 2.7.
const variant=(name,props)=>{ const c=CM[name]; if(c.type!=='COMPONENT_SET') return c; const want=props.split(',').map(t=>t.trim()); const m=c.children.find(x=>want.every(w=>x.name.split(',').map(t=>t.trim()).includes(w))); if(!m) throw new Error('no variant '+name+' '+props); return m; };
// top bar with an action: kind 'icon' (Icon Button, icon name) or a Button variant ('Variant=Honey, Size=Small')
const topBarAct=(scr,type,act)=>{ const t=topBar(scr,type); const p={'Show action':true}; if(act.button) p.Action=variant('Button',act.button).id; setP(t,p);
  const a=swapTarget(t,'Action'); if(act.icon) swapIcon(a,'Icon','Icon/'+act.icon);
  if(act.button){ const bp={Label:act.label,'Show icon':!!act.btnIcon}; setP(a,bp); if(act.btnIcon) swapIcon(a,'Icon','Icon/'+act.btnIcon); } return t; };
const blockpad=(parent,top,o={})=>{ const b=AL(o.dir||'VERTICAL',o.name||'Block',parent); fillW(b); pad(b,top==null?16:top,o.right==null?20:o.right,0,'layout/content-inset'); if(o.spacing) bind(b,'itemSpacing',o.spacing); return b; };
const mtext=async(parent,s)=>{ const t=await T(s,'Body/Regular','color/text/muted',parent,'Text'); wrapText(t); return t; };
const btn=(parent,variantProps,label,icon)=>{ const b=inst('Button',variantProps,parent); setP(b,{Label:label,'Show icon':!!icon}); if(icon) swapIcon(b,'Icon','Icon/'+icon); return b; };
const recipeDetail=async(scr,o={})=>{ const link=o.link;
  topBarAct(scr,'Back',{icon:'pen'}); const sh=sheet(scr);
  pageTitle(sh,{Title:link?'Rántott hal krumplipürével':'Lencsefőzelék fasírttal'},'Title');
  const tg=blockpad(sh,12,{dir:'HORIZONTAL',name:'Tags',spacing:6}); tg.layoutWrap='WRAP'; bind(tg,'counterAxisSpacing',6);
  for(const k of (link?['hal','krumpli']:['fozelek','hus'])){ const t=inst('Tag',null,tg); setP(t,{Label:CATNAME[k]}); swapIcon(t,'Category icon','Icon/Category/'+k); }
  if(link){
    await mtext(blockpad(sh,16,{name:'Description'}),'Anya receptje, panírmorzsa helyett pankóval. A pürébe egy kanál tejföl is mehet.');
    const lc=blockpad(sh,18,{name:'Link'}); const card=inst('Link Card',null,lc); setP(card,{URL:'streetkitchen.hu/rantott-hal'});
    const nw=AL('VERTICAL','Note Wrap',sh); fillW(nw); pad(nw,20,16,0,'layout/content-inset'); const n=inst('Note','Tone=Honey',nw); fillW(n); setP(n,{Text:'Ehhez a recepthez nincs hozzávalólista, a bevásárlólistán a link jelenik meg.'});
  } else {
    await mtext(blockpad(sh,16,{name:'Description'}),'A lencsét előző este áztasd be. Babérlevéllel főzd puhára, rántással sűrítsd, a végén egy kevés ecet.');
    const h=inst('Section Header',null,sh); h.name='Section Header'; fillW(h); setP(h,{Title:'Hozzávalók','Show count':false});
    const il=AL('VERTICAL','Ingredients',sh); fillW(il);
    for(const [t,q] of [['Lencse','500 g'],['Vöröshagyma','2 db'],['Babérlevél','3 db'],['Darált sertéshús','500 g'],['Zsemle','1 db'],['Tojás','1 db']]){ const i=inst('Shopping Item','State=Unchecked',il); i.name='Item '+t; setP(i,{Name:t,Qty:q,'Show checkbox':false}); }
  }
  btn(blockpad(sh,22,{name:'Delete'}),'Variant=Text Danger, Size=Default','Recept törlése','trash');
  return sh; };
// recipe form: o={edit,link,err}
const labelPart=(t,muted)=>{ const s=t.characters.indexOf(muted); if(s<0) return; t.setRangeFontName(s,t.characters.length,{family:'Nunito',style:'SemiBold'}); t.setRangeFills(s,t.characters.length,[paint('color/text/faint')]); };
const recipeForm=async(scr,o={})=>{
  topBarAct(scr,'Close',{button:o.err?'Variant=Disabled, Size=Small':'Variant=Primary, Size=Small',label:'Mentés'});
  const sh=sheet(scr); pageTitle(sh,{Title:o.edit?'Recept szerkesztése':'Új recept'},'Title');
  const bx=blockpad(sh,8,{name:'Form'});
  const fld=(props,variantProps)=>{ const w=gap(bx,16,{name:'Field '+props.Label}); const f=inst('Field',variantProps,w); f.name='Field '+props.Label; fillW(f); setP(f,props); return f; };
  fld(o.err?{Label:'Név',Value:'',Error:'Add meg a recept nevét.'}:{Label:'Név',Value:o.link?'Rántott hal krumplipürével':'Lencsefőzelék fasírttal'}, o.err?'State=Error, Type=Single':'State=Default, Type=Single');
  const hint='Ha a recept egy weboldalon van, ide másold be a linkjét.';
  const d=fld({Label:'Leírás (nem kötelező)','Show hint':true,Hint:hint,Value:o.link?'Anya receptje, pankómorzsával.\nstreetkitchen.hu/rantott-hal':o.err?'Pár szó a receptről. Ha a recept egy weboldalon van, másold be ide a linkjét.':'A lencsét előző este áztasd be. Babérlevéllel főzd puhára…'},
    'State='+(o.link?'Focus':o.err?'Placeholder':'Default')+', Type=Multiline');
  const dl=d.findOne(n=>n.type==='TEXT'&&n.name==='Label'); if(dl) labelPart(dl,'(nem kötelező)');
  if(o.link){ const v=d.findAll(n=>n.type==='TEXT').find(n=>n.characters.includes('streetkitchen')); if(v){ const s=v.characters.indexOf('streetkitchen'), e=v.characters.length;
    v.setRangeFontName(s,e,{family:'Nunito',style:'ExtraBold'}); v.setRangeFills(s,e,[paint('color/text/honey')]); v.setRangeTextDecoration(s,e,'UNDERLINE'); v.setRangeTextDecorationStyle(s,e,'WAVY');
    v.setRangeTextDecorationColor(s,e,{value:paint('color/accent/honey')}); } }
  const ing=gap(bx,16,{name:'Field Hozzávalók',spacing:6}); const il=await T('Hozzávalók (nem kötelező)','Label/Default','color/text/muted',ing,'Label'); labelPart(il,'(nem kötelező)');
  const ih=inst('Ingredient Header',null,ing); fillW(ih);
  const rowsI=(o.err||o.link)?[['','','']]:[['500','g','Lencse'],['2','db','Vöröshagyma'],['3','db','Babérlevél']];
  for(const [a,b,n] of rowsI){ const r=inst('Ingredient Row',null,ing); fillW(r);
    for(const [nm,val,ph] of [['Amount',a,'–'],['Unit',b,'–'],['Name',n,'pl. liszt']]){ const c=r.children.find(x=>x.type==='INSTANCE'&&x.name===nm); if(!c) continue; c.setProperties({State:val?'Filled':'Placeholder'}); setP(c,{Value:val||ph}); } }
  btn(ing,'Variant=Text, Size=Default','Hozzávaló','plus');
  const cg=gap(bx,16,{name:'Field Kategóriák',spacing:6}); await T('Kategóriák','Label/Default','color/text/muted',cg,'Label');
  const grid=AL('HORIZONTAL','Category Grid',cg); fillW(grid); grid.layoutWrap='WRAP'; bind(grid,'itemSpacing',8); bind(grid,'counterAxisSpacing',8);
  const on=o.link?['hal','krumpli']:(o.err?[]:['fozelek','hus']); const cw=Math.floor((grid.width-16)/3);
  for(const k of Object.keys(CATNAME)){ const c=inst('Category Option','State='+(on.includes(k)?'On':'Off'),grid); setP(c,{Label:CATNAME[k]}); swapIcon(c,'Icon','Icon/Category/'+k); c.resize(cw,c.height); }
  return sh; };
