/* focus games */
const GAMES={
 memory:{i:'cards',get n(){return t('g_memory')}},
 schulte:{i:'grid-dots',get n(){return t('g_schulte')}},
 seq:{i:'brain',get n(){return t('g_seq')}},
 reaction:{i:'bolt',get n(){return t('g_reaction')}},
 stroop:{i:'palette',get n(){return t('g_stroop')}},
 maths:{i:'calculator',get n(){return t('g_maths')}},
 series:{i:'list-numbers',get n(){return t('g_series')}},
 odd:{i:'zoom-question',get n(){return t('g_odd')}},
 numem:{i:'123',get n(){return t('g_numem')}},
 tap:{i:'target-arrow',get n(){return t('g_tap')}},
 pct:{i:'percentage',get n(){return t('g_pct')}},
 ratio:{i:'scale',get n(){return t('g_ratio')}},
 word:{i:'abc',get n(){return t('g_word')}}};
const SOON={map:f=>[1,3,4,5,9,10,11].map(i=>t('s'+i)).map(f)};
const rnd=n=>Math.floor(Math.random()*n);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
let GT=[],G0=0;
const later=(f,ms)=>{const h=setTimeout(f,ms);GT.push(h);return h};
function gClear(){GT.forEach(clearTimeout);GT=[]}
function gEnd(el,msg){
 gClear();const k=dk(today0()),mins=Math.min(10,(Date.now()-G0)/60000);
 S.gmin[k]=(S.gmin[k]||0)+mins;save();
 el.innerHTML=card('<div style="text-align:center"><div class="big">'+msg+'</div><div class="hd" style="margin:6px 0 12px">'+t('today_play')+': '+Math.round(usedGame()*10)/10+' / '+S.goals.game+' '+t('min')+'</div><button class="btn pri w" data-g="again">'+t('play_again')+'</button><button class="btn w" style="margin-top:8px" data-g="back">'+t('back')+'</button></div>',0).replace('<section class="gl','<section style="margin:0" class="gl');
 renderMain(true)}
function gameStart(id,el){
 gClear();G0=Date.now();
 el.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='again'){if(usedGame()>=S.goals.game)return toast(t('game_limit'));gameStart(id,el)}if(b.dataset.g==='back')closeSheet()};
 GM[id](el)}
const frame=(el,top,body)=>{el.innerHTML='<div class="gl" style="margin:0"><div class="hd" id="gtop" style="margin-bottom:10px">'+top+'</div>'+body+'</div>'};
const gtop=s=>{const e=$('#gtop');if(e)e.innerHTML=s};

