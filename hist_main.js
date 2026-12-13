const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const K='perso.histoires';
const L=()=>Object.assign({r:{}},get(K,{}));
let tab=(()=>{const h=(location.hash||'').replace('#','');return['si','pr','co'].indexOf(h)>=0?h:'si'})(),opn=null,PLQ=null;
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
function hero(t,b,p,bar){return'<div class="hero"><span class="eyebrow">'+t+'</span><b>'+b+'</b>'+(p?'<p>'+p+'</p>':'')+(bar!=null?'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,bar))+'%"></i></div>':'')+'</div>'}
function clean(t){return String(t).replace(/ﷺ/g,', paix et salut sur lui,').replace(/\(sourate/g,'(sourate')}
function speakList(parts){try{speechSynthesis.cancel();parts.forEach((p,i)=>{const u=new SpeechSynthesisUtterance(clean(p));u.lang='fr-FR';u.rate=.95;if(i===parts.length-1)u.onend=()=>{PLQ=null;const b=document.querySelectorAll('[data-a="stopall"]');b.forEach(x=>x.remove())};speechSynthesis.speak(u)})}catch(e){}}
function items(){if(tab==='si')return SIRA.map((x,i)=>({id:'s'+i,t:x[0],sub:x[1],txt:x[2],les:x[3],src:x[4]}));if(tab==='pr')return PROPHETS.map((x,i)=>({id:'p'+i,t:x[0],ar:x[1],txt:x[2],les:x[3],src:'Coran : '+x[4]}));return COMP.map((x,i)=>({id:'c'+i,t:x[0],txt:x[1],les:x[2]}))}
function render(){const d=L(),it=items(),rd=it.filter(x=>d.r[x.id]).length,T={si:['La vie du Prophète ﷺ','La Sîra en '+SIRA.length+' épisodes','De l\'Arabie avant l\'islam à son dernier pèlerinage, puis son caractère. Un épisode par jour suffit.'],pr:['Les histoires des prophètes','Les prophètes du Coran','Leur histoire, ce qu\'on en retient, et où la lire dans le Coran.'],co:['Les compagnons','Ceux qui l\'ont entouré','Des parcours très différents, une même sincérité.']}[tab];
  let h='<span class="eyebrow">'+T[0]+'</span><h1>Histoires</h1>'+hero(rd+' / '+it.length+' lus',T[1],T[2],rd/it.length*100);
  h+='<div class="two" style="margin-top:12px"><button class="btn" data-a="playall">'+SPK.replace('<svg','<svg style="width:18px;height:18px;fill:currentColor"')+' Tout écouter</button>'+(PLQ?'<button class="btn" data-a="stopall">Arrêter</button>':'<button class="btn" data-a="next">Suivant non lu</button>')+'</div>';
  h+='<div class="stack" style="margin-top:12px">'+it.map((x,i)=>{const o=opn===x.id,r=!!d.r[x.id];return'<div class="card" id="h_'+x.id+'"><button data-a="op" data-v="'+x.id+'" style="all:unset;display:block;width:100%;cursor:pointer"><div class="row2"><div><small class="muted">'+(tab==='si'?'Épisode '+(i+1)+(x.sub?' · '+esc(x.sub):''):tab==='pr'?'Prophète':'Compagnon')+'</small><br><b style="font-size:17px">'+esc(x.t)+'</b>'+(x.ar?' <span lang="ar" dir="rtl" style="font-size:18px;color:var(--muted)">'+esc(x.ar)+'</span>':'')+'</div><span class="chip" style="margin:0;'+(r?'background:var(--good);color:#fff':'--ks:var(--line);--k:var(--muted)')+'">'+(r?'✓ Lu':'À lire')+'</span></div></button>'+(o?'<p style="margin:12px 0 0;font-size:16px;line-height:1.7">'+esc(x.txt)+'</p><div class="alert"><b>À retenir :</b> '+esc(x.les)+'</div>'+(x.src?'<p class="note" style="margin-top:8px">Sources : '+esc(x.src)+'</p>':'')+'<div class="two" style="margin-top:12px"><button class="btn" data-a="say" data-v="'+x.id+'">'+SPK.replace('<svg','<svg style="width:18px;height:18px;fill:currentColor"')+' Écouter</button><button class="btn'+(r?'':' primary')+'" data-a="rd" data-v="'+x.id+'">'+(r?'Marquer non lu':'J\'ai lu')+'</button></div>':'')+'</div>'}).join('')+'</div>';
  h+='<p class="note" style="margin-top:14px">Récits résumés d\'après le Coran, les recueils de hadiths authentiques et la Sîra d\'Ibn Hichâm. Pour approfondir : « Le Nectar cacheté » d\'al-Mubârakfûrî, ou un cours de sîra auprès d\'un enseignant.</p>';
  $('#app').innerHTML='<div class="wrap">'+h+'</div>'+'<nav class="tabbar" aria-label="Sections">'+[['si','Sîra'],['pr','Prophètes'],['co','Compagnons']].map(o=>'<button class="tb'+(tab===o[0]?' on':'')+'" data-t="'+o[0]+'">'+o[1]+'</button>').join('')+'</nav>'}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
  if(b.dataset.t){tab=b.dataset.t;opn=null;try{speechSynthesis.cancel()}catch(e){}PLQ=null;try{history.replaceState(null,'','#'+tab)}catch(e){}render();window.scrollTo(0,0);return}
  if(!a)return;const d=L(),it=items();
  if(a==='op'){opn=opn===v?null:v;render();const e=document.getElementById('h_'+v);if(e&&opn)e.scrollIntoView({block:'start',behavior:'smooth'});return}
  if(a==='say'){const x=it.find(z=>z.id===v);speakList([x.t+'.',x.txt,'À retenir : '+x.les]);return}
  if(a==='rd'){d.r[v]=!d.r[v];if(!d.r[v])delete d.r[v];set(K,d);render();if(d.r[v]){fx({});const all=it.every(z=>d.r[z.id]);if(all)fx({big:true})}return}
  if(a==='next'){const x=it.find(z=>!d.r[z.id]);if(x){opn=x.id;render();const e=document.getElementById('h_'+x.id);if(e)e.scrollIntoView({block:'start',behavior:'smooth'})}return}
  if(a==='playall'){const st=it.findIndex(z=>!d.r[z.id]),from=st<0?0:st;const parts=[];it.slice(from).forEach(x=>{parts.push(x.t+'.');parts.push(x.txt);parts.push('À retenir : '+x.les)});PLQ=1;render();speakList(parts);return}
  if(a==='stopall'){try{speechSynthesis.cancel()}catch(e){}PLQ=null;render();return}
});
render();
