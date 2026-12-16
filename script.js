// โหมด Supabase: ข้อมูลกลางที่ทุกคนเห็นตรงกัน (เรียลไทม์)
const SB_URL="https://odgrkbogjzmvpfsodgwd.supabase.co",SB_KEY="sb_publishable_6LbFp7Ne2ESZKtqlX3PkwA_8WxTG6R8";
function sbDb(){
  const c=window.supabase.createClient(SB_URL,SB_KEY),cache={tasks:new Map(),papers:new Map()},subs={tasks:[],papers:[]};
  const emit=col=>subs[col].forEach(f=>f());
  const snap=col=>({docs:[...cache[col]].map(([id,v])=>({id,data:()=>v}))});
  const chk=r=>{if(r.error)throw r.error};
  return{
    collection:col=>({onSnapshot(ok,err){
      subs[col].push(()=>ok(snap(col)));
      c.from(col).select("id,data").then(async r=>{
        if(r.error){err&&err(r.error);return}
        r.data.forEach(x=>cache[col].set(x.id,x.data));
        if(!cache[col].size&&window.SEED&&window.SEED[col]){
          const ins=Object.entries(window.SEED[col]).map(([id,data])=>({id,data}));
          await c.from(col).upsert(ins,{onConflict:"id",ignoreDuplicates:true});
          const r2=await c.from(col).select("id,data");(r2.data||ins).forEach(x=>cache[col].set(x.id,x.data))}
        emit(col);
        c.channel("rt-"+col).on("postgres_changes",{event:"*",schema:"public",table:col},p=>{
          if(p.eventType==="DELETE")cache[col].delete(p.old.id);else cache[col].set(p.new.id,p.new.data);emit(col)}).subscribe()
      },e=>err&&err(e))}}),
    doc:path=>{const[col,id]=path.split("/");return{
      set:o=>{cache[col].set(id,o);emit(col);return c.from(col).upsert({id,data:o}).then(chk)},
      update:o=>{const nd=Object.assign({},cache[col].get(id),o);cache[col].set(id,nd);emit(col);return c.from(col).upsert({id,data:nd}).then(chk)},
      delete:()=>{cache[col].delete(id);emit(col);return c.from(col).delete().eq("id",id).then(chk)}}}}}

// โหมดนอก claude.ai: เก็บข้อมูลใน localStorage ของเบราว์เซอร์นี้ (ไม่ซิงค์ระหว่างเครื่อง/คน)
function localDb(){
  const KEY="rm-tracker-v1";let data;
  try{data=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(!data){data=JSON.parse(JSON.stringify(window.SEED||{tasks:{},papers:{}}))}
  const subs={};
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}};
  const snap=col=>({docs:Object.entries(data[col]||{}).map(([id,v])=>({id,data:()=>v}))});
  const notify=col=>(subs[col]||[]).forEach(f=>f());
  return{
    collection:col=>({onSnapshot(ok){(subs[col]=subs[col]||[]).push(()=>ok(snap(col)));setTimeout(()=>ok(snap(col)),0)}}),
    doc:path=>{const [col,id]=path.split("/");return{
      update:o=>{data[col]=data[col]||{};data[col][id]=Object.assign({},data[col][id],o);save();notify(col);return Promise.resolve()},
      set:o=>{data[col]=data[col]||{};data[col][id]=o;save();notify(col);return Promise.resolve()},
      delete:()=>{if(data[col])delete data[col][id];save();notify(col);return Promise.resolve()}}}}}

