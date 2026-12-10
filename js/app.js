// KORVEX · app logic. Progress is saved in localStorage (key kr_save_v1, same as before).
// Curriculum data lives in curriculum.js (loaded first).
const UNITS=[];let ST=null;CUR.trim().split('\n').forEach(l=>{if(l[0]=='@'){const[t,d]=l.slice(1).trim().split('|');ST={t,d}}
 else if(l[0]=='#'){const[t,tip,tp]=l.slice(1).trim().split('|');UNITS.push({t,tip:tip||'',tp:tp||'',items:[],lad:[],txt:[],st:ST})}
 else if(l.trim()&&'+~'.includes(l[0])){const[ko,en]=l.slice(1).split('|');UNITS[UNITS.length-1][l[0]=='+'?'lad':'txt'].push({ko,en})}
 else if(l.trim()){const[ko,rom,en,ex,exEn]=l.split('|');UNITS[UNITS.length-1].items.push({ko,rom,en,ex:ex||'',exEn:exEn||''})}});

const CORE=UNITS.filter(u=>!u.tp).length;
const LV=[...new Set(UNITS.filter(u=>!u.tp).map(u=>u.st.t))],lvOf=u=>u.tp?5:LV.indexOf(u.st.t)+1;
// ---------- STATE ----------
const KEY='kr_save_v1',$=i=>document.getElementById(i);
let S={eps:[],words:{},np:10,bu:0},Q=[],cur=null,SN=1,B=null;
function migrate(){S.bu=S.bu||0;Object.values(S.words).forEach(o=>{if('pt' in o){delete o.pt;o.en=o.en||''}if(!('en' in o))o.en=''});
 S.eps.forEach(e=>e.lines.forEach(l=>toks(l).forEach(w=>{const o=S.words[w];if(o&&!o.b&&(!o.ex||l.length<o.ex.length))o.ex=l})))}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PT=['에서','에게','한테','으로','부터','까지','은','는','이','가','을','를','에','의','도','로','와','과','만'];
const stem=w=>{if(w.length>2)for(const p of PT)if(w.endsWith(p)&&w.length-p.length>=2)return w.slice(0,-p.length);return w};
const toks=l=>(l.match(/[가-힣]+/g)||[]).map(stem);
try{const x=localStorage.getItem(KEY);if(x){S=JSON.parse(x);migrate()}}catch(e){}
const known=w=>S.words[w]&&S.words[w].box>=3;
const D=[0,1,3,7,14,30,60];
const tabs=['Learn','Import','Vocabulary','Study','Episode','Progress','Write','Save'];
const ICO=['M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.500-1.500-8 0zM12 5.5V19','M12 4v11m0 0-4-4m4 4 4-4M5 20h14','M4 6h16M4 12h16M4 18h10','M4 8l8-4 8 4-8 4zM4 12l8 4 8-4M4 16l8 4 8-4','M7 4l13 8-13 8z','M5 20v-9M12 20V4M19 20v-6','M4 20l1-4L16 5l3 3L8 19zM14 7l3 3','M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6'],SH={2:'Vocab'};
const ic=i=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[i]}"/></svg>`;
const CEL=`<svg class="cele" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke-width="5" stroke-linecap="round"><path d="M24 4a20 20 0 0 1 20 20" stroke="var(--l1)"/><path d="M44 24a20 20 0 0 1-20 20" stroke="var(--l2)"/><path d="M24 44A20 20 0 0 1 4 24" stroke="var(--l3)"/><path d="M4 24A20 20 0 0 1 24 4" stroke="var(--l4)"/><path d="M16 25l5.5 5.5L32.5 18" stroke="var(--fg)" stroke-width="4"/></g></svg>`;
$('nav').innerHTML=tabs.map((t,i)=>`<button onclick="tab(${i})" id="b${i}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICO[i]}"/></svg>${SH[i]?`<span class="lg-l">${t}</span><span class="sh-l">${SH[i]}</span>`:`<span>${t}</span>`}</button>`).join('');
function tab(i){document.body.classList.remove('focus');tabs.forEach((_,j)=>{$('t'+j).style.display=j==i?'':'none';$('b'+j).className=j==i?'on':''});
 const d=(S.log||{})[new Date().toISOString().slice(0,10)]||0;$('today').textContent=d+' cards today';
 if(i==0)basics();if(i==2)vocab();if(i==3)startStudy();if(i==4)epSel();if(i==5)prog();if(i==6)wr()}
