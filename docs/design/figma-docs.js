// Csuporka Figma: foundations documentation section 'Alapok' on the DS page (session 10).
// Self-contained: paste the whole file into use_figma. Refuses to run if the section already exists.

const DS=await figma.getNodeByIdAsync('0:1'); await figma.setCurrentPageAsync(DS);
const V={}; for(const v of await figma.variables.getLocalVariablesAsync()) V[v.name]=v;
const TS={}; for(const s of await figma.getLocalTextStylesAsync()) TS[s.name]=s;
const ES={}; for(const s of await figma.getLocalEffectStylesAsync()) ES[s.name]=s;
for(const [f,s] of [['Fredoka','SemiBold'],['Nunito','SemiBold'],['Nunito','Bold'],['Nunito','ExtraBold'],['Caveat','Bold']]) await figma.loadFontAsync({family:f,style:s});
const CM={}; for(const n of DS.findAllWithCriteria({types:['COMPONENT','COMPONENT_SET']})) if(n.parent.type!=='COMPONENT_SET') CM[n.name]=n;
const VI={}; for(const v of Object.values(V)) VI[v.id]=v;
const RES={}; for(const [k,v] of Object.entries(V)){ if(v.resolvedType!=='COLOR') continue; let val=v.valuesByMode['3:1']??Object.values(v.valuesByMode)[0]; let g=0; while(val&&val.type==='VARIABLE_ALIAS'&&g++<5){const t=VI[val.id]; val=t?(t.valuesByMode['3:1']??Object.values(t.valuesByMode)[0]):null;} if(val) RES[k]=val; }
const paint=(n,o)=>{const c=RES[n]||{r:0,g:0,b:0}; const p=figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:c.r,g:c.g,b:c.b}},'color',V[n]); if(o!=null)p.opacity=o; return p;};
const bind=(n,k,v)=>{if(v==null)return; const x=typeof v==='string'?V[v]:V['space/'+v]; if(x) n.setBoundVariable(k,x); else n[k]=v;};
const pad=(n,t,r=t,b=t,l=r)=>{bind(n,'paddingTop',t);bind(n,'paddingRight',r);bind(n,'paddingBottom',b);bind(n,'paddingLeft',l);};
const RAD={hand:['radius/md','radius/lg','radius/md','radius/lg-alt'],field:['radius/sm','radius/md-alt','radius/sm','radius/md']};
const rad=(n,r)=>{const a=RAD[r]||[r,r,r,r]; ['topLeftRadius','topRightRadius','bottomRightRadius','bottomLeftRadius'].forEach((k,i)=>bind(n,k,a[i]));};
const strk=(n,c,w='stroke/default')=>{n.strokes=[paint(c)]; n.strokeAlign='INSIDE'; bind(n,'strokeWeight',w);};
const AL=(dir,name,parent)=>{const f=figma.createAutoLayout(dir); f.fills=[]; if(name)f.name=name; if(parent)parent.appendChild(f); return f;};
const comp=(name,dir='HORIZONTAL')=>{const c=figma.createComponent(); c.name=name; c.layoutMode=dir; c.primaryAxisSizingMode='AUTO'; c.counterAxisSizingMode='AUTO'; c.fills=[]; return c;};
const T=async(s,style,color,parent,name)=>{const t=figma.createText(); await t.setTextStyleIdAsync(TS[style].id); t.characters=s; t.fills=[paint(color)]; if(name)t.name=name; if(parent)parent.appendChild(t); return t;};
const sec=n=>DS.children.find(x=>x.type==='SECTION'&&x.name===n);
const flow=(s,maxW=1700,g=48)=>{let x=64,y=96,rh=0; for(const n of s.children){ if(x>64&&x+n.width>maxW){x=64;y+=rh+g;rh=0;} n.x=x;n.y=y;x+=n.width+g;rh=Math.max(rh,n.height);} s.resizeWithoutConstraints(maxW+64,y+rh+80);};
const grid=(cs,cols,g=24)=>{const ch=[...cs.children]; const w=Math.max(...ch.map(c=>c.width)); let y=g,i=0; while(i<ch.length){const row=ch.slice(i,i+cols); const h=Math.max(...row.map(c=>c.height)); row.forEach((c,j)=>{c.x=g+j*(w+g);c.y=y;}); y+=h+g; i+=cols;} cs.resizeWithoutConstraints(g+Math.min(cols,ch.length)*(w+g),y);};
const tint=(node,color)=>{ for(const v of node.findAll(n=>n.type==='VECTOR'||n.type==='ELLIPSE'||n.type==='RECTANGLE')){ if(v.strokes.length) v.strokes=[paint(color)]; if(v.fills.length) v.fills=[paint(color)]; } };
const icon=(name,size,color,parent,nm='Icon')=>{const i=CM[name].createInstance(); i.name=nm; i.resize(size,size); if(color) tint(i,color); if(parent) parent.appendChild(i); return i;};
const fillW=n=>{n.layoutSizingHorizontal='FILL';};
const wrapText=(t)=>{t.layoutSizingHorizontal='FILL'; t.textAutoResize='HEIGHT';};
const vinst=(set,props,parent)=>{const c=CM[set].children.find(x=>x.name===props); const i=c.createInstance(); if(parent)parent.appendChild(i); return i;};
const setP=(inst,props)=>{const defs=inst.componentProperties; const m={}; for(const [name,val] of Object.entries(props)){ const key=Object.keys(defs).find(k=>k===name||k.split('#')[0]===name); if(key) m[key]=val; } inst.setProperties(m); return inst;};
const HEX={'3A2418':'color/text/ink','E8A33D':'color/accent/honey','B4451F':'color/text/rust','DCCAB2':'color/border/line-2','C9822A':'color/accent/pot-lid','F6C46A':'color/accent/honey-light','FCEFD6':'color/bg/honey','FFFFFF':'color/bg/surface','866A56':'color/text/faint'};
const fixedW=(c,w)=>{c.resize(w,Math.max(c.height,1)); if(c.layoutMode==='VERTICAL'){c.counterAxisSizingMode='FIXED';c.primaryAxisSizingMode='AUTO';} else {c.primaryAxisSizingMode='FIXED';c.counterAxisSizingMode='AUTO';}};
const bot=(n,c='color/border/line')=>{n.strokes=[paint(c)]; n.strokeAlign='INSIDE'; n.strokeTopWeight=0;n.strokeLeftWeight=0;n.strokeRightWeight=0; n.setBoundVariable('strokeBottomWeight',V['stroke/line']);};
const marg=(parent,dir='HORIZONTAL')=>{const m=AL(dir,'Margin',parent); m.layoutSizingHorizontal='FIXED'; m.setBoundVariable('width',V['layout/margin-line']); m.paddingRight=11; if(dir==='HORIZONTAL') m.primaryAxisAlignItems='MAX'; else m.counterAxisAlignItems='MAX'; return m;};
const inInst=(x,root)=>{let p=x.parent; while(p&&p!==root){ if(p.type==='INSTANCE') return true; p=p.parent;} return false;};
const linkP=(owner,name,type,def,layer,opts)=>{const key=owner.addComponentProperty(name,type,def,opts); const field=type==='TEXT'?'characters':type==='BOOLEAN'?'visible':'mainComponent'; const vs=owner.type==='COMPONENT_SET'?owner.children:[owner]; let n=0; for(const v of vs){ for(const l of v.findAll(x=>x.name===layer&&!inInst(x,v)&&(type!=='TEXT'||x.type==='TEXT')&&(type!=='INSTANCE_SWAP'||x.type==='INSTANCE'))){ l.componentPropertyReferences={...(l.componentPropertyReferences||{}),[field]:key}; n++; } } if(!n) throw new Error('linkP: no layer '+layer+' for '+name); return key;};
const prefs=names=>names.map(n=>({type:'COMPONENT',key:CM[n].key}));
const CATS=['fozelek','hus','hal','rizs','krumpli','teszta'].map(k=>'Icon/Category/'+k);
if (DS.children.find(x=>x.type==='SECTION'&&x.name==='Alapok')) throw new Error('Alapok already exists');
const PRIM={}; for(const v of Object.values(V)) PRIM[v.id]=v;
const resolve=(name,mode)=>{let v=V[name]; let val=v.valuesByMode[mode]??Object.values(v.valuesByMode)[0]; let g=0; while(val&&val.type==='VARIABLE_ALIAS'&&g++<5){const t=PRIM[val.id]; val=t.valuesByMode[mode]??Object.values(t.valuesByMode)[0];} return val;};
const hex=c=>'#'+[c.r,c.g,c.b].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('').toUpperCase();
const lum=c=>(c.r*255*299+c.g*255*587+c.b*255*114)/1000;
const wrapT=async(s,style,color,parent,name)=>{const t=await T(s,style,color,parent,name); wrapText(t); return t;};

