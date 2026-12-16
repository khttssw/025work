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

const ST=["ยังไม่ทำ","กำลังทำ","รอตรวจ","เสร็จ"],OW=["—","ขัตติยาภรณ์","พิจิตตรา","ทั้งคู่"],RD=["ยังไม่อ่าน","อ่านผ่าน","อ่านเต็ม"];
const $=id=>document.getElementById(id);let db=null,view="t",fo="",fs="",showDone=false,pending=false;
const T=new Map(),P=new Map(),open=new Set();
function msg(t){const m=$("msg");m.textContent=t;m.style.display=t?"block":"none"}
function today(){const d=new Date();d.setHours(0,0,0,0);return d}
function rel(due){if(!due)return{t:"ไม่มีกำหนด",late:false};const d=new Date(due+"T00:00:00"),n=Math.round((d-today())/864e5);
  const s=d.toLocaleDateString("th-TH",{day:"numeric",month:"short"});
  return n<0?{t:s+" · เลย "+(-n)+" วัน",late:true}:n===0?{t:s+" · วันนี้",late:false}:{t:s+" · อีก "+n+" วัน",late:false}}
function upd(col,id,o){if(!db)return;db.doc(col+"/"+id).update(o).catch(()=>msg("บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง"))}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
function inp(label,col,id,f,v,kind){const l=el("label",null,label);let i;
  if(kind==="area"){i=el("textarea")}else{i=el("input");i.type=kind==="date"?"date":"text"}
  i.value=v||"";i.onchange=()=>upd(col,id,{[f]:i.value});l.appendChild(i);return l}
function sel(label,col,id,f,v,list){const l=el("label",null,label),s=el("select");list.forEach(x=>{const o=el("option",null,x);o.value=x;s.appendChild(o)});
  s.value=v||list[0];s.onchange=()=>upd(col,id,{[f]:s.value});l.appendChild(s);return l}
