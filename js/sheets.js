/* sheets, drawer, lock, actions */
const sv=()=>save();
const sec=(h,b,i)=>card('<b style="font-weight:500">'+h+'</b><div style="margin-top:8px">'+b+'</div>',i||0);
const tgl=(on,act,lbl)=>'<div class="sp" style="min-height:44px;align-items:center"><span>'+lbl+'</span><button class="tg'+(on?' on':'')+'" data-act="'+act+'" role="switch" aria-checked="'+on+'" aria-label="'+esc(lbl)+'"></button></div>';
const segB=(arr,cur,act)=>'<div class="seg">'+arr.map(a=>'<button class="'+(cur===a[0]?'a':'')+'" data-act="'+act+'" data-v="'+a[0]+'">'+a[1]+'</button>').join('')+'</div>';
let exT=null,exQ='',exC='All',pinMode=null,pinBuf='',pinTmp='';

/* sheet stack */
function openSheet(n,a){sheets.push({n:n,a:a||{}});closeDrawer();renderSheet()}
function closeSheet(){sheets.pop();renderSheet()}
function closeAllSheets(){sheets=[];renderSheet()}
function renderSheet(){
 const el=$('#sheet');
 if(!sheets.length){el.classList.remove('on');el.innerHTML='';return}
 const s=sheets[sheets.length-1],f=SH[s.n]?SH[s.n](s.a):{title:'',body:''};
 el.classList.add('on');
 el.innerHTML='<div class="sh"><div class="hdr"><button class="ib" data-act="sclose" aria-label="'+t('back')+'">'+ic('arrow-left')+'</button><b style="font-weight:500;font-size:1.05rem">'+f.title+'</b><span style="width:44px"></span></div><div class="body"><div class="scr">'+f.body+'</div></div></div>';
 requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.bar i[data-w]',el).forEach(e=>{e.style.width=e.dataset.w+'%'})));
 if(f.after)f.after()}

/* drawer */
function openDrawer(){
 const D=$('#drawer'),L=[['settings','palette',t('l_appearance')],['exam','school',t('l_exam')],['tasks','list-check',t('l_tasks')],['goals','target',t('l_goals')],['guide','book-2',t('l_guide')],['login','user-circle',t('l_login')],['invite','user-plus',t('l_invite')],['letter','mail',t('l_letter')],['backup','database',t('l_backup')]];
 D.innerHTML='<div class="scrim" data-act="dclose"></div><div class="pn"><div class="row" style="padding:0 16px 12px">'+av(52)+'<div><b style="font-weight:500">'+esc(S.name||'')+'</b><div class="hd">'+esc(S.exam.name)+'</div></div></div><div style="padding:0 16px 10px">'+segB([['en','English'],['hi','हिन्दी']],S.lang,'lang')+'</div><div style="padding:0 16px">'+L.map(a=>'<button class="li" data-act="open" data-v="'+a[0]+'"><span class="row">'+ic(a[1])+'<span>'+a[2]+'</span></span>'+ic('chevron-right')+'</button>').join('')+'</div></div>';
 D.classList.add('on')}
function closeDrawer(){const D=$('#drawer');D.classList.remove('on');D.innerHTML=''}

/* certificates */
function certHtml(a){
 const nm=esc(S.name||'Student'),ph='<div class="av pp" style="width:104px;height:104px;margin:8px auto;border-radius:6px;font-size:2.4rem">'+(S.photo?'<img alt="" src="'+S.photo+'">':nm.charAt(0))+'</div>';
 const x=a.w!=null?winfo(a.w):null,ex=esc(S.exam.name);
 const M={
  gold:[t('c_week_gold'),t('c_gold_line',{n:(a.w||0)+1,e:ex}),'7 / 7',x?fmtD(x.days[0])+' – '+fmtD(x.days[6]):''],
  diamond:[t('c_diamond'),t('c_diamond_line',{n:weeksN(),e:ex}),t('diamond'),''],
  mentor:[t('c_mentor'),t('c_mentor_line'),t('mentor'),S.friends.length+' '+t('friends')],
  champ:[t('c_champ'),t('c_champ_line',{n:S.friends.length}),t('champ'),''],
  welcome:[t('c_welcome'),t('c_welcome_line',{e:ex}),t('welcome_cert'),'']}[a.t];
 return '<div class="cert"><div class="k">'+t('app')+'</div><h2>'+M[0]+'</h2><div>'+t('c_given')+'</div>'+ph+'<div class="nm">'+nm+'</div><p class="ln">'+M[1]+'</p><div class="bd">'+M[2]+'</div><div class="hd" style="margin-top:10px;color:#7A5A44">'+M[3]+'</div></div><div class="hd" style="text-align:center;margin:12px 14px">'+t('cert_share')+'</div>'}