const W=1636;
const content=AL('VERTICAL','Alapok · dokumentáció'); content.itemSpacing=40;
content.resize(W,100); content.counterAxisSizingMode='FIXED';

const card=(parent,name,{fill='color/bg/surface',padding=22}={})=>{const c=AL('VERTICAL',name,parent); c.fills=[paint(fill)]; c.strokes=[paint('color/border/line')]; c.strokeAlign='INSIDE'; c.strokeWeight=1; bind(c,'cornerRadius','radius/xl'); pad(c,padding); bind(c,'itemSpacing',14); return c;};
const head=async(c,s)=>T(s,'Label/Default','color/text/faint',c,'Heading');
const row=(parent,name,gap=20)=>{const r=AL('HORIZONTAL',name,parent); r.layoutSizingHorizontal='FILL'; bind(r,'itemSpacing',gap); return r;};

const PR=[['Egy hangos elem képernyőnként','A mai cetli, a QR-cetli vagy egy üres állapot rajza. Minden más csendes füzetsor.'],
 ['Margó = idő és sorrend','A margóban a nap, a betű vagy a recept napjai állnak. A piros vonal a címnél kezdődik, a logót nem vágja.'],
 ['Kézírás csak megjegyzés','Caveat kizárólag kiegészítő szövegre, legalább 18 pt. Hiba, összeg, név mindig nyomtatott.'],
 ['Csak a lényeg','A sorban a recept neve áll. Adagszám, kategóriafelirat és ismétlés-jelzés nincs, a tintarajz elég.'],
 ['Nyíl vagy X','Nyíl bal felül: visszalépés egy szinttel, semmi nem vész el. X bal felül: egy feladat megszakítása (recept szerkesztése, QR-beolvasás), ilyenkor a mentés jobb felül van. Mindkét platformon ugyanígy.']];