function delBtn(col,id){const b=el("button","del","ลบรายการนี้");b.onclick=()=>{if(b.dataset.s){db.doc(col+"/"+id).delete().catch(()=>msg("ลบไม่สำเร็จ"))}else{b.dataset.s=1;b.textContent="แตะอีกครั้งเพื่อยืนยันการลบ";setTimeout(()=>{delete b.dataset.s;b.textContent="ลบรายการนี้"},3000)}};return b}
function taskCard(id,v){const c=el("div","card"),st=Math.max(0,ST.indexOf(v.status)),l1=el("div","l1");
  c.draggable=true;c.ondragstart=e=>{e.dataTransfer.setData("text/plain",id);e.dataTransfer.effectAllowed="move"};
  const t=el("div","ttl",v.title||"(ไม่มีชื่อ)");t.onclick=()=>{open.has(id)?open.delete(id):open.add(id);render()};
  l1.append(t);c.appendChild(l1);
  const l2=el("div","l2"),r=rel(v.due),d=el("span",r.late&&st!==3?"late":null,r.t);
  const ow=el("button","pill ow",v.owner&&v.owner!=="—"?v.owner:"ใครทำ?");ow.style.minWidth="0";ow.onclick=()=>{const i=Math.max(0,OW.indexOf(v.owner));upd("tasks",id,{owner:OW[(i+1)%4]})};
  const mv=el("button","mv",st<3?"→ "+ST[st+1]:"↺ เริ่มใหม่");mv.onclick=()=>upd("tasks",id,{status:ST[(st+1)%4]});
  l2.append(d,ow,mv);if(v.group)l2.appendChild(el("span",null,v.group));if(v.reviewed)l2.appendChild(el("span",null,"✓ ตรวจแล้ว"));c.appendChild(l2);
  if(open.has(id)){const dt=el("div","det");
    dt.append(inp("ชื่องาน","tasks",id,"title",v.title,"area"),sel("สถานะ","tasks",id,"status",v.status,ST),sel("คนทำ","tasks",id,"owner",v.owner,OW),inp("กำหนดส่ง","tasks",id,"due",v.due,"date"),inp("ลิงก์ไฟล์ (แปะตอนส่งงาน)","tasks",id,"link",v.link),sel("คนตรวจ","tasks",id,"reviewer",v.reviewer,OW));
    const ck=el("label","ck"),cb=el("input");cb.type="checkbox";cb.checked=!!v.reviewed;cb.onchange=()=>upd("tasks",id,{reviewed:cb.checked});ck.append(cb,document.createTextNode("ตรวจแล้ว"));dt.appendChild(ck);
    if(v.link&&/^https:\/\//.test(v.link)){const a=el("a",null,"เปิดลิงก์ไฟล์");a.href=v.link;a.target="_blank";a.rel="noopener";dt.appendChild(a)}
    dt.appendChild(delBtn("tasks",id));c.appendChild(dt)}
  return c}
function paperCard(id,v){const c=el("div","card"),l1=el("div","l1"),i=Math.max(0,RD.indexOf(v.read));
  const pill=el("button","pill s"+(i?i===1?1:3:0),RD[i]);pill.onclick=()=>upd("papers",id,{read:RD[(i+1)%3]});
  const t=el("div","ttl",(v.title||"(ไม่มีชื่อ)")+(v.ref?" · "+v.ref:""));t.onclick=()=>{open.has(id)?open.delete(id):open.add(id);render()};
  l1.append(pill,t);c.appendChild(l1);
  const l2=el("div","l2");if(v.lang)l2.appendChild(el("span",null,v.lang));if(v.limit)l2.appendChild(el("span",null,"ข้อจำกัด: "+v.limit));c.appendChild(l2);
  if(open.has(id)){const dt=el("div","det");
    [["ชื่อ","title"],["รหัส/ปี","ref"],["ภาษา","lang"],["dataset","dataset"],["วิธี","method"],["ผล/ตัวชี้วัด","result"],["ข้อจำกัด","limit"]].forEach(([n,f])=>dt.appendChild(inp(n,"papers",id,f,v[f],"area")));
    dt.appendChild(delBtn("papers",id));c.appendChild(dt)}
  return c}
function render(){
  const a=document.activeElement;if(a&&$("main").contains(a)&&/INPUT|TEXTAREA/.test(a.tagName)){pending=true;return}pending=false;
  const m=$("main");m.textContent="";
  const all=[...T.entries()],n=all.filter(([,v])=>v.status===ST[3]).length,late=all.filter(([,v])=>v.status!==ST[3]&&v.due&&rel(v.due).late).length;
  $("pg").style.width=(all.length?n/all.length*100:0)+"%";$("stat").textContent="เสร็จ "+n+" จาก "+all.length+" งาน · รอตรวจ "+all.filter(([,v])=>v.status===ST[2]).length+" · เลยกำหนด "+late;
  if(view==="t"){
    const keep=([,v])=>!fo||v.owner===fo||v.owner==="ทั้งคู่";
    const srt=(x,y)=>(x[1].due||"9999").localeCompare(y[1].due||"9999")||String(x[1].title).localeCompare(String(y[1].title));
    m.style.maxWidth="none";$("hint").classList.remove("hide");
    if(!all.length)m.appendChild(el("div","sub","ยังไม่มีงาน หรือยังโหลดไม่เสร็จ"));
    const board=el("div","board");
    ST.forEach((name,si)=>{const items=all.filter(keep).filter(([,v])=>Math.max(0,ST.indexOf(v.status))===si).sort(srt);
      const col=el("div","col"),h=el("h2");h.append(el("span",null,name),el("span",null,String(items.length)));col.appendChild(h);
      col.ondragover=e=>{e.preventDefault();col.classList.add("over")};col.ondragleave=()=>col.classList.remove("over");
      col.ondrop=e=>{e.preventDefault();col.classList.remove("over");const id=e.dataTransfer.getData("text/plain");if(id&&T.has(id)&&T.get(id).status!==name)upd("tasks",id,{status:name})};
      if(si===0){const add=el("button","add","+ เพิ่มงาน");add.onclick=()=>{if(!db)return;const id="t"+Date.now().toString(36);open.add(id);db.doc("tasks/"+id).set({title:"งานใหม่",group:"",owner:"—",due:"",status:ST[0],link:"",reviewer:"—",reviewed:false}).catch(()=>msg("เพิ่มไม่สำเร็จ"))};col.appendChild(add)}
      items.forEach(([id,v])=>col.appendChild(taskCard(id,v)));board.appendChild(col)});
    m.appendChild(board);
  }else{m.style.maxWidth="760px";$("hint").classList.add("hide");
    const add=el("button","add","+ เพิ่ม paper");add.onclick=()=>{if(!db)return;const id="p"+Date.now().toString(36);open.add(id);db.doc("papers/"+id).set({ord:99,title:"paper ใหม่",ref:"",lang:"",dataset:"",method:"",result:"",limit:"",read:RD[0]}).catch(()=>msg("เพิ่มไม่สำเร็จ"))};
    m.appendChild(add);[...P.entries()].sort((x,y)=>(x[1].ord||0)-(y[1].ord||0)).forEach(([id,v])=>m.appendChild(paperCard(id,v)));
  }}
document.addEventListener("focusout",()=>setTimeout(()=>{if(pending)render()},50));
function tab(v){view=v;$("tb-t").setAttribute("aria-pressed",v==="t");$("tb-p").setAttribute("aria-pressed",v==="p");$("flt").classList.toggle("hide",v!=="t");render()}
$("tb-t").onclick=()=>tab("t");$("tb-p").onclick=()=>tab("p");
$("flt").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if("fo" in b.dataset){fo=b.dataset.fo;[...$("flt").querySelectorAll("[data-fo]")].forEach(x=>x.setAttribute("aria-pressed",x===b))}
  else if("fs" in b.dataset){fs=b.dataset.fs;[...$("flt").querySelectorAll("[data-fs]")].forEach(x=>x.setAttribute("aria-pressed",x===b))}render()});
function watch(col,map){const timer=setTimeout(()=>msg("โหลดช้า ลองรีเฟรชหน้านี้"),10000);
  db.collection(col).onSnapshot(s=>{clearTimeout(timer);msg("");map.clear();s.docs.forEach(d=>map.set(d.id,d.data()));render()},()=>{clearTimeout(timer);msg("อ่านข้อมูลไม่ได้ ต้องเปิดผ่าน claude.ai และมีสิทธิ์แก้ไข")})}
render();
(async()=>{try{db=await claude.use("db")}catch(e){db=null}
  if(!db){db=localDb();$("hint").textContent+=" · โหมดบนเครื่องนี้: ข้อมูลเก็บในเบราว์เซอร์นี้เท่านั้น ไม่ซิงค์กับเพื่อน"}
  watch("tasks",T);watch("papers",P)})();
