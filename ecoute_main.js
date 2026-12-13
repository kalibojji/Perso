const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const K='perso.ecoute';
const CFG=Object.assign({lg:'ar',sel:{ar:'',en:'1',de:'base'},mode:'lecon',len:'c',sp:'v',rate:1,rep:1,pa:3,mix:false,fr:true},get(K,{}));
const saveC=()=>set(K,CFG);
const LN={'ا':'أَلِف','أ':'أَلِف هَمْزَة','إ':'أَلِف هَمْزَة تَحْت','آ':'أَلِف مَدّ','ٱ':'أَلِف وَصْل','ب':'بَاء','ت':'تَاء','ث':'ثَاء','ج':'جِيم','ح':'حَاء','خ':'خَاء','د':'دَال','ذ':'ذَال','ر':'رَاء','ز':'زَاي','س':'سِين','ش':'شِين','ص':'صَاد','ض':'ضَاد','ط':'طَاء','ظ':'ظَاء','ع':'عَيْن','غ':'غَيْن','ف':'فَاء','ق':'قَاف','ك':'كَاف','ل':'لَام','م':'مِيم','ن':'نُون','ه':'هَاء','و':'وَاو','ي':'يَاء','ء':'هَمْزَة','ؤ':'وَاو هَمْزَة','ئ':'يَاء هَمْزَة','ة':'تَاء مَرْبُوطَة','ى':'أَلِف مَقْصُورَة'};
const VN={'َ':'فَتْحَة','ُ':'ضَمَّة','ِ':'كَسْرَة','ْ':'سُكُون','ّ':'شَدَّة','ً':'تَنْوِين فَتْح','ٌ':'تَنْوِين ضَمّ','ٍ':'تَنْوِين كَسْر'};
function arMain(t){return String(t).split('/')[0].replace(/\(.*?\)/g,'').replace(/ـ/g,'').trim()}
function spellAr(w,vow){const out=[],chips=[];let cur=null;for(const ch of arMain(w)){if(LN[ch]){cur={l:ch,n:LN[ch],v:[]};out.push(cur)}else if(VN[ch]&&cur){cur.v.push(ch)}else if(ch===' '&&out.length){out.push(null)}}
  const parts=[];out.forEach(x=>{if(!x){parts.push('…');chips.push(' ');return}let vs=x.v.slice().sort((a,b)=>(a==='ّ'?-1:0)-(b==='ّ'?-1:0));const s=x.n+(vow&&vs.length?' '+vs.map(v=>VN[v]).join(' '):'');parts.push(s);chips.push(x.l+(vow?vs.join(''):''))});
  return{say:parts.join('، '),chips}}
function spellEn(w){const s=String(w).replace(/^to /,'').replace(/\(.*?\)/g,'').trim();if(s.length>14||/\s/.test(s))return null;return{say:s.toUpperCase().split('').join(', '),chips:s.split('')}}
function ttsAr(s){return String(s).replace(/\(.*?\)/g,'').replace(/ـ/g,'').replace(/\s*\/\s*/g,'، ').trim()}
function arLessons(){const P=(()=>{const m=get('medine-vocab-v1',null);if(m&&m.prog)return+m.prog;if(m&&m.guide&&m.guide.done){const d=Object.keys(m.guide.done).map(Number);if(d.length)return Math.max(...d)+1}return 1})();return P}
function src(){const lg=CFG.lg,s=CFG.sel[lg];
  if(lg==='ar'){if(String(s).indexOf('r')===0){const n=+s.slice(1),w=[],p=[];for(let k=1;k<=n;k++){const L=AR.l[k];if(L){w.push(...L.w);p.push(...L.p)}}return{name:'Révision des leçons 1 à '+n,w:shuffle(w).slice(0,40),p:shuffle(p).slice(0,12),lang:'ar-SA'}}if(String(s).indexOf('t')===0){const t=AR.t[+s.slice(1)]||AR.t[0];return{name:t[0],w:t[1],p:[],lang:'ar-SA'}}const L=AR.l[s]||AR.l['1'];return{name:'Leçon '+s,w:L.w,p:L.p,lang:'ar-SA',L:L,num:AR.l[s]?s:'1'}}
  if(lg==='en'&&String(s).indexOf('d')===0){const t=DLG[+s.slice(1)]||DLG[0];return{name:t[0],w:[],p:t[1],lang:'en-GB',dlg:1}}
  if(lg==='en'){const u=EN[(+s||1)-1]||EN[0];return{name:'Unité '+(+s||1)+' · '+u[0],w:u[2].map(x=>[x[0],x[1],x[2]]),p:u[3],lang:'en-GB'}}
  const t=TH.find(x=>x[0]===s)||TH[0];const w=t[3].filter(x=>!/[.!?]$/.test(x[0])||x[0].split(' ').length<=2),p=t[3].filter(x=>w.indexOf(x)<0);return{name:t[1],w:w.length?w:t[3],p:p,lang:'de-DE'}}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const STRIP=t=>String(t).replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا');