/* pin */
async function hashPin(p){
 try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('rozka:'+p));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('')}
 catch(e){let h=5381;for(const c of 'rozka:'+p)h=((h<<5)+h+c.charCodeAt(0))>>>0;return 'f'+h}}
function showPin(mode,msg){pinMode=mode;pinBuf='';pinTmp=mode==='set2'?pinTmp:'';drawPin(msg);$('#lock').classList.add('on')}
function hidePin(){pinMode=null;pinBuf='';$('#lock').classList.remove('on');$('#lock').innerHTML=''}
function drawPin(msg){
 const ti={unlock:t('enter_pin'),set1:t('new_pin'),set2:t('confirm_pin'),off:t('enter_pin')}[pinMode];
 $('#lock').innerHTML='<div style="font-size:1.4rem;font-weight:500">'+ic('lock')+' '+t('app')+'</div><div class="hd" style="margin-top:8px">'+(msg||ti)+'</div><div class="dots" id="dots">'+[0,1,2,3].map(i=>'<span class="'+(i<pinBuf.length?'f':'')+'"></span>').join('')+'</div><div class="pad">'+[1,2,3,4,5,6,7,8,9,'x',0,'b'].map(k=>k==='x'?'<span></span>':'<button data-act="pin" data-k="'+k+'" aria-label="'+(k==='b'?t('delete'):k)+'">'+(k==='b'?ic('backspace'):k)+'</button>').join('')+'</div>'+(pinMode!=='unlock'?'<button class="btn" style="margin-top:24px" data-act="pincancel">'+t('cancel')+'</button>':'')}
async function pinKey(k){
 if(k==='b')pinBuf=pinBuf.slice(0,-1);else if(pinBuf.length<4)pinBuf+=k;
 drawPin(pinMode==='set2'?t('confirm_pin'):null);
 if(pinBuf.length<4)return;
 const h=await hashPin(pinBuf);
 const bad=m=>{pinBuf='';drawPin(m);const d=$('#dots');d.classList.add('shake');setTimeout(()=>d.classList.remove('shake'),450)};
 if(pinMode==='unlock'){if(h===S.lock.hash){hidePin();away=0}else bad(t('wrong_pin'))}
 else if(pinMode==='off'){if(h===S.lock.hash){S.lock.on=false;S.lock.hash='';sv();hidePin();toast(t('lock_off'));refresh()}else bad(t('wrong_pin'))}
 else if(pinMode==='set1'){pinTmp=pinBuf;pinMode='set2';pinBuf='';drawPin(t('confirm_pin'))}
 else if(pinMode==='set2'){if(pinBuf===pinTmp){S.lock.hash=h;S.lock.on=true;sv();hidePin();toast(t('lock_on'));refresh()}else{pinMode='set1';bad(t('pin_mismatch'))}}}
let away=0;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){away=Date.now();if(S.lock.on&&S.lock.cover)$('#cover').classList.add('on')}
 else{$('#cover').classList.remove('on');
  if(S.lock.on&&away&&Date.now()-away>=S.lock.after*60000&&pinMode!=='unlock')showPin('unlock');
  if(T.st==='run'&&T.end<=Date.now()){}}});

