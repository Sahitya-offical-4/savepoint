const ic=(n,x)=>'<i class="ti ti-'+n+'" aria-hidden="true"'+(x||'')+'></i>';
const MONH=['जन','फ़र','मार्च','अप्रै','मई','जून','जुल','अग','सित','अक्तू','नव','दिस'];
const fmtD=d=>d.getDate()+' '+(S.lang==='hi'?MONH:MON)[d.getMonth()];
const DLS={en:['S','M','T','W','T','F','S'],hi:['र','सो','मं','बु','गु','शु','श']};
let tab='home',rtab='badges',selW=null,popId=null,dragging=false;
const T={H:1,M:25,st:'idle',end:0,rem:0,total:0};
let sheets=[];

const av=sz=>'<span class="av" style="width:'+sz+'px;height:'+sz+'px;font-size:'+Math.round(sz*.42)+'px">'+(S.photo?'<img alt="" src="'+S.photo+'">':esc((S.name||'?').charAt(0).toUpperCase()))+'</span>';
const hide=v=>S.lock.hide?'•••':v;
const bar=p=>'<div class="bar"><i data-w="'+Math.round(Math.max(0,Math.min(100,p)))+'"></i></div>';
const card=(h,i,cls)=>'<section class="gl '+(cls||'')+'" style="--i:'+(i||0)+'">'+h+'</section>';

function renderHeader(){
 const ti={home:t('app'),today:t('nav_today'),week:t('nav_week'),clock:t('nav_clock'),rewards:t('nav_rewards'),me:t('nav_me')};
 $('#hdr').innerHTML='<button class="ib" data-act="menu" aria-label="'+t('menu')+'">'+ic('menu-2')+'</button><h1>'+ti[tab]+'</h1><div class="ib fl" role="img" aria-label="'+t('streak_n',{n:streak()})+'">'+ic('flame')+'<span>'+hide(streak())+'</span></div>'}
function renderNav(){
 const it=[['home','layout-dashboard'],['today','circle-check'],['week','calendar-stats'],['clock','clock'],['rewards','award'],['me','']];
 $('#nav').innerHTML=it.map(a=>'<button data-act="tab" data-v="'+a[0]+'" class="'+(tab===a[0]?'on':'')+'" aria-label="'+t('nav_'+a[0])+'">'+(a[0]==='me'?av(30):ic(a[1]))+(tab===a[0]?'<span>'+t('nav_'+a[0])+'</span>':'')+'</button>').join('')}

