/* ---------- actions ---------- */
const A={
libf:d=>{S.lf=d.f;render()},libopen:d=>libOpen(d.id),libdel:d=>{S.lib=libItems().filter(x=>x.id!==d.id);toast('Removed')},
payfee:d=>{feePaid(d.id);toast('Fee paid (demo)')},feepaid:d=>{feePaid(d.id);toast('Marked as paid')},
feeremind:d=>{const s=stu(d.id),f=feeOf(s);addNotif(s.id,'payment','Fee reminder',`${inr(f.amt)} for ${first(s.name)} ${feeDays(f)<0?'was':'is'} due on ${fd(f.due)}.`);toast('Reminder sent')},
vt:d=>{const c=document.querySelector('.chips'),x=c?c.scrollLeft:0;S.vt=d.t;render();const n=document.querySelector('.chips');if(n)n.scrollLeft=x},vopen:d=>{S.vp=false;S.sheet={t:'vid',id:d.id};render()},
vplay:()=>{S.vp=!S.vp;if(S.vp&&S.role==='parent')S.vw[S.sheet.id]=1;const b=document.querySelector('.vpl .pl'),i=document.querySelector('.vpl .vb i');if(b&&i){b.innerHTML=ic(S.vp?'pause':'play',24);i.style.animation='none';i.offsetWidth;i.style.animation='';i.className=S.vp?'upg':'';i.style.width=S.vp?'':'0'}else render()},
upl:()=>{S.up={title:'',topic:'Openings',level:'Beginner',fn:'',url:''};S.sheet={t:'upl'};render()},vset:d=>{S.up[d.k]=d.v;render()},
vpub:()=>{const u=S.up;if(!u||!u.title.trim())return;u.busy=true;render();setTimeout(()=>{if(S.up!==u)return;S.vids.unshift({id:'v'+Date.now(),title:u.title.trim(),topic:u.topic,level:u.level,coach:S.role==='admin'?'Academy Admin':'Rahul Mehta',mins:0,date:iso(new Date()),url:u.url});addNotif(S.child,'announcement','New class video',u.title.trim());S.sheet=null;S.up=null;S.vt='all';toast('Video published. Parents notified')},1200)},
vdel:d=>{S.vids=S.vids.filter(x=>x.id!==d.id);S.sheet=null;toast('Video removed')},
go:d=>{S.view=d.v;S.sheet=null;S._top0=true;if(d.v==='tour')S.tid=null;render()},
role:d=>setRole(d.r),reset:()=>{S=init();S.role=null;render()},
lrole:d=>{S.lr=d.r;render();setTimeout(()=>document.getElementById('otp')?.focus(),50)},lback:()=>{S.lr=null;render()},
fillotp:()=>{const o=document.getElementById('otp');o.value='123456';IN.otp(o)},
child:d=>{S.child=d.id;S.sent=false;render()},
sel:d=>{S.sel=d.d;render()},mon:d=>{S.month=new Date(S.month.getFullYear(),S.month.getMonth()+Number(d.n),1);render()},
rdate:d=>{S.rdate=d.d;S.sent=false;render()},rreason:d=>{S.rreason=d.r;S.sent=false;render()},
sendleave:()=>{const st=stu(S.child);S.leave.unshift({id:'l'+Date.now(),sid:st.id,pid:S.pid,date:S.rdate,reason:S.rreason,note:S.note.trim(),ts:new Date(),seen:false});S.note='';S.sent=true;render()},
nread:d=>{const n=S.notifs.find(x=>x.id===d.id);n.read=true;render()},readall:()=>{S.notifs.forEach(n=>n.pid===S.pid&&(n.read=true));render()},nf:d=>{S.nf=d.f;render()},
pushgo:()=>{S.push=null;S.view='p-notif';render()},
flip:(d,el)=>el.classList.toggle('flip'),
openb:d=>{S.batch=d.id;S.cf='all';S.view='c-att';S._top0=true;render()},
mk:d=>{marks(S.batch)[d.s]=d.v||null;render()},markall:()=>{const m=marks(S.batch);batchStu(S.batch).forEach(s=>{if(m[s.id]!=='excused')m[s.id]='present'});render()},cf:d=>{S.cf=d.f;render()},
review:()=>{S.sheet={t:'review'};render()},
rdnote:d=>{S.sheet={t:'note',id:d.id};render()},
seen:d=>{S.leave.find(x=>x.id===d.id).seen=true;S.sheet=null;toast('Marked as seen')},
qreply:d=>{const l=S.leave.find(x=>x.id===d.id);l.seen=true;addNotif(l.sid,'leave','Coach replied','Coach Rahul: '+d.q);S.sheet=null;toast('Reply sent to parent')},
send:d=>{const bid=S.batch,m=marks(bid),date=todayISO();S.att=S.att.filter(a=>!(a.batch===bid&&a.date===date));batchStu(bid).forEach(s=>{if(m[s.id])S.att.push({sid:s.id,date,batch:bid,status:m[s.id],remark:''})});const list=[];if(d.n==='1'){batchStu(bid).filter(s=>m[s.id]==='absent'||(S.late&&m[s.id]==='late')||(m[s.id]==='excused'&&leaveFor(s.id,date))).forEach(s=>{if(S.off[s.id])return;const ex=m[s.id]==='excused';if(ex)leaveFor(s.id,date).seen=true;addNotif(s.id,ex?'leave':'attendance',ex?`Leave noted for ${first(s.name)}`:`${first(s.name)} was marked ${m[s.id]}`,S.msgs[s.id]||defMsg(s,m[s.id]));list.push(pname(s))})}S.sheet={t:'done',n:list.length,list}; S.off={};S.msgs={};render()},
tf:d=>{S.tf=d.f;render()},
opent:d=>{S.tid=d.id;S.view='tour';const t=curT();S.tab=t.status==='live'?'hall':t.status==='upcoming'&&S.role==='parent'?'register':'overview';S.hr=t.cur||1;S.hf='all';S.sheet=null;S._top0=true;render()},
tab:d=>{S.tab=d.t;S.demo=false;S._top0=true;render()},
hr:d=>{S.hr=Number(d.n);render()},hf:d=>{S.hf=d.f;render()},
tbl:d=>{S.sheet={t:'tbl',n:Number(d.n)};render()},
findme:()=>{const t=curT(),p=t.players.find(x=>x.sid===S.child),r=t.rd[(S.hr||t.cur)-1],b=p&&r.boards.find(x=>x.w===p.id||x.b===p.id);if(!b)return toast(first(stu(S.child).name)+' is not in this round');S.hf='all';S.pin=b.table;render()},
demo:()=>{S.demo=!S.demo;render()},
play:()=>{const t=curT(),r=t.rd[(S.hr||t.cur)-1];if(S.playing)return;const todo=r.boards.filter(b=>!b.res);if(!todo.length)return toast('All boards in this round are finished');S.playing=true;S.demo=false;let i=0;const id=setInterval(()=>{const b=todo[i++];if(!b){clearInterval(id);S.playing=false;S.flash=null;if(r.boards.every(x=>x.res)){r.status='done';if(t.cur>=t.rounds)t.status='completed'}render();return}Object.assign(b,sim(t,[b],Math.random)[0]);S.flash=b.table;render()},420)},
finish:()=>{const t=curT();finishRound(t);S.demo=false;toast('Round '+t.cur+' finished')},
startnext:()=>{const t=curT();if(t.status!=='live')return toast('Tournament is not live');if(t.rd[t.cur-1].status!=='done')finishRound(t);if(t.status==='completed'){S.demo=false;return toast('That was the final round')}const n=t.cur+1;t.cur=n;t.rd[n-1]={no:n,status:'live',boards:pairRound(t,n)};S.hr=n;S.demo=false;toast('Round '+n+' paired')},
regopen:d=>{const t=curT(),k=stu(d.s);S.reg={step:'child',sid:k.id,cat:catOf(k.age),method:'upi',upi:'',card:'',exp:'',cvv:'',cname:'',bank:'',fail:false,terms:false,procMsg:'Contacting bank…'};S.sheet={t:'reg'};render()},
regchild:d=>{S.reg.sid=d.s;S.reg.cat=catOf(stu(d.s).age);render()},regcat:d=>{S.reg.cat=d.c;render()},
regnext:()=>{S.reg.step=S.reg.step==='child'?'review':'pay';render()},
pm:d=>{S.reg.method=d.m;render()},bank:d=>{S.reg.bank=d.b;render()},upiapp:()=>{S.reg.upi='sneha@okbank';render()},testcard:()=>{Object.assign(S.reg,{card:'4242 4242 4242 4242',exp:'12/29',cvv:'123',cname:S.pn});render()},
pay:()=>{const R=S.reg,t=curT();R.step='proc';R.procMsg='Contacting bank…';render();const go=m=>setTimeout(()=>{if(S.reg===R&&S.sheet&&S.sheet.t==='reg'&&R.step==='proc'){R.procMsg=m;render()}},m==='Verifying…'?800:1600);go('Verifying…');go('Confirming…');setTimeout(()=>{if(S.reg!==R||R.step!=='proc')return;if(R.fail){R.step='fail'}else{const k=stu(R.sid),txn='DEMO-'+(100000+Math.random()*899999|0);t.players.push({id:t.id+'p'+String(t.players.length+1).padStart(2,'0'),name:k.name,rating:k.rating,age:k.age,club:'Chesskraft Academy',sid:k.id,cat:R.cat});R.reg={txn};S.regs.unshift({id:txn,tid:t.id,sid:k.id,cat:R.cat,amount:t.fee,txn,ts:new Date()});S.notifs.unshift({id:'n'+txn,pid:S.pid,sid:k.id,type:'payment',title:'Registration confirmed',body:`${first(k.name)} is registered for ${t.name}. Ref ${txn}.`,ts:new Date(),read:false,pushed:true});R.step='ok'}render()},2500)},
retry:()=>{S.reg.fail=false;S.reg.step='pay';render()},chmethod:()=>{S.reg.step='pay';render()},
regdone:()=>{S.sheet=null;S.tab='overview';render()},
toast:d=>toast(d.m),
remind:d=>{addNotif(d.s,'announcement','Attendance reminder',`${first(stu(d.s).name)} missed today's class. Please contact the academy if this is unexpected.`);toast('Reminder sent to parent')},
tologin:()=>{S.land=false;render()},tolanding:()=>{S.land=true;S.lr=null;render()},
signup:d=>{S.su={step:1,pname:'',phone:'',cname:'',age:'',exp:'',goal:'',batch:d.b||'',pre:!!d.b,manual:false,demo:'',terms:false};S._top0=true;render()},
suback:()=>{const u=S.su;if(u.step<=1)S.su=null;else u.step--;S._top0=true;render()},
sunext:()=>{const u=S.su;if(!suValid())return;if(u.step===2&&!u.pre&&!u.manual){const r=recBatch(u);if(u.batch!==r){u.batch=r;u.demo=''}}u.step++;if(u.step===3&&u.batch&&!u.demo)u.demo=demoDates(u.batch)[0]||'';S._top0=true;render()},
suset:d=>{const u=S.su;u[d.k]=d.v;if(d.k==='batch'){u.manual=true;u.demo=demoDates(d.v)[0]||''}render()},
sufinish:()=>{const u=S.su;if(!suValid())return;const id='s'+Date.now(),pid='p'+Date.now(),rat={new:400,basics:600,tour:900}[u.exp];S.students.push({id,name:u.cname.trim(),age:+u.age,batch:u.batch,level:1,prog:0,rating:rat,parent:pid});S.pid=pid;S.pn=u.pname.trim();S.child=id;S.demos.push({sid:id,batch:u.batch,date:u.demo,pn:u.pname.trim(),phone:u.phone});addNotif(id,'announcement','Welcome to Chesskraft',`${first(u.cname)}'s profile is ready. Your free trial is on ${fd(u.demo)} at ${T12(bat(u.batch).time)}.`);u.step=5;S._top0=true;render()},
suenter:()=>{S.su=null;S.land=false;setRole('parent')},
pfk:d=>{S.pf.kind=d.v;render()},
pfpub:()=>{const f=S.pf;if(!f.title.trim())return;S.promos.unshift({id:'pr'+Date.now(),kind:f.kind,title:f.title.trim(),body:f.body.trim(),cta:f.cta.trim()||'Learn more',on:true});S.pf={kind:f.kind,title:'',body:'',cta:''};toast('Promotion is live on the welcome screen')},
pftog:d=>{const p=S.promos.find(x=>x.id===d.id);p.on=!p.on;render()},pfdel:d=>{S.promos=S.promos.filter(x=>x.id!==d.id);render()},
closeov:(d,el,e)=>{if(e.target===el){S.sheet=null;render()}}
};
const IN={su:el=>{const k=el.dataset.k;if(k==='terms')S.su.terms=el.checked;else{if(k==='phone'){el.value=el.value.replace(/\D/g,'').slice(0,10)}S.su[k]=el.value}const b=document.getElementById('sunext');if(b)b.disabled=!suValid()},pf:el=>{S.pf[el.dataset.k]=el.value;const b=document.getElementById('pfpub');if(b)b.disabled=!S.pf.title.trim()},vtitle:el=>{S.up.title=el.value;const b=document.getElementById('vpub');if(b)b.disabled=!el.value.trim()},vfile:el=>{const f=el.files[0];if(!f)return;S.up.fn=f.name;S.up.url=URL.createObjectURL(f);if(!S.up.title)S.up.title=f.name.replace(/\.[^.]+$/,'');render()},otp:el=>{if(el.value==='123456')setRole(S.lr);else if(el.value.length===6){el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),450);el.value=''}},
note:el=>{S.note=el.value;S.sent=false},late:el=>{S.late=el.checked;render()},off:el=>{S.off[el.dataset.s]=!el.checked},msg:el=>{S.msgs[el.dataset.s]=el.value},
terms:el=>{S.reg.terms=el.checked;const b=document.getElementById('paybtn2');if(b)b.disabled=!el.checked},fail:el=>{S.reg.fail=el.checked},
upi:el=>{S.reg.upi=el.value;chk()},card:el=>{el.value=el.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();S.reg.card=el.value;chk()},exp:el=>{let v=el.value.replace(/\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);el.value=v;S.reg.exp=v;chk()},cvv:el=>{S.reg.cvv=el.value.replace(/\D/g,'');chk()},cname:el=>{S.reg.cname=el.value;chk()}};
function chk(){const b=document.getElementById('paybtn');if(b)b.disabled=!regValid(S.reg)}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const f=A[el.dataset.a];if(f)f(el.dataset,el,e)});
document.addEventListener('input',e=>{const el=e.target,f=el.dataset&&IN[el.dataset.in];if(f)f(el)});
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.cc');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.firstElementChild.style.transform=`rotateX(${-y*14}deg) rotateY(${x*18}deg)`});
document.addEventListener('mouseout',e=>{const c=e.target.closest&&e.target.closest('.cc');if(c&&!c.contains(e.relatedTarget))c.firstElementChild.style.transform=''});
window.__ckBack=function(){
  const lb=document.querySelector('body > .ov');
  if(lb){lb.remove();return true;}
  if(S.sheet){S.sheet=null;render();return true;}
  if(S.su){if(S.su.step>1&&S.su.step<5)S.su.step--;else S.su=null;S._top0=true;render();return true;}
  if(!S.role){
    if(S.lr){S.lr=null;render();return true;}
    if(!S.land){S.land=true;render();return true;}
    return false;
  }
  if(S.tid){S.tid=null;S._top0=true;render();return true;}
  if(S.role==='coach'&&S.view==='c-att'){S.view='c-home';S._top0=true;render();return true;}
  const home=S.role==='parent'?'p-home':S.role==='coach'?'c-home':'a-dash';
  if(S.view!==home){S.view=home;S._top0=true;render();return true;}
  return false;
};
S=init();
render();
