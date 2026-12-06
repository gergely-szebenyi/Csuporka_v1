// Planner page (2 · Tervező, page id 3:3) data + body builder. Verified on screen 2.1 in session 4.
// Prepend to a page body: cat figma-screens-plan.js mybody.js > body.js; ./assemble-screen.sh 3:3 body.js > run.js
// mybody.js example (2.1):
//   const s1=phone('2.1 Ez a hét',0,0,{nav:'Tervező'}); await planner(s1.scr);
//   await caption(s1.f,'2.1','Ez a hét','<note from the add(...) call>'); return {'2.1':s1.f.id};
const WEEK=[
 {s:'szo',d:5,today:1,r:'Lencsefőzelék fasírttal',c:'fozelek'},
 {s:'V',d:6,r:'Rántott hal krumplipürével',c:'hal'},
 {s:'H',d:7,r:'Rántott hal krumplipürével',c:'hal',cont:1,brk:['Jövő hét','dec. 7–13.']},
 {s:'K',d:8,r:'Paprikás csirke nokedlivel',c:'hus'},
 {s:'Sze',d:9,empty:1},
 {s:'Cs',d:10,r:'Rakott krumpli',c:'krumpli'},
 {s:'P',d:11,empty:1},
];
const PAST=[
 {s:'Szo',d:28,r:'Gulyásleves',c:'hus'},{s:'V',d:29,r:'Gulyásleves',c:'hus',cont:1},{s:'H',d:30,r:'Spenótfőzelék tükörtojással',c:'fozelek',brk:['Ez a hét','nov. 30. – dec. 6.']},
 {s:'K',d:1,empty:1},{s:'Sze',d:2,r:'Sajtos tészta',c:'teszta'},{s:'Cs',d:3,r:'Tejfölös hal',c:'hal'},{s:'P',d:4,r:'Rizibizi csirkemellel',c:'rizs'},
];
const COVER={fozelek:1,hus:1,hal:1,rizs:0,krumpli:1,teszta:1};
// planner body: brand bar + sheet(title, variety, [ptr], earlier, rows, endnote)
const planner=async(scr,o={})=>{
  topBar(scr,'Brand');
  const sh=sheet(scr);
  pageTitle(sh,{Date:'Szombat, december 5.',Title:'Ez a hét'});
  variety(sh,o.cover||COVER,o.none);
  if(o.ptr) block(sh,'Pull to Refresh','Pull to Refresh');
  block(sh,'Earlier Hint','Earlier Hint');
  const rows=rowsBox(sh); for(const d of (o.week||WEEK)) dayRow(rows,d,o);
  block(sh,'End Note','End Note');
  return sh;
};
