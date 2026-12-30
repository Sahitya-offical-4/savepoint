const LS='rozka-tick', CUTOFF=23;
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const addD=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const pk=k=>{const a=k.split('-');return new Date(+a[0],+a[1]-1,+a[2])};
const today0=()=>{const t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate())};
const nextMonday=()=>{const t=today0();return addD(t,(1-t.getDay()+7)%7)};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function defaults(){return{v:2,onboarded:false,name:'',photo:'',lang:'en',theme:'ocean',custom:{bg:'#1B2A4A',ac:'#FFB547'},wall:'plain',wallPhoto:'',font:1,sound:true,soundData:'',
 exam:{name:'CUET UG',cat:'Entrance',goal:'BCA',months:5,weeks:19,start:dk(today0())},
 tasks:[{id:'t1',n:'Maths'},{id:'t2',n:'English'},{id:'t3',n:'General Test'},{id:'t4',n:'Computer concepts'}],
 done:{},forgive:{},phone:{},steps:{},gmin:{},focus:{},best:{},goals:{phone:180,steps:6000,game:10},
 letter:'',sealed:false,lock:{on:false,hash:'',after:1,hide:false,cover:true},
 alarms:[],startSet:false,dial:0,email:'',lite:null,code:'',invitedBy:'',friends:[],grace:0}}
let S=load();
function load(){
 const d=defaults();let r=null;
 try{r=JSON.parse(localStorage.getItem(LS))}catch(e){}
 if(!r)return d;
 const old=!r.v&&r.tasks;
 const s=Object.assign(d,r);
 ['exam','goals','lock','custom'].forEach(k=>{s[k]=Object.assign(defaults()[k],r[k]||{})});
 if(old){s.onboarded=true;s.exam=Object.assign(s.exam,{name:'CUET UG',goal:'BCA',start:'2027-01-04',weeks:19,months:5});s.v=2}
 if(!s.startSet&&pk(s.exam.start)>today0())s.exam.start=dk(today0());
 s.lock={on:false,hash:'',after:1,hide:false,cover:false};
 if(s.lite==null){const ua=navigator.userAgent||'',m=ua.match(/Android (\d+)/);s.lite=(m&&+m[1]<=10)||((navigator.hardwareConcurrency||8)<=4)||((navigator.deviceMemory||4)<=2)}
 return s}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}

function isDone(d,tid){const x=S.done[dk(d)];return !!(x&&x[tid])}
function status(d,tid){
 if(isDone(d,tid))return 'ok';
 const k=dk(d);
 const t=new Date(),td=today0();
 if(S.forgive[k]&&d<=td)return 'gr';
 if(d<td)return 'no';
 if(+d===+td)return t.getHours()>=CUTOFF?'no':'open';
 return 'future'}
function dayDone(d){if(!S.tasks.length)return false;return S.tasks.every(x=>{const s=status(d,x.id);return s==='ok'||s==='gr'})}
function startD(){return pk(S.exam.start)}
function weeksN(){return Math.max(1,S.exam.weeks|0)}
function winfo(w){
 const s=addD(startD(),w*7),days=[0,1,2,3,4,5,6].map(i=>addD(s,i));
 const c=days.filter(dayDone).length,t=new Date(),td=today0(),last=days[6];
 const ended=last<td||(+last===+td&&t.getHours()>=CUTOFF);
 return{w,s,days,c,ended,tier:c>=7?3:c===6?2:c===5?1:0}}
function allInfos(){return Array.from({length:weeksN()},(_,i)=>winfo(i))}
function curWeek(){const w=Math.floor((today0()-startD())/(7*864e5));return Math.max(0,Math.min(weeksN()-1,w))}
function counts(){
 const inf=allInfos(),c={1:0,2:0,3:0};
 inf.forEach(x=>{if(x.ended&&x.tier)c[x.tier]++});
 const diamond=inf.every(x=>x.ended&&x.tier>=2);
 return{inf,iron:c[1],silver:c[2],gold:c[3],diamond}}
function streak(){
 let d=today0(),n=0;
 if(!dayDone(d))d=addD(d,-1);
 while(d>=startD()&&dayDone(d)){n++;d=addD(d,-1)}
 return n}