/* HOME */
function homeHtml(){
 const td=today0(),tk=dk(td),done=S.tasks.filter(x=>isDone(td,x.id)).length,tot=S.tasks.length;
 const frac=Math.max(0,Math.min(1,(td-startD())/(weeksN()*7*864e5)));
 const wl=td<startD()?t('starts_on',{d:fmtD(startD())}):t('week_of',{a:curWeek()+1,b:weeksN()});
 const ph=S.phone[tk]||0,st=S.steps[tk]||0,gm=usedGame(),gl=S.goals.game;
 const gi=['memory','schulte','maths','stroop'].map(id=>'<button data-act="game" data-id="'+id+'" aria-label="'+esc(GAMES[id].n)+'">'+ic(GAMES[id].i)+esc(GAMES[id].n)+'</button>').join('');
 return card('<div class="hd">'+t('hi',{n:esc(S.name||'')})+'</div><div style="font-size:1.25rem;font-weight:500;margin:2px 0">'+esc(S.exam.name)+(S.exam.goal?', '+esc(S.exam.goal):'')+'</div>'+bar(frac*100)+'<div class="sp hd"><span>'+wl+'</span><span>'+t('streak_n',{n:hide(streak())})+'</span></div>',0)
 +'<div class="two"><button class="gl" style="--i:1;text-align:left;color:inherit" data-act="open" data-v="calendar"><div class="hd">'+ic('calendar')+' '+t('calendar')+'</div><div class="big">'+today0().getDate()+' '+(S.lang==="hi"?MONH:MON)[today0().getMonth()]+'</div></button><button class="gl" style="--i:1;text-align:left;color:inherit" data-act="tab" data-v="clock"><div class="hd">'+ic('clock')+' '+t('clock')+'</div><div class="big">'+t('alarm_stopwatch')+'</div></button></div>'
 +card('<div class="sp"><b style="font-weight:500">'+t('nav_today')+'</b><span class="hd">'+t('done_of',{a:hide(done),b:tot})+'</span></div>'+bar(tot?done/tot*100:0)+'<button class="btn w sm" data-act="tab" data-v="today">'+t('open_today')+'</button>',1)
 +'<div class="two"><button class="gl" style="--i:2;text-align:left;color:inherit" data-act="entry" data-k="phone"><div class="hd">'+ic('device-mobile')+' '+t('screen_time')+'</div><div class="big">'+hide(Math.floor(ph/60)+'h '+(ph%60)+'m')+'</div>'+bar(Math.min(100,ph/S.goals.phone*100))+'<div class="hd">'+t('goal_under',{v:Math.round(S.goals.phone/60*10)/10+'h'})+'</div></button>'
 +'<button class="gl" style="--i:3;text-align:left;color:inherit" data-act="entry" data-k="steps"><div class="hd">'+ic('walk')+' '+t('walking')+'</div><div class="big">'+hide(st.toLocaleString('en-IN'))+'</div>'+bar(Math.min(100,st/S.goals.steps*100))+'<div class="hd">'+t('goal_steps',{v:S.goals.steps.toLocaleString('en-IN')})+'</div></button></div>'
 +card('<div class="sp"><b style="font-weight:500">'+t('focus_games')+'</b><span class="hd">'+t('min_of',{a:Math.round(gm*10)/10,b:gl})+'</span></div>'+bar(gm/gl*100)+'<div class="gmi">'+gi+'</div><button class="btn w sm" data-act="open" data-v="games">'+t('see_all_games')+'</button>',4)}

/* TODAY */
function face(){
 const f=(S.dial|0)%5;let k='';const C=110,ln=(a,r1,r2,o,w)=>'<line x1="'+(C+r1*Math.sin(a))+'" y1="'+(C-r1*Math.cos(a))+'" x2="'+(C+r2*Math.sin(a))+'" y2="'+(C-r2*Math.cos(a))+'" stroke="currentColor" opacity="'+o+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 const tx=(a,r,s,fs,w)=>'<text x="'+(C+r*Math.sin(a))+'" y="'+(C-r*Math.cos(a))+'" text-anchor="middle" dominant-baseline="central" font-size="'+fs+'" font-weight="'+(w||400)+'" fill="currentColor">'+s+'</text>';
 const RO=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
 if(f===0){for(let i=0;i<60;i++){const a=i*Math.PI/30;k+=ln(a,i%5?72:67,77,i%5?.28:.65,1.5)}}
 else if(f===1){for(let i=1;i<=12;i++)k+=tx(i*Math.PI/6,70,i===12?'0':String(i*5),12,500)}
 else if(f===2){for(let i=0;i<4;i++)k+='<circle cx="'+(C+72*Math.sin(i*Math.PI/2))+'" cy="'+(C-72*Math.cos(i*Math.PI/2))+'" r="3" fill="currentColor" opacity=".5"/>'}
 else if(f===3){for(let i=1;i<=12;i++)k+=tx(i*Math.PI/6,70,RO[i-1],i%3?9:11,500)}
 else{for(let i=0;i<60;i++){const a=i*Math.PI/30;k+='<circle cx="'+(C+74*Math.sin(a))+'" cy="'+(C-74*Math.cos(a))+'" r="'+(i%5?1:2.2)+'" fill="currentColor" opacity="'+(i%5?.35:.8)+'"/>'}
  [[0,'0'],[15,'15'],[30,'30'],[45,'45']].forEach(x=>{k+=tx(x[0]*Math.PI/30,60,x[1],12,500)})}
 return k}