/* sheets */
const SH={
settings:()=>({title:t('l_appearance'),body:
 sec(t('theme'),segB([['ocean',t('th_ocean')],['night',t('th_night')],['custom',t('th_custom')]],S.theme,'theme')
  +(S.theme==='custom'?'<div class="row" style="margin-top:12px"><label class="hd" style="flex:1">'+t('bg_color')+'<input type="color" data-in="cbg" value="'+S.custom.bg+'" style="width:100%;height:44px;border:0;background:none"></label><label class="hd" style="flex:1">'+t('ac_color')+'<input type="color" data-in="cac" value="'+S.custom.ac+'" style="width:100%;height:44px;border:0;background:none"></label></div>':''),0)
 +sec(t('wallpaper'),segB([['plain',t('w_plain')],['blue',t('w_blue')],['green',t('w_green')],['sunset',t('w_sunset')]],S.wall,'wall')+'<label class="btn w sm" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer">'+ic('photo')+' '+t('w_photo')+'<input type="file" accept="image/*" data-file="wall" style="position:absolute;left:-9999px"></label>',1)
 +sec(t('font_size'),segB([[0,t('f_s')],[1,t('f_m')],[2,t('f_l')]],S.font,'font'),2)
 +sec(t('language'),segB([['en','English'],['hi','हिन्दी']],S.lang,'lang'),3)
 +sec(t('sound'),tgl(S.sound,'sound',t('tick_sound'))+'<label class="btn w sm" style="margin-top:6px;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer">'+ic('music')+' '+t('add_sound')+'<input type="file" accept="audio/*" data-file="sound" style="position:absolute;left:-9999px"></label>'+(S.soundData?'<button class="btn w sm dng" style="margin-top:8px" data-act="rmsound">'+t('remove_sound')+'</button>':'')+'<div class="hd" style="margin-top:6px">'+t('sound_note')+'</div>',4)+sec(t('smooth'),tgl(!!S.lite,'litetog',t('smooth_mode'))+'<div class="hd">'+t('smooth_note')+'</div>',5)}),

profile:()=>({title:t('edit_profile'),body:sec(t('photo'),'<div class="row" style="justify-content:center;gap:14px">'+av(72)+'<div style="flex:1"><label class="btn w sm" style="display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer">'+ic('camera')+' '+t(S.photo?'change_photo':'add_photo')+'<input type="file" accept="image/*" data-file="photo" style="position:absolute;left:-9999px"></label>'+(S.photo?'<button class="btn dng w sm" style="margin-top:8px" data-act="rmphoto">'+ic('trash')+' '+t('remove_photo')+'</button>':'')+'</div></div>',0)+sec(t('your_name'),'<input type="text" id="pn" maxlength="30" value="'+esc(S.name)+'" aria-label="'+t('your_name')+'"><button class="btn pri w" style="margin-top:10px" data-act="savename">'+t('save')+'</button>',0)}),

exam:()=>{
 if(!exT)exT={name:S.exam.name,cat:S.exam.cat,goal:S.exam.goal||'',months:S.exam.months};
 return{title:'Choose exam',body:
 '<div style="padding:0 14px 8px"><input type="text" id="exq" placeholder="Search exam or job" value="'+esc(exQ)+'" aria-label="Search exam"></div><div style="padding:0 14px"><div class="chips">'+CATS.map(c=>'<button class="'+(exC===c?'a':'')+'" data-act="excat" data-v="'+c+'">'+c+'</button>').join('')+'</div></div><div style="padding:0 14px" id="exl">'+exList()+'</div>'
 +card('<div class="hd">Selected</div><div style="font-weight:500;margin-bottom:8px" id="exsel">'+esc(exT.name)+'</div><div class="hd">Target course or post (optional)</div><input type="text" id="exg" maxlength="40" value="'+esc(exT.goal)+'" aria-label="Target"><div class="hd" style="margin-top:10px">Months to prepare</div><div class="row" style="justify-content:center"><button class="btn" data-act="exm" data-d="-1" aria-label="Fewer months">−</button><b id="exmo" style="min-width:90px;text-align:center;font-weight:500">'+exT.months+' months</b><button class="btn" data-act="exm" data-d="1" aria-label="More months">+</button></div><div class="hd" style="text-align:center;margin-top:4px" id="exwk">About '+Math.round(exT.months*30.44/7)+' weeks</div><div class="hd" style="margin-top:10px">Start date</div><input type="date" id="exs" value="'+S.exam.start+'" aria-label="Start date"><button class="btn pri w" style="margin-top:12px" data-act="exsave">Save exam</button>',1)}},

tasks:()=>({title:t('l_tasks'),body:sec(t('daily_tasks'),S.tasks.map(x=>'<div class="li" style="cursor:default"><span>'+esc(x.n)+'</span><button class="ib" data-act="deltask" data-id="'+x.id+'" aria-label="'+t('delete')+'">'+ic('trash')+'</button></div>').join('')+'<div class="row" style="margin-top:10px"><input type="text" id="nt" maxlength="30" placeholder="'+t('new_task')+'" aria-label="'+t('new_task')+'"><button class="btn pri" data-act="addtask">'+t('add')+'</button></div><div class="hd" style="margin-top:8px">'+t('tasks_note')+'</div>',0)}),

goals:()=>({title:t('l_goals'),body:sec(t('daily_goals'),
 '<div class="hd">'+t('g_phone')+'</div><input type="number" id="gp" min="30" max="1000" value="'+S.goals.phone+'" aria-label="'+t('g_phone')+'"><div class="hd" style="margin-top:8px">'+t('g_steps')+'</div><input type="number" id="gs" min="500" max="50000" value="'+S.goals.steps+'" aria-label="'+t('g_steps')+'"><div class="hd" style="margin-top:8px">'+t('g_game')+'</div><input type="number" id="gg" min="1" max="60" value="'+S.goals.game+'" aria-label="'+t('g_game')+'"><button class="btn pri w" style="margin-top:12px" data-act="savegoals">'+t('save')+'</button>',0)}),

entry:a=>{const k=a.k,v=S[k][dk(today0())]||0;
 return{title:t(k==='phone'?'screen_time':'walking'),body:sec(t(k==='phone'?'enter_min':'enter_steps'),'<input type="number" id="ev" min="0" value="'+v+'" aria-label="'+t('value')+'"><button class="btn pri w" style="margin-top:10px" data-act="saveentry" data-k="'+k+'">'+t('save')+'</button><div class="hd" style="margin-top:8px">'+t('manual_note')+'</div>',0)}},

privacy:()=>({title:t('l_privacy'),body:
 sec(t('app_lock'),tgl(S.lock.on,'locktog',t('pin_lock'))+'<div class="hd">'+t('lock_note')+'</div>'
  +(S.lock.on?'<div class="hd" style="margin-top:10px">'+t('lock_after')+'</div>'+segB([[1,'1 '+t('min')],[5,'5 '+t('min')],[15,'15 '+t('min')]],S.lock.after,'lockafter'):''),0)
 +sec(t('hide'),tgl(S.lock.hide,'hidenum',t('hide_nums'))+tgl(S.lock.cover,'cover',t('hide_switch')),1)}),

invite:()=>{
 if(!S.code){S.code='ROZ'+Math.random().toString(36).slice(2,7).toUpperCase();sv()}
 let ref='';try{ref=new URLSearchParams(location.search).get('ref')||''}catch(e){}
 const link=(function(){try{return location.href.split('?')[0]+'?ref='+S.code}catch(e){return ''}})();
 const f=S.friends;
 return{title:t('l_invite'),body:
 sec(t('your_code'),'<div class="big" style="letter-spacing:.12em">'+S.code+'</div><div class="hd" style="word-break:break-all;margin:6px 0">'+esc(link)+'</div><button class="btn pri w" data-act="share" data-v="'+esc(link)+'">'+ic('share')+' '+t('share_link')+'</button><button class="btn w" style="margin-top:8px" data-act="copy" data-v="'+esc(link)+'">'+ic('copy')+' '+t('copy_link')+'</button><div class="hd" style="margin-top:8px">'+t('invite_rules')+'</div>',0)
 +sec(t('friends_joined')+' ('+f.length+')',f.map((x,i)=>'<div class="li" style="cursor:default"><span>'+esc(x)+'</span><button class="ib" data-act="delfriend" data-i="'+i+'" aria-label="'+t('delete')+'">'+ic('trash')+'</button></div>').join('')+'<div class="row" style="margin-top:10px"><input type="text" id="fr" maxlength="30" placeholder="'+t('friend_name')+'" aria-label="'+t('friend_name')+'"><button class="btn pri" data-act="addfriend">'+t('add')+'</button></div><div class="hd" style="margin-top:8px">'+t('friend_rewards')+'</div>',1)
 +sec(t('got_code'),S.invitedBy?'<div>'+ic('check')+' '+t('code_used',{c:esc(S.invitedBy)})+'</div>':'<input type="text" id="ic" maxlength="12" value="'+esc(ref)+'" placeholder="ROZXXXXX" aria-label="'+t('got_code')+'"><button class="btn pri w" style="margin-top:10px" data-act="usecode">'+t('apply_code')+'</button><div class="hd" style="margin-top:8px">'+t('code_gift')+'</div>',2)}},

letter:()=>{
 const dia=counts().diamond;
 if(S.sealed)return{title:t('l_letter'),body:card(dia?'<div class="hd">'+ic('lock-open')+' '+t('letter_open')+'</div><div style="white-space:pre-wrap;margin-top:10px">'+esc(S.letter)+'</div>':'<div style="text-align:center">'+ic('lock',' style="font-size:2.4rem"')+'<div style="margin-top:8px;font-weight:500">'+t('letter_sealed')+'</div><div class="hd" style="margin-top:6px">'+t('letter_sealed_note')+'</div></div>',0)};
 return{title:t('l_letter'),body:card('<div class="hd">'+t('letter_intro')+'</div><textarea id="lt" rows="10" style="margin-top:10px" placeholder="'+t('letter_ph')+'" aria-label="'+t('l_letter')+'">'+esc(S.letter)+'</textarea><button class="btn w" style="margin-top:10px" data-act="savedraft">'+t('save_draft')+'</button><button class="btn pri w" style="margin-top:8px" data-act="seal">'+ic('lock')+' '+t('seal')+'</button><div class="hd" style="margin-top:8px">'+t('seal_warn')+'</div>',0)}},

backup:a=>{const j=a.j||'';
 return{title:t('l_backup'),body:sec(t('backup'),'<div class="hd">'+t('backup_note')+'</div><button class="btn w" style="margin-top:8px" data-act="mkbackup">'+t('make_backup')+'</button><textarea id="bk" rows="6" style="margin-top:8px" aria-label="'+t('backup')+'">'+esc(j)+'</textarea><div class="row" style="margin-top:8px"><button class="btn w" data-act="copy" data-src="bk">'+t('copy')+'</button><button class="btn dng w" data-act="restore">'+t('restore')+'</button></div>',0)}},

cert:a=>({title:t('certificates'),body:certHtml(a)}),

grace:a=>{const x=winfo(a.w),td=today0();
 const L=x.days.filter(d=>d<=td&&!dayDone(d));
 return{title:t('grace'),body:sec(t('grace_pick'),(L.length?L.map(d=>'<button class="li" data-act="usegrace" data-d="'+dk(d)+'"><span>'+fmtD(d)+'</span>'+ic('shield-check')+'</button>').join(''):'<div class="hd">'+t('no_missed')+'</div>')+'<div class="hd" style="margin-top:8px">'+t('grace_note',{n:S.grace})+'</div>',0)}},

games:()=>({title:t('focus_games'),body:card('<div class="sp"><span class="hd">'+t('today_play')+'</span><b style="font-weight:500">'+Math.round(usedGame()*10)/10+' / '+S.goals.game+' '+t('min')+'</b></div>'+bar(usedGame()/S.goals.game*100)+'<div class="hd" style="margin-top:6px">'+t('games_note')+'</div>',0)
 +card(Object.keys(GAMES).map(id=>'<button class="li" data-act="game" data-id="'+id+'"><span class="row">'+ic(GAMES[id].i)+'<span>'+esc(GAMES[id].n)+'</span></span>'+ic('player-play')+'</button>').join('')+SOON.map(n=>'<div class="li" style="cursor:default;opacity:.55"><span>'+esc(n)+'</span><small>'+t('soon')+'</small></div>').join(''),1)}),

game:a=>{
 const g=GAMES[a.id];
 return{title:esc(g.n),body:'<div id="gm" style="padding:0 14px"></div>',after:()=>{
  if(usedGame()>=S.goals.game){$('#gm').innerHTML=card('<div style="text-align:center">'+ic('hourglass',' style="font-size:2rem"')+'<div style="margin:8px 0">'+t('game_limit')+'</div></div>',0).replace(/^<section/,'<section style="margin:0"');return}
  gameStart(a.id,$('#gm'))}}},

welcome:()=>({title:t('welcome'),body:card('<div class="hd">'+t('your_name')+'</div><input type="text" id="wn" maxlength="30" value="'+esc(S.name)+'" aria-label="'+t('your_name')+'"><div class="hd" style="margin-top:10px">'+t('language')+'</div>'+segB([['en','English'],['hi','हिन्दी']],S.lang,'lang')+'<button class="btn pri w" style="margin-top:14px" data-act="welcomego">'+t('start')+'</button>',0)})
};

