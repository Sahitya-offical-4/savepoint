/* calendar, clock, alarms, stopwatch, ringing */
const MONTHS={en:['January','February','March','April','May','June','July','August','September','October','November','December'],hi:['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्तूबर','नवंबर','दिसंबर']};
let ctab='clock',calY=null,calM=null,calSel=null,ADAYS=[],ALT='',ALL='',RING=null,lastFire='',lastSec=-1;
const SW={run:false,t0:0,acc:0,laps:[]};
const L2=()=>S.lang==='hi'?'hi':'en';
const timeTxt=n=>{const h=n.getHours();return S.h24?pad(h)+':'+pad(n.getMinutes()):(h%12||12)+':'+pad(n.getMinutes())+' <small style="font-size:.45em">'+(h<12?'AM':'PM')+'</small>'};
const fmt12=h=>{const a=h.split(':'),n=+a[0];return S.h24?h:(n%12||12)+':'+a[1]+' '+(n<12?'AM':'PM')};
const swNow=()=>SW.acc+(SW.run?Date.now()-SW.t0:0);
const fmtSW=ms=>{const c=Math.floor(ms/10)%100,s=Math.floor(ms/1000)%60,m=Math.floor(ms/60000)%60,h=Math.floor(ms/3600000);return(h?h+':'+pad(m):pad(m))+':'+pad(s)+'.'+pad(c)};
document.addEventListener('pointerdown',()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.resume)AC.resume()}catch(e){}},{passive:true});

/* ring */
function ringStop(){
 if(RING){clearInterval(RING.h);if(RING.aud){try{RING.aud.pause()}catch(e){}}RING=null}
 try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}
 const el=$('#ring');el.classList.remove('on');el.innerHTML=''}
function ringStart(title,sub,snooze){
 ringStop();
 const el=$('#ring');
 el.innerHTML='<div class="rg"><i class="ti ti-bell-ringing rgi" aria-hidden="true"></i><div class="big" style="margin-top:6px">'+esc(title)+'</div><div class="hd" style="margin-bottom:16px">'+esc(sub||'')+'</div><button class="btn pri w" data-act="ringstop">'+t('alarm_stop')+'</button>'+(snooze?'<button class="btn w" style="margin-top:10px" data-act="snooze">'+t('alarm_snooze')+'</button>':'')+'</div>';
 el.classList.add('on');
 RING={h:null,aud:null,end:Date.now()+60000};
 if(S.soundData){try{const a=new Audio(S.soundData);a.loop=true;a.play().catch(()=>{});RING.aud=a}catch(e){}}
 const pat=()=>{if(!RING)return;if(Date.now()>RING.end)return ringStop();
  if(!RING.aud){beep(880,.18,0);beep(880,.18,.28);beep(880,.18,.56);beep(1175,.3,.84)}
  try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(e){}};
 pat();RING.h=setInterval(pat,1800)}
function alarmChk(n){
 const hm=pad(n.getHours())+':'+pad(n.getMinutes()),key=dk(n)+' '+hm;
 if(lastFire===key)return;
 for(const a of S.alarms){
  if(!a.on||a.t!==hm)continue;
  if(a.days.length&&a.days.indexOf(n.getDay())<0)continue;
  lastFire=key;if(!a.days.length)a.on=false;
  S.alarms=S.alarms.filter(x=>!(x.tmp&&!x.on));save();
  ringStart(a.label||t('alarm'),fmt12(a.t),true);
  if(tab==='clock'&&ctab==='alarm'&&!sheets.length)renderMain(true);
  break}}
setInterval(()=>{
 const n=new Date(),s=n.getSeconds();
 if(tab==='clock'&&!sheets.length){
  if(ctab==='clock'){const h=n.getHours(),m=n.getMinutes();
   const set=(id,a)=>{const e=$('#'+id);if(e)e.setAttribute('transform','rotate('+a+' 100 100)')};
   set('hh',(h%12+m/60)*30);set('hm',(m+s/60)*6);set('hs',s*6);
   const d=$('#dtm');if(d){const v=timeTxt(n);if(d.innerHTML!==v)d.innerHTML=v}}
  if(ctab==='sw'){const e=$('#swt');if(e)e.textContent=fmtSW(swNow())}}
 if(s!==lastSec){lastSec=s;alarmChk(n)}},100);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)alarmChk(new Date())});

