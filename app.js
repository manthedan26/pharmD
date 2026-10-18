window.__pdc=1;
let initializeApp,getAuth,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,getFirestore,collection,doc,getDoc,setDoc,deleteDoc,onSnapshot,query,where;
// 1) Paste your Firebase web config here (see README.md)
const cfg={apiKey:"PASTE",authDomain:"PASTE",projectId:"PASTE",appId:"PASTE"};
const ROSTER=[["27/44947","ABAYO Honoline"],["27/45675","ABIKUNDA Parfait"],["27/44240","AMODA Elizabeth Nichole"],["27/45732","ATETE AKAMANZI Leila"],["27/45484","CYUSA Kenny"],["27/44942","DUKUNDIMANA Desange"],["27/45374","GENO RIHIRE NIYOMIZERO Elodie"],["27/44632","HAKIZIMANA Kirenga Kelly"],["27/45594","IGIHOZO Narada"],["27/45410","IGIZENEZA NSHUTI Rene Prince"],["27/43526","IHIRWE Christa"],["27/45663","IKIREZI Juru Nicole"],["27/45368","IMPANO CYUSA Chrispin"],["27/45399","INEZA Mary Belyse"],["27/45390","INEZA TETA Gaelle"],["27/44574","IRADUKUNDA Patrick"],["27/44788","IRADUKUNDA Clemence"],["27/45400","IRAGUHA Marie Therese"],["27/45442","IRASUBIZA Jeannette"],["27/45605","IRASUBUZA Derrick K.Mane"],["27/44496","ISHEMARYASE Jessica"],["27/45685","ISHIMWE Jackson Christian"],["27/45616","ISHIMWE MIGISHA Fritz"],["27/45503","ISIMBI Marcella"],["27/45184","ISINGIZWE Teta Marie Ange"],["27/45418","ITANGIBYIZA Ishimwe Marie Rosine"],["27/45474","ITANGIMBABAZI Aline"],["27/45451","IZERE Parfait"],["27/44801","IZERE CELIA Albine"],["27/45460","IZIBYOSE Ange"],["27/44730","KABALISA HIRWA Anderson"],["27/44789","KABANDA Thierry"],["27/45369","KAZE IKIREZI Armand"],["27/45459","KOMEZUSENGE Eliel"],["27/45165","MANZI Bonheur Brian"],["27/45464","MBABAZI NSEKERA Dorcas"],["27/44883","MUCYO Ines"],["27/45326","MUGISHA Fabrice"],["27/44753","MUGISHA Marua Divine"],["27/45353","MUNANA Lionel"],["27/45597","NAYITURIKI Erina"],["27/44742","NIYIGENA Martin Patience"],["27/45724","NIYIGENA Elisabeth"],["27/44979","NIYIRERA UWASE Edithe"],["27/44853","NIYOKWIZERWA Narada"],["27/45471","NIYOMAHORO Gloria"],["27/42679","NSHIMIYIMANA Emmanuel"],["27/45160","NTAKIYIMANA Benit Frank"],["27/45466","NTIBESHYA Elia"],["27/44835","RUBONEKA INGABIRE Princia"],["27/45426","SHIMWAMANA Ange"],["27/45354","SHUKURU Immaculee"],["27/45362","SIMBI Marie Martine"],["27/45624","SUGIRA Samuel"],["27/45381","UJENEZA Placide"],["27/45550","UMUHOZA Clemence"],["27/44841","UMURERWA Genereuse"],["27/45395","UWASE Yvette"],["27/44974","UWINEZA Carene"],["27/45215","UWIRINGIYIMANA Vedaste"]];
function roster(){return ROSTER.map(r=>({id:rid(r[0]),name:r[1],reg:rid(r[0]),whatsapp:"",archived:false}))}
const SAMPLE=[["Which organ is the main site of drug metabolism?",["Kidney","Liver","Lung","Spleen"],1],["Paracetamol is classified as a(n):",["Antibiotic","Analgesic/antipyretic","Antimalarial","Diuretic"],1],["Which vitamin deficiency causes scurvy?",["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],2],["The study of drug movement through the body is:",["Pharmacodynamics","Pharmacokinetics","Toxicology","Pharmacognosy"],1],["Which route gives 100% bioavailability?",["Oral","Intramuscular","Intravenous","Topical"],2]];
let demo=cfg.apiKey==="PASTE";
let Q=SAMPLE,QT="Pharmacy Basics",picked=false,auth,db,me=null,admin=false,ready=false,signing=false,tab="home",mode="in",edit=null,q="",qs=null,done=null,arm=null,msg="";
const S={students:[],announcements:[],results:[],suggestions:[],resources:[],quizzes:[],polls:[],votes:[],attendance:[],discipline:[],events:[]},subs={};
const $=i=>document.getElementById(i),v=i=>($(i)?.value||"").trim();
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rid=r=>r.trim().toUpperCase().replace(/[\/\s]+/g,"_"),nm=s=>(s||"").trim().toLowerCase();
const note=m=>{msg=m;render()};
const save=c=>{try{localStorage.setItem("pdc_"+c,JSON.stringify(S[c]))}catch{}};
const W=async(c,id,d)=>{id=id||Date.now().toString(36)+Math.random().toString(36).slice(2,6);if(!demo)return setDoc(doc(db,c,id),d);S[c]=S[c].filter(x=>x.id!==id).concat([{...d,id}]);save(c);render()};
const D=async(c,id)=>{if(!demo)return deleteDoc(doc(db,c,id));S[c]=S[c].filter(x=>x.id!==id);save(c);render()};
function sub(c,w){if(subs[c])return;subs[c]=1;onSnapshot(w?query(collection(db,c),where(...w)):collection(db,c),s=>{S[c]=s.docs.map(d=>({...d.data(),id:d.id}));render()},e=>note(e.message))}
const B="https://www.gstatic.com/firebasejs/10.12.2/";
if(!demo)try{({initializeApp}=await import(B+"firebase-app.js"));({getAuth,onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut}=await import(B+"firebase-auth.js"));({getFirestore,collection,doc,getDoc,setDoc,deleteDoc,onSnapshot,query,where}=await import(B+"firebase-firestore.js"));auth=getAuth(initializeApp(cfg));db=getFirestore()}catch(e){demo=true;msg="Could not reach Firebase ("+e.message+"). Running in demo mode on this device."}
if(!demo){
 onAuthStateChanged(auth,async u=>{
  if(signing)return;ready=true;me=null;admin=false;
  if(u){try{
    admin=(await getDoc(doc(db,"admins",u.uid))).exists();
    const p=await getDoc(doc(db,"users",u.uid));
    me=p.exists()?p.data():admin?{name:"Admin",reg:"ADMIN",whatsapp:""}:null;
    if(!me){await signOut(auth);msg="Profile not found. Please sign up with your registration number."}
    else{["announcements","resources","quizzes","polls","votes","events"].forEach(c=>sub(c));if(admin)["students","results","suggestions","attendance","discipline"].forEach(c=>sub(c));else{sub("results",["uid","==",u.uid]);sub("attendance",["reg","==",me.reg]);sub("discipline",["reg","==",me.reg])}}
   }catch(e){msg=e.message}}
  render()});
}else{Object.keys(S).forEach(c=>{try{S[c]=JSON.parse(localStorage.getItem("pdc_"+c))||[]}catch{}});me={name:"Admin (demo)",reg:"ADMIN",whatsapp:""};admin=true;ready=true;if(!S.students.length){S.students=roster();save("students")}}
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

const A={
 go:t=>{tab=t;msg="";render()},
 mode:m=>{mode=m;msg="";render()},
 logout:()=>signOut(auth),
 sendIdea:async()=>{const t=v("it");if(!t)return note("Write your suggestion first.");const an=$("ia").checked;
  await W("suggestions",null,{cat:v("ic"),text:t,name:an?"Anonymous":me.name,date:new Date().toISOString()}).then(()=>note("Thank you! Your suggestion was sent.")).catch(e=>note(e.message))},
 delI:id=>D("suggestions",id),
 loadRoster:async()=>{let n=0;for(const x of roster()){if(!S.students.some(s=>s.id===x.id)){n++;await W("students",x.id,{name:x.name,reg:x.reg,whatsapp:"",archived:false})}}note(n+" students added from the class list.")},
 login:async()=>{try{await signInWithEmailAndPassword(auth,v("em"),v("pw"))}catch{note("Login failed. Check your email and password.")}},
 signup:async()=>{
  const n=v("sn"),r=v("sr"),w=v("sw"),em=v("em"),pw=v("pw");
  if(!n||!r||!em||pw.length<6)return note("Fill all fields. Password needs 6+ characters.");
  signing=true;let u;
  try{u=(await createUserWithEmailAndPassword(auth,em,pw)).user}catch(e){signing=false;return note(e.code==="auth/email-already-in-use"?"That email is already used.":"Sign up failed.")}
  try{
   const s=await getDoc(doc(db,"students",rid(r)));if(!s.exists()||s.data().archived)throw 0;
   await setDoc(doc(db,"users",u.uid),{name:n,reg:rid(r),whatsapp:w,email:em});signing=false;location.reload();
  }catch{await u.delete().catch(()=>{});signing=false;note("Registration number is not on the class list. Ask your class leader.")}},
 post:async()=>{const t=v("at"),b=v("ab");if(!t||!b)return note("Add a title and a message.");
  await W("announcements",null,{title:t,body:b,important:!!$("ai")?.checked,date:new Date().toISOString()}).catch(e=>note(e.message))},
 delA:id=>D("announcements",id),
 startQ:()=>{const n=v("qn"),w=v("qw"),r=v("qr");
  if(!n||!r||!/^\+?[0-9 ]{9,15}$/.test(w))return note("Enter your full name, a valid WhatsApp number and your registration number.");
  if(!admin&&rid(r)!==me.reg)return note("Registration number does not match your account.");
  msg="";qs={n,w,r:rid(r),a:[]};render()},
 pick:s=>{const[i,j]=s.split("-");qs.a[+i]=+j},
 finishQ:async()=>{let s=0;Q.forEach((x,i)=>{if(qs.a[i]===x[2])s++});
  try{await W("results",null,{uid:demo?"demo":auth.currentUser.uid,name:qs.n,whatsapp:qs.w,reg:qs.r,score:s,total:Q.length,quiz:QT,date:new Date().toISOString()});done={name:qs.n,score:s};render()}
  catch(e){note("Could not save your result: "+e.message)}},
 back:()=>{done=null;qs=null;picked=false;render()},
 saveS:async()=>{const n=v("stn"),r=v("str"),w=v("stw");if(!n||!r)return note("Name and registration number are required.");
  const id=edit||rid(r);if(!edit&&S.students.some(s=>s.id===id))return note("That registration number already exists.");
  const old=S.students.find(s=>s.id===id);edit=null;msg="";
  await W("students",id,{name:n,reg:id,whatsapp:w,archived:old?!!old.archived:false}).catch(e=>note(e.message))},
 edit:id=>{edit=id;render();scrollTo(0,0)},cancel:()=>{edit=null;render()},
 arch:id=>{const s=S.students.find(x=>x.id===id);return W("students",id,{name:s.name,reg:s.reg,whatsapp:s.whatsapp||"",archived:!s.archived})},
 rm:id=>{if(arm===id){arm=null;D("students",id)}else{arm=id;render()}},
 imp:async()=>{let n=0;for(const l of v("im").split("\n")){const p=l.split(/[,;\t]/).map(x=>x.trim());
   if(p[0]&&p[1]&&!S.students.some(s=>s.id===rid(p[1]))){n++;await W("students",rid(p[1]),{name:p[0],reg:rid(p[1]),whatsapp:p[2]||"",archived:false})}}note(n+" students imported.")},
 csv:()=>{const rows=[["Name","Reg","WhatsApp","Score","Total","Date"],...S.results.map(r=>[r.name,r.reg,r.whatsapp,r.score,r.total,r.date])];
  const t=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(",")).join("\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download="results.csv";a.click()}
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b&&A[b.dataset.a])A[b.dataset.a](b.dataset.i)});
document.addEventListener("input",e=>{if(e.target.id==="sq"){q=e.target.value;render()}if(e.target.name?.startsWith("q")&&e.target.type==="radio")A.pick(e.target.dataset.i)});

function render(){
 $("out").hidden=!me||demo;
 const nav=$("nav");let h=(demo?'<div class="warn">Demo mode: data stays on this device only. Add your Firebase config in app.js to share with the class.</div>':"")+(msg?`<div class="warn">${esc(msg)}</div>`:""),view;
 if(!ready)view=()=>'<p class="mu">Loading…</p>';
 else if(!me)view=authView;
 else view={home,study,quiz,polls,ideas,students,attend,disc,results,report,me:mine}[tab]||home;
 nav.innerHTML=me?[["home","Home"],["study","Study"],["quiz","Quiz"],["polls","Polls"],["ideas","Ideas"],...(admin?[["students","Students"],["attend","Attend."],["disc","Conduct"],["results","Results"],["report","Report"]]:[["me","Me"]])].map(t=>`<button class="${tab===t[0]?"on":""}" data-a="go" data-i="${t[0]}">${t[1]}</button>`).join(""):"";
 const f=document.activeElement,id=f&&f.id,p=f&&f.selectionStart;
 $("app").innerHTML=h+view();
 if(id&&$(id)){$(id).focus();try{$(id).setSelectionRange(p,p)}catch{}}}
function authView(){const s=mode==="up";
 return`<div class="c"><h2>${s?"Create your account":"Log in"}</h2>${s?'<input id="sn" placeholder="Full name"><input id="sr" placeholder="Registration number"><input id="sw" type="tel" placeholder="WhatsApp number">':""}<input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Password (6+ characters)"><button data-a="${s?"signup":"login"}">${s?"Sign up":"Log in"}</button> <button class="g" data-a="mode" data-i="${s?"in":"up"}">${s?"I have an account":"New student? Sign up"}</button></div>`}
function home(){
 const h=new Date().getHours(),g=h<12?"Good morning":h<18?"Good afternoon":"Good evening",td=new Date().toISOString().slice(0,10),st=admin?null:stats(me.reg);
 const tl=[["study","📚","Study"],["quiz","🧠","Quiz"],["polls","🗳️","Polls"],["ideas","💡","Ideas"],...(admin?[["students","👥","Students"],["attend","✅","Attend."],["disc","🛡️","Conduct"],["report","📊","Report"]]:[["me","📈","Progress"]])];
 const stat=(n,l)=>`<div class="c"><b>${n}</b><div class="mu">${l}</div></div>`,mo=d=>"JanFebMarAprMayJunJulAugSepOctNovDec".slice(3*(+d.slice(5,7)-1),3*+d.slice(5,7));
 const ev=S.events.filter(e=>e.date>=td).sort((a,b)=>a.date>b.date?1:-1).slice(0,6),op=S.polls.find(p=>p.open),rs=sorted(S.resources)[0];
 const an=[...S.announcements].sort((a,b)=>(b.important?1:0)-(a.important?1:0)||(b.date>a.date?1:-1)).slice(0,10);
 return`<div class="hero"><img src="logo.svg" width="56" height="56" alt=""><div><div class="hs">${g}</div><h2>${esc(me.name)}</h2><div class="hs">${admin?"Class administrator":"Reg. "+esc(me.reg)} · B.Pharm Class D · INES Ruhengeri</div></div></div>`
 +`<div class="stats">${admin?stat(S.students.filter(s=>!s.archived).length,"Students")+stat(S.results.length,"Quiz results")+stat(S.suggestions.length,"Ideas"):stat(st.idx??"–","Index")+stat((st.quiz??"–")+"%","Quizzes")+stat((st.att??"–")+"%","Attendance")}</div>`
 +`<div class="tiles">${tl.map(t=>`<button class="tile" data-a="go" data-i="${t[0]}"><span>${t[1]}</span>${t[2]}</button>`).join("")}</div>`
 +(op?`<div class="c"><h3>🗳️ Open poll</h3><p>${esc(op.q)}</p><button data-a="go" data-i="polls">Vote now</button></div>`:"")
 +`<div class="c"><h2>📅 Upcoming</h2>${ev.map(e=>`<div class="row"><div style="display:flex;gap:10px;align-items:center"><div class="db"><b>${esc(e.date.slice(8))}</b>${mo(e.date)}</div><div><b>${esc(e.title)}</b><div class="mu">${esc(e.kind)}</div></div></div>${admin?del("delE",e.id):""}</div>`).join("")||'<div class="mu">No upcoming CATs, meetings or deadlines.</div>'}${admin?`<div class="row" style="display:block"><input id="et" placeholder="CAT, meeting or deadline"><input id="ed" type="date"><select id="ek"><option>CAT</option><option>Exam</option><option>Meeting</option><option>Deadline</option><option>Event</option></select><button data-a="addE">Add to calendar</button></div>`:""}</div>`
 +(admin?`<div class="c"><h2>📢 Post announcement</h2><input id="at" placeholder="Title"><textarea id="ab" rows="3" placeholder="Message to the class"></textarea><label class="mu"><input type="checkbox" id="ai" style="width:auto;margin-right:6px">Mark as important</label><button data-a="post">Post</button></div>`:"")
 +`<div class="c"><h2>📢 Announcements</h2>${an.map(a=>`<div class="row ${a.important?"imp":""}" style="align-items:flex-start"><div>${a.important?'<span class="b warnb">Important</span> ':""}<h3 style="display:inline">${esc(a.title)}</h3><div>${esc(a.body)}</div><div class="mu">${esc(a.date.slice(0,10))}</div></div>${admin?del("delA",a.id):""}</div>`).join("")||'<div class="mu">No announcements yet.</div>'}</div>`
 +(rs?`<div class="c"><h3>📚 Latest in Study Hub</h3><p><b>${esc(rs.title)}</b> <span class="b">${esc(rs.course)}</span></p><button class="g" data-a="go" data-i="study">Open Study Hub</button></div>`:"")}
function quiz(){
 if(!picked&&!done)return quizList();
 if(done)return`<div class="c"><h2>Quiz complete</h2><p>${esc(done.name)}, you scored <b>${done.score} / ${Q.length}</b>. Your result has been recorded.</p><button data-a="back">Back</button></div>`;
 if(!qs)return`<div class="c"><h2>${esc(QT)}</h2><p class="mu">Confirm your details before starting. Your marks are recorded for your class leaders.</p><input id="qn" placeholder="Full name" value="${esc(me.name)}"><input id="qw" type="tel" placeholder="WhatsApp number" value="${esc(me.whatsapp)}"><input id="qr" placeholder="Registration number" value="${esc(me.reg==="ADMIN"?"":me.reg)}"><button data-a="startQ">Start quiz</button></div>`;
 return`<div class="c"><h2>Questions</h2>${Q.map((x,i)=>`<div style="margin-bottom:12px"><b>${i+1}. ${esc(x[0])}</b>${x[1].map((o,j)=>`<label class="o"><input type="radio" name="q${i}" data-i="${i}-${j}" ${qs.a[i]===j?"checked":""}>${esc(o)}</label>`).join("")}</div>`).join("")}<button data-a="finishQ">Submit</button></div>`}
function students(){
 const e=S.students.find(s=>s.id===edit)||{};
 const l=S.students.filter(s=>nm(s.name+s.reg).includes(nm(q))).sort((a,b)=>a.name>b.name?1:-1);
 return`<div class="c"><h2>${edit?"Edit student":"Add student"}</h2><input id="stn" placeholder="Full name" value="${esc(e.name)}"><input id="str" placeholder="Registration number" value="${esc(e.reg)}" ${edit?"disabled":""}><input id="stw" placeholder="WhatsApp number" value="${esc(e.whatsapp)}"><button data-a="saveS">${edit?"Save changes":"Add"}</button>${edit?' <button class="g" data-a="cancel">Cancel</button>':""}</div>
<div class="c"><h2>Import list</h2><p class="mu">One student per line: name, registration number, WhatsApp</p><textarea id="im" rows="3"></textarea><button data-a="imp">Import</button> <button class="g" data-a="loadRoster">Load Class D list (60)</button></div>
<div class="c"><h2>Students (${S.students.length})</h2><input id="sq" placeholder="Search name or reg. number" value="${esc(q)}">${l.length?l.map(s=>`<div class="row"><div><b>${esc(s.name)}</b>${s.archived?' <span class="b">Archived</span>':""}<div class="mu">${esc(s.reg)} · ${esc(s.whatsapp)}</div></div><div><button class="g" data-a="edit" data-i="${s.id}">Edit</button> <button class="g" data-a="arch" data-i="${s.id}">${s.archived?"Restore":"Archive"}</button> <button class="g d" data-a="rm" data-i="${s.id}">${arm===s.id?"Sure?":"Delete"}</button></div></div>`).join(""):'<div class="mu">No students yet. Add one above.</div>'}</div>`}
function results(){
 const l=[...S.results].sort((a,b)=>b.date>a.date?1:-1);
 return`<div class="c"><h2>Quiz results (${l.length})</h2><button class="g" data-a="csv">Export CSV</button><div class="wide"><table><tr><th>Name</th><th>Reg. no.</th><th>WhatsApp</th><th>Score</th><th>Date</th><th>On list</th></tr>${l.map(r=>`<tr><td>${esc(r.name)}</td><td>${esc(r.reg)}</td><td>${esc(r.whatsapp)}</td><td>${r.score}/${r.total}</td><td>${esc(r.date.slice(0,10))}</td><td><span class="b">${S.students.some(s=>!s.archived&&s.id===r.reg)?"Yes":"No"}</span></td></tr>`).join("")}</table></div>${l.length?"":'<div class="mu">No results yet.</div>'}</div>`}
render();
function ideas(){const l=[...S.suggestions].sort((a,b)=>b.date>a.date?1:-1);
 return`<div class="c"><h2>Suggestion box</h2><p class="mu">Share ideas on teaching, communication, discipline or welfare.</p><select id="ic"><option>Teaching and learning</option><option>Communication</option><option>Discipline</option><option>Student welfare</option></select><textarea id="it" rows="3" placeholder="Your idea to improve our class"></textarea><label class="mu"><input type="checkbox" id="ia" style="width:auto;margin-right:6px">Send anonymously</label><button data-a="sendIdea">Send</button></div>`+(admin?`<div class="c"><h2>Suggestions (${l.length})</h2>${l.length?l.map(x=>`<div class="row" style="align-items:flex-start"><div><b>${esc(x.cat)}</b> <span class="mu">· ${esc(x.name)} · ${esc(x.date.slice(0,10))}</span><div>${esc(x.text)}</div></div><button class="g d" data-a="delI" data-i="${x.id}">Delete</button></div>`).join(""):'<div class="mu">No suggestions yet.</div>'}</div>`:"")}
const pct=(a,b)=>b?Math.round(100*a/b):0,uidv=()=>demo?"demo":auth.currentUser.uid,act=()=>S.students.filter(s=>!s.archived).sort((a,b)=>a.name>b.name?1:-1);
const sorted=l=>[...l].sort((a,b)=>b.date>a.date?1:-1),del=(a,i)=>`<button class="g d" data-a="${a}" data-i="${i}">Delete</button>`;
function stats(reg){const R=S.results.filter(r=>r.reg===reg),a=S.attendance.filter(x=>x.reg===reg),d=S.discipline.filter(x=>x.reg===reg);
 const quiz=R.length?Math.round(R.reduce((t,r)=>t+100*r.score/r.total,0)/R.length):null,att=a.length?pct(a.filter(x=>x.status==="P").length,a.length):null,con=Math.max(0,Math.min(100,100+5*d.reduce((t,x)=>t+(+x.points||0),0)));
 const p=[[quiz,.5],[att,.3],[con,.2]].filter(x=>x[0]!==null),w=p.reduce((t,x)=>t+x[1],0);
 return{quiz,att,idx:quiz===null&&att===null?null:Math.round(p.reduce((t,x)=>t+x[0]*x[1],0)/w)}}
function study(){return(admin?`<div class="c"><h2>Add resource</h2><input id="rt" placeholder="Title"><input id="rc" placeholder="Course (e.g. Pharmacology)"><input id="rl" placeholder="Link (Drive, YouTube...)"><textarea id="rn" rows="2" placeholder="Note (optional)"></textarea><button data-a="addR">Add</button></div>`:"")+`<div class="c"><h2>Study Hub</h2>${sorted(S.resources).map(r=>`<div class="row" style="align-items:flex-start"><div><b>${esc(r.title)}</b> <span class="b">${esc(r.course)}</span><div class="mu">${esc(r.note)}</div>${/^https?:\/\//.test(r.link)?`<a href="${esc(r.link)}" target="_blank" rel="noopener" style="color:var(--pr)">Open</a>`:""}</div>${admin?del("delR",r.id):""}</div>`).join("")||'<div class="mu">No resources yet.</div>'}</div>`}
function quizList(){return`<div class="c"><h2>Choose a quiz</h2>${[{id:"sample",title:"Pharmacy Basics (sample)"},...S.quizzes].map(z=>`<div class="row"><b>${esc(z.title)}</b><span><button class="g" data-a="pickQ" data-i="${z.id}">Start</button> ${admin&&z.id!=="sample"?del("delQ",z.id):""}</span></div>`).join("")}</div>`+(admin?`<div class="c"><h2>Create quiz</h2><p class="mu">One question per line: Question|A|B|C|D|correct letter. Example: Main organ of drug metabolism?|Kidney|Liver|Lung|Spleen|B</p><input id="zt" placeholder="Quiz title"><textarea id="zq" rows="5"></textarea><button data-a="addQ">Save quiz</button></div>`:"")}
function polls(){return(admin?`<div class="c"><h2>New poll</h2><input id="pq" placeholder="Question"><textarea id="po" rows="3" placeholder="One option per line"></textarea><button data-a="addP">Create</button></div>`:"")+(sorted(S.polls).map(p=>{const vs=S.votes.filter(x=>x.poll===p.id),show=vs.some(x=>x.id===p.id+"_"+uidv())||!p.open||admin;
 return`<div class="c"><h3>${esc(p.q)}</h3>${p.opts.map((o,i)=>{const n=vs.filter(x=>x.opt===i).length;return show?`<div style="margin:6px 0">${esc(o)} <span class="mu">· ${n} (${pct(n,vs.length)}%)</span><div class="bar" style="width:${pct(n,vs.length)}%"></div></div>`:`<button class="g" style="display:block;width:100%;margin:4px 0" data-a="vote" data-i="${p.id}|${i}">${esc(o)}</button>`}).join("")}<div class="mu">${vs.length} votes${p.open?"":" · closed"}</div>${admin?(p.open?`<button class="g" data-a="closeP" data-i="${p.id}">Close</button> `:"")+del("delP",p.id):""}</div>`}).join("")||'<div class="c mu">No polls yet.</div>')}
function attend(){return`<div class="c"><h2>Take attendance</h2><input id="ad" type="date" value="${new Date().toISOString().slice(0,10)}"><input id="as" placeholder="Course / session"><div style="max-height:50vh;overflow:auto">${act().map(s=>`<label class="o"><input type="checkbox" class="ck" data-r="${s.id}" checked>${esc(s.name)} <span class="mu">${esc(s.reg)}</span></label>`).join("")}</div><button data-a="saveAtt">Save attendance</button></div>`}
function disc(){return`<div class="c"><h2>Record conduct</h2><select id="dr">${act().map(s=>`<option value="${s.id}">${esc(s.name)} (${esc(s.reg)})</option>`).join("")}</select><select id="dt"><option>Positive</option><option>Warning</option></select><input id="dp" type="number" min="1" value="1"><textarea id="dn" rows="2" placeholder="What happened?"></textarea><button data-a="addD">Save</button></div><div class="c"><h2>Recent records</h2>${sorted(S.discipline).slice(0,30).map(x=>`<div class="row"><div><b>${esc(x.reg)}</b> <span class="b">${esc(x.type)} ${x.points>0?"+":""}${x.points}</span><div class="mu">${esc(x.note)} · ${esc(x.date.slice(0,10))}</div></div>${del("delD",x.id)}</div>`).join("")||'<div class="mu">None yet.</div>'}</div>`}
function mine(){const s=stats(me.reg);return`<div class="c"><h2>My progress</h2><div class="stats"><div class="c"><b>${s.idx??"–"}</b><div class="mu">Index</div></div><div class="c"><b>${s.quiz??"–"}%</b><div class="mu">Quizzes</div></div><div class="c"><b>${s.att??"–"}%</b><div class="mu">Attendance</div></div></div><p class="mu">Index = 50% quizzes + 30% attendance + 20% conduct.</p></div><div class="c"><h2>Conduct notes</h2>${sorted(S.discipline).slice(0,5).map(x=>`<div class="row"><div><span class="b">${esc(x.type)} ${x.points>0?"+":""}${x.points}</span> ${esc(x.note)}</div></div>`).join("")||'<div class="mu">No records.</div>'}</div><div class="c"><h2>My quiz results</h2>${sorted(S.results).map(r=>`<div class="row"><span>${esc(r.quiz)}</span><b>${r.score}/${r.total}</b></div>`).join("")||'<div class="mu">No quizzes taken yet.</div>'}</div>`}
function report(){const L=act().map(s=>({s,t:stats(s.id)})),rk=L.filter(x=>x.t.idx!==null).sort((a,b)=>b.t.idx-a.t.idx),avg=k=>{const v=L.map(x=>x.t[k]).filter(x=>x!==null);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):"–"},wk=Date.now()-6048e5,na=S.announcements.filter(a=>new Date(a.date)>wk).length;
 window.__rep=`WEEKLY CLASS REPORT (B.Pharm Class D)\nActive students: ${L.length}\nAverage attendance: ${avg("att")}%\nAverage quiz score: ${avg("quiz")}%\nAnnouncements this week: ${na}\nSuggestions received: ${S.suggestions.length}\nTop students: ${rk.slice(0,3).map(x=>x.s.name).join(", ")||"-"}`;
 const row=x=>`<div class="row"><span>${esc(x.s.name)}</span><b>${x.t.idx}</b></div>`;
 return`<div class="c"><h2>Class report</h2><div class="stats"><div class="c"><b>${avg("att")}%</b><div class="mu">Attendance</div></div><div class="c"><b>${avg("quiz")}%</b><div class="mu">Quizzes</div></div><div class="c"><b>${avg("idx")}</b><div class="mu">Index</div></div></div><button data-a="copyRep">Copy report text</button></div><div class="c"><h2>Recognition board</h2>${rk.slice(0,5).map(row).join("")||'<div class="mu">Not enough data yet.</div>'}</div><div class="c"><h2>Needs support</h2>${rk.filter(x=>x.t.idx<50).slice(-5).map(row).join("")||'<div class="mu">Nobody below 50.</div>'}</div>`}
Object.assign(A,{
 addR:()=>{if(!v("rt"))return note("Add a title.");return W("resources",null,{title:v("rt"),course:v("rc"),link:v("rl"),note:v("rn"),date:new Date().toISOString()})},
 delR:i=>D("resources",i),delQ:i=>D("quizzes",i),delP:i=>D("polls",i),delD:i=>D("discipline",i),
 pickQ:i=>{if(i==="sample"){Q=SAMPLE;QT="Pharmacy Basics"}else{const z=S.quizzes.find(x=>x.id===i);Q=z.items.map(x=>[x.q,x.o,x.a]);QT=z.title}picked=true;qs=null;render()},
 addQ:()=>{const items=v("zq").split("\n").map(l=>l.split("|").map(x=>x.trim())).filter(p=>p.length>=4&&p[0]).map(p=>({q:p[0],o:p.slice(1,-1),a:"ABCDEF".indexOf(p[p.length-1].toUpperCase())})).filter(x=>x.a>-1&&x.a<x.o.length);
  if(!v("zt")||!items.length)return note("Add a title and at least one valid question line.");return W("quizzes",null,{title:v("zt"),items,date:new Date().toISOString()})},
 addP:()=>{const o=v("po").split("\n").map(x=>x.trim()).filter(Boolean);if(!v("pq")||o.length<2)return note("Add a question and 2+ options.");return W("polls",null,{q:v("pq"),opts:o,open:true,date:new Date().toISOString()})},
 vote:x=>{const[p,o]=x.split("|");return W("votes",p+"_"+uidv(),{poll:p,opt:+o,uid:uidv()}).catch(e=>note(e.message))},
 closeP:i=>W("polls",i,(({id,...p})=>({...p,open:false}))(S.polls.find(p=>p.id===i))),
 saveAtt:async()=>{const d=v("ad"),c=v("as");if(!d||!c)return note("Pick a date and a course.");const k=[...document.querySelectorAll(".ck")];
  for(const e of k)await W("attendance",d+"_"+rid(c)+"_"+e.dataset.r,{reg:e.dataset.r,date:d,course:c,status:e.checked?"P":"A"});note("Attendance saved for "+k.length+" students.")},
 addD:()=>{const t=v("dt"),p=Math.abs(+v("dp")||1);return W("discipline",null,{reg:v("dr"),type:t,points:t==="Positive"?p:-p,note:v("dn"),date:new Date().toISOString()})},
 copyRep:()=>navigator.clipboard.writeText(window.__rep).then(()=>note("Report copied. Paste it into WhatsApp.")).catch(()=>note("Copy failed."))
});
Object.assign(A,{addE:()=>{if(!v("et")||!v("ed"))return note("Add a title and a date.");return W("events",null,{title:v("et"),date:v("ed"),kind:v("ek")})},delE:i=>D("events",i)});