const shuf=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const hl=(w,t)=>esc(t).split(w).join(`<mark>${w}</mark>`);
const hl1=(w,t)=>esc(t).replace(w,`<mark>${w}</mark>`);
function say(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const spk=t=>`<button class="g sm spk" data-t="${esc(t)}" onclick="say(this.dataset.t)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>Listen</button>`;

// ---------- BASICS ----------
const ARC=['M24 4a20 20 0 0 1 20 20','M44 24a20 20 0 0 1-20 20','M24 44A20 20 0 0 1 4 24','M4 24A20 20 0 0 1 24 4'];
const GAUGE=L=>`<div class="gg"><svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke-width="5" stroke-linecap="round">${ARC.map((d,k)=>`<path d="${d}" pathLength="100" stroke="var(--bd)"/>`+(L[k]&&L[k].pc?`<path d="${d}" pathLength="100" stroke="var(--l${k+1})" stroke-dasharray="${L[k].pc} 100"/>`:'')).join('')}</g></svg><div><b>${Math.min(S.bu||0,CORE)}</b><small>/ ${CORE}</small></div></div>`;
function levels(done){const g=[];UNITS.forEach((u,i)=>{if(u.tp)return;if(!g.length||g[g.length-1].st!==u.st)g.push({st:u.st,a:i,n:0});g[g.length-1].n++});
 const cap=t=>t?t[0].toUpperCase()+t.slice(1):'';
 return g.map((s,k)=>{const d=Math.max(0,Math.min(s.n,done-s.a)),m=s.st.t.match(/^Level (\d+) · ([^:]+):\s*(.*)$/)||[];return{s,k,d,pc:Math.round(d/s.n*100),num:m[1]||k+1,nm:m[2]||s.st.t,gl:cap(m[3])}})}
function basics(){B=null;document.body.classList.remove('focus');const done=Math.min(S.bu||0,CORE),n=S.bu||0,u=n<CORE?UNITS[n]:null,due=Object.values(S.words).filter(o=>o.en&&o.due<=Date.now()).length,ti=WTK.findIndex(k=>wUnlocked(k)&&!(S.wr&&S.wr[k.id]&&S.wr[k.id].ok)),r=[[`Review <b>${due}</b> cards`,'tab(3)',3]];
 if(u)r.push([`New: <b>${esc(u.t)}</b>`,`startUnit(${n})`,0]);if(ti>=0)r.push([`Write: <b>${esc(WTK[ti].t)}</b>`,`tab(6);wOpen(WTK[${ti}].id)`,6]);
 const L=levels(done);
 $('bs').innerHTML=`<div class="bento"><div class="tile hero lv1"><h2>Today<span class="ko-d" lang="ko">오늘</span></h2><span>about 15 minutes</span>${r.map(x=>`<button class="task" onclick="${x[1]}">${ic(x[2])}<span>${x[0]}</span><i>Start</i></button>`).join('')}</div><div class="tile gauge">${GAUGE(L)}<p class="mut">units on your path. Words come in order of usefulness, and every sentence only uses words you already met.</p></div></div>`+stagesHTML(L)+libHTML();
 document.querySelectorAll('.rail').forEach(e=>{const c=e.querySelector('.now');if(c&&e.scrollWidth>e.clientWidth)e.scrollLeft=Math.max(0,c.offsetLeft-4)})}
function unitHTML(u,i,done){const lib=!!u.tp,st=lib?((S.lib||{})[u.t]?'done':'now'):(i<done?'done':i==done?'now':'lock');
 return `<div class="un ${st}"><div class="dot">${st=='done'?'✓':lib?'•':i+1}</div><b>${esc(u.t)}</b><div class="mut serif">${u.items.slice(0,4).map(x=>x.ko).join(' · ')}</div>${st=='now'?`<button class="p sm" onclick="startUnit(${i})">Start · ${u.items.length} words</button>`:st=='done'?`<button class="g sm" onclick="startUnit(${i})">Practice again</button>`:`<button class="g sm" onclick="startUnit(${i})">Study anyway</button>`}</div>`}
function stagesHTML(L){return `<div class="lanes">`+L.map(x=>{const s=x.s;return `<div class="lane lv${x.k+1}${x.d==s.n?' fin':''}"><header><span class="ring" style="--p:${x.pc}"><b>${x.num}</b></span><div><b>${esc(x.nm)}</b><small>${esc(x.gl)}</small></div><span class="cnt">${x.d}/${s.n}</span></header><p class="lg">${esc(s.st.d)}</p><div class="rail">${UNITS.slice(s.a,s.a+s.n).map((u,j)=>unitHTML(u,s.a+j,Math.min(S.bu||0,CORE))).join('')}</div></div>`}).join('')+`</div>`}
function libHTML(){const E=new Set();S.eps.forEach(e=>e.lines.forEach(l=>toks(l).forEach(w=>E.add(w))));const Ea=[...E],tp=new Map();
 UNITS.forEach((u,i)=>{if(!u.tp)return;let o=tp.get(u.tp);if(!o){o={n:u.tp,us:[],hit:0,tot:0};tp.set(u.tp,o)}o.us.push(i);u.items.forEach(x=>{o.tot++;if(E.has(x.ko)||(x.ko.length>2&&x.ko.endsWith('다')&&Ea.some(w=>w.startsWith(x.ko.slice(0,-1)))))o.hit++})});
 const L=[...tp.values()];if(Ea.length)L.sort((p,q)=>q.hit-p.hit);
 return `<div class="stg"><b>Library</b><div class="mut">Open any topic when you need it, in any order. ${Ea.length?'Topics with the most words from your episodes come first.':'Import an episode and the topics will be ordered by what you actually hear.'}</div></div><div class="topics">`+L.map(o=>{const dn=o.us.filter(i=>(S.lib||{})[UNITS[i].t]).length;return `<details class="topic"><summary><b>${esc(o.n[0].toUpperCase()+o.n.slice(1))}</b><span class="mut">${dn}/${o.us.length} units${o.hit?' · '+o.hit+' words in your episodes':''}</span></summary><div class="rail">${o.us.map(i=>unitHTML(UNITS[i],i,0)).join('')}</div></details>`}).join('')+`</div>`}
function startUnit(i){const it=UNITS[i].items,q=[];
 for(let k=0;k<it.length;k+=3){const g=it.slice(k,k+3);g.forEach(x=>q.push({t:'learn',x}));shuf(g).forEach(x=>q.push({t:'w',x}))}
 shuf(it).forEach(x=>q.push({t:'r',x}));shuf(it.filter(x=>x.ex&&x.exEn)).slice(0,4).forEach(x=>q.push({t:'s',x}));
 it.forEach(x=>{if(!x.ex){let b=null;S.eps.forEach(e=>e.lines.forEach(l=>{if(toks(l).includes(x.ko)&&(!b||l.length<b.length))b=l}));if(b){x.ex=b;x.exEn=''}}});
 const U=UNITS[i];if(U.lad.length){q.push({t:'grow'});U.lad.filter(x=>x.ko.split(' ').length>=3).slice(-3).forEach(x=>q.push({t:'b',ko:x.ko,en:x.en}))}
 if(U.txt.length)q.push({t:'read'});
 B={i,q,n:q.length,miss:new Set(),seen:UNITS.slice(0,i).flatMap(u=>u.items)};bNext()}
function bNext(){document.body.classList.add('focus');const s=B.cur=B.q.shift();if(!s)return bEnd();
 const pct=Math.max(0,Math.round((B.n-B.q.length-1)/B.n*100)),u=UNITS[B.i];
 const top=`<div class="row sp"><button class="g sm" onclick="basics()">Units</button><span class="mut">${esc(u.t)}</span></div><div class="pb"><i style="width:${pct}%"></i></div>`;
 let h;const x=s.x;
 if(s.t=='learn'){if(!B.seen.includes(x))B.seen.push(x);
  h=`<div class="lc"><div class="tag">New word</div><div class="big">${esc(x.ko)}</div><div class="c">${spk(x.ko)}</div><div class="en">${esc(x.en)}</div><div class="mut">${esc(x.rom)}</div>${x.ex?`<div class="sen">${hl1(x.ko,x.ex)}<div class="tr">${esc(x.exEn)}</div></div>${spk(x.ex).replace('class="g sm"','class="g sm" style="display:block;margin:0 auto"')}`:''}${u.tip&&x===u.items[0]?`<div class="tip">${esc(u.tip)}</div>`:''}<button class="p w" onclick="bNext()">Next</button></div>`}
 else if(s.t=='grow'){h=`<div class="tag">Make it longer</div><p class="mut c">Each line adds one piece. Read them from top to bottom.</p>${u.lad.map(y=>`<div class="sen" style="font-size:20px;margin:10px 0">${esc(y.ko)}<div class="tr">${esc(y.en)}</div></div>`).join('')}<button class="p w" onclick="bNext()">Next</button>`}
 else if(s.t=='read'){h=`<div class="tag">Your text</div><p class="mut c">Read it first, then check the translation.</p><div class="sen" style="font-size:20px;text-align:left">${u.txt.map(y=>`<p style="margin:8px 0">${esc(y.ko)}</p>`).join('')}</div><div id="rt" class="mut" style="display:none">${u.txt.map(y=>`<p style="margin:4px 0">${esc(y.en)}</p>`).join('')}</div><button class="g w" onclick="$('rt').style.display='';this.remove()">Show translation</button><button class="p w" onclick="bNext()">Next</button>`}
 else if(s.t=='b'){const tk=s.ko.split(' ');B.bd={tk,p:[],ko:s.ko};h=`<div class="tag">Build the sentence</div><div class="en" style="font-size:20px;margin:12px 0">${esc(s.en)}</div><div class="sen" id="ba" style="min-height:64px;border-bottom:2px dashed var(--bd)"></div><div class="row" style="justify-content:center" id="bk">${shuf(tk.map((t,k)=>[t,k])).map(([t,k])=>`<button class="serif tok" data-i="${k}" onclick="bTap(this)">${esc(t)}</button>`).join('')}</div><div id="bt" style="margin-top:10px"></div>`}
 else{let big,q,ok,ops;const P=B.seen;
  if(s.t=='w'){big=`<div class="big">${esc(x.ko)}</div>`;q='What does it mean?';ok=x.en;ops=P.map(y=>y.en)}
  else if(s.t=='r'){big=`<div class="en" style="font-size:30px;margin:14px 0">${esc(x.en)}</div>`;q='Which word is it?';ok=x.ko;ops=P.map(y=>y.ko)}
  else{big=`<div class="sen">${esc(x.ex)}</div>`;q='What does the sentence mean?';ok=x.exEn;ops=P.filter(y=>y.ex).map(y=>y.exEn)}
  const o=shuf([...new Set(ops.filter(t=>t!=ok))]).slice(0,3),opts=shuf(o.concat(ok));
  h=`<div class="tag">${q}</div>${big}<div class="opts">${opts.map(t=>`<button data-t="${esc(t)}" data-ok="${esc(ok)}" onclick="bPick(this)">${esc(t)}</button>`).join('')}</div><div id="bt"></div>`}
 $('bs').innerHTML=`<div class="card lv${lvOf(u)}">${top}${h}</div>`}
function bTap(b){const d=B.bd;d.p.push(+b.dataset.i);b.disabled=true;b.style.opacity=.3;const t=d.p.map(i=>d.tk[i]).join(' ');$('ba').textContent=t;
 if(d.p.length==d.tk.length){const ok=t==d.ko;$('bk').style.display='none';$('ba').style.color=ok?'var(--ok)':'var(--bad)';
  $('bt').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Correct!':'Correct order:'}</b>${ok?'':'<span class="serif">'+esc(d.ko)+'</span>'}</div><button class="p w" onclick="bNext()">Next</button>`}
 else $('bt').innerHTML='<div class="row" style="justify-content:center"><button class="g sm" onclick="bUndo()">Undo</button></div>'}
function bUndo(){const d=B.bd,i=d.p.pop();if(i===undefined)return;const b=document.querySelector(`#bk [data-i="${i}"]`);b.disabled=false;b.style.opacity=1;$('ba').textContent=d.p.map(j=>d.tk[j]).join(' ');if(!d.p.length)$('bt').innerHTML=''}
function bPick(b){const s=B.cur,ok=b.dataset.t==b.dataset.ok;
 document.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(x.dataset.t==x.dataset.ok)x.classList.add('right')});
 if(!ok){b.classList.add('wrong');B.miss.add(s.x.ko);if(!s.r)B.q.splice(Math.min(2,B.q.length),0,{t:s.t,x:s.x,r:1});B.n++}
 const x=s.x;$('bt').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Correct!':'Not quite.'}</b><span class="serif">${esc(x.ko)}</span> ${esc(x.rom)} = ${esc(x.en)}</div><button class="p w" onclick="bNext()">Next</button>`}
function bEnd(){const u=UNITS[B.i],now=Date.now();
 u.items.forEach(x=>{const m=B.miss.has(x.ko),o=S.words[x.ko]||(S.words[x.ko]={f:0,base:'',box:0,n:0,due:0});
  Object.assign(o,{en:x.en,rom:x.rom,b:1,ex:x.ex,exEn:x.exEn});if(!o.n){o.n=1;o.box=m?0:1;o.due=m?0:now+864e5}else if(m)o.due=0});
 const lb=!!u.tp,first=!lb&&B.i==(S.bu||0);if(first)S.bu=B.i+1;if(lb){S.lib=S.lib||{};S.lib[u.t]=1}save();
 const nx=B.i+1<UNITS.length;
 $('bs').innerHTML=`<div class="card lv${lvOf(u)}">${CEL}<div class="tag">Unit complete</div><h2 style="text-align:center;margin:6px 0">${esc(u.t)}</h2><p class="mut c">${B.miss.size?B.miss.size+' tricky words will come back in Study soon. ':''}The rest return tomorrow.</p>
 <b>You can now read</b>${u.txt.length?u.txt.map(y=>`<div class="sen" style="font-size:20px;margin:10px 0">${esc(y.ko)}<div class="tr">${esc(y.en)}</div></div>`).join(''):u.items.filter(x=>x.ex).map(x=>`<div class="sen" style="font-size:20px;margin:10px 0">${hl1(x.ko,x.ex)}<div class="tr">${esc(x.exEn)}</div></div>`).join('')}
 <div class="row" style="justify-content:center;margin-top:12px">${nx&&first?`<button class="p" onclick="startUnit(${B.i+1})">Next unit</button>`:''}<button class="g" onclick="basics()">All units</button><button class="g" onclick="tab(3)">Go to Study</button></div></div>`;B=null}

// ---------- WRITING TASKS ----------
const TT=new Map(),WTK=[];UNITS.forEach(u=>{if(u.tp)u.items.forEach(x=>TT.set(x.ko,u.tp))});
const taught=x=>!!(S.words[x.ko]&&S.words[x.ko].b);
G.forEach((g,i)=>{const k=UNITS.findIndex(u=>u.t.startsWith(g[0]));if(k>=0)WTK.push({id:'g'+i,t:g[1],p:g[2],f:g[3],ms:g[4],nw:g[5],m:MOD['g'+i],req:[UNITS[k]],lbl:UNITS[k].t,bank:UNITS.slice(Math.max(0,k-2),k+1)})});
[['s0','Order food','Library: Eating out','Order a meal and ask for water.','___ 주세요. · ___ 있어요?',['eating out','lunch and dinner'],['안녕하세요. 밥 주세요. 물도 주세요.','Hello. Please give me a meal. And water too.']],['s1','Shopping','Library: Supermarket','Ask for things and what they cost.','이거 얼마예요? · ___ 주세요.',['supermarket'],['이거 얼마예요? 이거 주세요. 물도 있어요?','How much is this? I\'ll take this. Do you have water too?']]].forEach(c=>{const us=UNITS.filter(u=>c[5].includes(u.tp));if(us.length)WTK.push({id:c[0],t:c[1],p:c[3],f:c[4],ms:3,nw:6,m:c[6],req:us,lbl:c[2],bank:us})});
function tset(){const T=new Set(),St=new Set();Object.entries(S.words).forEach(([k,o])=>{if(!o.b)return;k.split(/[ \/]+/).forEach(p=>{const q=p.replace(/[^가-힣]/g,'');if(!q)return;T.add(q);if(q.length>1&&q.endsWith('다'))St.add(q.slice(0,-1))})});return{T,St}}
function wcls(t,X){if(X.T.has(t))return'k';const n=t.length,ok=[1];for(let i=1;i<=n;i++){ok[i]=0;for(let j=0;j<i&&!ok[i];j++)if(ok[j]&&X.T.has(t.slice(j,i)))ok[i]=1}if(ok[n])return'k';for(const s of X.St)if(n>s.length&&t.startsWith(s))return'c';return S.words[t]?'o':'u'}
function wUnlocked(k){const its=k.req.flatMap(u=>u.items),d=its.filter(taught).length;return k.frac?d>=its.length*k.frac:d==its.length}
let WC=null;
function wr(){WC=null;$('wv').className='wl';S.wr=S.wr||{};const done=WTK.filter(k=>S.wr[k.id]&&S.wr[k.id].ok).length;
 $('wv').innerHTML=`<h2>Write</h2><p class="mut lead">Writing is how words stick. Each task unlocks when you have learned its words, and checks that you only use words you know. ${done}/${WTK.length} done.</p>`+WTK.map(k=>{const u=wUnlocked(k),d=S.wr[k.id];return `<div class="un ${d&&d.ok?'done':u?'now':'lock'}"><div class="dot">${d&&d.ok?'✓':'✎'}</div><div class="ub"><b>${esc(k.t)}</b><div class="mut">${u?esc(k.p):'Unlocks after: '+esc(k.lbl)}</div>${u?`<button class="${d&&d.ok?'g sm':'p'}" onclick="wOpen('${esc(k.id).replace(/'/g,"\\'")}')">${d?'Open':'Start'}</button>`:''}</div></div>`}).join('')}
function wOpen(id){const k=WTK.find(x=>x.id==id);WC=k;$('wv').className='';const d=S.wr[id],bank=[...new Map(k.bank.flatMap(u=>u.items).filter(taught).map(x=>[x.ko,x])).values()];
 $('wv').innerHTML=`<div class="row sp"><button class="g sm" onclick="wr()">Tasks</button><b>${esc(k.t)}</b></div><p>${esc(k.p)}</p>${k.f?`<p class="mut serif">Patterns: ${esc(k.f)}</p>`:''}<p class="mut">Goal: ${k.ms}+ sentences, ${k.nw}+ words you've learned${k.tp?', 4+ from this topic':''}${k.cap?', 3+ topics':''}.</p>${bank.length?`<div class="mut">Word bank</div><div class="serif" style="line-height:2">${bank.map(x=>`<span title="${esc(x.en)}" style="margin-right:10px">${esc(x.ko)} <small class="mut">${esc(x.en)}</small></span>`).join('')}</div>`:''}<textarea id="wx" placeholder="한국어로 쓰세요…" style="margin-top:10px">${d?esc(d.t):''}</textarea><button class="p w" onclick="wcheck()">Check my text</button><div id="wo"></div>`}
function wcheck(){const k=WC,v=$('wx').value,X=tset(),sn=v.split(/[.!?。\n]+/).filter(s=>/[가-힣]/.test(s)).length,tk=toks(v),c={k:0,c:0,o:0,u:0},tp=new Set();let tw=0;
 const hh=tk.map(t=>{const q=wcls(t,X);c[q]++;const p=TT.get(t);if(p)tp.add(p);if(k.tp&&p==k.tp)tw++;return `<span class="w${q}">${esc(t)}</span>`}).join(' ');
 const kn=c.k+c.c,ok=sn>=k.ms&&kn>=k.nw&&(!k.tp||tw>=4)&&(!k.cap||tp.size>=k.cap);
 S.wr[k.id]={t:v,ok,d:new Date().toISOString().slice(0,10)};save();
 const rows=[['Sentences',sn,k.ms],['Learned words',kn,k.nw]];if(k.tp)rows.push(['Topic words',tw,4]);if(k.cap)rows.push(['Topics mixed',tp.size,k.cap]);
 const pr='I am learning Korean (beginner). Please correct this text I wrote. Task: '+k.p+'\n\nExplain my mistakes simply in Portuguese, then give a corrected version that uses only simple words.\n\n'+v;
 $('wo').innerHTML=`<div class="card" style="margin-top:12px"><div class="wd serif" style="font-size:20px;line-height:2">${hh||'—'}</div><p class="mut"><span class="wk">green</span> learned · <span class="wo">yellow</span> seen in an episode · <span class="wu">red</span> not learned yet</p>${rows.map(r=>`<div>${r[1]>=r[2]?'✓':'○'} ${r[0]}: ${r[1]}/${r[2]}</div>`).join('')}<p><b>${ok?'Task complete!':'Keep going: reach the goals above, then check again.'}</b></p>${k.m?`<details><summary>Model answer</summary><div class="sen serif" style="font-size:18px;text-align:left">${esc(k.m[0])}<div class="tr">${esc(k.m[1])}</div></div></details>`:''}<button class="g" id="wp">Copy text for review by Claude</button> <button class="g" onclick="wr()">Tasks</button></div>`;
 $('wp').onclick=()=>{try{navigator.clipboard.writeText(pr)}catch(e){}$('wp').textContent='Copied'}}

// ---------- IMPORT / VOCAB ----------
function clean(txt){return txt.split(/\r?\n/).map(l=>l.replace(/<[^>]*>|\[[^\]]*\]|\([^)]*\)|♪/g,'').trim())
 .filter(l=>!/^\d+$/.test(l)&&!/-->/.test(l)&&/[가-힣]/.test(l))}
function addEp(name,lines){if(!lines.length){alert('No Korean sentences found.');return}
 S.eps.push({name,lines});
 lines.forEach(l=>toks(l).forEach(w=>{const o=S.words[w]||(S.words[w]={f:0,en:'',rom:'',base:'',box:0,n:0,due:0,ex:l});o.f++;if(!o.b&&(!o.ex||l.length<o.ex.length))o.ex=l}));
 save();$('imv').textContent=`Episode "${name}" added: ${lines.length} sentences, ${Object.keys(S.words).length} words in total.`;tab(2);if(GM.k&&GM.auto)gfill()}
$('f').onchange=async e=>{const f=e.target.files[0];if(!f)return;const t=await f.text();
 if(f.name.endsWith('.json')){try{const j=JSON.parse(t);
  if(j.words&&j.eps){alert('This is a progress file. Load it in the Save tab.');return}
  const arr=[];(function w(x){if(typeof x=='string')arr.push(x);else if(x&&typeof x=='object')Object.values(x).forEach(w)})(j);
  return addEp(f.name,clean(arr.join('\n')))}catch(er){alert('Invalid JSON')}}
 addEp(f.name,clean(t))};
function paste(){const t=$('pt').value;if(t.trim())addEp('Pasted text '+(S.eps.length+1),clean(t));$('pt').value=''}
$('np').value=S.np||10;$('np').onchange=()=>{S.np=+$('np').value||10;save()};
function dl(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));
 a.download='korvex-progress-'+new Date().toISOString().slice(0,10)+'.json';a.click()}