const ST=["ยังไม่ทำ","กำลังทำ","รอตรวจ","เสร็จ"],KH="ขัตติยาภรณ์",PH="พิจิตตรา",OW=["—",KH,PH,"ทั้งคู่"],RD=["ยังไม่อ่าน","อ่านผ่าน","อ่านเต็ม"];
const WK=["อา","จ","อ","พ","พฤ","ศ","ส"];
const $=id=>document.getElementById(id);
let db=null,local=false,askWho=false,view="b",fw="all",fd="14",memMe="",selDay="";
const T=new Map(),P=new Map();
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
let cal=new Date(today().getFullYear(),today().getMonth(),1);
const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const diff=due=>Math.round((new Date(due+"T00:00:00")-today())/864e5);
const short=due=>new Date(due+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"short"});
function getMe(){try{return localStorage.getItem("rm-me")||memMe}catch(e){return memMe}}
function setMe(v){memMe=v;try{localStorage.setItem("rm-me",v)}catch(e){}}
const other=()=>getMe()===KH?PH:KH;
const oc=o=>o===KH?"o1":o===PH?"o2":o==="ทั้งคู่"?"o3":"o0";
function msg(t){const m=$("msg");m.textContent=t;m.style.display=t?"block":"none"}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function upd(col,id,o){if(!db)return;db.doc(col+"/"+id).update(o).catch(()=>msg("บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง"))}
function setStatus(id,v,ns){const o={status:ns};
  if(ns===ST[2]&&(!v.reviewer||v.reviewer==="—")){if(v.owner===KH)o.reviewer=PH;else if(v.owner===PH)o.reviewer=KH}
  upd("tasks",id,o)}
function lvl(v){if(v.status===ST[3])return"ok";if(!v.due)return"none";const n=diff(v.due);return n<0?"late":n<=1?"hot":n<=3?"soon":n<=7?"week":"far"}
function cdText(v){if(!v.due)return{t:"ไม่มีกำหนด",late:false};const n=diff(v.due),s=short(v.due);
  return n<0?{t:s+" · เลย "+(-n)+" วัน",late:true}:n===0?{t:s+" · วันนี้",late:false}:{t:s+" · อีก "+n+" วัน",late:false}}
function whoOk(v){const o=v.owner||"—",me=getMe();
  if(fw==="mine")return o===me||o==="ทั้งคู่";if(fw==="other")return o===other();if(fw==="none")return o==="—";return true}
function timeOk(v){if(fd!=="14"||!v.due)return true;return diff(v.due)<=14}
function ownerPill(id,v){const o=v.owner||"—",me=getMe();
  const p=el("button","pill "+oc(o),o==="—"?"+ รับงาน":o);
  p.title=o==="—"?"แตะเพื่อรับงานนี้เป็นของฉัน":"แตะเพื่อเปลี่ยนคนทำ";
  p.onclick=()=>{if(o==="—"&&me)upd("tasks",id,{owner:me});else upd("tasks",id,{owner:OW[(Math.max(0,OW.indexOf(o))+1)%4]})};return p}
function card(id,v){const st=Math.max(0,ST.indexOf(v.status)),c=el("div","card "+oc(v.owner)+" u-"+lvl(v)+(st===3?" done":""));
  c.draggable=true;c.ondragstart=e=>{e.dataTransfer.setData("text/plain",id);e.dataTransfer.effectAllowed="move"};
  const t=el("div","ttl",v.title||"(ไม่มีชื่อ)");t.onclick=()=>openTask(id);c.appendChild(t);
  const m=el("div","meta");
  if(st===3){m.appendChild(el("span",null,"✓ เสร็จแล้ว"))}else{const r=cdText(v);m.appendChild(el("span","due d-"+lvl(v),r.t))}
  if(v.note)m.appendChild(el("span",null,"📝"));m.appendChild(ownerPill(id,v));
  const mv=el("button","mv",st<3?"→ "+ST[st+1]:"↺");mv.title=st<3?"ย้ายไปคอลัมน์ถัดไป":"เริ่มใหม่";mv.onclick=()=>setStatus(id,v,ST[(st+1)%4]);
  m.appendChild(mv);c.appendChild(m);return c}
function renderCd(){const box=$("cd");box.textContent="";
  const items=[...T.entries()].filter(([,v])=>v.group==="ส่งงานรายสัปดาห์"&&v.status!==ST[3]&&v.due).sort((a,b)=>a[1].due.localeCompare(b[1].due)).slice(0,5);
  items.forEach(([id,v])=>{const n=diff(v.due),b=el("button","cdc d-"+lvl(v));
    b.appendChild(el("div","n",n<0?"เลย "+(-n)+" วัน":n===0?"วันนี้":"อีก "+n+" วัน"));
    b.appendChild(el("div","t",v.title));b.appendChild(el("div","t",short(v.due)));b.onclick=()=>openTask(id);box.appendChild(b)});
  box.classList.toggle("hide",!items.length)}