function dialSvg(frac){
 return '<svg viewBox="0 0 220 220" aria-hidden="true" style="color:var(--t)"><circle cx="110" cy="110" r="88" fill="none" stroke="var(--bar)" stroke-width="14"/><circle id="dArc" cx="110" cy="110" r="88" fill="none" stroke="var(--ac)" stroke-width="14" stroke-linecap="round" transform="rotate(-90 110 110)" stroke-dasharray="'+(frac*553.1)+' 553.1"/>'+face()+'<circle id="dKnob" r="13" fill="#fff" stroke="var(--ac)" stroke-width="4" cx="'+(110+88*Math.sin(frac*2*Math.PI))+'" cy="'+(110-88*Math.cos(frac*2*Math.PI))+'" style="'+(T.st==='idle'?'':'display:none')+'"/></svg>'}
const fmtT=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60;return h+':'+pad(m)+':'+pad(c)};
function timerHtml(){
 const idle=T.st==='idle',run=T.st==='run',pa=T.st==='pause',dn=T.st==='done';
 const frac=idle?T.M/60:dn?0:(T.total?T.rem/T.total:0);
 const main=idle?T.H+':'+pad(T.M)+':00':dn?'0:00:00':fmtT(T.rem);
 const sub=idle?(T.H?t('hr_n',{n:T.H})+' ':'')+t('min_n',{n:T.M}):dn?t('timer_done'):t(run?'running':'paused');
 let ctl='';
 if(idle)ctl='<div class="row" style="justify-content:center;gap:12px"><button class="btn" data-act="hm" aria-label="'+t('hour_less')+'">−</button><span id="hl" style="min-width:76px;text-align:center">'+t('hours_n',{n:T.H})+'</span><button class="btn" data-act="hp" aria-label="'+t('hour_more')+'">+</button></div><div class="pre"><button class="btn" data-act="preset" data-h="0" data-m="25">25 '+t('min')+'</button><button class="btn" data-act="preset" data-h="0" data-m="45">45 '+t('min')+'</button><button class="btn" data-act="preset" data-h="1" data-m="0">1 '+t('hr')+'</button><button class="btn" data-act="preset" data-h="2" data-m="0">2 '+t('hr')+'</button></div><button class="btn w" style="margin-top:10px" data-act="tstart">'+ic('player-play')+' '+t('start')+'</button>';
 else if(dn)ctl='<button class="btn w" style="margin-top:10px" data-act="treset">'+t('new_timer')+'</button>';
 else ctl='<div class="row" style="margin-top:10px"><button class="btn w" data-act="'+(run?'tpause':'tresume')+'">'+ic(run?'player-pause':'player-play')+' '+t(run?'pause':'resume')+'</button><button class="btn dng w" data-act="tstop">'+ic('player-stop')+' '+t('stop')+'</button></div>';
 if(idle)ctl='<div class="row" style="justify-content:center;gap:6px;margin-top:10px" role="group" aria-label="'+t('dial_style')+'">'+[0,1,2,3,4].map(i=>'<button class="btn sm" style="min-width:40px;padding:0 8px'+((S.dial|0)===i?';background:var(--ac);color:var(--on)':'')+'" data-act="dface" data-v="'+i+'" aria-label="'+t('dial_style')+' '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div>'+ctl;
 return '<div style="text-align:center"><div class="hd">'+t(idle?'turn_dial':'focus_timer')+'</div><div class="dial" id="dial" '+(idle?'':'style="cursor:default"')+'>'+dialSvg(frac)+'<div class="ctr"><b id="dTm">'+main+'</b><span class="hd" id="dSub">'+sub+'</span></div></div>'+ctl+'</div>'}
let tday=0;
function leftTxt(){
 const n=new Date(),end=new Date(n.getFullYear(),n.getMonth(),n.getDate(),CUTOFF,0,0),ms=end-n;
 if(ms<=0)return t('day_closed');
 const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4);return t('time_left',{h:h,m:m,c:CUTOFF})}