const GM={
memory(el){
 const ic8=['star','heart','moon','sun','cloud','bolt','leaf','flame'],pairs=shuf(ic8).slice(0,6),cells=shuf(pairs.concat(pairs));
 let open=[],found=0,moves=0,lock=false;
 frame(el,t('moves')+': 0','<div class="gridg" style="grid-template-columns:repeat(4,1fr)">'+cells.map((c,i)=>'<button class="gcell" data-i="'+i+'" aria-label="'+t('card')+' '+(i+1)+'"></button>').join('')+'</div>');
 $$('.gcell',el).forEach(b=>b.onclick=()=>{
  if(lock||b.classList.contains('ok')||open.includes(b))return;
  b.innerHTML=ic(cells[+b.dataset.i]);b.classList.add('sel');open.push(b);
  if(open.length===2){moves++;gtop(t('moves')+': '+moves);lock=true;
   const [x,y]=open;
   if(cells[+x.dataset.i]===cells[+y.dataset.i]){x.classList.remove('sel');y.classList.remove('sel');x.classList.add('ok');y.classList.add('ok');open=[];lock=false;found++;playTick();if(found===6)later(()=>gEnd(el,t('done_moves',{n:moves})),500)}
   else later(()=>{open.forEach(z=>{z.innerHTML='';z.classList.remove('sel')});open=[];lock=false},700)}})},
schulte(el){
 const nums=shuf(Array.from({length:25},(_,i)=>i+1));let next=1;const t0=Date.now();
 frame(el,t('find')+': 1','<div class="gridg" style="grid-template-columns:repeat(5,1fr)">'+nums.map(n=>'<button class="gcell" style="min-height:52px" data-n="'+n+'">'+n+'</button>').join('')+'</div>');
 $$('.gcell',el).forEach(b=>b.onclick=()=>{
  if(+b.dataset.n===next){b.classList.add('ok');next++;playTick();if(next>25)later(()=>gEnd(el,t('done_sec',{n:Math.round((Date.now()-t0)/100)/10})),300);else gtop(t('find')+': '+next)}
  else{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}})},
seq(el){
 let seqn=[],lvl=0,pos=0,ready=false;
 frame(el,'','<div class="gridg" style="grid-template-columns:repeat(3,1fr)">'+Array.from({length:9},(_,i)=>'<button class="gcell" style="min-height:72px" data-i="'+i+'" aria-label="'+t('cell')+' '+(i+1)+'"></button>').join('')+'</div>');
 const cs=$$('.gcell',el);
 const flash=(i,ms)=>{cs[i].classList.add('sel');later(()=>cs[i].classList.remove('sel'),ms)};
 const round=()=>{lvl++;seqn.push(rnd(9));pos=0;ready=false;gtop(t('watch')+' · '+t('level')+' '+lvl);seqn.forEach((s,k)=>later(()=>flash(s,400),600+k*700));later(()=>{ready=true;gtop(t('your_turn')+' · '+t('level')+' '+lvl)},600+seqn.length*700)};
 cs.forEach((b,i)=>b.onclick=()=>{
  if(!ready)return;flash(i,200);
  if(i===seqn[pos]){pos++;if(pos===seqn.length){ready=false;playTick();later(round,700)}}
  else{ready=false;b.classList.add('bad');gEnd(el,t('reached',{n:lvl}))}});
 round()},
reaction(el){
 let r=0,tot=0,st=0,state='wait',h=null;
 frame(el,t('round')+' 1 / 5','<button class="btn w" id="rb" style="min-height:180px;font-size:1.2rem"></button>');
 const b=$('#rb');
 const arm=()=>{state='wait';b.style.background='';b.style.color='';b.textContent=t('wait_green');h=later(()=>{state='go';st=Date.now();b.style.background='#1D7A4C';b.style.color='#fff';b.textContent=t('tap_now')},1200+rnd(2500))};
 b.onclick=()=>{
  if(state==='wait'){clearTimeout(h);b.textContent=t('too_soon');later(arm,900);return}
  if(state==='go'){const ms=Date.now()-st;tot+=ms;r++;state='x';b.style.background='';b.style.color='';b.textContent=ms+' ms';
   if(r>=5)later(()=>gEnd(el,t('avg_ms',{n:Math.round(tot/5)})),900);else{gtop(t('round')+' '+(r+1)+' / 5');later(arm,900)}}};
 arm()},
stroop(el){
 const C=[['red','#D93025'],['blue','#1F5FBF'],['green','#1D7A4C'],['orange','#E8890C']];let q=0,ok=0;const t0=Date.now();
 const nq=()=>{
  if(q>=10)return gEnd(el,t('score_of',{a:ok,b:10}));
  const w=C[rnd(4)];let c=C[rnd(4)];
  frame(el,t('stroop_hint')+' · '+(q+1)+' / 10','<div style="text-align:center;font-size:2.4rem;font-weight:500;margin:10px 0 16px;color:'+c[1]+'">'+t('c_'+w[0])+'</div><div class="two" style="margin:0">'+C.map(x=>'<button class="btn" data-c="'+x[0]+'">'+t('c_'+x[0])+'</button>').join('')+'</div>');
  $$('[data-c]',el).forEach(b=>b.onclick=()=>{if(b.dataset.c===c[0]){ok++;playTick()}q++;nq()})};
 nq()},
maths(el){
 let q=0,ok=0;
 const nq=()=>{
  if(q>=10)return gEnd(el,t('score_of',{a:ok,b:10}));
  const o=rnd(3),a=2+rnd(o===2?11:48),b=2+rnd(o===2?9:48),ans=o===0?a+b:o===1?a+b-(a>b?b*2:0)===a-b?a-b:a-b:a*b;
  const sym=['+','−','×'][o],A=o===1?Math.max(a,b):a,B=o===1?Math.min(a,b):b,R=o===0?A+B:o===1?A-B:A*B;
  const opts=shuf([R,R+1+rnd(5),R-1-rnd(5),R+10]).filter((x,i,s)=>s.indexOf(x)===i);
  while(opts.length<4)opts.push(R+11+opts.length);
  frame(el,(q+1)+' / 10','<div style="text-align:center;font-size:2rem;font-weight:500;margin:8px 0 16px">'+A+' '+sym+' '+B+' = ?</div><div class="two" style="margin:0">'+shuf(opts.slice(0,4).includes(R)?opts.slice(0,4):opts.slice(0,3).concat(R)).map(x=>'<button class="btn" data-v="'+x+'">'+x+'</button>').join('')+'</div>');
  $$('[data-v]',el).forEach(b=>b.onclick=()=>{if(+b.dataset.v===R){ok++;playTick()}q++;nq()})};
 nq()},
series(el){
 let q=0,ok=0;
 const nq=()=>{
  if(q>=8)return gEnd(el,t('score_of',{a:ok,b:8}));
  const k=rnd(4),s=1+rnd(9),d=2+rnd(7);let L=[];
  for(let i=0;i<5;i++)L.push(k===0?s+d*i:k===1?s*Math.pow(2,i):k===2?(s+i)*(s+i):s+d*i*i/1|0);
  if(k===3)L=Array.from({length:5},(_,i)=>s+i*i*d);
  const R=L[4],sh=L.slice(0,4),opts=shuf([R,R+d,R-1-rnd(3),R+2+rnd(4)].filter((x,i,a)=>a.indexOf(x)===i));
  while(opts.length<4)opts.push(R+20+opts.length);
  const o2=opts.includes(R)?opts.slice(0,4):opts.slice(0,3).concat(R);
  frame(el,(q+1)+' / 8 · '+t('next_num'),'<div style="text-align:center;font-size:1.5rem;font-weight:500;margin:8px 0 16px">'+sh.join(', ')+', ?</div><div class="two" style="margin:0">'+shuf(o2).map(x=>'<button class="btn" data-v="'+x+'">'+x+'</button>').join('')+'</div>');
  $$('[data-v]',el).forEach(b=>b.onclick=()=>{if(+b.dataset.v===R){ok++;playTick()}q++;nq()})};
 nq()},
odd(el){
 const SETS=[['Apple','Mango','Banana','Carrot'],['Mouse','Keyboard','Monitor','Wheat'],['Delhi','Mumbai','Chennai','Tiger'],['Red','Blue','Green','Chair'],['Python','Java','C++','Windows'],['Hockey','Cricket','Football','Rice'],['Ganga','Yamuna','Godavari','Himalaya'],['Pen','Pencil','Eraser','Bus']];
 const HI=[['सेब','आम','केला','गाजर'],['माउस','कीबोर्ड','मॉनिटर','गेहूँ'],['दिल्ली','मुंबई','चेन्नई','बाघ'],['लाल','नीला','हरा','कुर्सी'],['पाइथन','जावा','सी++','विंडोज़'],['हॉकी','क्रिकेट','फ़ुटबॉल','चावल'],['गंगा','यमुना','गोदावरी','हिमालय'],['पेन','पेंसिल','रबर','बस']];
 const order=shuf(SETS.map((_,i)=>i)).slice(0,6);let q=0,ok=0;
 const nq=()=>{
  if(q>=6)return gEnd(el,t('score_of',{a:ok,b:6}));
  const i=order[q],L=(S.lang==='hi'?HI:SETS)[i],ans=L[3];
  frame(el,(q+1)+' / 6 · '+t('odd_hint'),'<div class="two" style="margin:0">'+shuf(L).map(x=>'<button class="btn" data-v="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</div>');
  $$('[data-v]',el).forEach(b=>b.onclick=()=>{if(b.dataset.v===ans){ok++;playTick()}q++;nq()})};
 nq()},
numem(el){
 let n=3,lvl=0;
 const nxt=()=>{
  const num=Array.from({length:n},(_,i)=>i?rnd(10):1+rnd(9)).join('');
  frame(el,t('level')+' '+(lvl+1)+' · '+t('remember'),'<div style="text-align:center;font-size:2.4rem;font-weight:500;letter-spacing:.15em;margin:14px 0">'+num+'</div>');
  later(()=>{
   frame(el,t('level')+' '+(lvl+1)+' · '+t('type_it'),'<input type="text" inputmode="numeric" id="nm" maxlength="'+n+'" aria-label="'+t('type_it')+'" style="text-align:center;font-size:1.4rem"><button class="btn pri w" style="margin-top:10px" id="nok">'+t('check')+'</button>');
   const inp=$('#nm');inp.focus();
   $('#nok').onclick=()=>{if(inp.value.trim()===num){lvl++;n++;playTick();nxt()}else gEnd(el,t('reached',{n:lvl}))}},900+n*450)};
 nxt()},
tap(el){
 let k=0;const N=15,t0=Date.now();
 frame(el,'1 / '+N,'<div id="ta" style="position:relative;height:300px;border:1px solid var(--gb);border-radius:14px;overflow:hidden;touch-action:manipulation"></div>');
 const ta=$('#ta');
 const put=()=>{ta.innerHTML='';const b=document.createElement('button');const S2=52;
  b.setAttribute('aria-label',t('target'));b.style.cssText='position:absolute;width:'+S2+'px;height:'+S2+'px;border-radius:50%;border:4px solid var(--ac);background:var(--btn);left:'+rnd(ta.clientWidth-S2)+'px;top:'+rnd(ta.clientHeight-S2)+'px';
  b.onclick=()=>{k++;playTick();if(k>=N)gEnd(el,t('avg_ms',{n:Math.round((Date.now()-t0)/N)}));else{gtop((k+1)+' / '+N);put()}};ta.appendChild(b)};
 put()},
pct(el){
 const P=[5,10,15,20,25,30,40,50,60,75];let q=0,ok=0;
 const nq=()=>{
  if(q>=10)return gEnd(el,t('score_of',{a:ok,b:10}));
  const p=P[rnd(P.length)],N=20*(1+rnd(25)),R=p*N/100;
  quizQ(el,(q+1)+' / 10',p+'% '+t('of')+' '+N+' = ?',R,[R+1+rnd(4),R-1-rnd(4),R*2,R+10].filter(x=>x>0),good=>{if(good)ok++;q++;nq()})};
 nq()},
ratio(el){
 let q=0,ok=0;
 const nq=()=>{
  if(q>=10)return gEnd(el,t('score_of',{a:ok,b:10}));
  const a=1+rnd(5),b=a+1+rnd(5),k=2+rnd(9);let txt,R;
  if(rnd(2)){txt=t('ratio_q1',{a:a,b:b,x:a*k});R=b*k}else{txt=t('ratio_q2',{n:(a+b)*k,a:a,b:b});R=b*k}
  quizQ(el,(q+1)+' / 10',txt,R,[R+k,R-k,R+1,R*2].filter(x=>x>0),good=>{if(good)ok++;q++;nq()})};
 nq()},
word(el){
 const W=['KEYBOARD','MONITOR','MEMORY','PROGRAM','NETWORK','INTERNET','PRINTER','SOFTWARE','HARDWARE','DATABASE','BROWSER','PROCESSOR','COMPUTER','SCREEN','SERVER','FOLDER'];
 const order=shuf(W).slice(0,8);let q=0,ok=0;
 const nq=()=>{
  if(q>=8)return gEnd(el,t('score_of',{a:ok,b:8}));
  const w=order[q];let sc=w;for(let i=0;i<9&&sc===w;i++)sc=shuf(w.split('')).join('');
  const opts=shuf([w].concat(shuf(W.filter(x=>x!==w&&x.length===w.length||x!==w)).slice(0,3)));
  quizQ(el,(q+1)+' / 8 · '+t('unscramble'),sc,w,opts.filter(x=>x!==w),good=>{if(good)ok++;q++;nq()},true)};
 nq()}};
function quizQ(el,top,q,R,wrong,cb,isTxt){
 const seen={};seen[R]=1;const o=[R];wrong.forEach(x=>{if(!seen[x]){seen[x]=1;o.push(x)}});
 let z=1;while(o.length<4){const x=isTxt?'—'+z:R+10+z;z++;if(!seen[x]){seen[x]=1;o.push(x)}}
 frame(el,top,'<div style="text-align:center;font-size:'+(isTxt?'1.8rem':'1.5rem')+';font-weight:500;margin:8px 0 16px;letter-spacing:'+(isTxt?'.2em':'0')+'">'+esc(q)+'</div><div class="two" style="margin:0">'+shuf(o.slice(0,4)).map(x=>'<button class="btn" data-v="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</div>');
 $$('[data-v]',el).forEach(b=>b.onclick=()=>{const good=b.dataset.v===String(R);if(good)playTick();cb(good)})}