const sorted=()=>Object.keys(S.words).sort((a,b)=>S.words[b].f-S.words[a].f);
function vocab(){gc();const q=$('q').value.trim().toLowerCase();
 $('vt').innerHTML=sorted().filter(w=>!q||w.includes(q)||(S.words[w].en||'').toLowerCase().includes(q)).slice(0,150).map(w=>{const o=S.words[w];
 return `<tr><td style="font-size:20px" class="serif">${esc(w)}<div class="mut">${o.f}×</div></td><td><input data-k="${esc(w)}" data-f="en" placeholder="meaning (English)" value="${esc(o.en)}"><input data-k="${esc(w)}" data-f="rom" placeholder="romanization" value="${esc(o.rom)}"></td></tr>`}).join('')||'<tr><td class="mut">Import an episode first.</td></tr>'}
$('vt').oninput=e=>{const k=e.target.dataset.k;if(k){S.words[k][e.target.dataset.f]=e.target.value;save()}};
function expP(){const ws=sorted().filter(w=>!S.words[w].en);
 if(!ws.length){$('ex').textContent='All words already have a meaning!';return}
 const out={instruction:'You are a Korean teacher for English speakers. Fill in each item of "words" with: base (dictionary form), en (short English meaning), rom (romanization). Return ONLY a downloadable .json file containing an array [{"ko":"...","base":"...","en":"...","rom":"..."}], keeping "ko" exactly as in the original. Use the ex field (sentence) to pick the right sense.',
 words:ws.map(w=>({ko:w,ex:S.words[w].ex}))};
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}));
 a.download='pending-words.json';a.click();$('ex').textContent=ws.length+' words exported.'}