function todayHtml(){
 const td=today0(),vd=addD(td,tday),done=S.tasks.filter(x=>isDone(vd,x.id)).length,tot=S.tasks.length;
 const dstr=vd.toLocaleDateString(S.lang==='hi'?'hi-IN':'en-IN',{weekday:'long',day:'numeric',month:'short'});
 const strip='<div style="padding:0 14px 10px">'+segB([[-1,t('yesterday')],[0,t('today')],[1,t('tomorrow')]],tday,'tdayset')+'</div>';
 const rows=S.tasks.map(x=>{
  if(tday===0){const d=isDone(td,x.id);const c='ck'+(d?' d':'')+(popId===x.id?' pop':'');return '<button class="tk" data-act="tick" data-id="'+x.id+'" aria-pressed="'+d+'"><span class="'+c+'">'+(d?ic('check'):'')+'</span><span>'+esc(x.n)+'</span></button>'}
  const s=vd<startD()?'future':status(vd,x.id);
  const box=s==='ok'?'<span class="ck d">'+ic('check')+'</span>':s==='gr'?'<span class="ck d">G</span>':s==='no'?'<span class="ck" style="border-color:var(--no);color:var(--no);display:flex;align-items:center;justify-content:center">✗</span>':'<span class="ck" style="opacity:.4"></span>';
  return '<div class="tk" style="cursor:default">'+box+'<span>'+esc(x.n)+'</span></div>'}).join('');
 const note=tday===0?'<div class="hd">'+t('tick_before',{h:CUTOFF})+'</div><div class="hd" style="margin-top:4px;font-weight:500;color:var(--t)">'+ic('hourglass')+' '+leftTxt()+'</div>':tday<0?'<div class="hd">'+t('past_locked')+'</div>':'<div class="hd">'+t('opens_tomorrow')+'</div>';
 return strip+card('<div class="hd">'+dstr+'</div><div class="big" style="font-size:2.4rem;line-height:1.1">'+(tday>0?'– ':hide(done)+' ')+'/ '+tot+'</div>'+bar(tday>0?0:tot?done/tot*100:0)+note+(vd<startD()?'<div class="hd" style="margin-top:6px">'+t('starts_on',{d:fmtD(startD())})+'</div>':''),0)
 +(tday===0?card(timerHtml(),1):'')
 +card(rows||'<div class="hd">'+t('no_tasks')+'</div>',2)}

