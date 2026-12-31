(function(){
const hi=()=>S.lang==='hi', tx=(a,b)=>hi()?b:a;
const FACE=[['#FFFFFF','#1F5FBF','v'],['#C9DDF3','#1F5FBF','v'],['#0C2340','#7FB2E8','v'],['#FFF5F8','#C2497A','v'],['#0E1330','#FFB02E','g'],['#F5EFE3','#C9541B','g'],['#08212E','#3FD6C0','v'],['#111114','#FF4D3D','v'],['#0B2A20','#C8E66A','g'],['#22160F','#E8B76A','g']];
function face(i){
 const [d,a,m]=FACE[i%10],st=Math.floor(i/5),ink=d[1]>='C'?'#14213D':'#F4F2FF',M=m==='g'?['#FFF1C4','#B8862F','#FFE29A']:['#FFFFFF','#6F7788','#E4E8F0'];
 let k='<defs><linearGradient id="bz'+m+'" x2="1" y2="1"><stop stop-color="'+M[0]+'"/><stop offset=".5" stop-color="'+M[1]+'"/><stop offset="1" stop-color="'+M[2]+'"/></linearGradient></defs><circle cx="100" cy="100" r="98" fill="url(#bz'+m+')"/><circle cx="100" cy="100" r="89" fill="'+d+'"/>';
 for(let n=0;n<60;n++){const big=n%5===0;if(st===1&&!big)continue;k+='<line x1="100" y1="15" x2="100" y2="'+(big?26:19)+'" stroke="'+(n%15?ink:a)+'" stroke-width="'+(big?3:1)+'" transform="rotate('+n*6+' 100 100)"/>'}
 if(st===0||st===3)[[100,46,12],[157,106,3],[100,164,6],[43,106,9]].forEach(p=>k+='<text x="'+p[0]+'" y="'+p[1]+'" text-anchor="middle" font-size="17" fill="'+ink+'">'+p[2]+'</text>');
 if(st>=2)[66,134].forEach(x=>k+='<circle cx="'+x+'" cy="106" r="18" fill="none" stroke="'+a+'"/><path d="M'+x+' 106l9-9" stroke="'+ink+'" stroke-width="2"/>');
 const hand=(id,len,w,c)=>'<path id="'+id+'" d="M'+(100-w)+' 110L100 '+(100-len)+'L'+(100+w)+' 110Z" fill="'+c+'"/>';
 return k+hand('hh',46,5,ink)+hand('hm',68,3.5,ink)+hand('hs',76,1.2,a)+'<circle cx="100" cy="100" r="5" fill="'+a+'"/>'}
const btn=(p,v,on,h,x)=>'<button class="btn" data-p="'+p+'" data-v="'+v+'" style="'+(on?'border-width:3px;':'')+(x||'')+'">'+h+'</button>';
const grid=h=>'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px">'+h+'</div>';
const oc=clockHtml;
clockHtml=function(){
 let h=oc();
 if(ctab==='clock'){
  h=h.replace(/<svg class="ana"[\s\S]*?<\/svg>/,'<svg class="ana" viewBox="0 0 200 200">'+face(S.face|0)+'</svg>').replace(/(id="dtm"[^>]*>)[^<]*/,(m,t)=>t.slice(0,-1)+' style="font-size:3rem;font-weight:500;font-variant-numeric:tabular-nums">'+timeTxt(new Date()));
  let g='';for(let i=0;i<20;i++)g+=btn('face',i,(S.face|0)===i,'<svg viewBox="0 0 200 200" width="100%">'+face(i).replace(/ id="h."/g,'')+'</svg>','padding:4px');
  h+=card(tx('Clock format','घड़ी का फ़ॉर्मेट')+'<div class="row" style="margin-top:8px">'+btn('h24',0,!S.h24,'12 '+tx('hour','घंटे'))+btn('h24',1,S.h24,'24 '+tx('hour','घंटे'))+'</div>',1)+card(tx('Watch face','घड़ी का डिज़ाइन')+grid(g),2)}
 if(ctab==='alarm')h+=card(tx('Alarm ringtone','अलार्म धुन')+TUNES.map((t,i)=>btn('tune',i,(S.tune|0)===i,'▶ '+t[0],'width:100%;margin-top:8px')).join(''),3);
 return h};
const N={C:523,D:587,E:659,F:698,G:784,A:880,B:988,c:1047,d:1175,e:1319};
const TUNES=[['Morning Piano','CEGcGEFAcA','triangle'],['Flute Sunrise','GABdcBAGAB','sine'],['Soft Bells','cGecGeAFcF','sine'],['Victory Beat','CCGGAAG cec','square'],['Calm Guitar','EGBeBGDFAd','triangle']];
function play(i){
 try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();
 const [,s,type]=TUNES[i];[...s].forEach((c,j)=>{if(!N[c])return;const o=AC.createOscillator(),g=AC.createGain(),a=AC.currentTime+j*.22;o.type=type;o.frequency.value=N[c];g.gain.setValueAtTime(.001,a);g.gain.linearRampToValueAtTime(type==='square'?.07:.25,a+.03);g.gain.exponentialRampToValueAtTime(.001,a+.5);o.connect(g);g.connect(AC.destination);o.start(a);o.stop(a+.55)})}catch(e){}}
const orr=ringStart;
ringStart=function(){
 const ob=beep;beep=()=>{};orr.apply(null,arguments);beep=ob;
 if(!RING||RING.aud)return;clearInterval(RING.h);
 const go=()=>{if(!RING)return;if(Date.now()>RING.end)return ringStop();play(S.tune|0)};go();RING.h=setInterval(go,3000)};
const WP=[null,['#0B3B4A','#3FE0A0'],['#FF9A5A','#7A2A6B'],['#0A0E2A','#3A4CA8'],['#0F3D2E','#8FBF4A'],['#062A55','#3FB6E8']];
const bg=i=>i===6&&S.tphoto?'url('+S.tphoto+') center/cover':WP[i]?'linear-gradient(160deg,'+WP[i][0]+','+WP[i][1]+')':'none';
const ot=timerHtml;
timerHtml=function(){
 let g='';for(let i=0;i<6;i++)g+=btn('wp',i,(S.wp|0)===i,i?'':tx('None','कोई नहीं'),'height:56px;padding:0;'+(i?'background:'+bg(i):''));
 return '<div style="padding:10px 0;background:'+bg(S.wp|0)+'">'+ot()+card(tx('Timer wallpaper','टाइमर वॉलपेपर')+grid(g)+'<label class="hd" style="display:block;margin-top:10px">'+tx('Use my photo','अपनी फ़ोटो लगाएँ')+' <input type="file" accept="image/*" id="wpf"></label>',2)+'</div>'};
const od=todayHtml;
todayHtml=function(){return od()+'<div style="padding:0 14px 12px"><button class="btn w" data-act="open" data-v="tasks">+ '+tx('Add subject','विषय जोड़ें')+'</button></div>'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=b.dataset.p,v=+b.dataset.v;
 if(p==='h24')S.h24=!!v;else S[p]=v;if(p==='tune')play(v);save();renderMain(true)});
document.addEventListener('change',e=>{if(e.target.id!=='wpf'||!e.target.files[0])return;const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);S.tphoto=c.toDataURL('image/jpeg',.75);S.wp=6;save();renderMain(true)};im.src=URL.createObjectURL(e.target.files[0])});
const om=meHtml; let sure=0;
meHtml=function(){return om()+'<div style="padding:0 14px 14px"><button class="btn w" data-out="1">'+tx('Log out','लॉग आउट')+'</button></div>'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-out]');if(!b)return;
 if(Date.now()-sure>4000){sure=Date.now();b.textContent=tx('Tap again to log out','लॉग आउट के लिए फिर दबाएँ');return}
 S.email='';save();try{google.accounts.id.disableAutoSelect()}catch(x){}try{localStorage.removeItem('sp-welcomed2')}catch(x){}location.reload()});
render(true);
})();