function applyTr(txt){const j=JSON.parse(txt.replace(/```json|```/g,'').trim());const a=Array.isArray(j)?j:(j.words||j.palavras||[]);let n=0;
 a.forEach(x=>{const o=S.words[x.ko];if(o&&x.en){o.en=x.en;o.rom=x.rom||o.rom;o.base=x.base||o.base;n++}});save();return n}
$('fi').onchange=async e=>{const f=e.target.files[0];if(!f)return;
 try{$('ex').textContent=applyTr(await f.text())+' words updated.';vocab()}catch(er){$('ex').textContent='Invalid file.'}};
function mkPrompt(){const ws=sorted().filter(w=>!S.words[w].en).slice(0,60);
 $('pr').value=ws.length?`You are a Korean teacher for English speakers. For each item below (it may be a conjugated form or have a particle attached), reply ONLY with a JSON array, no extra text: [{"ko":"exact item","base":"dictionary form","en":"short English meaning","rom":"romanization"}]\n\nItems:\n`+ws.map(w=>`${w} (ex.: ${S.words[w].ex})`).join('\n'):'All words already have a meaning!'}
function cp(){$('pr').select();try{navigator.clipboard.writeText($('pr').value)}catch(e){document.execCommand('copy')}}
function imp(){try{const a=JSON.parse($('rs').value.replace(/```json|```/g,'').trim());let n=0;
 a.forEach(x=>{const o=S.words[x.ko];if(o){o.en=x.en||o.en;o.rom=x.rom||o.rom;o.base=x.base||o.base;n++}});
 save();$('im').textContent=n+' words updated.';$('rs').value='';vocab()}catch(e){$('im').textContent='Invalid JSON.'}}