/* WEEK */
function weekHtml(){
 const w=selW==null?curWeek():selW,x=winfo(w),td=today0(),DL=DLS[S.lang==='hi'?'hi':'en'];
 let g='<div></div>'+x.days.map((d,i)=>'<div class="dow'+(+d===+td?' td':'')+'">'+DL[d.getDay()]+'<br>'+d.getDate()+'</div>').join('');
 S.tasks.forEach(tk=>{g+='<div style="font-size:.74rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(tk.n)+'</div>'+x.days.map((d,i)=>{const s=status(d,tk.id),c=s==='ok'?'o':s==='no'?'x':s==='gr'?'gr':'e';return '<span class="'+c+(+d===+td?' td':'')+'" style="animation-delay:'+(i*35)+'ms">'+(s==='ok'?'✓':s==='no'?'✗':s==='gr'?'G':'')+'</span>'}).join('')});
 const miss=x.days.some(d=>d<td&&!dayDone(d));
 let msg;
 if(x.ended)msg='<div class="hd" style="color:var(--t)"><b>'+(x.tier?t('got_'+['','iron','silver','gold'][x.tier]):t('got_none'))+'</b> '+t('days_done',{n:x.c})+'<br>'+(x.tier>=3?esc(mot('gold',w)):x.tier===2?esc(mot('silver',w)):t('next_week_hint'))+'</div>'+(x.tier>=3?'<button class="btn w sm" style="margin-top:10px" data-act="cert" data-t="gold" data-w="'+w+'">'+t('see_cert')+'</button>':'');
 else msg='<div class="hd">'+(x.days[0]>td?t('starts_on',{d:fmtD(x.days[0])}):t('week_running',{h:CUTOFF}))+'</div>';
 const ladder='<div class="sp hd"><span>5 '+t('iron')+'</span><span>6 '+t('silver')+'</span><span>7 '+t('gold')+'</span></div>';
 return '<div class="row" style="justify-content:space-between;padding:0 14px 10px"><button class="ib" data-act="wk" data-d="-1" aria-label="'+t('prev_week')+'">'+ic('chevron-left')+'</button><div style="text-align:center"><b style="font-weight:500">'+t('week_n',{n:w+1})+'</b><div class="hd">'+fmtD(x.days[0])+' – '+fmtD(x.days[6])+'</div></div><button class="ib" data-act="wk" data-d="1" aria-label="'+t('next_week')+'">'+ic('chevron-right')+'</button></div>'
 +card('<div class="g7">'+g+'</div>',0)
 +card('<div class="sp"><b style="font-weight:500">'+t('days_of7',{n:hide(x.c)})+'</b><span class="hd">'+t('goal_7')+'</span></div>'+bar(x.c/7*100)+ladder+'<div style="margin-top:10px">'+msg+'</div>'+((S.grace>0&&miss)?'<button class="btn w sm" style="margin-top:10px" data-act="open" data-v="grace" data-w="'+w+'">'+ic('shield-check')+' '+t('use_grace',{n:S.grace})+'</button>':''),1)}

/* REWARDS */
function rewardsHtml(){
 const c=counts(),seg='<div class="seg" style="margin:0 14px 12px" role="tablist"><button class="'+(rtab==='badges'?'a':'')+'" data-act="rt" data-v="badges">'+t('badges')+'</button><button class="'+(rtab==='certs'?'a':'')+'" data-act="rt" data-v="certs">'+t('certificates')+'</button></div>';
 if(rtab==='badges'){
  const B=[['diamond','diamond',c.diamond?1:0,t('diamond_d',{n:weeksN()}),'var(--ac)'],['gold','medal',c.gold,t('gold_d'),'var(--gold)'],['silver','medal',c.silver,t('silver_d'),'var(--t2)'],['iron','medal',c.iron,t('iron_d'),'var(--no)']];
  return seg+B.map((b,i)=>'<section class="gl rw'+(b[2]?'':' lk')+'" style="--i:'+i+'"><div class="ic'+(b[2]&&i<2?' shine':'')+'" style="color:'+b[4]+'">'+ic(b[1])+'</div><div><b>'+t(b[0])+'</b><small>'+b[3]+'</small></div><span class="n">'+hide(b[2])+'</span></section>').join('')}
 const gw=c.inf.filter(x=>x.ended&&x.tier===3);
 let h=seg+card('<b style="font-weight:500">'+t('weekly_gold')+'</b><div style="margin-top:6px">'+(gw.length?gw.map(x=>'<button class="li" data-act="cert" data-t="gold" data-w="'+x.w+'"><span>'+t('week_n',{n:x.w+1})+', '+t('gold')+'</span>'+ic('chevron-right')+'</button>').join(''):'<div class="hd">'+t('no_gold_yet')+'</div>')+'</div>',0);
 h+=card('<b style="font-weight:500">'+t('diamond_cert')+'</b><div style="margin-top:6px">'+(c.diamond?'<button class="li" data-act="cert" data-t="diamond"><span>'+t('diamond')+'</span>'+ic('chevron-right')+'</button>':'<div class="hd">'+ic('lock')+' '+t('diamond_lock')+'</div>')+'</div>',1);
 const f=S.friends.length;
 h+=card('<b style="font-weight:500">'+t('invite_certs')+'</b><div style="margin-top:6px">'
  +(f>=1?'<button class="li" data-act="cert" data-t="mentor"><span>'+t('mentor')+'</span>'+ic('chevron-right')+'</button>':'<div class="hd" style="padding:6px 0">'+ic('lock')+' '+t('mentor_lock')+'</div>')
  +(f>=5?'<button class="li" data-act="cert" data-t="champ"><span>'+t('champ')+'</span>'+ic('chevron-right')+'</button>':'<div class="hd" style="padding:6px 0">'+ic('lock')+' '+t('champ_lock')+'</div>')
  +(S.invitedBy?'<button class="li" data-act="cert" data-t="welcome"><span>'+t('welcome_cert')+'</span>'+ic('chevron-right')+'</button>':'')+'</div>',2);
 return h}

/* ME */
function meHtml(){
 const L=[['calendar','calendar',t('calendar')],['exam','school',t('l_exam')],['tasks','list-check',t('l_tasks')],['goals','target',t('l_goals')],['guide','book-2',t('l_guide')],['login','user-circle',t('l_login')],['invite','user-plus',t('l_invite')],['letter','mail',t('l_letter')],['backup','database',t('l_backup')]];
 return card('<div style="text-align:center"><label style="cursor:pointer;display:inline-block;position:relative">'+av(84)+'<span class="ib" style="position:absolute;right:-6px;bottom:-6px;width:32px;height:32px;font-size:1rem">'+ic('camera')+'</span><input type="file" accept="image/*" data-file="photo" style="position:absolute;left:-9999px" aria-label="'+t('add_photo')+'"></label><div style="font-size:1.2rem;font-weight:500;margin-top:8px">'+esc(S.name||'')+'</div><div class="hd">'+esc(S.exam.name)+(S.exam.goal?', '+esc(S.exam.goal):'')+'</div><button class="btn sm" style="margin-top:8px" data-act="open" data-v="profile">'+t('edit_profile')+'</button></div>',0)
 +'<div class="st"><div style="animation-delay:.1s"><b>'+hide(streak())+'</b>'+t('streak')+'</div><div style="animation-delay:.17s"><b>'+hide(bestWeek())+'</b>'+t('best_week')+'</div><div style="animation-delay:.24s"><b>'+hide(totalDays())+'</b>'+t('days_total')+'</div></div>'
 +card(L.map(a=>'<button class="li" data-act="open" data-v="'+a[0]+'"><span class="row">'+ic(a[1])+'<span>'+a[2]+'</span></span>'+ic('chevron-right')+'</button>').join(''),2)}

/* render */
function bodyHtml(){return {home:homeHtml,today:todayHtml,week:weekHtml,clock:clockHtml,rewards:rewardsHtml,me:meHtml}[tab]()}
function renderMain(keep){
 const m=$('#main'),y=keep?m.scrollTop:0;
 m.innerHTML='<div class="scr">'+bodyHtml()+'</div>';m.scrollTop=y;
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.bar i[data-w]',m).forEach(e=>{e.style.width=e.dataset.w+'%'})));popId=null}
function render(keep){applyTheme();renderHeader();renderMain(keep);renderNav()}
function refresh(){render(true);if(sheets.length)renderSheet()}

/* timer */
let tiv=null;
function updDial(){
 const idle=T.st==='idle',frac=idle?T.M/60:(T.total?T.rem/T.total:0);
 const a=$('#dArc');if(!a)return;a.setAttribute('stroke-dasharray',(frac*553.1)+' 553.1');
 const k=$('#dKnob');k.setAttribute('cx',110+88*Math.sin(frac*2*Math.PI));k.setAttribute('cy',110-88*Math.cos(frac*2*Math.PI));
 $('#dTm').textContent=idle?T.H+':'+pad(T.M)+':00':fmtT(T.rem);
 $('#dSub').textContent=idle?(T.H?t('hr_n',{n:T.H})+' ':'')+t('min_n',{n:T.M}):t(T.st==='run'?'running':'paused');
 const h=$('#hl');if(h)h.textContent=t('hours_n',{n:T.H})}
function tLoop(){clearInterval(tiv);tiv=setInterval(()=>{
 if(T.st!=='run')return;
 T.rem=Math.max(0,Math.ceil((T.end-Date.now())/1000));updDial();
 if(!T.rem){clearInterval(tiv);T.st='done';const m=Math.round(T.total/60),k=dk(today0());S.focus[k]=(S.focus[k]||0)+m;save();ringStart(t('timer_done'),Math.round(T.total/60)+' '+t('min'),false);confetti(60);if(tab==='today'&&!sheets.length)renderMain(true)}},250)}
function dialEv(e){
 const d=$('#dial');if(!d||T.st!=='idle')return;
 const r=d.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
 let a=Math.atan2(x,-y)*180/Math.PI;if(a<0)a+=360;const m=Math.round(a/6)%60;
 if(T.M>45&&m<15&&T.H<12)T.H++;else if(T.M<15&&m>45&&T.H>0)T.H--;T.M=m;updDial()}
document.addEventListener('pointerdown',e=>{const d=e.target.closest('#dial');if(d&&T.st==='idle'){dragging=true;try{d.setPointerCapture(e.pointerId)}catch(x){}dialEv(e)}});
document.addEventListener('pointermove',e=>{if(dragging)dialEv(e)});
document.addEventListener('pointerup',()=>{dragging=false});

/* clicks */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const a=b.dataset.act,d=b.dataset;
 if(a==='menu')return openDrawer();
 if(a==='tab'){tab=d.v;selW=null;tday=0;closeAllSheets(true);return render()}
 if(a==='tick'){
  const td=today0(),k=dk(td);if(new Date().getHours()>=CUTOFF){toast(t('too_late'));return}
  S.done[k]=S.done[k]||{};const was=!!S.done[k][d.id];S.done[k][d.id]=!was;
  if(!was){popId=d.id;playTick();if(dayDone(td)){confetti(110);toast(t('day_done'))}}
  save();return refresh()}
 if(a==='wk'){const w=(selW==null?curWeek():selW)+(+d.d);selW=Math.max(0,Math.min(weeksN()-1,w));return render(true)}
 if(a==='rt'){rtab=d.v;return renderMain(true)}
 if(a==='cert')return openSheet('cert',{t:d.t,w:+d.w});
 if(a==='open')return openSheet(d.v,{w:+d.w});
 if(a==='game')return openSheet('game',{id:d.id});
 if(a==='entry')return openSheet('entry',{k:d.k});
 if(a==='hp'){if(T.H<12){T.H++;updDial()}return}
 if(a==='hm'){if(T.H>0){T.H--;updDial()}return}
 if(a==='preset'){T.H=+d.h;T.M=+d.m;return updDial()}
 if(a==='tstart'){const tot=(T.H*60+T.M)*60;if(!tot){toast(t('set_time'));return}T.total=tot;T.rem=tot;T.end=Date.now()+tot*1000;T.st='run';tLoop();return renderMain(true)}
 if(a==='tpause'){T.rem=Math.max(0,Math.ceil((T.end-Date.now())/1000));T.st='pause';return renderMain(true)}
 if(a==='tresume'){T.end=Date.now()+T.rem*1000;T.st='run';tLoop();return renderMain(true)}
 if(a==='tstop'||a==='treset'){clearInterval(tiv);T.st='idle';return renderMain(true)}
 if(typeof actMore==='function')actMore(a,b,d)});