const pr=row(content,'Alapelvek',16);
for(const [t,b] of PR){const c=card(pr,'Alapelv · '+t,{padding:18}); c.layoutSizingHorizontal='FILL'; c.layoutSizingVertical='FILL'; bind(c,'itemSpacing',6); await wrapT(t,'Display/Section','color/text/ink',c,'Title'); await wrapT(b,'Body/Small','color/text/muted',c,'Body');}

const SW=[['bg · papír','color/bg/paper'],['grid · rács','color/bg/grid'],['surface','color/bg/surface'],['surface-2','color/bg/surface-2'],
 ['ink · tinta','color/text/ink'],['muted','color/text/muted'],['faint','color/text/faint'],['line','color/border/line'],['line-2','color/border/line-2'],
 ['margin · margó','color/accent/margin'],['honey · méz','color/accent/honey'],['honey-bg · cetli','color/bg/honey'],['honey-text','color/text/honey'],['brand','color/text/brand'],
 ['rust · hiány, törlés','color/text/rust'],['rust-bg','color/bg/rust'],['sage · kész','color/text/sage'],['sage-bg','color/bg/sage'],['btn · gomb','color/bg/button'],['pot-bg · csupor','color/bg/pot']];
const cr=row(content,'Színek');
for(const [mode,title,fill] of [['3:1','Színek, világos','color/bg/surface'],['3:2','Színek, sötét','color/bg/paper']]){
 const c=card(cr,title,{fill}); c.layoutSizingHorizontal='FILL'; if(mode==='3:2') c.setExplicitVariableModeForCollection(await figma.variables.getVariableCollectionByIdAsync('VariableCollectionId:3:63'),'3:2');
 await head(c,title);
 const g=AL('HORIZONTAL','Swatches',c); g.layoutSizingHorizontal='FILL'; g.layoutWrap='WRAP'; bind(g,'itemSpacing',10); bind(g,'counterAxisSpacing',10);
 for(const [n,vn] of SW){const col=resolve(vn,mode); const s=AL('VERTICAL','Swatch · '+vn,g); s.resize(144,84); s.counterAxisSizingMode='FIXED'; s.primaryAxisSizingMode='AUTO'; s.minHeight=84; s.primaryAxisAlignItems='MAX'; s.fills=[paint(vn)]; s.strokes=[paint('color/effect/hairline')]; s.strokeAlign='INSIDE'; s.strokeWeight=1; bind(s,'cornerRadius','radius/md'); pad(s,8,10); bind(s,'itemSpacing',2);
  const tc=lum(col)>150?'color/fixed/ink':'color/text/on-pot';
  await wrapT(n,'Label/Small',tc,s,'Name'); await wrapT(vn,'Label/Micro',tc,s,'Token'); await wrapT(hex(col),'Label/Micro',tc,s,'Hex');}
}