// ---------- STUDY ----------
const isHard=w=>{const o=S.words[w];return w.length<=1||(o.m||0)>=2||/^(to be|be |same|like|as |very|really|just|only|also|even|still|already|that|this|what|how|why|if|surely|indeed|always|never)\b/i.test(o.en||'')};
// Example for a card: basics words use their own tiny sentence; episode words only get a
// SHORT line (max 22 chars) whose other words you have already studied. Otherwise none.
function exFor(w){const o=S.words[w];if(o.b)return o.ex?{k:o.ex,e:o.exEn}:null;let best=null;
 S.eps.forEach(e=>e.lines.forEach(l=>{if(l.length>22||(best&&l.length>=best.length))return;const t=toks(l);
  if(t.includes(w)&&t.every(x=>x==w||(S.words[x]&&S.words[x].n>0)))best=l}));return best?{k:best}:null}
function startStudy(){document.body.classList.add('focus');const now=Date.now(),ws=Object.keys(S.words).filter(w=>S.words[w].en),np=S.np||10;
 const dueAll=ws.filter(w=>S.words[w].n>0&&S.words[w].due<=now).sort((a,b)=>S.words[a].due-S.words[b].due),due=dueAll.slice(0,np).map(w=>({w,m:modeFor(w)})),room=Math.max(0,np-due.length);
 const pool=ws.filter(w=>!S.words[w].n).sort((a,b)=>(!!exFor(b)-!!exFor(a))||S.words[b].f-S.words[a].f);
 const nE=pool.filter(w=>!isHard(w)),nH=pool.filter(isHard);
 let h=nH.slice(0,Math.floor(room/3)),e=nE.slice(0,room-h.length);h=nH.slice(0,room-e.length);
 const mix=[];while(e.length||h.length){mix.push(...e.splice(0,2));mix.push(...h.splice(0,1))}
 Q=due.concat(mix.map(w=>({w,m:isHard(w)?'intro':'card'})));SN=Math.max(1,Q.length);
 BS={nd:due.length,nn:mix.length,dueLeft:dueAll.length-due.length,poolLeft:pool.length-mix.length,tot:ws.length,kn:ws.filter(w=>S.words[w].box>=3).length};next()}
let BS={nd:0,nn:0};
const statsBar=()=>`<div class="sbar"><span>${BS.nd} to review</span><span>${BS.nn} new</span><span>${BS.kn}/${BS.tot} words learned</span></div>`;
const fmtD=d=>d<=0?'<1d':d+'d';
// SRS: grade 0 Again, 1 Hard, 2 Good, 3 Easy -> new box and interval (days)
function nxt(o,g){let b=o.box||0;if(g==0)return{box:0,d:0};
 if(g==1){b=Math.max(1,b);return{box:b,d:Math.max(1,Math.round(D[b]*.6))}}
 b=Math.min(6,b+(g==3?2:1));return{box:b,d:D[b]}}
