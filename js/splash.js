(function(){
 const hi=S.lang==='hi';
 const Q=hi?['आज का छोटा कदम, कल की बड़ी जीत।','रोज़ थोड़ा, पर रोज़।','जो आज टिक हुआ, वही कल का भरोसा है।','लौ छोटी हो तो भी अंधेरा हटाती है।']
  :['A small step today becomes a big win.','A little, but every day.','Each tick today is confidence tomorrow.','Even a small flame beats the dark.'];
 const flame='<svg class="sf" viewBox="0 0 100 120" aria-hidden="true"><path class="f1" d="M50 4C62 30 88 46 88 76a38 38 0 0 1-76 0C12 58 22 48 30 38c2 12 7 17 12 19C36 36 42 20 50 4Z" fill="#FF6A1F"/><path class="f2" d="M52 46c6 18 22 24 22 42a24 24 0 0 1-48 0c0-14 9-20 14-28 1 8 4 11 8 12-3-10-1-18 4-26Z" fill="#FFB02E"/><path class="f3" d="M50 76c4 10 13 14 13 24a13 13 0 0 1-26 0c0-10 9-14 13-24Z" fill="#FFF1B8"/></svg>';
 const kid=(x,shirt,hair,girl)=>'<g transform="translate('+x+',0)"><g class="kid"'+(girl?' style="animation-delay:.6s"':'')+'>'
  +(girl?'<path d="M22 52c-4-44 60-44 56 0l4 26H18Z" fill="'+hair+'"/>':'')
  +'<path d="M20 150v-36c0-36 60-36 60 0v36Z" fill="'+shirt+'"/><circle cx="50" cy="50" r="27" fill="#E8B08A"/>'
  +'<path d="M23 46c0-36 54-36 54 0-16-2-26-8-32-16-4 9-12 14-22 16Z" fill="'+hair+'"/>'
  +'<g fill="#1B1420"><circle cx="40" cy="52" r="3.5"/><circle cx="60" cy="52" r="3.5"/></g><path d="M40 63q10 9 20 0" fill="none" stroke="#1B1420" stroke-width="3" stroke-linecap="round"/>'
  +'<path class="'+(girl?'':'wave')+'" d="'+(girl?'M76 110q14 10 6 28':'M24 108Q4 98 8 72')+'" fill="none" stroke="'+shirt+'" stroke-width="11" stroke-linecap="round"/>'
  +(girl?'<rect x="28" y="112" width="44" height="30" rx="3" fill="#FFF1B8"/><path d="M50 112v30" stroke="#C98A1B" stroke-width="2"/>':'')+'</g></g>';
 const el=document.createElement('div');el.id='splash';el.setAttribute('role','dialog');el.setAttribute('aria-label','Savepoint');
 el.innerHTML=flame+'<h1 aria-label="Savepoint">'+[...'Savepoint'].map((c,i)=>'<span aria-hidden="true" style="--n:'+i+'">'+c+'</span>').join('')+'</h1><div class="nx"></div>';
 document.body.appendChild(el);
 const nx=el.querySelector('.nx');
 const done=()=>{el.classList.add('out');setTimeout(()=>el.remove(),400)};
 setTimeout(()=>{
  nx.innerHTML='<p>'+Q[new Date().getDate()%Q.length]+'</p><button>'+(hi?'शुरू करें':'Get started')+'</button>';
  nx.querySelector('button').onclick=()=>{
   let seen=false;try{seen=!!localStorage.getItem('sp-welcomed')}catch(e){}
   if(seen)return done();
   try{localStorage.setItem('sp-welcomed','1')}catch(e){}
   el.innerHTML='<svg class="kids" viewBox="0 0 220 150" aria-hidden="true">'+kid(5,'#FF6A1F','#2A1B24')+kid(115,'#3FA7D6','#3B2016',true)+'</svg><h2>'+(hi?'स्वागत है!':'Welcome!')+'</h2><div class="nx"><p>'+(hi?'हम रोज़ आपके साथ हैं। चलिए लौ जलाए रखें।':'We are with you every day. Let us keep the flame burning.')+'</p><button>'+(hi?'आगे बढ़ें':'Continue')+'</button></div>';
   el.querySelector('button').onclick=done};
 },1600);
})();