const USE={'Display/Wordmark XL':['csuporka','logó a bejelentkezésen'],'Display/Clock':['10:00','zárolt képernyő órája'],'Display/Hero':['Ez a hét','képernyőcím · kis telefonon Hero Compact'],'Display/Hero Compact':['Ez a hét','képernyőcím kis telefonon'],
 'Display/Title':['Recept szerkesztése','aloldal címe · kis telefonon Title Compact'],'Display/Title Compact':['Recept szerkesztése','aloldal címe kis telefonon'],'Display/Sheet':['Hány napra?','lapok, üres állapot'],'Display/Dialog':['Törlöd a receptet?','párbeszéd címe'],
 'Display/Note':['Lencsefőzelék fasírttal','mai cetli, napszám'],'Display/Wordmark':['csuporka','logó a felső sávban'],'Display/Section':['Változatosság','szakaszcím'],'Display/Button':['Hozzáadás','gombfelirat'],'Display/Button Small':['Törlés','kis gomb felirata'],
 'Body/Strong':['Paprikás csirke nokedlivel','receptnév, tétel'],'Body/Strong Small':['Teszt család','kiemelt sor kisebb helyen'],'Body/Item':['Vöröshagyma','bevásárlólista tétele'],'Body/Regular':['A bevásárlólista a heti terv receptjeiből készül.','folyószöveg','color/text/muted'],
 'Body/Small':['Csütörtökre már van recept.','másodlagos szöveg','color/text/muted'],'Body/Caption':['Betűrendes lista.','képaláírás, apró betű','color/text/muted'],'Label/Chip':['Megvan','chip'],'Label/Chip Link':['receptoldal.hu/lencse','link a chipben, aláhúzva'],
 'Label/Default':['Háztartás neve','mezőcímke, dátum','color/text/muted'],'Label/Small':['Rizs','kis címke, kompakt chip','color/text/muted'],'Label/Micro':['Sze','nap a margóban','color/text/faint'],
 'Hand/Large':['mai ebéd','csak megjegyzés','color/text/rust'],'Hand/Default':['mai ebéd','csak megjegyzés','color/text/rust'],'Hand/Small':['mai ebéd','csak megjegyzés, legkisebb (min. 18)','color/text/rust']};
