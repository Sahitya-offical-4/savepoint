(function(){
 const hi=S.lang==='hi';
 const Q=hi?['आज का छोटा कदम, कल की बड़ी जीत।','रोज़ थोड़ा, पर रोज़।','जो आज टिक हुआ, वही कल का भरोसा है।','लौ छोटी हो तो भी अंधेरा हटाती है।']
  :['A small step today becomes a big win.','A little, but every day.','Each tick today is confidence tomorrow.','Even a small flame beats the dark.'];
 const DF='<defs><radialGradient id="o" cx=".38" cy=".3" r=".8"><stop stop-color="#FFD27A"/><stop offset=".55" stop-color="#FF8A1F"/><stop offset="1" stop-color="#B9340A"/></radialGradient><radialGradient id="y" cx=".38" cy=".3" r=".8"><stop stop-color="#FFFBE5"/><stop offset=".55" stop-color="#FFD76A"/><stop offset="1" stop-color="#F09A20"/></radialGradient><radialGradient id="s" cx=".38" cy=".3" r=".8"><stop stop-color="#FFE0C4"/><stop offset=".55" stop-color="#EDAE84"/><stop offset="1" stop-color="#B9734F"/></radialGradient><radialGradient id="r" cx=".38" cy=".3" r=".8"><stop stop-color="#FF9B6B"/><stop offset=".55" stop-color="#F0562A"/><stop offset="1" stop-color="#8E2410"/></radialGradient><radialGradient id="b" cx=".38" cy=".3" r=".8"><stop stop-color="#8FE0FF"/><stop offset=".55" stop-color="#2F93D0"/><stop offset="1" stop-color="#154A7A"/></radialGradient><radialGradient id="h" cx=".38" cy=".3" r=".8"><stop stop-color="#7A5044"/><stop offset=".55" stop-color="#3B2420"/><stop offset="1" stop-color="#160C0C"/></radialGradient></defs>';
 const flame='<svg class="sf" viewBox="-120 -175 240 350">'+DF+'<path class="f1" d="M0-160L72-58L106 26L72 118L0 160L-70 118L-105 26L-65-52L-38-12Z" fill="url(#o)" stroke="url(#o)" stroke-width="14" stroke-linejoin="round"/><path class="f2" d="M0-25L46 42L30 118L0 137L-30 118L-45 52Z" fill="url(#y)" stroke="url(#y)" stroke-width="12" stroke-linejoin="round"/></svg>';
 const kid=(x,c,girl)=>{const eye=e=>'<ellipse cx="'+e+'" cy="20" rx="14" ry="17" fill="#fff"/><circle cx="'+e+'" cy="23" r="10" fill="#2A1710"/><circle cx="'+(e+4)+'" cy="18" r="4" fill="#fff"/>';
  const arm=(x,r,w)=>'<g class="'+w+'"><rect x="'+x+'" y="98" width="36" height="105" rx="18" fill="url(#'+c+')" transform="rotate('+r+' '+(x+18)+' 110)"/></g>';
  return '<g transform="translate('+x+',100)"><g class="kid"'+(girl?' style="animation-delay:.6s"':'')+'>'+(girl?'<ellipse cy="15" rx="94" ry="100" fill="url(#h)"/><circle cx="92" cy="50" r="30" fill="url(#h)"/>':'')
  +'<rect x="-48" y="200" width="40" height="88" rx="18" fill="#2B3566"/><rect x="8" y="200" width="40" height="88" rx="18" fill="#2B3566"/><rect x="-70" y="78" width="140" height="150" rx="55" fill="url(#'+c+')"/>'+arm(-100,14,girl?'':'wave')+arm(64,-14,'')
  +'<circle cy="10" r="80" fill="url(#s)"/><path d="M-82 2C-86-92 80-100 83 0C50-8 26-24 14-48C-8-18-45-4-82 2Z" fill="url(#h)"/>'+eye(-28)+eye(28)+'<path d="M-22 56Q0 80 22 56Z" fill="#8E2F2F"/></g></g>'};
 const el=document.createElement('div');el.id='splash';el.setAttribute('role','dialog');el.setAttribute('aria-label','Savepoint');
 el.innerHTML=flame+'<h1 aria-label="Savepoint">'+[...'Savepoint'].map((c,i)=>'<span aria-hidden="true" style="--n:'+i+'">'+c+'</span>').join('')+'</h1><div class="nx"></div>';
 document.body.appendChild(el);
 const nx=el.querySelector('.nx');
 const done=()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)};
 let old=false;try{old=!!localStorage.getItem('sp-welcomed2')}catch(e){}
 setTimeout(()=>{
  if(old)return done();
  nx.innerHTML='<p>'+Q[new Date().getDate()%Q.length]+'</p><button>'+(hi?'शुरू करें':'Get started')+'</button>';
  nx.querySelector('button').onclick=()=>{
   let seen=false;try{seen=!!localStorage.getItem('sp-welcomed2')}catch(e){}
   if(seen)return done();
   try{localStorage.setItem('sp-welcomed2','1')}catch(e){}
   el.innerHTML='<svg class="kids" viewBox="-12 0 444 400" aria-hidden="true">'+DF+kid(105,'r')+kid(315,'b',true)+'</svg><h2>'+(hi?'स्वागत है!':'Welcome!')+'</h2><div class="nx"><p>'+(hi?'हम रोज़ आपके साथ हैं। चलिए लौ जलाए रखें।':'We are with you every day. Let us keep the flame burning.')+'</p><button>'+(hi?'आगे बढ़ें':'Continue')+'</button></div>';
   el.querySelector('button').onclick=done};
 },1600);
})();