function renderBoard(m){const all=[...T.entries()].filter(([,v])=>whoOk(v)),vis=all.filter(([,v])=>timeOk(v));
  const srt=(a,b)=>(a[1].due||"9999").localeCompare(b[1].due||"9999")||String(a[1].title).localeCompare(String(b[1].title));
  const board=el("div","board");
  ST.forEach((name,si)=>{const items=vis.filter(([,v])=>Math.max(0,ST.indexOf(v.status))===si).sort(srt);
    const col=el("div","col s"+si),h=el("h2");h.append(el("span",null,name),el("span",null,String(items.length)));col.appendChild(h);
    col.ondragover=e=>{e.preventDefault();col.classList.add("over")};col.ondragleave=()=>col.classList.remove("over");
    col.ondrop=e=>{e.preventDefault();col.classList.remove("over");const id=e.dataTransfer.getData("text/plain");if(id&&T.has(id)&&T.get(id).status!==name)setStatus(id,T.get(id),name)};
    items.forEach(([id,v])=>col.appendChild(card(id,v)));board.appendChild(col)});
  m.appendChild(board);return all.length-vis.length}
function renderCal(m){const pad=el("div","pad"),y=cal.getFullYear(),mo=cal.getMonth();
  const bar=el("div","calbar"),pv=el("button","chip","‹"),nx=el("button","chip","›"),td=el("button","chip","วันนี้");
  pv.onclick=()=>{cal=new Date(y,mo-1,1);render()};nx.onclick=()=>{cal=new Date(y,mo+1,1);render()};td.onclick=()=>{cal=new Date(today().getFullYear(),today().getMonth(),1);selDay=iso(today());render()};
  bar.append(pv,el("b",null,cal.toLocaleDateString("th-TH",{month:"long",year:"numeric"})),td,nx);pad.appendChild(bar);
  const byDay={};[...T.entries()].filter(([,v])=>whoOk(v)&&v.due).forEach(e=>{(byDay[e[1].due]=byDay[e[1].due]||[]).push(e)});
  const tb=el("table","cal"),hr=el("tr");WK.forEach(w=>hr.appendChild(el("th",null,w)));tb.appendChild(hr);
  const off=new Date(y,mo,1).getDay(),dim=new Date(y,mo+1,0).getDate(),cells=Math.ceil((off+dim)/7)*7,ts=iso(today());let tr;
  for(let i=0;i<cells;i++){if(i%7===0){tr=el("tr");tb.appendChild(tr)}
    const d=new Date(y,mo,1-off+i),ds=iso(d),td2=el("td",(d.getMonth()!==mo?"out ":"")+(ds===ts?"today ":"")+(ds===selDay?"sel":""));
    const dn=el("span","dn",String(d.getDate()));td2.appendChild(dn);td2.onclick=e=>{if(e.target.closest(".ev"))return;selDay=ds;render()};
    const ev=byDay[ds]||[];if(ev.some(e=>["late","hot"].includes(lvl(e[1]))))td2.classList.add("hotday");else if(ev.some(e=>["soon","week"].includes(lvl(e[1]))))td2.classList.add("warmday");ev.slice(0,3).forEach(([id,v])=>{const b=el("button","ev "+oc(v.owner)+(v.status===ST[3]?" dn2":""),v.title);b.title=v.title;b.onclick=()=>openTask(id);td2.appendChild(b)});
    if(ev.length>3){const mb=el("button","more","+"+(ev.length-3)+" งาน");mb.onclick=()=>{selDay=ds;render()};td2.appendChild(mb)}
    tr.appendChild(td2)}
  pad.appendChild(tb);
  const sd=selDay||ts,day=el("div","day"),list=byDay[sd]||[];
  day.appendChild(el("h3",null,"งานวันที่ "+new Date(sd+"T00:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"long",year:"numeric"})+" ("+list.length+")"));
  list.forEach(([id,v])=>day.appendChild(card(id,v)));
  if(!list.length)day.appendChild(el("div","lab","ไม่มีงานในวันนี้ — กด “+ งาน” ด้านบนเพื่อเพิ่ม"));
  pad.appendChild(day);m.appendChild(pad)}
function renderPapers(m){const pad=el("div","pad");
  const add=el("button","chip","+ เพิ่ม paper");add.onclick=()=>{if(!db)return;const id="p"+Date.now().toString(36),v={ord:99,title:"paper ใหม่",ref:"",lang:"",dataset:"",method:"",result:"",limit:"",read:RD[0]};db.doc("papers/"+id).set(v).then(()=>openPaper(id,v)).catch(()=>msg("เพิ่มไม่สำเร็จ"))};
  pad.appendChild(add);pad.appendChild(el("div","lab"," "));
  [...P.entries()].sort((a,b)=>(a[1].ord||0)-(b[1].ord||0)).forEach(([id,v])=>{const c=el("div","card o0"),t=el("div","ttl",(v.title||"(ไม่มีชื่อ)")+(v.ref?" · "+v.ref:""));t.onclick=()=>openPaper(id);c.appendChild(t);
    const m2=el("div","meta");m2.appendChild(el("span",null,v.read||RD[0]));if(v.lang)m2.appendChild(el("span",null,v.lang));if(v.limit)m2.appendChild(el("span",null,"ข้อจำกัด: "+v.limit));c.appendChild(m2);pad.appendChild(c)});
  m.appendChild(pad)}
function render(){
  const who=getMe();$("who").textContent=who?"👤 "+who:"เลือกว่าคุณคือใคร";$("who").classList.add("who");
  $("ov").classList.toggle("hide",!!who&&!askWho);
  [...$("flt").querySelectorAll("[data-fw]")].forEach(b=>b.setAttribute("aria-pressed",b.dataset.fw===fw));
  [...$("flt").querySelectorAll("[data-fd]")].forEach(b=>b.setAttribute("aria-pressed",b.dataset.fd===fd));
  [...$("tabs").children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===view));
  $("flt").classList.toggle("hide",view==="p");$("fdgrp").classList.toggle("hide",view!=="b");
  const all=[...T.values()],n=all.filter(v=>v.status===ST[3]).length,late=all.filter(v=>v.status!==ST[3]&&v.due&&diff(v.due)<0).length;
  renderCd();const m=$("main");m.textContent="";let hid=0;
  if(view==="b")hid=renderBoard(m);else if(view==="c")renderCal(m);else renderPapers(m);
  $("stat").textContent="เสร็จ "+n+"/"+all.length+" · รอตรวจ "+all.filter(v=>v.status===ST[2]).length+" · เลยกำหนด "+late+(hid?" · ซ่อน "+hid+" งานที่ไกลกว่า 14 วัน":"")}
// ----- หน้าต่างแก้ไข -----
function field(def,col,id,v){const l=el("label",def.t==="check"?"ck":null);let i;
  if(def.t==="check"){i=el("input");i.type="checkbox";i.checked=!!v[def.f];i.onchange=()=>upd(col,id,{[def.f]:i.checked});l.append(i,document.createTextNode(def.l));return l}
  l.appendChild(document.createTextNode(def.l));
  if(def.t==="select"){i=el("select");def.o.forEach(x=>{const o=el("option",null,x);o.value=x;i.appendChild(o)});i.value=v[def.f]||def.o[0];
    i.onchange=()=>{if(def.f==="status")setStatus(id,v,i.value);else upd(col,id,{[def.f]:i.value})}}
  else if(def.t==="area"){i=el("textarea");i.value=v[def.f]||"";i.onchange=()=>upd(col,id,{[def.f]:i.value})}
  else{i=el("input");i.type=def.t==="date"?"date":"text";i.value=v[def.f]||"";i.onchange=()=>upd(col,id,{[def.f]:i.value})}
  l.appendChild(i);return l}
function modal(title,defs,col,id,v,extra){const md=$("md"),box=md.firstElementChild;box.textContent="";box.appendChild(el("h2",null,title));
  const f=el("div","form");defs.forEach(d=>f.appendChild(field(d,col,id,v)));if(extra)extra(f,v);box.appendChild(f);
  const r=el("div","row2"),del=el("button","del","ลบรายการนี้"),ok=el("button","ok","ปิด");
  del.onclick=()=>{if(del.dataset.s){db.doc(col+"/"+id).delete().then(()=>md.classList.add("hide")).catch(()=>msg("ลบไม่สำเร็จ"))}else{del.dataset.s=1;del.textContent="แตะอีกครั้งเพื่อยืนยันการลบ";setTimeout(()=>{delete del.dataset.s;del.textContent="ลบรายการนี้"},3000)}};
  ok.onclick=()=>md.classList.add("hide");r.append(del,ok);box.appendChild(r);md.classList.remove("hide")}
function openTask(id,vv){const v=vv||T.get(id);if(!v)return;
  modal("รายละเอียดงาน",[{f:"title",l:"ชื่องาน",t:"area"},{f:"status",l:"สถานะ",t:"select",o:ST},{f:"owner",l:"คนทำ",t:"select",o:OW},{f:"due",l:"กำหนดส่ง",t:"date"},{f:"link",l:"ลิงก์ไฟล์ (แปะตอนส่งงาน)",t:"text"},{f:"reviewer",l:"คนตรวจ",t:"select",o:OW},{f:"reviewed",l:"ตรวจแล้ว",t:"check"},{f:"note",l:"โน้ต / คอมเมนต์ถึงเพื่อน",t:"area"},{f:"group",l:"หมวด",t:"text"}],"tasks",id,v,
    (f,x)=>{if(x.link&&/^https:\/\//.test(x.link)){const a=el("a",null,"เปิดลิงก์ไฟล์");a.href=x.link;a.target="_blank";a.rel="noopener";f.appendChild(a)}})}
function openPaper(id,vv){const v=vv||P.get(id);if(!v)return;
  modal("รายละเอียด paper",[{f:"title",l:"ชื่อ",t:"area"},{f:"ref",l:"รหัส/ปี",t:"text"},{f:"lang",l:"ภาษา",t:"area"},{f:"dataset",l:"dataset",t:"area"},{f:"method",l:"วิธี",t:"area"},{f:"result",l:"ผล/ตัวชี้วัด",t:"area"},{f:"limit",l:"ข้อจำกัด",t:"area"},{f:"read",l:"การอ่าน",t:"select",o:RD}],"papers",id,v)}
function newTask(){if(!db)return;const id="t"+Date.now().toString(36),v={title:"งานใหม่",group:"",owner:getMe()||"—",due:view==="c"&&selDay?selDay:"",status:ST[0],link:"",reviewer:"—",reviewed:false};
  db.doc("tasks/"+id).set(v).then(()=>openTask(id,v)).catch(()=>msg("เพิ่มไม่สำเร็จ"))}
// ----- ปุ่มต่างๆ -----
$("tabs").onclick=e=>{const b=e.target.closest("button");if(b){view=b.dataset.v;render()}};
$("flt").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.fw)fw=b.dataset.fw;if(b.dataset.fd)fd=b.dataset.fd;render()};
$("addbtn").onclick=()=>{if(view==="p")return;newTask()};
$("exp").onclick=()=>{const o={exportedAt:new Date().toISOString(),tasks:Object.fromEntries(T),papers:Object.fromEntries(P)};
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:"application/json"}));
  a.download="rm-cy025-backup-"+iso(today())+".json";document.body.appendChild(a);a.click();a.remove()};
$("who").onclick=()=>{askWho=true;render()};
$("ov").onclick=e=>{const b=e.target.closest("button[data-me]");if(b){setMe(b.dataset.me);askWho=false;render()}};
$("md").onclick=e=>{if(e.target===$("md"))$("md").classList.add("hide")};
function watch(col,map){const timer=setTimeout(()=>msg("โหลดช้า ลองรีเฟรชหน้านี้"),10000);
  db.collection(col).onSnapshot(s=>{clearTimeout(timer);msg("");map.clear();s.docs.forEach(d=>map.set(d.id,d.data()));render()},()=>{clearTimeout(timer);msg("อ่านข้อมูลไม่ได้ ต้องเปิดผ่าน claude.ai และมีสิทธิ์แก้ไข")})}
render();
(async()=>{try{db=await claude.use("db")}catch(e){db=null}
  if(!db&&window.supabase){try{db=sbDb()}catch(e){db=null}}
  if(!db){db=localDb();local=true;$("mode").classList.remove("hide")}
  watch("tasks",T);watch("papers",P)})();