const tc=card(content,'Betűstílusok'); tc.layoutSizingHorizontal='FILL'; bind(tc,'itemSpacing',0);
await head(tc,"Betűstílusok");
const tbl=AL('VERTICAL','Table',tc); tbl.layoutSizingHorizontal='FILL'; tbl.paddingTop=10;
const ORDER=['Display/Wordmark XL','Display/Clock','Display/Hero','Display/Hero Compact','Display/Title','Display/Title Compact','Display/Sheet','Display/Dialog','Display/Note','Display/Wordmark','Display/Section','Display/Button','Display/Button Small','Body/Strong','Body/Strong Small','Body/Item','Body/Regular','Body/Small','Body/Caption','Label/Chip','Label/Chip Link','Label/Default','Label/Small','Label/Micro','Hand/Large','Hand/Default','Hand/Small'];
const styles=(await figma.getLocalTextStylesAsync()).sort((x,y)=>(ORDER.indexOf(x.name)+1||99)-(ORDER.indexOf(y.name)+1||99));
for(const s of styles){ const u=USE[s.name]||[s.name.split('/')[1],'']; const r=AL('HORIZONTAL','Row · '+s.name,tbl); r.layoutSizingHorizontal='FILL'; r.counterAxisAlignItems='CENTER'; pad(r,10,8); bind(r,'itemSpacing',16); r.strokes=[paint('color/border/line')]; r.strokeAlign='INSIDE'; r.strokeTopWeight=0;r.strokeLeftWeight=0;r.strokeRightWeight=0; r.strokeBottomWeight=1;
 const n=await T(s.name,'Label/Small','color/text/faint',r,'Style'); n.layoutSizingHorizontal='FIXED'; n.resize(190,n.height); n.textAutoResize='HEIGHT';
 const sm=await T(u[0],s.name,u[2]||'color/text/ink',r,'Sample'); sm.layoutSizingHorizontal='FILL'; sm.textAutoResize='HEIGHT';
 const lh=s.lineHeight.unit==='PIXELS'?s.lineHeight.value:'auto'; const spec=`${s.fontName.family} ${s.fontName.style} · ${s.fontSize}/${lh}`+(u[1]?' · '+u[1]:'');
 const sp=await T(spec,'Label/Small','color/text/faint',r,'Spec'); sp.layoutSizingHorizontal='FIXED'; sp.resize(440,sp.height); sp.textAutoResize='HEIGHT'; sp.textAlignHorizontal='RIGHT'; }
tbl.children[tbl.children.length-1].strokes=[];

const r4=row(content,'Térköz és szabályok');
const spc=card(r4,'Térköz, sarkok, árnyék, mozgás'); spc.layoutSizingHorizontal='FILL'; bind(spc,'itemSpacing',16);
await head(spc,'Térköz, sarkok, árnyék, mozgás');
const sc=AL('HORIZONTAL','Space Scale',spc); bind(sc,'itemSpacing',14); sc.counterAxisAlignItems='MAX';
for(const v of [2,4,8,12,16,20,24,32,40]){const c=AL('VERTICAL','space/'+v,sc); c.counterAxisAlignItems='CENTER'; bind(c,'itemSpacing',6); const b=figma.createRectangle(); b.name='Bar'; c.appendChild(b); b.setBoundVariable('width',V['space/'+v]); b.setBoundVariable('height',V['space/'+v]); b.fills=[paint('color/accent/honey-light')]; bind(b,'cornerRadius','radius/xs'); await T(String(v),'Label/Micro','color/text/faint',c,'Value');}
await wrapT('4-es alaprács (space/*). Képernyőszél 20 (layout/screen-edge), margó 64 (layout/margin-line), tartalom a margó után 78-tól (layout/content-inset). Érintési cél és minimális sormagasság 48 (layout/touch-target), listasor 56 (layout/row-min), ikongomb 44 (layout/icon-button).','Body/Small','color/text/muted',spc,'Grid Note');
const rr=AL('HORIZONTAL','Radius Scale',spc); bind(rr,'itemSpacing',14);
for(const k of ['xs','sm','md','lg','xl','2xl','sheet','full']){const c=AL('VERTICAL','radius/'+k,rr); c.counterAxisAlignItems='CENTER'; bind(c,'itemSpacing',6); const b=figma.createRectangle(); b.name='Shape'; b.resize(48,48); c.appendChild(b); b.fills=[paint('color/bg/honey')]; b.strokes=[paint('color/border/line-2')]; b.strokeAlign='INSIDE'; bind(b,'strokeWeight','stroke/line'); bind(b,'cornerRadius','radius/'+k); const rv=V['radius/'+k].valuesByMode[Object.keys(V['radius/'+k].valuesByMode)[0]]; await T(k+' '+rv,'Label/Micro','color/text/faint',c,'Value');}
const ex=AL('HORIZONTAL','Shape Samples',spc); bind(ex,'itemSpacing',24); ex.paddingTop=6; ex.paddingBottom=6;
const shape=async(label,fn)=>{const c=AL('VERTICAL','Sample · '+label,ex); bind(c,'itemSpacing',8); const s=figma.createRectangle(); s.name='Shape'; s.resize(76,50); c.appendChild(s); await fn(s); await T(label,'Label/Small','color/text/faint',c,'Label');};
await shape('Kézi sarok 12/14/12/15',async s=>{s.fills=[paint('color/bg/honey')]; strk(s,'color/text/ink'); rad(s,'hand');});
await shape('Cetli, −1,2° · Shadow/Sticky',async s=>{s.fills=[paint('color/bg/honey')]; bind(s,'topLeftRadius','radius/xs'); bind(s,'topRightRadius','radius/lg'); s.bottomRightRadius=4; bind(s,'bottomLeftRadius','radius/sm'); await s.setEffectStyleIdAsync(ES['Shadow/Sticky'].id); s.rotation=1.2;});
await shape('Gomb · Shadow/Button',async s=>{s.fills=[paint('color/bg/button')]; rad(s,'hand'); await s.setEffectStyleIdAsync(ES['Shadow/Button'].id);});
await shape('Lap 28 · Shadow/Sheet',async s=>{s.fills=[paint('color/bg/surface')]; strk(s,'color/border/line','stroke/line'); bind(s,'topLeftRadius','radius/sheet'); bind(s,'topRightRadius','radius/sheet'); await s.setEffectStyleIdAsync(ES['Shadow/Sheet'].id);});
const mo=await wrapT('Mozgás: a pipa megrajzolódik (180 ms), az új nap kiemelője 1,5 mp alatt elhalványul, a lap alulról csúszik be (250 ms). Csökkentett mozgásnál mindez azonnali.','Body/Small','color/text/muted',spc,'Motion');
mo.setRangeFills(0,7,[paint('color/text/ink')]); mo.setRangeFontName(0,7,{family:'Nunito',style:'ExtraBold'});

