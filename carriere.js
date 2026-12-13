const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ds(new Date());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const nrm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const fd=s=>s?new Date(s+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'short',year:'numeric'}):'';
const K='perso.carriere';
const TG=['Technique','Client','Équipe','Sécurité','Outil','Planning'];
const FSUG=[['Habilitation électrique BR, BC, BE essai','Recyclage conseillé tous les 3 ans'],['Formation Siemens Desigo','Programmation et mise en service GTB'],['Certification KNX Partner','Utile en tertiaire'],['Certification PMP ou Prince2','Gestion de projet, reconnue à l\'international'],['Référent énergie ISO 50001','Décret tertiaire, décret BACS'],['Test d\'anglais (TOEIC ou Linguaskill)','Une preuve de niveau pour les projets à l\'étranger'],['Allemand A1 (Goethe-Institut)','Si le projet de Dresde se confirme'],['Sauveteur secouriste du travail (SST)','Souvent demandé sur chantier'],['Qualification en salle propre (ISO 14644)','Mesures particulaires, essais de récupération']];
const ST={i:'Idée',p:'Planifiée',e:'En cours',o:'Obtenue'};
const L=()=>Object.assign({win:[],rex:[],fo:[],obj:'',ct:[]},get(K,{}));
const S=d=>set(K,d);
let tab=(()=>{const h=(location.hash||'').replace('#','');return['win','rex','fo','net','bil'].indexOf(h)>=0?h:'win'})(),q='',open=null,wtag='Technique';
function hero(t,b,p){return'<div class="hero"><span class="eyebrow">'+t+'</span><b>'+b+'</b>'+(p?'<p>'+p+'</p>':'')+'</div>'}
function toast(t){let e=document.getElementById('tst');if(!e){e=document.createElement('div');e.id='tst';e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(86px + env(safe-area-inset-bottom));background:var(--fg);color:var(--bg);padding:10px 16px;border-radius:999px;font-weight:700;font-size:14px;z-index:50;transition:opacity .3s';document.body.appendChild(e)}e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,1800)}
function winV(d){
  const y=new Date();y.setFullYear(y.getFullYear()-1);const ly=ds(y),n=d.win.filter(w=>w.d>=ly).length;
  let h='<span class="eyebrow">Ce que tu as apporté</span><h1>Mes réussites</h1>';
  h+=hero('12 derniers mois',n+' réussite'+(n>1?'s':'')+' notée'+(n>1?'s':''),'Note-les au moment où elles arrivent : à l\'entretien annuel, on oublie 80 % de ce qu\'on a fait. Un chiffre vaut mieux qu\'un adjectif.');
  h+='<h2>Nouvelle réussite</h2><div class="card stack"><label class="f">Ce que tu as fait<input class="inp" id="wt" maxlength="120" placeholder="Ex. Mise en service des 240 FFU de la zone B"></label><label class="f">Le problème ou le contexte<input class="inp" id="wc" maxlength="200" placeholder="Ex. Communication Modbus instable, retard de 2 semaines"></label><label class="f">Le résultat, chiffré si possible<input class="inp" id="wr" maxlength="200" placeholder="Ex. 100 % des FFU en ligne, 5 jours gagnés sur le planning"></label><div class="seg">'+TG.map(t=>'<button class="segb'+(wtag===t?' on':'')+'" data-a="wtag" data-v="'+esc(t)+'">'+esc(t)+'</button>').join('')+'</div><label class="f">Date<input class="inp" id="wd" type="date" value="'+today()+'"></label><button class="btn primary" data-a="wadd">Ajouter</button></div>';
  if(d.win.length)h+='<h2>Historique</h2><div class="stack">'+d.win.slice().sort((a,b)=>a.d<b.d?1:-1).map(w=>'<div class="card"><div class="row2"><span class="chip" style="--ks:var(--accent-soft);--k:var(--accent)">'+esc(w.g)+'</span><small class="muted">'+esc(fd(w.d))+'</small></div><b style="display:block;font-size:16.5px">'+esc(w.t)+'</b>'+(w.c?'<p class="note" style="margin-top:4px">'+esc(w.c)+'</p>':'')+(w.r?'<p style="margin:6px 0 0;font-size:15px">→ '+esc(w.r)+'</p>':'')+'<button class="btn sm" style="margin-top:8px" data-a="wdel" data-v="'+w.id+'">Supprimer</button></div>').join('')+'</div>';
  return h}
function rexV(d){
  const w=nrm(q).split(/\s+/).filter(Boolean),L2=d.rex.filter(r=>w.every(t=>nrm([r.eq,r.sy,r.ca,r.so].join(' ')).indexOf(t)>=0)).sort((a,b)=>a.d<b.d?1:-1),tm=d.rex.reduce((a,r)=>a+(+r.tm||0),0);
  let h='<span class="eyebrow">Ne jamais chercher deux fois</span><h1>Retours d\'expérience</h1>';
  h+=hero('Ta base de pannes',d.rex.length+' cas notés',tm?tm+' heures de recherche consignées : la prochaine fois, la réponse est ici.':'Chaque panne résolue mérite 1 minute de note : symptôme, cause, solution.');
  h+='<label class="f" style="margin-top:14px">Chercher<input class="inp" id="rq" type="search" value="'+esc(q)+'" placeholder="Ex. modbus, PICV, surtension" autocomplete="off"></label>';
  h+='<div class="stack" style="margin-top:12px">'+(L2.length?L2.map(r=>'<details class="card"'+(open===r.id?' open':'')+'><summary><div class="row2"><div><b>'+esc(r.sy)+'</b><br><small class="muted">'+esc(r.eq||'')+(r.eq?' · ':'')+esc(fd(r.d))+'</small></div><span aria-hidden="true">›</span></div></summary><p style="margin:10px 0 0"><b>Cause :</b> '+esc(r.ca||'—')+'</p><p style="margin:6px 0 0"><b>Solution :</b> '+esc(r.so||'—')+'</p>'+(r.tm?'<p class="note" style="margin-top:6px">Temps passé : '+esc(r.tm)+' h</p>':'')+'<button class="btn sm" style="margin-top:8px" data-a="rdel" data-v="'+r.id+'">Supprimer</button></details>').join(''):'<p class="note">'+(q?'Aucun cas ne correspond.':'Aucun cas pour l\'instant.')+'</p>')+'</div>';
  h+='<h2>Nouveau cas</h2><div class="card stack"><label class="f">Équipement<input class="inp" id="re" maxlength="60" placeholder="Ex. CTA 3, FFU zone B, pompe P2"></label><label class="f">Symptôme<input class="inp" id="rs" maxlength="140" placeholder="Ce qu\'on voyait"></label><label class="f">Cause réelle<input class="inp" id="rc" maxlength="200"></label><label class="f">Solution<input class="inp" id="rso" maxlength="240"></label><label class="f">Heures perdues à chercher (facultatif)<input class="inp" id="rt" type="number" min="0" step="0.5" inputmode="decimal"></label><button class="btn primary" data-a="radd">Enregistrer</button></div>';
  return h}
function foV(d){
  const ob=d.fo.filter(f=>f.s==='o').length,soon=d.fo.filter(f=>f.r&&f.r<=ds(new Date(Date.now()+90*864e5)));
  let h='<span class="eyebrow">Monter en compétence</span><h1>Formations</h1>';
  h+=hero('Certifications et formations',ob+' obtenue'+(ob>1?'s':'')+' · '+d.fo.filter(f=>f.s==='e'||f.s==='p').length+' en cours ou planifiée'+(d.fo.length>1?'s':''),'Une formation par semestre suffit pour se démarquer. Demande-la à l\'entretien annuel, avec la raison métier.');
  if(soon.length)h+='<div class="alert">À renouveler bientôt : <b>'+soon.map(f=>esc(f.t)+' ('+esc(fd(f.r))+')').join(', ')+'</b></div>';
  h+='<div class="stack" style="margin-top:12px">'+d.fo.map(f=>'<div class="card"><b style="display:block">'+esc(f.t)+'</b>'+(f.n?'<small class="muted">'+esc(f.n)+'</small>':'')+'<div class="seg" style="margin-top:10px">'+Object.keys(ST).map(k=>'<button class="segb'+(f.s===k?' on':'')+'" data-a="fst" data-k="'+f.id+'" data-v="'+k+'">'+ST[k]+'</button>').join('')+'</div><div class="two" style="margin-top:10px"><label class="f">'+(f.s==='o'?'Obtenue le':'Date prévue')+'<input class="inp" type="date" data-fd="'+f.id+'" value="'+esc(f.d||'')+'"></label><label class="f">À renouveler le<input class="inp" type="date" data-fr="'+f.id+'" value="'+esc(f.r||'')+'"></label></div><button class="btn sm" style="margin-top:8px" data-a="fdel" data-v="'+f.id+'">Retirer</button></div>').join('')+'</div>';
  const sug=FSUG.filter(x=>!d.fo.some(f=>f.t===x[0]));
  if(sug.length)h+='<h2>Idées adaptées à ton profil</h2><div>'+sug.map(x=>'<button class="pill" data-a="fsug" data-v="'+esc(x[0])+'">+ '+esc(x[0])+'</button>').join('')+'</div>';
  h+='<div class="card stack" style="margin-top:6px"><label class="f">Autre formation<input class="inp" id="ft" maxlength="80"></label><button class="btn sm" data-a="fadd">Ajouter</button></div>';
  return h}
function bilTxt(d){
  const y=new Date();y.setFullYear(y.getFullYear()-1);const ly=ds(y),W=d.win.filter(w=>w.d>=ly);let t='BILAN DE L\'ANNÉE\n\n';
  TG.forEach(g=>{const L2=W.filter(w=>w.g===g);if(!L2.length)return;t+=g.toUpperCase()+'\n';L2.forEach(w=>{t+='- '+w.t+(w.r?' : '+w.r:'')+'\n'});t+='\n'});
  const fo=d.fo.filter(f=>f.s==='o'&&(!f.d||f.d>=ly));if(fo.length){t+='FORMATIONS OBTENUES\n';fo.forEach(f=>t+='- '+f.t+'\n');t+='\n'}
  const nx=d.fo.filter(f=>f.s==='i'||f.s==='p');if(nx.length){t+='FORMATIONS SOUHAITÉES\n';nx.forEach(f=>t+='- '+f.t+'\n');t+='\n'}
  if(d.rex.length)t+='RETOURS D\'EXPÉRIENCE DOCUMENTÉS : '+d.rex.length+'\n\n';
  if(d.obj.trim())t+='MES OBJECTIFS POUR L\'ANNÉE QUI VIENT\n'+d.obj.trim()+'\n';
  return t}
function bilV(d){
  let h='<span class="eyebrow">Entretien annuel</span><h1>Bilan</h1><p class="sub">Ton bilan se construit tout seul à partir de tes réussites et de tes formations. Relis-le, puis apporte-le à l\'entretien.</p>';
  h+='<h2>Mes objectifs pour l\'année qui vient</h2><div class="card stack"><textarea class="inp" id="bo" placeholder="Ex. Prendre la responsabilité de la mise en service d\'une zone complète. Passer la certification KNX. Mener une réunion client en anglais.">'+esc(d.obj)+'</textarea><button class="btn sm" data-a="bsave">Enregistrer</button></div>';
  h+='<h2>Aperçu</h2><div class="card"><pre style="white-space:pre-wrap;font:inherit;font-size:14.5px;margin:0">'+esc(bilTxt(d))+'</pre></div><button class="btn primary" style="margin-top:12px" data-a="bcopy">Copier le bilan</button>';
  h+='<h2>Préparer l\'entretien</h2><div class="card" style="padding:4px 16px">'+[['Commence par les résultats','Deux ou trois réussites chiffrées, en lien avec les priorités de ton responsable.'],['Montre ce que tu as appris','Une difficulté de l\'année et ce que tu as changé depuis.'],['Demande quelque chose de précis','Une formation, une responsabilité, un projet, avec la raison pour l\'entreprise.'],['Prépare la question des perspectives','Où tu te vois dans 2 à 3 ans, et ce qu\'il te faut pour y arriver.'],['Fais écrire les engagements','Ce qui est promis à l\'oral doit apparaître dans le compte rendu.']].map((p,i)=>'<div class="pr"><i>'+(i+1)+'</i><div><b>'+p[0]+'</b><span>'+p[1]+'</span></div></div>').join('')+'</div>';
  return h}
function due(c){if(!c.l)return 0;const n=new Date(c.l+'T12:00:00');n.setMonth(n.getMonth()+(+c.f||3));return Math.round((n-new Date())/864e5)}
function netV(d){
  const L2=d.ct.slice().sort((a,b)=>due(a)-due(b)),late=L2.filter(c=>due(c)<=0);
  let h='<span class="eyebrow">Les relations se cultivent avant d\'en avoir besoin</span><h1>Réseau</h1>';
  h+=hero('Mon réseau pro',d.ct.length+' contact'+(d.ct.length>1?'s':''),late.length?late.length+' personne'+(late.length>1?'s':'')+' à recontacter : un message suffit (une nouvelle, un article, une félicitation).':'Clients, AMO, fournisseurs, anciens collègues : un petit message tous les 3 à 6 mois entretient le lien.');
  if(late.length)h+='<h2>À recontacter</h2>';
  h+='<div class="stack" style="margin-top:12px">'+L2.map(c=>{const n=due(c);return'<details class="card"><summary><div class="row2"><div><b>'+esc(c.n)+'</b><br><small class="muted">'+esc(c.r||'')+'</small></div><span class="chip" style="--ks:var(--accent-soft);--k:var(--accent);margin:0">'+(n<=0?'À relancer':'Dans '+n+' j')+'</span></div></summary>'+(c.w?'<p class="note" style="margin-top:8px">Rencontré : '+esc(c.w)+'</p>':'')+(c.t?'<p style="margin:6px 0 0;font-size:14.5px">'+esc(c.t)+'</p>':'')+'<p class="note" style="margin-top:6px">Dernier échange : '+esc(fd(c.l))+' · tous les '+(+c.f||3)+' mois</p><div class="two" style="margin-top:10px"><button class="btn sm" style="background:var(--good);color:#fff;border:0" data-a="cok" data-v="'+c.id+'">Contacté aujourd\'hui</button><button class="btn sm" data-a="cdel" data-v="'+c.id+'">Supprimer</button></div></details>'}).join('')+'</div>';
  h+='<h2>Nouveau contact</h2><div class="card stack"><label class="f">Nom<input class="inp" id="cn" maxlength="60"></label><label class="f">Rôle et entreprise<input class="inp" id="cr" maxlength="80" placeholder="Ex. Chef de projet CVC chez le client"></label><label class="f">Où vous vous êtes connus<input class="inp" id="cw" maxlength="80" placeholder="Ex. Chantier BBD2, 2025"></label><label class="f">À retenir (centres d\'intérêt, famille, projets)<input class="inp" id="ctx" maxlength="200"></label><div class="seg">'+[[2,'Tous les 2 mois'],[3,'3 mois'],[6,'6 mois'],[12,'1 an']].map(o=>'<button class="segb'+(o[0]===cf?' on':'')+'" data-a="cf" data-v="'+o[0]+'">'+o[1]+'</button>').join('')+'</div><button class="btn primary" data-a="cadd">Ajouter</button></div>';
  h+='<h2>Entretenir son réseau</h2><div class="card" style="padding:4px 16px">'+[['Donner avant de demander','Partager une info utile, recommander quelqu\'un, féliciter pour un nouveau poste.'],['Garder une trace','Ce qu\'on s\'est dit, ce qui compte pour la personne : c\'est ce qui rend le prochain message naturel.'],['Le profil LinkedIn à jour','Tes projets, tes certifications, quelques mots en anglais.'],['Rester en lien en partant','À la fin d\'un chantier, un message de remerciement à ceux avec qui tu as bien travaillé.']].map((p,i)=>'<div class="pr"><i>'+(i+1)+'</i><div><b>'+p[0]+'</b><span>'+p[1]+'</span></div></div>').join('')+'</div>';
  return h}
let cf=3;
function tabbar(){return'<nav class="tabbar" aria-label="Sections">'+[['win','Réussites'],['rex','REX'],['fo','Formation'],['net','Réseau'],['bil','Bilan']].map(o=>'<button class="tb'+(tab===o[0]?' on':'')+'" data-t="'+o[0]+'"'+(tab===o[0]?' aria-current="page"':'')+'>'+o[1]+'</button>').join('')+'</nav>'}
function render(){const d=L();const h=tab==='net'?netV(d):tab==='rex'?rexV(d):tab==='fo'?foV(d):tab==='bil'?bilV(d):winV(d);$('#app').innerHTML='<div class="wrap">'+h+'</div>'+tabbar()}
document.addEventListener('input',ev=>{if(ev.target.id==='rq'){q=ev.target.value;const p=ev.target.selectionStart;render();const e=$('#rq');if(e){e.focus();try{e.setSelectionRange(p,p)}catch(x){}}}});
document.addEventListener('change',ev=>{const e=ev.target,d=L();if(e.dataset.fd||e.dataset.fr){const f=d.fo.find(x=>x.id===(e.dataset.fd||e.dataset.fr));if(f){if(e.dataset.fd)f.d=e.value;else f.r=e.value;S(d)}}});
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a,v=b.dataset.v;
  if(b.dataset.t){tab=b.dataset.t;try{history.replaceState(null,'','#'+tab)}catch(e){}render();window.scrollTo(0,0);return}
  if(!a)return;const d=L();
  if(a==='cf'){cf=+v;document.querySelectorAll('[data-a="cf"]').forEach(x=>x.classList.toggle('on',+x.dataset.v===cf));return}
  if(a==='cadd'){const n=$('#cn').value.trim();if(!n){$('#cn').focus();return}d.ct.push({id:uid(),n:n,r:$('#cr').value.trim(),w:$('#cw').value.trim(),t:$('#ctx').value.trim(),f:cf,l:today()});S(d);render();toast('Contact ajouté');return}
  if(a==='cok'){const c=d.ct.find(x=>x.id===v);if(c){c.l=today();S(d);render();toast('Prochain rappel dans '+(+c.f||3)+' mois')}return}
  if(a==='cdel'){if(!confirm('Supprimer ce contact ?'))return;d.ct=d.ct.filter(x=>x.id!==v);S(d);render();return}
  if(a==='wtag'){wtag=v;document.querySelectorAll('[data-a="wtag"]').forEach(x=>x.classList.toggle('on',x.dataset.v===wtag));return}
  if(a==='wadd'){const t=$('#wt').value.trim();if(!t){$('#wt').focus();return}d.win.push({id:uid(),t:t,c:$('#wc').value.trim(),r:$('#wr').value.trim(),g:wtag,d:$('#wd').value||today()});S(d);render();toast('Réussite notée');fx({});return}
  if(a==='wdel'){if(!confirm('Supprimer cette réussite ?'))return;d.win=d.win.filter(x=>x.id!==v);S(d);render();return}
  if(a==='radd'){const sy=$('#rs').value.trim();if(!sy){$('#rs').focus();return}const r={id:uid(),d:today(),eq:$('#re').value.trim(),sy:sy,ca:$('#rc').value.trim(),so:$('#rso').value.trim(),tm:$('#rt').value};d.rex.push(r);S(d);open=r.id;q='';render();toast('Cas enregistré');return}
  if(a==='rdel'){if(!confirm('Supprimer ce cas ?'))return;d.rex=d.rex.filter(x=>x.id!==v);S(d);render();return}
  if(a==='fsug'){const x=FSUG.find(z=>z[0]===v);d.fo.push({id:uid(),t:x[0],n:x[1],s:'i'});S(d);render();return}
  if(a==='fadd'){const t=$('#ft').value.trim();if(!t)return;d.fo.push({id:uid(),t:t,s:'i'});S(d);render();return}
  if(a==='fst'){const f=d.fo.find(x=>x.id===b.dataset.k);if(f){f.s=v;if(v==='o'&&!f.d)f.d=today();S(d);render();if(v==='o')fx({big:true})}return}
  if(a==='fdel'){d.fo=d.fo.filter(x=>x.id!==v);S(d);render();return}
  if(a==='bsave'){d.obj=$('#bo').value.slice(0,3000);S(d);render();toast('Objectifs enregistrés');return}
  if(a==='bcopy'){const t=bilTxt(d);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Bilan copié')).catch(()=>toast('Copie impossible : sélectionne le texte'));return}
});
render();
