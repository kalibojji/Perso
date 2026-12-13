const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const K='perso.chantier';
let tab=(()=>{const h=(location.hash||'').replace('#','');return['sim','sc','doc'].indexOf(h)>=0?h:'sim'})();
const F={vcb:'Vanne chaude bloquée fermée',vfo:'Vanne froide bloquée ouverte',sonde:'Sonde de soufflage débranchée',filtre:'Filtre colmaté',courroie:'Courroie du ventilateur cassée',reg:'Registre d\'air neuf bloqué fermé'};
function fresh(){return{on:false,mode:'auto',te:5,tc:19,pc:250,ts:15,tbc:5,vc:0,vf:0,fan:0,p:0,dpf:0,q:0,I:0,mvc:50,mvf:0,mfan:60,al:[],f:{},dis:0,tr:[],t:0,ag:false}}
let S=fresh(),TM=null,SC=null;
function tick(){const s=S;s.t++;
  const run=s.on&&!s.al.some(a=>a[2]);
  if(run){if(s.mode==='auto'&&!s.ag){s.fan=Math.max(20,Math.min(100,s.fan+.08*(s.pc-s.p)))}else if(s.mode==='man')s.fan=s.mfan}else s.fan=Math.max(0,s.fan-25);
  const r=s.f.reg?.15:1,foul=s.f.filtre?3.6:1,moving=s.f.courroie?0:s.fan;
  s.q=Math.round(10000*moving/100*Math.sqrt(r)/Math.sqrt(foul>1?1.9:1));
  s.p=Math.round(450*Math.pow(moving/100,2)*r/(foul>1?1.9:1));
  s.dpf=Math.round(120*Math.pow(s.q/10000,2)*foul*(foul>1?1.9:1));
  const meas=s.f.sonde?-50:s.ts;
  if(s.on&&s.mode==='auto'){const e=s.tc-meas;s.I=Math.max(-100,Math.min(100,s.I+e*.6));let u=Math.max(-100,Math.min(100,8*e+s.I));s.vc=Math.max(0,u);s.vf=Math.max(0,-u)}else if(s.on&&s.mode==='man'){s.vc=s.mvc;s.vf=s.mvf}else{s.vc=s.te<5?100:0;s.vf=0}
  if(s.ag)s.vc=100;
  const vce=s.f.vcb?0:s.vc,vfe=s.f.vfo?100:s.vf,flow=s.q/10000;
  const tbcT=s.te+(vce/100)*(flow>.05?30/Math.max(.5,flow):30);s.tbc+=(Math.min(55,tbcT)-s.tbc)*.2;
  const tsT=(flow>.05?s.tbc-(vfe/100)*14+1:s.ts);s.ts+=(tsT-s.ts)*.25;
  const add=(id,t,stop)=>{if(!s.al.some(a=>a[0]===id))s.al.push([id,t,stop])};
  if(meas<-40)add('sonde','Défaut sonde de soufflage (valeur hors plage)',false);
  if(s.on&&s.tbc<5&&flow>.05){add('ag','Antigel : température après batterie chaude < 5 °C',true);s.ag=true}
  if(s.dpf>250)add('filtre','Filtre encrassé : ΔP > 250 Pa',false);
  if(s.on&&s.fan>30&&s.p<20){s.dis++;if(s.dis>8)add('disc','Discordance ventilateur : commandé mais pas de pression',true)}else s.dis=0;
  s.tr.push(Math.round((s.f.sonde?-50:s.ts)*10)/10);if(s.tr.length>120)s.tr.shift();
  if(tab!=='doc')draw()}