const colR=AL('VERTICAL','Akadálymentesség és méretek',r4); colR.layoutSizingHorizontal='FILL'; bind(colR,'itemSpacing',20);
const ac=card(colR,'Akadálymentesség'); ac.layoutSizingHorizontal='FILL'; await head(ac,'Akadálymentesség');
await wrapT('Szöveg és háttér kontrasztja legalább 4.5:1 (tinta a papíron 13.5:1, méz szöveg a cetlin 5.6:1). Ehhez a halvány szövegszín (faint) sötétebb lett az eredetinél: #A08672 helyett #866A56. A hiány-állapot nem csak szín: kör és ikszjel jelöli. A rács és a margó dekoráció, a felolvasó nem olvassa fel. A cetli a felolvasónak egy sima listaelem: „Ma, szombat, Lencsefőzelék fasírttal”. Nagy betűméretnél a sorok magasabbak lesznek, a rácshoz nem igazodnak.','Body/Small','color/text/muted',ac,'Body');
const mc=card(colR,'Méretek'); mc.layoutSizingHorizontal='FILL'; await head(mc,'Méretek');
const SZ='Kis telefon (360 pt széles): címek 29 és 25 (Display/Hero Compact, Title Compact), chipek 12.5, alsó sáv 76, nincs home indicator. Nagy telefon (393): alapértékek. Tablet (600 pt felett, keret 820 × 1180): Nav Rail az alsó sáv helyett. Ahol értelmes, két oszlop: tervező + bevásárlólista, receptlista + részletek, profil + beállítás. Egyébként egy 600 széles lap középen. A lapok és párbeszédek középre úszó ablakok. Minden képernyő mindhárom méretben megvan a funkcióoldalakon, világos és sötét módban.';
const mt=await wrapT(SZ,'Body/Small','color/text/muted',mc,'Body');
for(const k of ['Kis telefon','Nagy telefon','Tablet']){const i=SZ.indexOf(k); mt.setRangeFills(i,i+k.length,[paint('color/text/ink')]); mt.setRangeFontName(i,i+k.length,{family:'Nunito',style:'ExtraBold'});}

const S=figma.createSection(); S.name='Alapok'; S.fills=[paint('color/bg/paper')]; DS.insertChild(0,S);
S.appendChild(content); content.x=64; content.y=96;
const H=96+content.height+80; S.resizeWithoutConstraints(1764,H); S.x=0; S.y=0;
const shift=H+120; const moved=[];
for(const n of DS.children){ if(n!==S && n.type==='SECTION'){ n.y+=shift; moved.push(n.id);} }
await S.screenshot({scale:0.5});
return {section:S.id, content:content.id, H, shift, moved, rows:content.children.map(c=>[c.name,c.id,Math.round(c.height)])};