function core(w){let c=STRIP(arMain(w)).split(' ')[0];if(c.indexOf('ال')===0&&c.length>4)c=c.slice(2);c=c.replace(/[ةه]$/,'');return c}
function segs(t){const out=[];String(t).replace(/\*\*/g,'').replace(/\*/g,'').split(/\[\[(.*?)\]\]/).forEach((x,i)=>{if(!x.trim())return;if(i%2){out.push({ar:x});return}x.split(/([؀-ۿ][؀-ۿً-ْٰ\s،؟]*[؀-ۿً-ْٰ]|[؀-ۿ])/).forEach((y,j)=>{if(!y.trim()||/^[\s,.;:()«»'’-]+$/.test(y))return;out.push(j%2?{ar:y}:{fr:y})})});return out}
function exFor(w,pool){const c=core(w);if(c.length<2)return null;return pool.find(p=>STRIP(p[0]).indexOf(c)>=0&&STRIP(p[0])!==STRIP(arMain(w)))||null}
function buildArFull(S,L,num,q,F,X,M,word,phr,quiz,pa){
  const say=(t,sh)=>segs(t).forEach(g=>{if(g.ar)X(g.ar,450,Object.assign({a:g.ar},sh||{}),.85);else F(g.fr,250,Object.assign({a:''},sh||{f:g.fr}))});
  const C=L.c||{},pool=L.p.concat(...(L.tx||[]).map(t=>t[1]));
  M();F('Leçon '+num+' du Tome de Médine.',500,{a:'',f:'Leçon '+num});if(C.obj){F('Objectif de la leçon :',300,{a:'',f:'Objectif'});say(C.obj,{f:'Objectif'})}
  if(C.secs&&C.secs.length){M();F('Première partie : le cours. Écoute bien, puis répète chaque exemple pendant le silence.',700,{a:'',f:'1. Le cours'});
    C.secs.forEach(sec=>{M();say(sec.h,{f:sec.h});if(sec.p)say(sec.p,{f:sec.h});if(sec.tbl&&sec.tbl.r){F(sec.tbl.r.length>1?'Les exemples.':'Exemple.',300,{a:'',f:sec.h});sec.tbl.r.forEach(rw=>{const a=String(rw[0]).replace(/\[\[|\]\]/g,'');X(a,500,{a:a,f:''},.85);F(rw.slice(1).filter(Boolean).join('. '),500,{a:a,f:rw.slice(1).filter(Boolean).join(' · ')});X(a,pa,{a:a,f:rw[1],rep:1},.7)})}if(sec.tip){F('Astuce.',200,{a:'',f:'Astuce'});say(sec.tip,{f:'Astuce'})}});
    if(C.err&&C.err.length){M();F('Les erreurs à éviter.',400,{a:'',f:'Erreurs à éviter'});C.err.forEach(e=>say(e,{f:'Erreur à éviter'}))}}
  M();F('Deuxième partie : le vocabulaire. Pour chaque mot : le mot, ses lettres, sa traduction, un exemple, puis tu répètes.',700,{a:'',f:'2. Le vocabulaire'});
  L.w.forEach(w=>{word(w);const ex=exFor(w[0],pool);if(ex){F('Exemple.',150,{a:w[0],f:w[1]});X(ex[0],400,{a:ex[0],f:''},.85);F(ex[1],400,{a:ex[0],f:ex[1]});X(ex[0],pa+600,{a:ex[0],f:ex[1],rep:1},.7)}});
  if(L.p.length){M();F('Troisième partie : les phrases de la leçon.',600,{a:'',f:'3. Les phrases'});L.p.forEach(phr)}
  (L.tx||[]).forEach(t=>{M();F('Quatrième partie : le texte de la leçon. '+t[0]+'. Écoute chaque phrase et sa traduction.',700,{a:'',f:'4. '+t[0]});t[1].forEach(x=>{X(x[0],400,{a:x[0],f:''},.85);F(x[1],600,{a:x[0],f:x[1]})});M();F('Maintenant, le texte en entier, sans traduction. Essaie de tout comprendre.',600,{a:'',f:t[0]+' · sans traduction'});t[1].forEach(x=>X(x[0],500,{a:x[0],f:''},.85))});
  M();F('Cinquième partie : révision rapide. Le mot en arabe, tu dis la traduction dans le silence, puis tu vérifies.',600,{a:'',f:'5. Révision'});shuffle(L.w).forEach(w=>{X(w[0],pa,{a:w[0],f:'',ask:1});F(w[1],400,{a:w[0],f:w[1]})});
  M();F('Dernière partie : à toi. Je dis le français, tu dis l\'arabe avant moi.',600,{a:'',f:'6. À toi'});shuffle(L.w).forEach(quiz);
  if(C.rec&&C.rec.length){M();F('À retenir de cette leçon.',400,{a:'',f:'À retenir'});C.rec.forEach(e=>say(e,{f:'À retenir'}))}
  F('Fin de la leçon '+num+'. Bravo. Réécoute-la demain : la deuxième écoute fixe la mémoire.',300,{a:'',f:'Fin de la leçon'})}
let ST=[];
function build(){ST=[];const S=src(),lg=CFG.lg,q=[],r=CFG.rate,pa=CFG.pa*1000,F=(t,ms,sh)=>q.push({t,l:'fr-FR',r:1,p:ms||350,show:sh||null}),M=()=>ST.push(q.length),X=(t,ms,sh,rt)=>q.push({t:lg==='ar'?ttsAr(t):t,l:S.lang,r:(rt||1)*r*(lg==='ar'?.8:.9),p:ms||500,show:sh});
  const word=(w)=>{M();for(let k=0;k<CFG.rep;k++){X(w[0],700,{a:w[0],f:''});
    if(CFG.sp!=='n'){const sp=lg==='ar'?spellAr(w[0],CFG.sp==='v'):spellEn(w[0]);if(sp&&sp.say){q.push({t:sp.say,l:S.lang,r:r*(lg==='ar'?.75:.8),p:600,show:{a:w[0],f:'',ch:sp.chips}})}}
    if(CFG.fr)F(w[1],600,{a:w[0],f:w[1]});X(w[0],pa,{a:w[0],f:w[1],rep:1})}};
  const phr=(p)=>{M();X(p[0],600,{a:p[0],f:''});if(CFG.fr)F(p[1],600,{a:p[0],f:p[1]});X(p[0],pa+800,{a:p[0],f:p[1],rep:1},.8)};
  const quiz=(w)=>{M();F(w[1],pa+500,{a:'',f:w[1],ask:1});X(w[0],900,{a:w[0],f:w[1]})};
  let W=CFG.mix?shuffle(S.w):S.w,P=CFG.mix?shuffle(S.p):S.p;
  if(S.dlg){M();F(S.name+'. Écoute le dialogue en entier une première fois.',600,{a:'',f:S.name});S.p.forEach(p=>X(p[0],500,{a:p[0],f:''}));M();F('Maintenant, réplique par réplique, avec la traduction. Répète chaque phrase.',600,{a:'',f:S.name});S.p.forEach(phr);M();F('À toi : je dis la phrase en français, tu la dis en anglais, puis tu écoutes la réponse.',600,{a:'',f:'À toi'});S.p.forEach(p=>{M();F(p[1],pa+2500,{a:'',f:p[1],ask:1});X(p[0],800,{a:p[0],f:p[1]})});M();F('Le dialogue une dernière fois, en entier.',500,{a:'',f:S.name});S.p.forEach(p=>X(p[0],500,{a:p[0],f:p[1]}))}
  else if(CFG.mode==='lecon'&&lg==='ar'&&S.L&&CFG.len!=='x'){buildArFull(S,S.L,S.num,q,F,X,M,word,phr,quiz,pa)}
  else if(CFG.mode==='lecon'){F(S.name+'. D\'abord, le vocabulaire. Écoute, puis répète pendant le silence.',700);W.forEach(word);if(P.length){F('Maintenant, les phrases.',700);P.forEach(phr)}F('Pour finir, un petit test. Je dis le mot en français, tu le dis avant moi.',700);shuffle(S.w).slice(0,Math.min(10,S.w.length)).forEach(quiz);F('Fin de la leçon. Bravo.',300)}
  else if(CFG.mode==='mots')W.forEach(word);
  else if(CFG.mode==='phr')(P.length?P:W).forEach(phr);
  else shuffle(S.w).forEach(quiz);
  return q}
let PL=null,WL=null,SIL=null;
function silentLoop(on){try{if(on){if(!SIL){const n=8000,b=new ArrayBuffer(44+n),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);SIL=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));SIL.loop=true;SIL.volume=0.01;SIL.setAttribute('playsinline','')}const p=SIL.play();if(p&&p.catch)p.catch(()=>{})}else if(SIL)SIL.pause()}catch(e){}}
async function wake(on){try{if(on&&navigator.wakeLock&&!WL){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}if(!on&&WL){WL.release();WL=null}}catch(e){}}
function media(){try{if(!('mediaSession' in navigator))return;navigator.mediaSession.metadata=new MediaMetadata({title:src().name,artist:'Écoute · Perso',album:{ar:'Arabe',en:'Anglais',de:'Allemand'}[CFG.lg]});navigator.mediaSession.setActionHandler('play',()=>{if(PL&&PL.pz)toggle()});navigator.mediaSession.setActionHandler('pause',()=>{if(PL&&!PL.pz)toggle()});navigator.mediaSession.setActionHandler('nexttrack',()=>skip(1));navigator.mediaSession.setActionHandler('previoustrack',()=>skip(-1))}catch(e){}}
const pkey=()=>[CFG.lg,CFG.sel[CFG.lg],CFG.mode,CFG.len,CFG.sp,CFG.mix,CFG.fr,CFG.rep].join('|');
function savePos(){if(!PL||CFG.mix)return;const P=get('perso.ecoute.pos',{});P[pkey()]={i:PL.i,n:PL.q.length,d:Date.now()};const ks=Object.keys(P).sort((a,b)=>P[b].d-P[a].d);ks.slice(20).forEach(k=>delete P[k]);set('perso.ecoute.pos',P)}
function start(from){const q=build();if(!q.length)return;let i0=0;if(from){let k=0;ST.forEach(s=>{if(s<=from)k=s});i0=k}PL={q,st:ST.slice(),i:i0,pz:false,tok:0,t0:Date.now()};wake(true);silentLoop(true);media();render();play()}
function play(){const P=PL;if(!P||P.pz)return;if(P.i>=P.q.length){finish();return}const it=P.q[P.i],tok=++P.tok;paintNow(it);if(P.i%4===0)savePos();
  const nx=()=>{if(!PL||PL.tok!==tok||PL.pz)return;PL.i++;play()};
  if(!it.t){setTimeout(nx,it.p||0);return}
  let done=false;const end=()=>{if(done)return;done=true;clearTimeout(fb);setTimeout(nx,it.p||0)};
  const fb=setTimeout(end,Math.max(2500,it.t.length*(it.l==='fr-FR'?90:160)/(it.r||1)+1500));
  try{const u=new SpeechSynthesisUtterance(it.t);u.lang=it.l;u.rate=it.r||1;u.onend=end;u.onerror=end;speechSynthesis.speak(u)}catch(e){end()}}
function paintNow(it){const s=it.show;if(!s)return;const A=$('#np_a'),F=$('#np_f'),C=$('#np_c'),B=$('#np_bar'),H=$('#np_h');if(!A)return;
  A.textContent=s.a||'';A.dir=CFG.lg==='ar'?'rtl':'ltr';F.textContent=s.ask?'Dis-le avant moi…':(s.f||'');C.innerHTML=s.ch?s.ch.map(c=>'<span>'+esc(c)+'</span>').join(''):'';H.textContent=s.rep?'À toi : répète à voix haute':'';if(B)B.style.width=(PL.i/PL.q.length*100)+'%';const bl=$('#blk_t');if(bl)bl.textContent=s.a||s.f||''}
function toggle(){if(!PL)return;PL.pz=!PL.pz;PL.tok++;try{speechSynthesis.cancel()}catch(e){}if(PL.pz){silentLoop(false)}else{silentLoop(true);play()}const b=$('#pp');if(b)b.textContent=PL.pz?'Reprendre':'Pause';try{navigator.mediaSession.playbackState=PL.pz?'paused':'playing'}catch(e){}}
function skip(d){if(!PL)return;PL.tok++;try{speechSynthesis.cancel()}catch(e){}let u=-1;PL.st.forEach((s,k)=>{if(s<=PL.i)u=k});let t=u+d;if(d<0&&u>=0&&PL.i-PL.st[u]>1)t=u;PL.i=t<0?0:t>=PL.st.length?PL.q.length:PL.st[t];if(!PL.pz)play()}
function stop(){if(PL){savePos();PL.tok++;PL=null}try{speechSynthesis.cancel()}catch(e){}wake(false);silentLoop(false);hideBlack();render()}
function finish(){const st=get('perso.ecoute.log',{});const t=today();st[t]=(st[t]||0)+1;set('perso.ecoute.log',st);const l2=get('perso.ecoute.lg',{});l2[t]=l2[t]||{};l2[t][CFG.lg]=(l2[t][CFG.lg]||0)+1;Object.keys(l2).sort().slice(0,-60).forEach(k=>delete l2[k]);set('perso.ecoute.lg',l2);const P=get('perso.ecoute.pos',{});delete P[pkey()];set('perso.ecoute.pos',P);PL=null;wake(false);silentLoop(false);hideBlack();fx({big:true});render()}
function showBlack(){let b=$('#blk');if(!b){b=document.createElement('div');b.id='blk';b.style.cssText='position:fixed;inset:0;z-index:5000;background:#000;color:#333;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font:600 15px Figtree,system-ui,sans-serif;text-align:center;padding:30px';b.innerHTML='<div id="blk_t" style="font-size:28px;color:#2a2a2a"></div><div>Touche une fois : pause ou reprise<br>Touche deux fois : quitter l\'écran noir</div>';let last=0;b.addEventListener('click',()=>{const n=Date.now();if(n-last<350){hideBlack();last=0;return}last=n;setTimeout(()=>{if(last&&Date.now()-last>=340){toggle();last=0}},360)});document.body.appendChild(b)}b.hidden=false;b.style.display='flex'}
function hideBlack(){const b=$('#blk');if(b){b.style.display='none'}}
function hero(t,b,p){return'<div class="hero"><span class="eyebrow">'+t+'</span><b>'+b+'</b>'+(p?'<p>'+p+'</p>':'')+'</div>'}
function seg(k,opts){return'<div class="seg">'+opts.map(o=>'<button class="segb'+(String(CFG[k])===String(o[0])?' on':'')+'" data-c="'+k+'" data-v="'+o[0]+'">'+o[1]+'</button>').join('')+'</div>'}
function selOpts(){const lg=CFG.lg;if(lg==='ar'){const P=arLessons();const rv=P>1?[['Révision','r'+Math.min(23,P),'Révision mélangée des leçons 1 à '+Math.min(23,P)]]:[];return rv.concat(Object.keys(AR.l).sort((a,b)=>a-b).map(k=>['',k,'Leçon '+k+(+k===P?' · ta leçon':'')+' ('+AR.l[k].w.length+' mots)'])).concat(AR.t.map((t,i)=>['Thèmes','t'+i,t[0]+' ('+t[1].length+' mots)']))}if(lg==='en')return DLG.map((t,i)=>['Dialogues de chantier','d'+i,t[0]+' ('+t[1].length+' répliques)']).concat(EN.map((u,i)=>['Unités du cours',String(i+1),(i+1)+'. '+u[1]+' · '+u[0]]));return TH.map(t=>['',t[0],t[1]+' ('+t[3].length+')'])}
function render(){let h;
  if(PL){const S=src();h='<span class="eyebrow">'+esc({ar:'Arabe',en:'Anglais',de:'Allemand'}[CFG.lg])+' · '+esc(S.name)+'</span><h1>Écoute</h1><div class="card flash" style="margin-top:16px;min-height:290px;display:flex;flex-direction:column;justify-content:center"><div class="big" id="np_a" lang="'+CFG.lg+'" style="font-size:'+(CFG.lg==='ar'?'38px;font-family:Scheherazade New,serif;line-height:1.8':'30px')+'"></div><div id="np_c" class="chips" dir="'+(CFG.lg==='ar'?'rtl':'ltr')+'"></div><div class="tr" id="np_f"></div><p class="hint" id="np_h"></p><div class="bar" style="background:var(--line);margin-top:18px"><i id="np_bar" style="background:var(--accent);width:0"></i></div></div>';
    h+='<div class="two" style="margin-top:12px"><button class="btn" data-a="prev">‹ Précédent</button><button class="btn" data-a="next">Suivant ›</button></div><button class="btn primary" style="margin-top:10px" id="pp" data-a="pp">'+(PL.pz?'Reprendre':'Pause')+'</button><div class="two" style="margin-top:10px"><button class="btn" data-a="black">Écran noir</button><button class="btn" data-a="stop">Arrêter</button></div>';
    h+='<p class="note" style="margin-top:12px">Avec des écouteurs, les boutons pause et piste suivante peuvent piloter la séance. Si la voix s\'arrête quand l\'iPhone se verrouille, utilise l\'écran noir : il reste allumé mais tout noir, et tu peux poser le téléphone.</p>'}
  else{const lg=CFG.lg,o=selOpts(),log=get('perso.ecoute.log',{}),n=Object.values(log).reduce((a,b)=>a+b,0);
    h='<span class="eyebrow">Sans regarder l\'écran</span><h1>Écoute</h1>';
    h+=hero('Mains libres','Apprends en marchant, en voiture, en cuisinant',(n?n+' séance'+(n>1?'s':'')+' terminée'+(n>1?'s':'')+'. ':'')+'Le mot, puis son épellation, puis sa traduction, puis un silence pour le répéter.');
    h+='<h2>Langue</h2>'+seg('lg',[['ar','Arabe'],['en','Anglais'],['de','Allemand']]);
    {const PV=window.persoVoices,cv=PV&&PV.current(lg==='ar'?'ar-SA':lg==='en'?'en-GB':'de-DE'),ai=PV&&(PV.prefs().ai||{})[lg];h+='<p class="note" style="margin-top:8px">Voix : '+(ai?'IA naturelle':cv?esc(cv.name)+(cv.q?'':' (voix de base)'):'aucune')+' · <a href="index.html#voix" style="color:inherit;font-weight:700">changer la voix</a></p>'}
    h+='<h2>'+(lg==='ar'?'Leçon du Tome de Médine':lg==='en'?'Unité':'Thème')+'</h2><select class="inp" id="sel">'+(()=>{let gp='',out='';o.forEach(x=>{if(x[0]&&x[0]!==gp){if(gp)out+='</optgroup>';out+='<optgroup label="'+esc(x[0])+'">';gp=x[0]}out+='<option value="'+esc(x[1])+'"'+(String(CFG.sel[lg])===String(x[1])?' selected':'')+'>'+esc(x[2])+'</option>'});return out+(gp?'</optgroup>':'')})()+'</select>';
    h+='<h2>Type de séance</h2>'+seg('mode',[['lecon','Leçon audio'],['mots','Mots'],['phr','Phrases'],['quiz','Quiz oral']]);
    h+='<p class="note" style="margin-top:6px">'+{lecon:lg==='ar'&&CFG.len!=='x'?'Le cours expliqué avec ses exemples, les erreurs à éviter, chaque mot avec un exemple, les phrases, le texte de la leçon, une révision et un test oral : une vraie leçon de 30 à 60 minutes.':'Le vocabulaire, puis les phrases, puis un petit test oral.',mots:'Chaque mot : arabe, épellation, traduction, puis silence pour répéter.',phr:'Chaque phrase, sa traduction, puis la phrase plus lente pour la répéter.',quiz:'Le français d\'abord, tu dis le mot avant la réponse : c\'est ce qui fait le plus retenir.'}[CFG.mode].replace('arabe',{ar:'arabe',en:'anglais',de:'allemand'}[lg])+'</p>';
    if(CFG.mode==='lecon'&&lg==='ar'&&String(CFG.sel.ar).match(/^\d+$/))h+='<h2>Durée de la leçon</h2>'+seg('len',[['c','Complète : cours, exemples, texte'],['x','Express : mots et phrases']]);
    h+='<h2>Épeler</h2>'+seg('sp',lg==='ar'?[['n','Non'],['l','Les lettres'],['v','Lettres et voyelles']]:[['n','Non'],['v','Oui']]);
    h+='<h2>Vitesse</h2>'+seg('rate',[[0.75,'Lente'],[1,'Normale'],[1.15,'Rapide']]);
    h+='<h2>Silence pour répéter</h2>'+seg('pa',[[2,'2 s'],[3,'3 s'],[5,'5 s']]);
    h+='<h2>Options</h2>'+seg('rep',[[1,'Chaque mot 1 fois'],[2,'2 fois']])+'<div style="margin-top:8px">'+seg('mix',[[false,'Dans l\'ordre'],[true,'Mélangé']])+'</div><div style="margin-top:8px">'+seg('fr',[[true,'Avec la traduction'],[false,'Sans traduction']])+'</div>';
    const S=src(),est=CFG.mode==='lecon'&&lg==='ar'&&S.L&&CFG.len!=='x'?Math.round(build().reduce((a,x)=>a+(x.t?x.t.length*(x.l==='fr-FR'?.065:.11)/(x.r||1):0)+(x.p||0)/1000,0)/60):0;h+='<button class="btn primary" style="margin-top:20px;min-height:58px;font-size:17px" data-a="go">▶ Lancer · '+(est?'environ '+est+' min · ':'')+S.w.length+' mots'+(S.p.length&&CFG.mode!=='mots'&&CFG.mode!=='quiz'?', '+S.p.length+' phrases':'')+'</button>';
    const ps=(get('perso.ecoute.pos',{})||{})[pkey()];if(ps&&ps.i>3&&ps.i<ps.n-3)h+='<button class="btn" style="margin-top:10px" data-a="resume" data-v="'+ps.i+'">⏯ Reprendre où tu t\'étais arrêté ('+Math.round(ps.i/ps.n*100)+' %)</button>';
    h+='<div class="alert">Sur iPhone, la voix utilise les voix installées : Réglages › Accessibilité › Contenu énoncé › Voix. Pour l\'arabe, télécharge Majed ; pour l\'anglais une voix britannique ; pour l\'allemand Anna.</div>'}
  $('#app').innerHTML='<div class="wrap">'+h+'</div>'}
document.addEventListener('change',ev=>{if(ev.target.id==='sel'){CFG.sel[CFG.lg]=ev.target.value;saveC();render()}});
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.c){const k=b.dataset.c,v=b.dataset.v;CFG[k]=v==='true'?true:v==='false'?false:isNaN(+v)?v:+v;if(k==='lg'&&!CFG.sel[v])CFG.sel[v]=v==='ar'?String(arLessons()):v==='en'?'1':'base';if(k==='lg'&&v==='de'&&CFG.sp!=='n')CFG.sp=CFG.sp;saveC();render();return}
  const a=b.dataset.a;if(!a)return;
  if(a==='go'){start();window.scrollTo(0,0);return}
  if(a==='resume'){start(+b.dataset.v);window.scrollTo(0,0);return}
  if(a==='pp'){toggle();return}
  if(a==='next'){skip(1);return}
  if(a==='prev'){skip(-1);return}
  if(a==='stop'){stop();return}
  if(a==='black'){showBlack();wake(true);if(PL&&PL.i<PL.q.length){const it=PL.q[Math.max(0,PL.i)];if(it&&it.show)paintNow(it)}return}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&PL)savePos();if(!document.hidden&&PL)wake(true)});
window.addEventListener('pagehide',()=>{if(PL)savePos()});
(()=>{const h=(location.hash||'').replace('#','');if(['ar','en','de'].indexOf(h)>=0){CFG.lg=h;if(!CFG.sel[h])CFG.sel[h]=h==='ar'?String(arLessons()):h==='en'?'1':'base'}if(!CFG.sel.ar)CFG.sel.ar=String(Math.min(23,arLessons()))})();
render();