/* clock tab */
function clockHtml(){
 const seg='<div style="padding:0 14px 10px">'+segB([['clock',t('clock')],['alarm',t('alarms')],['sw',t('stopwatch')]],ctab,'ctab')+'</div>';
 if(ctab==='clock'){
  let k='';for(let i=0;i<12;i++){const a=i*Math.PI/6;k+='<line x1="'+(100+82*Math.sin(a))+'" y1="'+(100-82*Math.cos(a))+'" x2="'+(100+92*Math.sin(a))+'" y2="'+(100-92*Math.cos(a))+'" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'}
  const n=new Date(),dt=n.toLocaleDateString(S.lang==='hi'?'hi-IN':'en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
  return seg+card('<div style="text-align:center"><svg class="ana" viewBox="0 0 200 200" role="img" aria-label="'+t('clock')+'"><circle cx="100" cy="100" r="96" fill="none" stroke="var(--bar)" stroke-width="3"/>'+k+'<line id="hh" x1="100" y1="100" x2="100" y2="58" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line id="hm" x1="100" y1="100" x2="100" y2="40" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><line id="hs" x1="100" y1="112" x2="100" y2="32" stroke="var(--ac)" stroke-width="2" stroke-linecap="round"/><circle cx="100" cy="100" r="5" fill="var(--ac)"/></svg><div class="swt" id="dtm" style="font-size:2.2rem;margin:4px 0"></div><div class="hd">'+esc(dt)+'</div></div>',0)}
 if(ctab==='sw'){
  const L=SW.laps,rows=L.map((x,i)=>'<div class="sp" style="padding:6px 0;border-top:0.5px solid var(--gb)"><span class="hd">'+t('lap')+' '+(i+1)+'</span><span>'+fmtSW(x-(i?L[i-1]:0))+'</span><span class="hd">'+fmtSW(x)+'</span></div>').reverse().join('');
  return seg+card('<div class="swt" id="swt">'+fmtSW(swNow())+'</div><div class="row"><button class="btn w" data-act="'+(SW.run?'swlap':'swreset')+'">'+(SW.run?t('lap'):t('reset'))+'</button><button class="btn pri w" data-act="swgo">'+ic(SW.run?'player-pause':'player-play')+' '+(SW.run?t('stop'):t('start'))+'</button></div>'+(rows?'<div style="margin-top:10px">'+rows+'</div>':''),0)}
 /* alarms */
 const A=S.alarms.slice().sort((a,b)=>a.t<b.t?-1:a.t>b.t?1:0),DL=DLS[L2()];
 const dtxt=a=>a.days.length?(a.days.length===7?t('every_day'):a.days.map(i=>DL[i]).join(' ')):t('once');
 const list=A.length?A.map(a=>'<div class="alr"><div><div class="big" style="font-weight:500">'+fmt12(a.t)+'</div><div class="hd">'+(a.label?esc(a.label)+' · ':'')+dtxt(a)+'</div></div><div class="row"><button class="tg'+(a.on?' on':'')+'" data-act="altog" data-id="'+a.id+'" role="switch" aria-checked="'+a.on+'" aria-label="'+fmt12(a.t)+'"></button><button class="ib" data-act="aldel" data-id="'+a.id+'" aria-label="'+t('delete')+'">'+ic('trash')+'</button></div></div>').join(''):'<div class="hd">'+t('no_alarms')+'</div>';
 const form='<b style="font-weight:500">'+t('new_alarm')+'</b><input type="time" id="al_t" value="'+(ALT||'07:00')+'" aria-label="'+t('alarm_time')+'" style="margin-top:8px"><input type="text" id="al_l" maxlength="30" value="'+esc(ALL)+'" placeholder="'+t('alarm_label')+'" aria-label="'+t('alarm_label')+'" style="margin-top:8px"><div class="hd" style="margin:8px 0 4px">'+t('repeat_days')+'</div><div class="chips">'+DL.map((x,i)=>'<button class="'+(ADAYS.indexOf(i)>=0?'a':'')+'" data-act="aday" data-i="'+i+'">'+x+'</button>').join('')+'</div><button class="btn pri w" data-act="aladd">'+t('add')+'</button><button class="btn w" style="margin-top:8px" data-act="altest">'+ic('volume')+' '+t('test_sound')+'</button>';
 return seg+card(list,0)+card(form,1)+card('<div class="hd">'+t('alarm_note')+'</div>',2)}

/* calendar */
function calHtml(){
 const now=today0();if(calY==null){calY=now.getFullYear();calM=now.getMonth()}
 const first=new Date(calY,calM,1),dim=new Date(calY,calM+1,0).getDate(),st=startD(),en=addD(st,weeksN()*7-1);
 let g=DLS[L2()].map(x=>'<div class="dow">'+x+'</div>').join('');
 for(let i=0;i<first.getDay();i++)g+='<span></span>';
 for(let d=1;d<=dim;d++){
  const dt=new Date(calY,calM,d);let c='cd';
  if(dt<st||dt>en)c+=' out';
  else if(dt>now)c+=' fu';
  else{const n=S.tasks.filter(x=>isDone(dt,x.id)).length;
   if(dayDone(dt))c+=' ok';else if(n>0)c+=' pt';else if(+dt===+now)c+=' fu';else c+=' no'}
  if(+dt===+now)c+=' td';if(calSel&&+calSel===+dt)c+=' sel';
  g+='<button class="'+c+'" data-act="calday" data-d="'+dk(dt)+'">'+d+'</button>'}
 let det='';
 if(calSel){
  const inr=calSel>=st&&calSel<=en;
  det=card('<b style="font-weight:500">'+fmtD(calSel)+' '+calSel.getFullYear()+'</b>'+(inr?(calSel>now?'<div class="hd" style="margin-top:6px">'+t('cal_future')+'</div>':'<div style="margin-top:6px">'+S.tasks.map(x=>{const s=status(calSel,x.id);return '<div class="li" style="cursor:default"><span>'+esc(x.n)+'</span><span style="color:var('+(s==='ok'||s==='gr'?'--ok':'--no')+')">'+ic(s==='ok'||s==='gr'?'check':'x')+'</span></div>'}).join('')+'</div>'):'<div class="hd" style="margin-top:6px">'+t('cal_out')+'</div>'),1)}
 return '<div class="row" style="justify-content:space-between;padding:0 14px 10px"><button class="ib" data-act="calm" data-d="-1" aria-label="'+t('prev_month')+'">'+ic('chevron-left')+'</button><b style="font-weight:500">'+MONTHS[L2()][calM]+' '+calY+'</b><button class="ib" data-act="calm" data-d="1" aria-label="'+t('next_month')+'">'+ic('chevron-right')+'</button></div>'
 +card('<div class="cal">'+g+'</div><div class="lg"><span><i style="background:rgba(29,122,76,.5)"></i>'+t('cal_done')+'</span><span><i style="background:rgba(232,137,12,.5)"></i>'+t('cal_part')+'</span><span><i style="background:rgba(217,48,37,.4)"></i>'+t('cal_missed')+'</span></div>',0)+det}
SH.calendar=()=>({title:t('calendar'),body:calHtml()});

/* actions */
function actExtra(a,b,d,val){
 const R=()=>renderMain(true);
 switch(a){
 case'ctab':ctab=d.v;return R();
 case'tdayset':tday=+d.v;return R();
 case'dface':S.dial=+d.v;save();return R();
 case'rmphoto':S.photo='';save();toast(t('photo_removed'));return refresh();
 case'glogin':return googleLogin();
 case'glogout':S.email='';try{google.accounts.id.disableAutoSelect()}catch(e){}save();toast(t('signed_out'));return renderSheet();
 case'litetog':S.lite=!S.lite;save();return refresh();
 case'swgo':if(SW.run){SW.acc+=Date.now()-SW.t0;SW.run=false}else{SW.t0=Date.now();SW.run=true}return R();
 case'swlap':SW.laps.push(swNow());return R();
 case'swreset':SW.acc=0;SW.laps=[];SW.run=false;return R();
 case'aday':{ALT=val('al_t');ALL=val('al_l');const i=+d.i,p=ADAYS.indexOf(i);if(p>=0)ADAYS.splice(p,1);else ADAYS.push(i);return R()}
 case'aladd':{const tt=val('al_t');if(!tt)return toast(t('set_time'));if(S.alarms.length>=10)return toast(t('max_alarms'));S.alarms.push({id:'a'+Date.now().toString(36),t:tt,label:val('al_l').trim(),days:ADAYS.slice().sort(),on:true});ADAYS=[];ALT='';ALL='';save();toast(t('alarm_set'));return R()}
 case'altog':{const x=S.alarms.find(z=>z.id===d.id);if(x){x.on=!x.on;save()}return R()}
 case'aldel':S.alarms=S.alarms.filter(z=>z.id!==d.id);save();return R();
 case'altest':return ringStart(t('alarm'),t('test_sound'),false);
 case'ringstop':return ringStop();
 case'snooze':{ringStop();const n=new Date(Date.now()+5*60000);S.alarms.push({id:'s'+Date.now().toString(36),t:pad(n.getHours())+':'+pad(n.getMinutes()),label:t('alarm_snooze'),days:[],on:true,tmp:true});save();toast(t('snoozed'));return R()}
 case'calday':calSel=pk(d.d);return renderSheet();
 case'calm':{calM+=+d.d;if(calM<0){calM=11;calY--}if(calM>11){calM=0;calY++}return renderSheet()}}}

/* account / google sign-in */
let gLoaded=false;
function gDecode(tok){try{const b=tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(atob(b).split('').map(c=>'%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)).join('')))}catch(e){return null}}
function onGoogle(r){
 const p=r&&r.credential?gDecode(r.credential):null;
 if(!p||!p.email)return toast(t('login_fail'));
 S.email=p.email;if(!S.name||S.name==='Student')S.name=p.name||S.name;
 if(!S.photo&&p.picture)S.photo=p.picture;
 save();toast(t('signed_in'));render(true);renderSheet()}
function googleLogin(){
 if(!GOOGLE_CLIENT_ID)return toast(t('login_setup'));
 const box=$('#gbtn');if(!box)return;
 const go=()=>{try{google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:onGoogle});box.innerHTML='';google.accounts.id.renderButton(box,{theme:'outline',size:'large',width:260})}catch(e){toast(t('login_fail'))}};
 if(gLoaded&&window.google)return go();
 const sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';sc.async=true;sc.onload=()=>{gLoaded=true;go()};sc.onerror=()=>toast(t('login_offline'));document.head.appendChild(sc)}
SH.login=()=>({title:t('l_login'),body:
 (S.email?card('<div class="row">'+av(56)+'<div style="min-width:0"><b style="font-weight:500">'+esc(S.name||'')+'</b><div class="hd" style="word-break:break-all">'+esc(S.email)+'</div></div></div><button class="btn dng w" style="margin-top:12px" data-act="glogout">'+t('sign_out')+'</button>',0)
  :card('<b style="font-weight:500">'+t('sign_in_google')+'</b><div class="hd" style="margin:6px 0 12px">'+t('login_why')+'</div><div id="gbtn" style="display:flex;justify-content:center"></div><button class="btn pri w" data-act="glogin" style="margin-top:8px">'+t('sign_in_google')+'</button>',0))
 +card('<div class="hd">'+t('login_note')+'</div>',1)});

/* guide */
SH.guide=()=>({title:t('l_guide'),body:[1,2,3,4,5,6,7,8,9].map((i,k)=>card('<div class="row" style="align-items:flex-start"><span class="av" style="width:30px;height:30px;font-size:.9rem">'+i+'</span><div><b style="font-weight:500">'+t('gd'+i+'t')+'</b><div class="hd" style="margin-top:4px;font-size:.88rem;color:var(--t)">'+t('gd'+i+'b',{h:CUTOFF})+'</div></div></div>',k)).join('')});