function start(){if(!TM)TM=setInterval(tick,1000)}
const f1=v=>(Math.round(v*10)/10).toLocaleString('fr-FR');
function syn(){const s=S,meas=s.f.sonde?-50:s.ts,run=s.on&&!s.al.some(a=>a[2]);
  const box=(x,y,w,h,t,v,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+(c||'var(--accent-soft)')+'" stroke="var(--line)"/><text x="'+(x+w/2)+'" y="'+(y+16)+'" text-anchor="middle" font-size="10" fill="var(--muted)">'+t+'</text><text x="'+(x+w/2)+'" y="'+(y+34)+'" text-anchor="middle" font-size="13" font-weight="700" fill="var(--fg)">'+v+'</text>';
  return'<svg viewBox="0 0 360 210" style="width:100%;display:block" role="img" aria-label="Synoptique de la CTA"><rect x="4" y="70" width="352" height="54" fill="none" stroke="var(--line)" stroke-dasharray="4 3"/>'+
  box(6,80,58,40,'Air neuf',f1(s.te)+' °C')+box(70,80,52,40,'Filtre',s.dpf+' Pa',s.dpf>250?'#f8d7d0':'')+box(128,80,54,40,'Chaud',Math.round(s.vc)+' %',s.vc>0?'#fde2cf':'')+box(188,80,54,40,'Froid',Math.round(s.vf)+' %',s.vf>0?'#d6e8fb':'')+box(248,80,50,40,'Ventil.',Math.round(s.fan)+' %',run?'#d6f3df':'')+box(304,80,52,40,'Soufflage',f1(meas)+' °C')+
  box(128,10,114,40,'Après batterie chaude',f1(s.tbc)+' °C')+box(248,10,108,40,'Pression gaine',s.p+' Pa')+box(6,150,110,40,'Débit',s.q.toLocaleString('fr-FR')+' m³/h')+box(124,150,110,40,'Consigne soufflage',f1(s.tc)+' °C')+box(242,150,114,40,'État',s.on?(s.al.some(a=>a[2])?'Arrêt sur défaut':s.mode==='auto'?'Marche auto':'Marche manu'):'Arrêt',s.al.some(a=>a[2])?'#f8d7d0':'')+'</svg>'}
function trend(){const t=S.tr;if(t.length<2)return'';const lo=Math.min(S.tc-3,...t),hi=Math.max(S.tc+3,...t),y=v=>(60-(v-lo)/(hi-lo||1)*56).toFixed(1);return'<svg viewBox="0 0 240 64" style="width:100%;height:70px"><line x1="0" x2="240" y1="'+y(S.tc)+'" y2="'+y(S.tc)+'" stroke="var(--muted)" stroke-dasharray="3 3"/><polyline fill="none" stroke="var(--accent)" stroke-width="2" points="'+t.map((v,i)=>(i*2)+','+y(v)).join(' ')+'"/></svg><small class="muted">Température de soufflage mesurée sur 2 minutes · pointillés : consigne</small>'}
function draw(){const a=$('#syn');if(a)a.innerHTML=syn();const b=$('#trd');if(b)b.innerHTML=trend();const c=$('#al');if(c)c.innerHTML=S.al.length?S.al.map(x=>'<div class="alert">'+esc(x[1])+'</div>').join(''):'<p class="note">Aucune alarme.</p>'}
function ctrls(free){const s=S;let h='<div class="card stack"><div class="two"><button class="btn'+(s.on?'':' primary')+'" data-a="on">'+(s.on?'Arrêter':'Mettre en marche')+'</button><button class="btn ghost" data-a="ack">Acquitter les alarmes</button></div><div class="seg">'+[['auto','Automatique'],['man','Manuel']].map(m=>'<button class="segb'+(s.mode===m[0]?' on':'')+'" data-a="mode" data-v="'+m[0]+'">'+m[1]+'</button>').join('')+'</div>';
  h+=rng('te','Température extérieure',-10,35,1,s.te,' °C')+rng('tc','Consigne de soufflage',14,26,.5,s.tc,' °C');
  if(s.mode==='man')h+=rng('mvc','Forçage vanne chaude',0,100,5,s.mvc,' %')+rng('mvf','Forçage vanne froide',0,100,5,s.mvf,' %')+rng('mfan','Forçage ventilateur',0,100,5,s.mfan,' %');
  h+='</div>';
  if(free)h+='<h2>Injecter une panne</h2><div class="card" style="padding:4px 16px">'+Object.keys(F).map(k=>'<div class="li"><button class="ck'+(s.f[k]?' on':'')+'" data-a="flt" data-v="'+k+'" aria-label="Activer">'+(s.f[k]?'✓':'')+'</button><div><b>'+F[k]+'</b></div><span></span></div>').join('')+'</div>';
  return h}
function rng(k,l,a,b,st,v,u){return'<label class="f">'+l+' : <b id="v_'+k+'">'+f1(v)+u+'</b><input type="range" min="'+a+'" max="'+b+'" step="'+st+'" value="'+v+'" data-rg="'+k+'" data-u="'+u+'" style="width:100%"></label>'}
const SCN=[['vcb',-2,'Il fait −2 °C dehors. La CTA démarre, la température de soufflage ne monte pas.',['La vanne chaude ne s\'ouvre pas','La consigne est trop basse','Le filtre est colmaté','La sonde extérieure est fausse'],'La régulation demande 100 % de chaud mais la température après batterie ne bouge pas : la vanne ou son servomoteur ne suit pas. Vérifie l\'alimentation 24 V, le signal 0-10 V et la position réelle de la tige. Sans action, l\'antigel coupe la CTA pour protéger la batterie.'],
['sonde',8,'Le soufflage affiche une valeur étrange et la vanne chaude part à 100 %.',['La sonde de soufflage est débranchée ou coupée','La vanne chaude est bloquée','Il fait trop froid','Le ventilateur tourne trop vite'],'Une valeur de −50 °C n\'est pas physique : c\'est une sonde coupée (ou en court-circuit selon le type). La régulation croit qu\'il fait très froid et ouvre le chaud en grand : l\'air réel devient très chaud. Mesure la résistance de la sonde et vérifie le câblage.'],
['filtre',12,'Le ventilateur monte à 100 % et la pression de gaine n\'atteint pas la consigne.',['Le filtre est colmaté','La vanne froide fuit','La sonde est fausse','La consigne de température est trop haute'],'La perte de charge du filtre est très élevée : le ventilateur compense jusqu\'à sa vitesse maximale, sans atteindre la pression voulue. On change le filtre et on vérifie le pressostat différentiel.'],
['courroie',12,'Le ventilateur est commandé, mais la CTA s\'arrête après quelques secondes sur un défaut.',['Le ventilateur ne tourne pas réellement (courroie, moteur, variateur)','La sonde de soufflage est coupée','La vanne chaude est bloquée','La consigne de pression est trop basse'],'La commande est présente mais il n\'y a ni pression ni débit : c\'est une discordance entre commande et retour de marche. Vérifie la courroie, le moteur, le variateur et le pressostat de contrôle.'],
['reg',10,'Le ventilateur est à 100 %, il y a très peu de débit et la pression de gaine reste faible.',['Le registre d\'air neuf ne s\'ouvre pas','Le filtre est neuf','La vanne froide est ouverte','La sonde extérieure est HS'],'Le filtre n\'a presque pas de perte de charge car l\'air ne passe pas : le blocage est en amont. Vérifie le servomoteur du registre, son fin de course et sa commande.'],
['vfo',2,'En hiver, la vanne chaude reste très ouverte et la température de soufflage peine à monter.',['La vanne froide est bloquée ouverte','Le filtre est colmaté','La sonde est coupée','Le registre est fermé'],'Le chaud et le froid se battent : l\'eau glacée refroidit l\'air que la batterie chaude vient de réchauffer. Une grosse consommation d\'énergie pour rien. Vérifie la vanne froide, son servomoteur et son signal.']];
function scV(){const d=get(K,{}),ok=d.sc||{};let h='<span class="eyebrow">Observe, puis diagnostique</span><h1>Pannes GTB</h1><p class="sub">Une panne est cachée dans la CTA. Mets-la en marche, observe le synoptique et la courbe, puis choisis ta réponse.</p>';
  if(!SC){h+='<div class="card" style="padding:4px 16px">'+SCN.map((x,i)=>'<button class="li" style="width:100%;text-align:left;background:none;border:0" data-a="scgo" data-v="'+i+'"><span>'+(ok[i]?'✓':i+1)+'</span><div><b>Cas '+(i+1)+'</b><small>'+esc(x[2])+'</small></div><span>›</span></button>').join('')+'</div>';return h}
  const x=SCN[SC.i];h+='<div class="card"><b>Cas '+(SC.i+1)+'</b><p class="note">'+esc(x[2])+'</p></div><div class="card" style="margin-top:10px;padding:8px" id="syn">'+syn()+'</div><div class="card" style="margin-top:10px" id="trd">'+trend()+'</div><div id="al" style="margin-top:8px"></div>'+ctrls(false);
  if(SC.a==null)h+='<h2>Ton diagnostic</h2><div class="stack">'+SC.o.map((o,j)=>'<button class="btn" style="justify-content:flex-start;text-align:left" data-a="scans" data-v="'+j+'">'+esc(x[3][o])+'</button>').join('')+'</div>';
  else h+='<div class="hero" style="margin-top:12px"><span class="eyebrow">'+(SC.o[SC.a]===0?'Bon diagnostic':'Pas tout à fait')+'</span><b>'+esc(x[3][0])+'</b><p>'+esc(x[4])+'</p></div>';
  h+='<button class="btn ghost" style="margin-top:10px;width:100%" data-a="scback">Autres cas</button>';return h}
function simV(){return'<span class="eyebrow">Régulation d\'une centrale de traitement d\'air</span><h1>Simulateur GTB</h1><p class="sub">Une CTA tout air neuf avec batterie chaude, batterie froide et ventilateur à variateur. Joue avec la régulation, force les sorties, injecte des pannes et observe.</p><div class="card" style="padding:8px" id="syn">'+syn()+'</div><div class="card" style="margin-top:10px" id="trd">'+trend()+'</div><div id="al" style="margin-top:8px"></div>'+ctrls(true)+'<div class="alert" style="margin-top:10px">À observer : en automatique, la séquence chaud puis froid autour de la consigne. En manuel, l\'effet direct d\'un forçage. Par grand froid, ce qui se passe si la vanne chaude ne suit pas.</div>'}
const DOCS=[['cr','Compte rendu de réunion',[['date','Date','date'],['lieu','Lieu / zone'],['pres','Participants','area'],['pts','Points abordés','area'],['dec','Décisions','area'],['act','Actions (qui, quoi, pour quand)','area'],['next','Prochaine réunion']]],
['pv','PV d\'essais CTA',[['date','Date','date'],['equip','Équipement (repère)'],['zone','Zone'],['sens','Sens de rotation vérifié'],['debit','Débit mesuré / attendu'],['pres','Pression gaine mesurée / consigne'],['vannes','Vannes : course et retour'],['secu','Sécurités testées (antigel, filtre, discordance)'],['gtb','Points GTB vérifiés'],['res','Réserves','area'],['conc','Conclusion']]],
['nc','Fiche de non-conformité',[['date','Date','date'],['ref','Référence'],['zone','Zone / équipement'],['desc','Description de l\'écart','area'],['exig','Exigence non respectée (plan, norme, CCTP)'],['cause','Cause probable','area'],['act','Action corrective','area'],['resp','Responsable et délai']]],
['res','Levée de réserves',[['date','Date','date'],['lot','Lot / entreprise'],['liste','Réserves (une par ligne)','area'],['etat','État de chaque réserve','area'],['vis','Visa']]],
['jr','Rapport journalier',[['date','Date','date'],['eff','Effectif présent'],['fait','Travaux réalisés','area'],['pb','Problèmes rencontrés','area'],['dem','Prévu demain','area'],['secu','Point sécurité']]],
['cons','Fiche de consignation',[['date','Date et heure','date'],['ouv','Ouvrage consigné'],['sep','Organe de séparation'],['cond','Condamnation (cadenas n°)'],['vat','VAT effectuée (appareil)'],['mise','Mise à la terre et en court-circuit'],['bc','Chargé de consignation'],['ct','Chargé de travaux']]]];
let DOC=null;
function docTxt(t,v){return t[1].toUpperCase()+'\n'+t[2].map(f=>f[1]+' :'+(f[2]==='area'?'\n':' ')+(v[f[0]]||'')).join('\n')}
function docV(){const d=get(K,{}),dr=d.dr||{};let h='<span class="eyebrow">Gagner du temps sur le chantier</span><h1>Documents</h1>';
  if(!DOC){h+='<p class="sub">Des modèles prêts à remplir. Le brouillon reste sur ton téléphone. Copie le texte dans un mail, Teams ou WhatsApp, ou imprime-le en PDF.</p><div class="card" style="padding:4px 16px">'+DOCS.map(t=>'<button class="li" style="width:100%;text-align:left;background:none;border:0" data-a="dopen" data-v="'+t[0]+'"><span></span><div><b>'+t[1]+'</b><small>'+(dr[t[0]]?'Brouillon en cours':t[2].length+' rubriques')+'</small></div><span>›</span></button>').join('')+'</div>';return h}
  const t=DOCS.find(x=>x[0]===DOC),v=dr[DOC]||{};h+='<h2>'+t[1]+'</h2><div class="card stack">'+t[2].map(f=>'<label class="f">'+f[1]+(f[2]==='area'?'<textarea class="inp" rows="4" data-df="'+f[0]+'">'+esc(v[f[0]]||'')+'</textarea>':'<input class="inp" '+(f[2]==='date'?'type="date"':'')+' data-df="'+f[0]+'" value="'+esc(v[f[0]]||(f[2]==='date'?(d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'))(new Date()):''))+'">')+'</label>').join('')+'</div><div class="two" style="margin-top:10px"><button class="btn primary" data-a="dcopy">Copier</button><button class="btn" data-a="dshare">Partager</button></div><div class="two" style="margin-top:8px"><button class="btn ghost" data-a="dprint">Imprimer / PDF</button><button class="btn ghost" data-a="dclear">Effacer</button></div><button class="btn ghost" style="margin-top:8px;width:100%" data-a="dback">Tous les modèles</button>';return h}
function tabbar(){return'<nav class="tabbar" aria-label="Sections">'+[['sim','Simulateur'],['sc','Pannes'],['doc','Documents']].map(o=>'<button class="tb'+(tab===o[0]?' on':'')+'" data-t="'+o[0]+'"'+(tab===o[0]?' aria-current="page"':'')+'>'+o[1]+'</button>').join('')+'</nav>'}
function render(){const h=tab==='doc'?docV():tab==='sc'?scV():simV();$('#app').innerHTML='<div class="wrap">'+h+'</div>'+tabbar();draw()}
function curDoc(){const t=DOCS.find(x=>x[0]===DOC),d=get(K,{});return[t,(d.dr||{})[DOC]||{}]}
document.addEventListener('input',ev=>{const e=ev.target;if(e.dataset.rg){const k=e.dataset.rg;S[k]=parseFloat(e.value);const b=$('#v_'+k);if(b)b.textContent=f1(S[k])+e.dataset.u;return}
  if(e.dataset.df){const d=get(K,{});d.dr=d.dr||{};d.dr[DOC]=d.dr[DOC]||{};d.dr[DOC][e.dataset.df]=e.value;set(K,d)}});
document.addEventListener('click',async ev=>{const tb=ev.target.closest('[data-t]');if(tb){tab=tb.dataset.t;history.replaceState(null,'','#'+tab);if(tab==='sim'&&SC){SC=null;S=fresh()}render();window.scrollTo(0,0);return}
  const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v,s=S;
  if(a==='on'){s.on=!s.on;if(s.on&&s.fan<20)s.fan=30;render();return}
  if(a==='ack'){s.al=s.al.filter(x=>{if(x[0]==='ag')return s.tbc<5;if(x[0]==='sonde')return s.f.sonde;if(x[0]==='filtre')return s.dpf>250;return false});s.ag=s.al.some(x=>x[0]==='ag');s.dis=0;render();return}
  if(a==='mode'){s.mode=v;render();return}
  if(a==='flt'){s.f[v]=!s.f[v];render();return}
  if(a==='scgo'){const i=+v;S=fresh();S.te=SCN[i][1];S.f[SCN[i][0]]=true;SC={i,o:[0,1,2,3].sort(()=>Math.random()-.5),a:null};render();window.scrollTo(0,0);return}
  if(a==='scans'){SC.a=+v;if(SC.o[SC.a]===0){const d=get(K,{});d.sc=d.sc||{};d.sc[SC.i]=1;set(K,d);fx({})}render();return}
  if(a==='scback'){SC=null;S=fresh();render();return}
  if(a==='dopen'){DOC=v;render();window.scrollTo(0,0);return}
  if(a==='dback'){DOC=null;render();return}
  if(a==='dclear'){if(!confirm('Effacer ce brouillon ?'))return;const d=get(K,{});if(d.dr)delete d.dr[DOC];set(K,d);render();return}
  const[t,val]=DOC?curDoc():[null,{}];if(!t)return;const txt=docTxt(t,val);
  if(a==='dcopy'){try{await navigator.clipboard.writeText(txt);b.textContent='Copié'}catch(e){b.textContent='Copie impossible'}setTimeout(()=>{b.textContent='Copier'},1500);return}
  if(a==='dshare'){if(navigator.share){try{await navigator.share({title:t[1],text:txt})}catch(e){}}else{try{await navigator.clipboard.writeText(txt);b.textContent='Copié'}catch(e){}}return}
  if(a==='dprint'){let pv=document.getElementById('printv');if(!pv){pv=document.createElement('div');pv.id='printv';document.body.appendChild(pv);const st=document.createElement('style');st.textContent='#printv{display:none}@media print{body.printing>*:not(#printv){display:none!important}body.printing #printv{display:block;font:13px -apple-system,system-ui,sans-serif;color:#000;background:#fff;padding:0}#printv h1{font-size:20px;border-bottom:2px solid #000;padding-bottom:6px}#printv dt{font-weight:700;margin-top:12px}#printv dd{margin:4px 0 0;white-space:pre-wrap;min-height:18px;border-bottom:1px solid #999}}';document.head.appendChild(st)}pv.innerHTML='<h1>'+esc(t[1])+'</h1><dl>'+t[2].map(f=>'<dt>'+esc(f[1])+'</dt><dd>'+esc(val[f[0]]||'')+'</dd>').join('')+'</dl>';document.body.classList.add('printing');const done=()=>{document.body.classList.remove('printing');window.removeEventListener('afterprint',done)};window.addEventListener('afterprint',done);setTimeout(()=>{try{window.print()}catch(e){}},50);return}});
render();start();
