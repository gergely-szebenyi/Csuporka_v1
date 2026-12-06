// Profile + notification helpers for pages 6 and 7 (session 7).
// Prepend after figma-overlays.js + figma-recipes.js (needs btn, blockpad, gap, bp).
// profileBody(scr,{house})  HTML profileBody(): brand bar, Profile Card, household block, list rows
// notifBody(scr,{os})       HTML notifBody(): back bar, title, [OS note], reminder + time rows, end note
// members(parent,list)      Member row; list = [[initials,name,honey?],...]
// lrow(parent,o)            List Row; o={icon,title,value,sub,chev,toggle,danger}
const members=(parent,list)=>{ const r=AL('HORIZONTAL','Members',parent); bind(r,'itemSpacing',10);
  for(const [i,n,h] of list){ const m=inst('Member',null,r); m.name='Member '+n; setP(m,{Name:n}); const av=m.children.find(x=>x.type==='INSTANCE'); setP(av,{Initials:i,Tone:h?'Honey':'Paper'}); } return r; };
const lrow=(parent,o)=>{ const r=inst('List Row','Tone='+(o.danger?'Danger':'Default'),parent); r.name='List Row '+o.title; fillW(r);
  const p={Title:o.title,'Show value':o.value!=null,'Show chevron':!!o.chev,'Show toggle':!!o.toggle,'Show subtitle':!!o.sub};
  if(o.value!=null) p.Value=o.value; if(o.sub) p.Subtitle=o.sub; setP(r,p); swapIcon(r,'Icon','Icon/'+o.icon);
  if(o.toggle){ const tg=r.findOne(n=>n.type==='INSTANCE'&&n.isExposedInstance); setP(tg,{State:o.toggle}); }
  return r; };
// listBox: 377-wide rows column (right padding 16); top = space token for padding-top. An empty auto layout
// frame does not collapse to its padding (it stays ~100 tall), so never use an empty frame as a gap.
const listBox=(parent,name,top)=>{ const b=AL('VERTICAL',name||'List',parent); fillW(b); bind(b,'paddingRight',16); if(top) bind(b,'paddingTop',top); return b; };
const profileBody=async(scr,o={})=>{
  topBar(scr,'Brand'); const sh=sheet(scr);
  const pc=inst('Profile Card',null,sh); pc.name='Profile Card'; fillW(pc); setP(pc,{Name:'Teszt Elek',Email:'teszt.elek@example.com',Provider:'Google-fiók'});
  const shd=inst('Section Header',null,sh); shd.name='Section Header'; fillW(shd);
  if(o.house){
    setP(shd,{Title:'Teszt család',Count:'3 tag','Show count':true});
    const mb=blockpad(sh,0,{name:'Household'}); const mw=gap(mb,10,{name:'Members Wrap'}); members(mw,[['TE','Elek',1],['TA','Anna'],['TM','Márk']]);
    btn(gap(mb,14,{name:'Invite'}),'Variant=Secondary, Size=Small','Meghívás QR-kóddal','qr');
  } else {
    setP(shd,{Title:'Háztartás','Show count':false});
    const w=AL('VERTICAL','Dashed Box Wrap',sh); fillW(w); pad(w,10,16,0,'layout/content-inset');
    const db=inst('Dashed Box',null,w); db.name='Dashed Box'; fillW(db); setP(db,{Text:'Most egyedül használod. Hozz létre közös háztartást, vagy csatlakozz egy meglévőhöz.','Show actions':true});
    for(const [nm,label,ic] of [['Primary Action','Háztartás létrehozása','users'],['Secondary Action','Csatlakozás QR-kóddal','scan']]){
      const b=db.findOne(n=>n.type==='INSTANCE'&&n.name===nm)||db.findAll(n=>n.type==='INSTANCE'&&n.isExposedInstance)[nm==='Primary Action'?0:1];
      setP(b,{Label:label,'Show icon':true}); swapIcon(b,'Icon','Icon/'+ic); }
  }
  const l1=listBox(sh,'List',18);
  lrow(l1,{icon:'book',title:'Receptek',value:'14',chev:1});
  lrow(l1,{icon:'bell',title:'Értesítések',value:'10:00',chev:1});
  if(o.house) lrow(l1,{icon:'scan',title:'Csatlakozás másik háztartáshoz',chev:1});
  const l2=listBox(sh,'Account',18);
  lrow(l2,{icon:'out',title:'Kijelentkezés'});
  lrow(l2,{icon:'trash',title:'Fiók törlése',danger:1});
  return sh; };
const notifBody=async(scr,o={})=>{
  topBar(scr,'Back'); const sh=sheet(scr);
  pageTitle(sh,{Title:'Értesítések',Subtitle:'Naponta egyszer szólunk, ha a héten még van üres nap.','Show subtitle':true},'Title');
  if(o.os){ const w=AL('VERTICAL','Note Wrap',sh); fillW(w); pad(w,14,16,0,'layout/content-inset'); const n=inst('Note','Tone=Rust',w); n.name='Note'; fillW(n);
    const txt='Az értesítések ki vannak kapcsolva a telefon beállításaiban.\nBeállítások megnyitása'; setP(n,{Text:txt});
    const t=n.findOne(x=>x.type==='TEXT'&&x.characters===txt); if(t){ const s=txt.indexOf('Beállítások'); t.setRangeTextDecoration(s,txt.length,'UNDERLINE'); } }
  const lw=gap(sh,14,{name:'Settings'}); const l=listBox(lw,'List');
  lrow(l,{icon:'bell',title:'Emlékeztető üres napokra',toggle:o.os?'Disabled':'On'});
  const tr=lrow(l,{icon:'clock',title:'Időpont',sub:'Minden nap',value:'10:00',chev:1});
  const vt=tr.findOne(n=>n.type==='TEXT'&&n.name==='Value Text'); if(vt){ await vt.setTextStyleIdAsync(TS['Display/Note'].id); vt.fills=[paint('color/text/ink')]; }
  if(o.os) tr.opacity=0.45;
  const en=inst('End Note',null,sh); en.name='End Note'; fillW(en); const k=Object.keys(en.componentProperties).find(k=>k.split('#')[0]==='Text'); if(k) en.setProperties({[k]:'csak akkor jön, ha tényleg van üres nap'}); bind(en,'paddingTop',18);
  return sh; };
