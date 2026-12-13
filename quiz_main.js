const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ds(new Date());
const addD=(s,n)=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return ds(d)};
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const K='perso.quiz';
const L=()=>Object.assign({h:{}},get(K,{}));
const S=d=>set(K,d);
function rng(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x>>>=0;x^=x>>17;x^=x<<5;x>>>=0;return x/4294967296}}
function seedOf(s){return[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7)}
function pick(a,r){return a[Math.floor(r()*a.length)]}
function shuf(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function arP(){const m=get('medine-vocab-v1',null);if(m&&m.prog)return+m.prog;if(m&&m.guide&&m.guide.done){const d=Object.keys(m.guide.done).map(Number);if(d.length)return Math.max(...d)+1}return 3}
function vocabQ(r,pool,lab,dir,lang){const w=pick(pool,r),others=shuf(pool.filter(x=>x[1]!==w[1]),r).slice(0,3),opts=shuf([w].concat(others),r);return{k:lab,q:dir==='ar'?'Que veut dire ce mot ?':'Que veut dire ?',big:w[0],lang:lang,o:opts.map(x=>x[1]),c:opts.indexOf(w),x:w[0]+' = '+w[1]}}
function makeSet(seedStr){const r=rng(seedOf(seedStr)),P=Math.min(23,arP()),A=[];for(let k=1;k<=P;k++)if(AR.l[k])A.push(...AR.l[k].w);const AW=A.length>=8?A:[].concat(...Object.values(AR.l).map(x=>x.w)),EW=[].concat(...EN.slice(0,20).map(u=>u[2])),DW=[].concat(...TH.map(t=>t[3]));
  const out=[];for(let i=0;i<3;i++)out.push(vocabQ(r,AW,'Arabe','ar','ar'));for(let i=0;i<2;i++)out.push(vocabQ(r,EW,'Anglais','en','en'));out.push(vocabQ(r,DW,'Allemand','de','de'));
  const pick1=k=>shuf(QZ.filter(q=>q[0]===k),r).slice(0,1),pq=pick1('Pro'),sq=pick1('Savoir'),fq=pick1('Finance'),oq=pick1('Foi');
  pq.concat(sq,fq,oq).forEach(q=>{const idx=shuf(q[3].map((_,i)=>i),r);out.push({k:q[0]+' · '+q[1],q:q[2],o:idx.map(i=>q[3][i]),c:idx.indexOf(q[4]),x:q[5]})});
  return shuf(out,r)}
let ses=null;
function qzId(t){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)}
function qzRev(q,ok){try{const R=window.PersoRevision;if(!R||!q||!/ · /.test(q.k))return;const id=qzId(q.q),g='quiz:'+id;if(R.carte(g)){R.noter(g,ok?3:1,{local:1});return}if(ok)return;R.synchro('quiz',{cartes:{[id]:null}});R.inscrire('quiz',[{id:id,q:q.q,a:q.o[q.c]+(q.x?' — '+q.x:''),lq:'fr',la:'fr',lec:'Quiz · '+q.k}])}catch(e){}}
function streak(d){let n=0,k=today();if(!d.h[k])k=addD(k,-1);while(d.h[k]){n++;k=addD(k,-1)}return n}
function hero(t,b,p,bar){return'<div class="hero"><span class="eyebrow">'+t+'</span><b>'+b+'</b>'+(p?'<p>'+p+'</p>':'')+(bar!=null?'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,bar))+'%"></i></div>':'')+'</div>'}
function render(){const d=L(),t=today();let h;
  if(ses){if(ses.i>=ses.q.length){const sc=ses.ok;if(!ses.extra){d.h[t]=Math.max(d.h[t]||0,sc);Object.keys(d.h).sort().slice(0,-400).forEach(k=>delete d.h[k]);S(d)}const wrong=ses.bad;ses=null;fx({big:sc>=8});
      h='<span class="eyebrow">Terminé</span><h1>'+sc+' / 10</h1>'+hero('Ton score',sc>=9?'Excellent !':sc>=7?'Très bien':sc>=5?'Pas mal, continue':'Ça viendra avec la régularité',(streak(L())?'Série : '+streak(L())+' jour'+(streak(L())>1?'s':'')+'.':''))+(wrong.length?'<h2>À retenir</h2><div class="card" style="padding:4px 16px">'+wrong.map(w=>'<div class="pr"><i>!</i><div><b'+(w.lang==='ar'?' lang="ar" dir="rtl" style="font-size:22px"':'')+'>'+esc(w.big||w.q)+'</b><span>'+esc(w.o[w.c])+(w.x&&w.x!==w.big+' = '+w.o[w.c]?' · '+esc(w.x):'')+'</span></div></div>').join('')+'</div>':'')+'<button class="btn primary" style="margin-top:14px" data-a="more">10 questions de plus</button><a class="btn" style="margin-top:10px;text-decoration:none;color:inherit" href="./">Retour à l\'accueil</a>'}
    else{const q=ses.q[ses.i];h='<span class="eyebrow">Question '+(ses.i+1)+' / '+ses.q.length+' · '+esc(q.k)+'</span><h1>Quiz du jour</h1><div class="card flash" style="margin-top:16px">'+(q.big?'<div class="big" lang="'+q.lang+'" dir="'+(q.lang==='ar'?'rtl':'ltr')+'" style="'+(q.lang==='ar'?'font-size:40px;font-family:Scheherazade New,serif;line-height:1.7':'')+'">'+esc(q.big)+'</div>'+(q.lang?'<button class="spk" style="margin-top:10px" data-a="say">🔊 Écouter</button>':'')+'<p class="hint">'+esc(q.q)+'</p>':'<div style="font-size:18px;font-weight:700;line-height:1.4">'+esc(q.q)+'</div>')+'</div><div class="stack" style="margin-top:12px">'+q.o.map((o,i)=>{let st='';if(ses.sel!=null){if(i===q.c)st='background:var(--good);color:#fff;border-color:var(--good)';else if(i===ses.sel)st='background:#c0392b;color:#fff;border-color:#c0392b';else st='opacity:.55'}return'<button class="btn" style="justify-content:flex-start;text-align:left;'+st+'" data-a="ans" data-v="'+i+'"'+(ses.sel!=null?' disabled':'')+'>'+esc(o)+'</button>'}).join('')+'</div>'+(ses.sel!=null?(q.x&&!q.big?'<div class="alert">'+esc(q.x)+'</div>':'')+'<button class="btn primary" style="margin-top:12px" data-a="nx">'+(ses.i+1<ses.q.length?'Suivante':'Voir mon score')+'</button>':'')}}
  else{const sc=d.h[t],s=streak(d),wk=[];for(let i=6;i>=0;i--)wk.push(d.h[addD(t,-i)]||0);
    h='<span class="eyebrow">2 minutes, tout mélangé</span><h1>Quiz du jour</h1>'+hero('Aujourd\'hui',sc!=null?sc+' / 10':'10 questions t\'attendent','3 en arabe sur tes leçons, 2 en anglais, 1 en allemand, 1 de Pro, 1 de Savoir, 1 de Finance, 1 de Foi. Les mêmes pour toute la journée.'+(s?' Série : '+s+' jour'+(s>1?'s':'')+'.':''));
    h+='<button class="btn primary" style="margin-top:12px" data-a="go">'+(sc!=null?'Refaire le quiz du jour':'Commencer')+'</button><button class="btn" style="margin-top:10px" data-a="more">10 questions au hasard</button>';
    h+='<div class="spark" style="height:60px">'+wk.map(n=>'<i class="'+(n?'':'no')+'" style="height:'+(n?n*10:6)+'%"></i>').join('')+'</div><p class="note" style="margin-top:6px">Tes scores des 7 derniers jours.</p>'}
  $('#app').innerHTML='<div class="wrap">'+h+'</div>'}
function say(q){try{const u=new SpeechSynthesisUtterance(q.lang==='ar'?String(q.big).replace(/\(.*?\)/g,'').replace(/\s*\/\s*/g,'، '):q.big);u.lang=q.lang==='ar'?'ar-SA':q.lang==='en'?'en-GB':'de-DE';u.rate=q.lang==='ar'?.8:.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a;if(!a)return;
  if(a==='go'){ses={q:makeSet(today()),i:0,ok:0,sel:null,bad:[],extra:false};render();window.scrollTo(0,0);return}
  if(a==='more'){ses={q:makeSet(today()+Math.random()),i:0,ok:0,sel:null,bad:[],extra:true};render();window.scrollTo(0,0);return}
  if(a==='say'){say(ses.q[ses.i]);return}
  if(a==='ans'){const q=ses.q[ses.i];ses.sel=+b.dataset.v;if(ses.sel===q.c)ses.ok++;else ses.bad.push(q);qzRev(q,ses.sel===q.c);try{navigator.vibrate&&navigator.vibrate(ses.sel===q.c?15:[40,40,40])}catch(e){}render();return}
  if(a==='nx'){ses.i++;ses.sel=null;render();window.scrollTo(0,0);return}
});
render();