function next(){cur=Q.shift();const c=$('st');
 if(!cur){const sem=Object.keys(S.words).filter(w=>!S.words[w].en).length,nb=S.bu||0;
  const more=(BS.dueLeft||0)+(BS.poolLeft||0);
  c.innerHTML=`<h2 class="c">${BS.nd+BS.nn>0?'Block complete!':'All done for now'}</h2>${BS.nd+BS.nn>0?`<div class="sbar"><span>${BS.nd} reviewed</span><span>${BS.nn} new</span><span>${BS.dueLeft||0} reviews waiting</span><span>${BS.poolLeft||0} new waiting</span></div>`:''}<p class="mut c">${sem?sem+' episode words have no meaning yet (Vocabulary tab). ':''}${nb<UNITS.length?'A new lesson unit is a good next step.':'Come back later for your reviews.'}</p><div class="row" style="justify-content:center">${nb<UNITS.length?'<button class="p" onclick="tab(0)">Open Learn</button>':''}${more?`<button class="p" onclick="startStudy()">Next block of ${S.np||10}</button>`:''}<button class="g" onclick="startPart()">Practice particles</button></div>`;return}
 const o=S.words[cur.w],w=cur.w,E=exFor(w),left=new Set(Q.map(x=>x.w).concat(w)).size,dn=Math.max(0,SN-left),pct=Math.round(dn/SN*100),
 head=`<div class="pb"><i style="width:${pct}%"></i></div><div class="mut c"><b>Word ${Math.min(SN,dn+1)} of ${SN}</b></div>${statsBar()}<div class="mut c">${cur.m=='intro'?'New and tricky: just look first':cur.m=='mc'?'Pick the meaning':cur.m=='rc'?'Recall: type it in Korean':cur.m=='cz'?'Fill the blank':o.n?'Review':'New word'}</div>`,
 ex=E?`<div class="sen">${hl(w,E.k)}</div>`:'<div class="mut c" style="margin:14px 0">No short example yet. One appears once you know more words.</div>';
 if(cur.m=='intro'){c.innerHTML=head+`<div class="big">${esc(w)}</div><div class="c">${spk(w)}</div><div class="en">${esc(o.en)}</div><div class="mut c">${esc(o.rom)} ${o.base?'· base: '+esc(o.base):''}</div>${E?`<div class="sen">${hl(w,E.k)}${E.e?`<div class="tr">${esc(E.e)}</div>`:''}</div>`:ex}<button class="p w" onclick="Q.splice(Math.min(3,Q.length),0,{w:cur.w,m:'mc'});next()">Got it</button>`;return}
 if(cur.m=='mc'){const others=[...new Set(Object.keys(S.words).filter(x=>x!=w&&S.words[x].en).map(x=>S.words[x].en))].filter(t=>t!=o.en);
  if(!others.length){cur.m='card';Q.unshift(cur);return next()}
  const opts=shuf(shuf(others).slice(0,3).concat(o.en));
  c.innerHTML=head+`<div class="big">${esc(w)}</div>${ex}<div class="opts" id="an">${opts.map(t=>`<button data-t="${esc(t)}" onclick="pick(this)">${esc(t)}</button>`).join('')}</div><div id="bt"></div>`;return}
 if(cur.m=='rc'){rcShow(head);return}
 if(cur.m=='cz'){czShow(head);return}
 c.innerHTML=head+`<div class="big">${esc(w)}</div><div class="c">${spk(w)}</div>${ex}<div id="an" class="c" style="margin:12px;min-height:56px"></div><div id="bt"><button class="p w" onclick="show()">Show answer</button></div>`}