function exList(){
 const q=exQ.toLowerCase(),L=EXAMS.filter(e=>(exC==='All'||e[1]===exC)&&(!q||e[0].toLowerCase().includes(q)));
 return L.length?L.map(e=>'<button class="ex'+(exT&&exT.name===e[0]?' s':'')+'" data-act="expick" data-n="'+esc(e[0])+'" data-c="'+esc(e[1])+'"><span>'+esc(e[0])+'</span><small class="hd">'+e[1]+'</small></button>').join(''):'<div class="hd" style="padding:12px 0">No exam found. You can type your own below.</div>'}

/* actions */
async function actMore(a,b,d){
 const v=d.v,val=id=>{const e=$('#'+id);return e?e.value:''};
 const R=()=>{sv();refresh()};
 switch(a){
 case'sclose':if(sheets.length&&sheets[sheets.length-1].n==='exam')exT=null;return closeSheet();
 case'dclose':return closeDrawer();
 case'theme':S.theme=v;return R();
 case'wall':S.wall=v;return R();
 case'font':S.font=+v;return R();
 case'lang':S.lang=v;return R();
 case'sound':S.sound=!S.sound;return R();
 case'rmsound':S.soundData='';return R();
 case'savename':S.name=val('pn').trim()||S.name;sv();toast(t('saved'));return refresh();
 case'welcomego':S.name=val('wn').trim()||'Student';S.onboarded=true;sv();sheets=[];render();return renderSheet();
 case'excat':exC=v;exQ=val('exq');return renderSheet();
 case'expick':exT.name=d.n;exT.cat=d.c;$$('#exl .ex').forEach(x=>x.classList.toggle('s',x.dataset.n===d.n));$('#exsel').textContent=d.n;return;
 case'exm':exT.months=Math.max(1,Math.min(24,exT.months+(+d.d)));$('#exmo').textContent=exT.months+' months';$('#exwk').textContent='About '+Math.round(exT.months*30.44/7)+' weeks';return;
 case'exsave':{exT.goal=val('exg').trim();const w=Math.max(1,Math.round(exT.months*30.44/7));const sd=val('exs');if(/^\d{4}-\d{2}-\d{2}$/.test(sd)){S.exam.start=sd;S.startSet=true}S.exam=Object.assign(S.exam,{name:exT.name,cat:exT.cat,goal:exT.goal,months:exT.months,weeks:w});exT=null;sv();toast('Exam saved');sheets=[];render();return renderSheet()}
 case'addtask':{const n=val('nt').trim();if(!n||S.tasks.length>=20)return toast(S.tasks.length>=20?t('max_tasks'):t('type_name'));S.tasks.push({id:'t'+Date.now().toString(36),n:n});sv();return refresh()}
 case'deltask':if(S.tasks.length<=1)return toast(t('keep_one'));S.tasks=S.tasks.filter(x=>x.id!==d.id);return R();
 case'savegoals':S.goals={phone:Math.max(30,+val('gp')||180),steps:Math.max(500,+val('gs')||6000),game:Math.max(1,+val('gg')||10)};sv();toast(t('saved'));return refresh();
 case'saveentry':{const n=Math.max(0,Math.round(+val('ev')||0));S[d.k][dk(today0())]=n;sv();toast(t('saved'));return closeSheet(),refresh()}
 case'locktog':if(S.lock.on)return showPin('off');return showPin('set1');
 case'lockafter':S.lock.after=+v;return R();
 case'hidenum':S.lock.hide=!S.lock.hide;return R();
 case'cover':S.lock.cover=!S.lock.cover;return R();
 case'pin':return pinKey(d.k);
 case'pincancel':return hidePin();
 case'copy':{const txt=d.src?val(d.src):d.v;try{await navigator.clipboard.writeText(txt);toast(t('copied'))}catch(e){if(d.src){const e2=$('#'+d.src);e2.focus();e2.select();toast(t('copy_manual'))}else toast(t('copy_manual'))}return}
 case'share':{const u=d.v,m=t('share_msg');try{if(navigator.share){await navigator.share({title:t('app'),text:m,url:u});return}}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(m+' '+u);toast(t('copied'))}catch(e){toast(t('copy_manual'))}return}
 case'addfriend':{const n=val('fr').trim();if(!n)return toast(t('type_name'));S.friends.push(n);sv();if(S.friends.length===1||S.friends.length===5){confetti(80);toast(t('new_cert'))}return refresh()}
 case'delfriend':S.friends.splice(+d.i,1);return R();
 case'usecode':{const c=val('ic').trim().toUpperCase();if(!/^ROZ[A-Z0-9]{5}$/.test(c))return toast(t('bad_code'));if(c===S.code)return toast(t('own_code'));S.invitedBy=c;S.grace++;sv();confetti(80);toast(t('new_cert'));return refresh()}
 case'savedraft':S.letter=val('lt');sv();return toast(t('saved'));
 case'seal':{const x=val('lt').trim();if(x.length<20)return toast(t('letter_short'));S.letter=x;S.sealed=true;sv();toast(t('sealed'));return refresh()}
 case'mkbackup':{const j=JSON.stringify(S);sheets[sheets.length-1].a.j=j;return renderSheet()}
 case'restore':{try{const o=JSON.parse(val('bk'));if(!o||typeof o!=='object'||!o.exam||!o.tasks)throw 0;S=Object.assign(defaults(),o);['exam','goals','lock','custom'].forEach(k=>{S[k]=Object.assign(defaults()[k],o[k]||{})});sv();toast(t('restored'));sheets=[];render();renderSheet()}catch(e){toast(t('bad_backup'))}return}
 case'usegrace':{if(S.grace<1)return;S.forgive[d.d]=true;S.grace--;sv();toast(t('grace_used'));sheets=[];render();return renderSheet()}
 default:if(typeof actExtra==='function')return actExtra(a,b,d,val)
 }}

/* inputs */
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='exq'){exQ=el.value;$('#exl').innerHTML=exList()}
 if(el.dataset.in==='cbg'){S.custom.bg=el.value;applyTheme()}
 if(el.dataset.in==='cac'){S.custom.ac=el.value;applyTheme()}
 if(el.id==='lt'){S.letter=el.value}});
document.addEventListener('change',e=>{
 const el=e.target,f=el.files&&el.files[0];
 if(el.dataset.in){sv();return}
 if(!f)return;
 if(el.dataset.file==='photo')readImage(f,256,u=>{S.photo=u;sv();refresh()},true);
 if(el.dataset.file==='wall')readImage(f,900,u=>{S.wallPhoto=u;S.wall='photo';sv();refresh()},false);
 if(el.dataset.file==='sound'){if(f.size>1.5e6)return toast(t('sound_big'));const fr=new FileReader();fr.onload=()=>{S.soundData=fr.result;S.sound=true;sv();toast(t('saved'));refresh()};fr.readAsDataURL(f)}});