function totalDays(){let n=0;for(let w=0;w<weeksN();w++)winfo(w).days.forEach(d=>{if(dayDone(d))n++});return n}
function bestWeek(){return Math.max(0,...allInfos().map(x=>x.c))}
function mot(kind,i){const a=MOTIV[S.lang==='hi'?'hi':'en'][kind];return a[i%a.length]}
function usedGame(){return S.gmin[dk(today0())]||0}

/* sound */
let AC=null;
function beep(f,dur,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;o.connect(g);g.connect(AC.destination);const t=AC.currentTime+(delay||0);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.start(t);o.stop(t+dur)}catch(e){}}
function playTick(){if(!S.sound)return;if(S.soundData){try{const a=new Audio(S.soundData);a.play().catch(()=>{})}catch(e){}}else beep(880,.09)}
function chime(){if(S.soundData&&S.sound){try{new Audio(S.soundData).play().catch(()=>{})}catch(e){}}else{beep(660,.25,0);beep(880,.25,.25);beep(1100,.4,.5)}try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}

/* confetti */
function confetti(n){
 const c=$('#cf');if(!c||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 const cols=['#F0C25A','#8FA7FF','#6FD3A0','#FF8A80','#FFFFFF','#1F5FBF'];
 const p=Array.from({length:n||90},()=>({x:innerWidth/2,y:innerHeight*.6,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+3,c:cols[Math.floor(Math.random()*cols.length)],a:Math.random()*6}));
 let f=0;(function step(){x.clearRect(0,0,c.width,c.height);p.forEach(q=>{q.vy+=.35;q.x+=q.vx;q.y+=q.vy;q.a+=.2;x.fillStyle=q.c;x.save();x.translate(q.x,q.y);x.rotate(q.a);x.fillRect(-q.r,-q.r/2,q.r*2,q.r);x.restore()});if(++f<110)requestAnimationFrame(step);else x.clearRect(0,0,c.width,c.height)})()}

function toast(m){const t=$('#toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>{t.style.display='none'},2600)}

/* theme */
function lum(h){const n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;return(.299*r+.587*g+.114*b)/255}
function applyTheme(){
 const root=document.documentElement,st=root.style;
 ['--bg','--b1','--b2','--ac','--on'].forEach(k=>st.removeProperty(k));
 let th=S.theme;
 if(th==='custom'){const dark=lum(S.custom.bg)<.5;th=dark?'night':'ocean';root.dataset.theme=th;st.setProperty('--bg',S.custom.bg);st.setProperty('--ac',S.custom.ac);st.setProperty('--on',lum(S.custom.ac)>.55?'#0B0D14':'#FFFFFF');st.setProperty('--b1',S.custom.ac);st.setProperty('--b2',S.custom.bg)}
 else root.dataset.theme=th;
 const W={blue:['#5B9BE6','#9FD3F5'],green:['#58C49A','#B7E4A3'],sunset:['#F2A07B','#F5C06B']};
 if(W[S.wall]&&S.theme!=='custom'){st.setProperty('--b1',W[S.wall][0]);st.setProperty('--b2',W[S.wall][1])}
 root.classList.toggle('lite',!!S.lite);
 root.style.fontSize=[14,16,19][S.font]+'px';
 const bg=$('#bgl');bg.style.backgroundImage=(S.wall==='photo'&&S.wallPhoto)?'url('+S.wallPhoto+')':'none';
 bg.classList.toggle('ph',S.wall==='photo'&&!!S.wallPhoto);
 $$('.blob',bg).forEach(b=>{b.style.display=(S.wall==='photo'&&S.wallPhoto)?'none':'block'})}

/* image helpers */
function readImage(file,max,cb,square){
 const fr=new FileReader();
 fr.onload=()=>{const im=new Image();im.onload=()=>{
  const c=document.createElement('canvas');let w=im.width,h=im.height,sx=0,sy=0;
  if(square){const m=Math.min(w,h);sx=(w-m)/2;sy=(h-m)/2;w=h=m;c.width=c.height=max}
  else{const k=Math.min(1,max/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k)}
  c.getContext('2d').drawImage(im,sx,sy,w,h,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=fr.result};
 fr.readAsDataURL(file)}