function pick(b){const o=S.words[cur.w],ok=b.dataset.t==o.en;
 document.querySelectorAll('#an button').forEach(x=>{x.disabled=true;if(x.dataset.t==o.en)x.classList.add('right')});
 if(!ok)b.classList.add('wrong');
 $('bt').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Correct!':'Not quite.'}</b>${esc(o.en)} · ${esc(o.rom)}</div><button class="p w" onclick="ans(${ok?2:0})">Next</button>`}
function show(){const o=S.words[cur.w],E=exFor(cur.w);$('an').innerHTML=`<div class="en">${esc(o.en)}</div><div class="mut">${esc(o.rom)} ${o.base?'· base: '+esc(o.base):''}</div>${E&&E.e?`<div class="mut">${esc(E.e)}</div>`:''}`;
 const bx=(g,l)=>{const r=nxt(o,g);return `<button class="${g==2?'p':''}" style="flex:1;padding:12px 4px;line-height:1.3" onclick="ans(${g})">${l}<br><small>${fmtD(r.d)}</small></button>`};
 $('bt').innerHTML=`<div class="row">${bx(0,'Again')}${bx(1,'Hard')}${bx(2,'Good')}${bx(3,'Easy')}</div>`}
function ans(g){const w=cur.w,o=S.words[w];o.n++;const r=nxt(o,g);o.box=r.box;o.due=g?Date.now()+r.d*864e5:0;if(!g){o.m=(o.m||0)+1;Q.push({w,m:cur.m=='mc'?'mc':'card'})}
 const d=new Date().toISOString().slice(0,10);S.log=S.log||{};S.log[d]=(S.log[d]||0)+1;save();$('today').textContent=S.log[d]+' cards today';next()}

// ---------- RECALL (English -> Korean) ----------
// Only for words you already know a bit (box>=2) and that have a clear meaning (not particles/fillers).
const rcOK=w=>{const o=S.words[w];return !!(o&&o.en&&o.n>0&&o.box>=2&&!isHard(w))};
const gbtn=(o,g,l)=>{const r=nxt(o,g);return `<button class="${g==2?'p':''}" style="flex:1;padding:12px 4px;line-height:1.3" onclick="ans(${g})">${l}<br><small>${fmtD(r.d)}</small></button>`};
function rcShow(head){const o=S.words[cur.w];
 $('st').innerHTML=head+`<div class="big rcq">${esc(o.en)}</div><input id="rci" lang="ko" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="한글로 입력…" style="width:100%;font-size:26px;text-align:center;border-radius:99px;margin:14px 0 6px"><div class="opts" id="ro"></div><div id="bt"><button class="p w" onclick="rcCheck()">Check</button><div class="row" style="justify-content:center;margin-top:10px"><button class="g sm" onclick="rcHint()">Hint</button><button class="g sm" onclick="rcOpts()">No Korean keyboard? Show options</button></div></div>`;
 const i=$('rci');i.onkeydown=e=>{if(e.key=='Enter')rcCheck()};setTimeout(()=>i.focus(),50)}
function rcAcc(){const o=S.words[cur.w],a=new Set();Object.keys(S.words).forEach(x=>{const y=S.words[x];if(y.en==o.en){a.add(x.normalize('NFC'));if(y.base)a.add(y.base.normalize('NFC'))}});return a}
function rcEnd(ok,gr){const o=S.words[cur.w];
 $('bt').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Correct!':'Not quite.'}</b>${esc(cur.w)} · ${esc(o.rom)}${ok?'':' (it comes back in this block)'}</div>`+(gr?`<div class="row">${gr.map(x=>gbtn(o,x[0],x[1])).join('')}</div>`:'<button class="p w" onclick="ans(0)">Next</button>')}
function rcCheck(){const i=$('rci');if(!i||i.disabled)return;const v=i.value.normalize('NFC').replace(/\s+/g,'');if(!v)return;
 const ok=rcAcc().has(v);i.disabled=true;say(cur.w);rcEnd(ok,ok?[[1,'Hard'],[2,'Good'],[3,'Easy']]:null)}
function rcHint(){const i=$('rci');if(i&&!i.disabled)i.placeholder=cur.w[0]+'…'}
function rcOpts(){const o=S.words[cur.w],others=Object.keys(S.words).filter(x=>x!=cur.w&&S.words[x].en&&S.words[x].en!=o.en);if(!others.length)return;
 $('rci').disabled=true;$('ro').innerHTML=shuf(shuf(others).slice(0,3).concat(cur.w)).map(t=>`<button style="font-family:var(--ko)" data-t="${esc(t)}" onclick="rcPick(this)">${esc(t)}</button>`).join('');
 $('bt').innerHTML='<p class="mut c">With options, the answer counts as Hard.</p>'}
function rcPick(b){const ok=b.dataset.t==cur.w;document.querySelectorAll('#ro button').forEach(x=>{x.disabled=true;if(x.dataset.t==cur.w)x.classList.add('right')});if(!ok)b.classList.add('wrong');say(cur.w);
 const o=S.words[cur.w];$('bt').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Correct!':'Not quite.'}</b>${esc(cur.w)} · ${esc(o.rom)}</div><button class="p w" onclick="ans(${ok?1:0})">Next</button>`}

// ---------- CLOZE (fill the blank in a sentence) ----------
// Uses the example sentences the app already stores. Needs a sentence that contains the word plus something else.
function czFor(w){const E=exFor(w);if(!E||!E.k||!E.k.includes(w)||!E.k.replace(w,'').trim())return null;return{k:E.k,e:E.e||''}}
function modeFor(w){const o=S.words[w],C=o.box>=1&&czFor(w),cz=!!C&&(!!C.e||!isHard(w));
 if(rcOK(w))return cz&&(o.n%2)?'cz':'rc';return cz?'cz':'card'}
function czShow(head){const w=cur.w,o=S.words[w],C=czFor(w),
 others=Object.keys(S.words).filter(x=>x!=w&&S.words[x].en&&S.words[x].en!=o.en&&!(C&&C.k.includes(x)));
 if(!C||!others.length){cur.m='card';Q.unshift(cur);return next()}
 const i=C.k.indexOf(w),blank=esc(C.k.slice(0,i))+'<span class="blk">___</span>'+esc(C.k.slice(i+w.length)),
 hint=C.e?esc(C.e):'The missing word means: <b>'+esc(o.en)+'</b>';
 $('st').innerHTML=head+`<div class="big czq">${blank}</div><div class="c mut" style="margin:8px 0">${hint}</div><div class="opts" id="ro">${shuf(shuf(others).slice(0,3).concat(w)).map(t=>`<button style="font-family:var(--ko)" data-t="${esc(t)}" onclick="czPick(this)">${esc(t)}</button>`).join('')}</div><div id="bt"></div>`}
function czPick(b){const w=cur.w,ok=b.dataset.t==w,C=czFor(w);
 document.querySelectorAll('#ro button').forEach(x=>{x.disabled=true;if(x.dataset.t==w)x.classList.add('right')});if(!ok)b.classList.add('wrong');if(C)say(C.k);
 $('bt').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Correct!':'Not quite.'}</b>${C?hl(w,C.k):esc(w)}${C&&C.e?'<br><small>'+esc(C.e)+'</small>':''}</div><button class="p w" onclick="ans(${ok?2:0})">Next</button>`}

// ---------- PARTICLES (은/는, 이/가, 을/를) ----------
// The rule is mechanical: noun ends in a consonant -> first form; ends in a vowel -> second form.
const FIN=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const finOf=n=>{const c=n.charCodeAt(n.length-1)-44032;return c>=0&&c<11172?c%28:0};
const PF={sub:{t:'Subject',f:['이','가'],v:'있어요',m:'there is'},obj:{t:'Object',f:['을','를'],v:'주세요',m:'please give me'},top:{t:'Topic',f:['은','는'],v:'좋아요',m:'is good'}};
const PN=[['물','mul','water'],['밥','bap','rice, meal'],['책','chaek','book'],['집','jip','house'],['돈','don','money'],['빵','ppang','bread'],['차','cha','tea or car'],['우유','uyu','milk'],['사과','sagwa','apple'],['커피','keopi','coffee'],['친구','chingu','friend'],['학교','hakgyo','school'],['학생','haksaeng','student'],['가방','gabang','bag'],['의자','uija','chair'],['시계','sigye','watch, clock'],['나무','namu','tree'],['하늘','haneul','sky'],['사람','saram','person'],['음식','eumsik','food'],['김치','gimchi','kimchi'],['고기','gogi','meat'],['과일','gwail','fruit'],['라면','ramyeon','ramen'],['모자','moja','hat'],['꽃','kkot','flower'],['편지','pyeonji','letter'],['이름','ireum','name'],['신발','sinbal','shoes'],['우산','usan','umbrella'],['선생님','seonsaengnim','teacher'],['영화','yeonghwa','movie']];
let PQ=[],PS={};
function startPart(){document.body.classList.add('focus');const n=Math.min(PN.length,S.np||10),fams=Object.keys(PF);
 PQ=shuf(PN).slice(0,n).map((x,i)=>({n:x,k:fams[i%3]}));PQ=shuf(PQ);PS={t:PQ.length,ok:0,f:{sub:[0,0],obj:[0,0],top:[0,0]}};pNext()}
function pNext(){const c=$('st'),q=PQ[0];
 if(!q){S.pt=S.pt||{n:0,ok:0};S.pt.n+=PS.t;S.pt.ok+=PS.ok;save();
  c.innerHTML=`<h2 class="c">Particles: ${PS.ok}/${PS.t}</h2><div class="sbar">${Object.keys(PF).map(k=>`<span>${PF[k].t} ${PF[k].f[0]}/${PF[k].f[1]}: ${PS.f[k][0]}/${PS.f[k][1]}</span>`).join('')}</div><p class="mut c">All time: ${S.pt.ok}/${S.pt.n} (${Math.round(S.pt.ok/S.pt.n*100)}%)</p><div class="row" style="justify-content:center"><button class="p" onclick="startPart()">Practice again</button><button class="g" onclick="startStudy()">Back to words</button></div>`;return}
 const F=PF[q.k],done=PS.t-PQ.length;
 c.innerHTML=`<div class="pb"><i style="width:${Math.round(done/PS.t*100)}%"></i></div><div class="mut c"><b>Particles · ${done+1} of ${PS.t}</b></div><div class="mut c">${F.t} particle (${F.f[0]} / ${F.f[1]})</div><div class="big czq">${q.n[0]}<span class="blk">___</span> ${F.v}.</div><div class="c mut" style="margin:8px 0">${q.n[2]} (${q.n[1]}) · ${F.v} = ${F.m}</div><div class="opts" id="ro">${shuf(F.f.slice()).map(t=>`<button style="font-family:var(--ko);font-size:24px;text-align:center" data-t="${t}" onclick="pPick(this)">${t}</button>`).join('')}</div><div id="bt"></div>`}
function pPick(b){const q=PQ[0],F=PF[q.k],f=finOf(q.n[0]),right=f?F.f[0]:F.f[1],ok=b.dataset.t==right;
 document.querySelectorAll('#ro button').forEach(x=>{x.disabled=true;if(x.dataset.t==right)x.classList.add('right')});if(!ok)b.classList.add('wrong');
 PS.f[q.k][1]++;if(ok){PS.ok++;PS.f[q.k][0]++}say(q.n[0]+right+' '+F.v);
 $('bt').innerHTML=`<div class="fb ${ok?'ok':'bad'}"><b>${ok?'Correct!':'Not quite.'}</b>${q.n[0]}<mark>${right}</mark> ${F.v}<br><small>${q.n[0]} ends in ${f?'the consonant '+FIN[f]+' → '+F.f[0]:'a vowel → '+F.f[1]}.<br>Tip: consonant + ${PF.top.f[0]} / ${PF.sub.f[0]} / ${PF.obj.f[0]} · vowel + ${PF.top.f[1]} / ${PF.sub.f[1]} / ${PF.obj.f[1]}</small></div><button class="p w" onclick="PQ.shift();pNext()">Next</button>`}

// ---------- EPISODE / PROGRESS ----------
function epSel(){$('ep').innerHTML=S.eps.map((e,i)=>`<option value="${i}">${esc(e.name)}</option>`).join('');eps()}
function eps(){const e=S.eps[+$('ep').value];if(!e){$('lns').innerHTML='<p class="mut">No episodes yet. Import one in the Import tab.</p>';return}
 let L=e.lines.map(l=>{const t=toks(l);return{l,t,u:t.filter(w=>!known(w)).length}});
 if($('ord').value==0)L.sort((a,b)=>a.u-b.u);
 $('lns').innerHTML=L.slice(0,150).map(x=>`<div class="ln">${esc(x.l).replace(/[가-힣]+/g,m=>`<span class="${known(stem(m))?'k':'u'}">${m}</span>`)} <span class="mut">${x.u?x.u+' new':'✓'}</span></div>`).join('')}
function prog(){const ws=Object.values(S.words),tot=ws.reduce((a,o)=>a+o.f,0)||1,kn=ws.filter(o=>o.box>=3).reduce((a,o)=>a+o.f,0);
 const pct=Math.round(kn/tot*100),nl=ws.filter(o=>o.box>=3).length,L=S.log||{},td=L[new Date().toISOString().slice(0,10)]||0;
 const ep=S.eps.map(e=>{const ok=e.lines.filter(l=>toks(l).every(known)).length;return `<div class="epr"><div class="row"><span>${esc(e.name)}</span><span class="mut">${ok}/${e.lines.length} understood</span></div><div class="bar"><i style="width:${Math.round(ok/e.lines.length*100)}%"></i></div></div>`}).join('');
 const dy=Object.entries(L).slice(-7),mx=Math.max(1,...dy.map(x=>x[1]));
 $('pg').innerHTML=`<h2>Progress</h2><p class="mut lead">Where you stand today.</p><div class="bento pg"><div class="tile cov"><div class="ring big" style="--p:${pct}"><b>${pct}<small>%</small></b></div><div><b class="cap">Text coverage</b><p class="mut">of the spoken words in your episodes. Around 90–95% is enough to watch with good comprehension.</p></div></div><div class="tile st lv1"><b>${S.bu||0}<small>/${UNITS.length}</small></b><span>units</span></div><div class="tile st lv4"><b>${nl}<small>/${ws.length}</small></b><span>words learned</span></div><div class="tile st lv3"><b>${td}</b><span>cards today</span></div><div class="tile wide a"><h3>Episodes</h3>${ep||'<p class="mut">Import an episode to see how much you understand.</p>'}</div><div class="tile wide b lv2"><h3>Last 7 days</h3>${dy.length?`<div class="days">${dy.map(([d,n])=>`<i title="${n} cards"><b>${n}</b><u style="height:${Math.max(8,Math.round(n/mx*80))}px"></u>${d.slice(5)}</i>`).join('')}</div>`:'<p class="mut">Study a few cards and your week appears here.</p>'}</div></div>`}
// ---------- LOAD PROGRESS / GEMINI ----------
$('fl').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const x=JSON.parse(await f.text());if(!(x.words&&x.eps))throw 0;S=x;migrate();save();$('np').value=S.np||10;$('sv').textContent='Progress loaded: '+Object.keys(S.words).length+' words.'}catch(er){alert('This is not a KORVEX progress file.')}e.target.value=''};
const GK='kr_gemini_v1';let GM={k:'',m:'gemini-flash-latest',auto:0},GB=false;
try{Object.assign(GM,JSON.parse(localStorage.getItem(GK)||'{}'))}catch(e){}
const gsave=()=>{try{localStorage.setItem(GK,JSON.stringify(GM))}catch(e){}};
const gc=()=>{const n=Object.values(S.words).filter(o=>!o.en||!o.rom).length;$('gb').textContent=GB?'Working…':n?`Fill ${n} missing`:'Nothing missing'};
const GP='You are a Korean teacher for English speakers. Each line below is a word taken from a Korean drama transcript, followed by an example sentence. It may be conjugated, have a particle attached, or be a name, slang or an interjection. For every line return one object, in the same order: ko (exactly as given), base (dictionary form; same as ko if it is already the base form or a name), en (short English meaning, 1 to 4 words, chosen using the example sentence), rom (Revised Romanization of ko, lowercase, no hyphens).\n\n';
const gsleep=ms=>new Promise(r=>setTimeout(r,ms));
async function gcall(lines,onwait){for(let t=0;;t++){const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GM.m)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':GM.k},
 body:JSON.stringify({contents:[{parts:[{text:GP+lines}]}],generationConfig:{temperature:.2,responseMimeType:'application/json',responseSchema:{type:'ARRAY',items:{type:'OBJECT',properties:{ko:{type:'STRING'},base:{type:'STRING'},en:{type:'STRING'},rom:{type:'STRING'}},required:['ko','base','en','rom'],propertyOrdering:['ko','base','en','rom']}}}})});
 if(r.ok){const d=await r.json();return JSON.parse(d.candidates[0].content.parts.map(p=>p.text||'').join(''))}
 let m='';try{m=(await r.json()).error.message}catch(e){}
 if((r.status==429||r.status==503)&&t<8){const q=/retry in ([\d.]+)s/i.exec(m);const w=Math.min(65,Math.ceil(q?parseFloat(q[1]):20)+2);
  for(let s=w;s>0;s--){if(onwait)onwait(s);await gsleep(1000)}continue}
 throw new Error(r.status+(m?' \u00b7 '+m:''))}}
async function gfill(){if(GB)return;const st=$('gs');GM.k=$('gk').value.trim()||GM.k;GM.m=$('gm').value.trim()||'gemini-flash-latest';gsave();
 if(!GM.k){st.textContent='Paste your Gemini API key first.';return}
 const ws=sorted().filter(w=>!S.words[w].en||!S.words[w].rom);if(!ws.length){st.textContent='Every word already has a meaning and romanization.';return}
 GB=true;$('gb').disabled=true;gc();let done=0;
 try{for(let i=0;i<ws.length;i+=20){const ch=ws.slice(i,i+20);st.textContent=`Working… ${done} of ${ws.length} words`;
  const a=await gcall(ch.map(w=>`${w} | ${(S.words[w].ex||'').slice(0,100)}`).join('\n'),s=>{st.textContent=`Google speed limit reached. Waiting ${s}s and continuing\u2026 (${done} of ${ws.length} words)`});
  a.forEach((x,k)=>{const o=S.words[a.length==ch.length?ch[k]:x&&x.ko];if(!o||!x)return;if(!o.en&&x.en)o.en=x.en;if(!o.rom&&x.rom)o.rom=x.rom;if(!o.base&&x.base)o.base=x.base;done++});
  save();vocab();await gsleep(4000)}
  st.textContent=`Done: ${done} words filled.`}
 catch(e){st.textContent=`Stopped after ${done} words. ${e.message}. Run it again to continue.`}
 GB=false;$('gb').disabled=false;gc();vocab()}
$('gk').value=GM.k;$('gm').value=GM.m;$('ga').checked=!!GM.auto;
tab(0);
