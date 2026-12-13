const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ds(new Date());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const K='perso.projets';
const TPL=[
['omra','Omra','Le petit pèlerinage, possible toute l\'année',['Choisir la période (éviter le Ramadan si tu veux moins de monde)','Vérifier la validité des passeports (au moins 6 mois)','Choisir une agence agréée ou organiser seul avec le visa électronique','Réserver vols et hôtel, près du Haram si possible','Faire les vaccins recommandés (vérifier les exigences du moment)','Apprendre les étapes : ihram, tawaf, sa\'y, taqsir','Apprendre les invocations essentielles','Préparer les vêtements d\'ihram et une petite pharmacie','Prévoir la visite de Médine','Régler les affaires en cours avant de partir']],
['hajj','Hajj','Le pilier, à préparer longtemps à l\'avance',['Se renseigner sur l\'inscription (quotas, agences agréées en France)','Mettre de côté régulièrement pour le coût','Apprendre les rites jour par jour (du 8 au 13 Dhou al-hijja)','Préparer le corps : marche quotidienne, plusieurs kilomètres','Faire une omra avant si possible, pour l\'expérience','Rembourser ses dettes et régler ses affaires','Demander pardon aux proches','Préparer la famille à l\'absence']],
['dresde','Partir travailler à Dresde','Une mission à l\'étranger, avec la famille ou seul',['Clarifier le contrat : durée, détachement ou expatriation, prise en charge du logement et des trajets','Vérifier la protection sociale et la mutuelle à l\'étranger (carte européenne d\'assurance maladie)','Décider : partir en famille ou en allers-retours','Chercher un logement (Warmmiete ou Kaltmiete, caution)','Faire la déclaration de domicile (Anmeldung) dans les 14 jours','Ouvrir un compte bancaire si nécessaire','Trouver une mosquée et une boucherie halal','Repérer médecin, pédiatre et pharmacie','Apprendre les bases d\'allemand (appli Allemand de survie)','Prévoir les impôts : se renseigner sur la convention fiscale France-Allemagne']],
['logement','Acheter un logement','Les étapes, sans se perdre',['Définir les besoins : nombre de pièces, quartier, écoles, trajet','Fixer une limite réaliste et la vérifier auprès d\'un conseiller','Se renseigner sur les modes de financement compatibles avec tes convictions','Visiter plusieurs biens, avec une grille de critères','Faire vérifier l\'état : diagnostics, toiture, chauffage, électricité','Faire une offre écrite','Signer le compromis (délai de rétractation de 10 jours)','Préparer le déménagement','Signer l\'acte chez le notaire']],
['voyage','Un voyage en famille','Préparer sans stress avec un bébé',['Choisir la destination et les dates','Vérifier papiers d\'identité de toute la famille (bébé compris)','Réserver transport et logement','Préparer la pharmacie de bébé et les papiers de santé','Prévoir le rythme de bébé : siestes, repas, poussette ou porte-bébé','Lister les activités adaptées','Préparer la maison avant le départ']],
['anniv','Préparer un anniversaire important','Pour marquer le coup, sans stress de dernière minute',['Fixer la date et le budget','Choisir la formule : dîner, sortie, week-end, surprise à la maison','Noter ses envies du moment, entendues au fil des conversations','Réserver tôt (restaurant, hôtel, garde de bébé)','Prévoir un cadeau personnel et un mot écrit','Prévenir la famille ou les amies si c\'est une surprise','La veille : tout vérifier, préparer la tenue et les détails']],
['formation','Lancer mon offre de formation','Transformer ton expertise CVC et automatisme en revenu',['Choisir un public précis (metteurs au point, électriciens, techniciens de maintenance)','Choisir un sujet que tu maîtrises (essais point à point, Modbus, consignation, régulation d\'une CTA)','Vérifier ce que ton contrat de travail autorise','Écrire le programme : objectifs, durée, contenu, exercices','Préparer les supports (diaporama, cas pratiques, quiz)','Fixer un prix et un format (une journée, en ligne, en entreprise)','Faire une première session test avec 2 ou 3 personnes','Recueillir les avis et améliorer','Créer le statut (micro-entreprise) si tu factures']],
['permis','Un objectif personnel','Un modèle vide à remplir',['Définir le résultat précis et la date','Lister les étapes','Bloquer un créneau par semaine dans l\'agenda','Faire le point chaque dimanche']]];
const L=()=>Object.assign({p:[]},get(K,{}));
const S=d=>set(K,d);
let open=null;
function hero(t,b,p,bar){return'<div class="hero"><span class="eyebrow">'+t+'</span><b>'+b+'</b>'+(p?'<p>'+p+'</p>':'')+(bar!=null?'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,bar))+'%"></i></div>':'')+'</div>'}
function pct(p){return p.st.length?p.st.filter(x=>x.ok).length/p.st.length*100:0}
function render(){const d=L();let h;
  const p=open&&d.p.find(x=>x.id===open);
  if(p){const n=p.st.filter(x=>x.ok).length,nx=p.st.find(x=>!x.ok);
    h='<button class="btn sm" data-a="back" style="margin-bottom:12px">‹ Mes projets</button><span class="eyebrow">'+(p.dt?'Objectif : '+esc(new Date(p.dt+'T12:00:00').toLocaleDateString('fr-FR',{month:'long',year:'numeric'})):'Projet')+'</span><h1>'+esc(p.t)+'</h1>';
    h+=hero(n+' / '+p.st.length+' étapes',nx?'Prochaine étape : '+esc(nx.t):'Projet terminé !',p.why?esc(p.why):'',pct(p));
    h+='<h2>Les étapes</h2><div class="card" style="padding:4px 16px">'+p.st.map((s,i)=>'<div class="li"><button class="ck'+(s.ok?' on':'')+'" data-a="ck" data-v="'+i+'" aria-pressed="'+!!s.ok+'" aria-label="Fait">'+(s.ok?'✓':'')+'</button><b style="font-weight:600;'+(s.ok?'text-decoration:line-through;opacity:.6':'')+'">'+esc(s.t)+'</b><button class="x" data-a="sdel" data-v="'+i+'" aria-label="Retirer">×</button></div>').join('')+'</div>';
    h+='<div class="card stack" style="margin-top:12px"><label class="f">Ajouter une étape<input class="inp" id="ns" maxlength="140"></label><button class="btn sm" data-a="sadd">Ajouter</button></div>';
    h+='<h2>Réglages du projet</h2><div class="card stack"><label class="f">Pourquoi ce projet compte<input class="inp" id="pw" value="'+esc(p.why||'')+'" maxlength="160"></label><label class="f">Date visée<input class="inp" id="pd" type="date" value="'+esc(p.dt||'')+'"></label><label class="f">Notes<textarea class="inp" id="pn">'+esc(p.n||'')+'</textarea></label><button class="btn sm" data-a="psave">Enregistrer</button><button class="btn sm" data-a="pdel">Supprimer le projet</button></div>'}
  else{const act=d.p.filter(x=>pct(x)<100),dn=d.p.filter(x=>pct(x)>=100&&x.st.length);
    h='<span class="eyebrow">Ce que tu veux réaliser</span><h1>Projets de vie</h1>';
    h+=hero('En cours',act.length+' projet'+(act.length>1?'s':''),'Un grand projet devient simple quand on voit toujours la prochaine étape.');
    if(act.length)h+='<h2>Mes projets</h2><div class="stack">'+act.map(x=>{const nx=x.st.find(s=>!s.ok);return'<button class="card" data-a="op" data-v="'+x.id+'" style="text-align:left;cursor:pointer;width:100%"><div class="row2"><b style="font-size:17px">'+esc(x.t)+'</b><small class="muted">'+Math.round(pct(x))+' %</small></div>'+(nx?'<small class="muted">Prochaine étape : '+esc(nx.t)+'</small>':'')+'<div class="bar" style="background:var(--line)"><i style="background:var(--accent);width:'+pct(x)+'%"></i></div></button>'}).join('')+'</div>';
    h+='<h2>Démarrer un projet</h2><div class="stack">'+TPL.map(t=>'<div class="card"><b>'+esc(t[1])+'</b><p class="note" style="margin-top:2px">'+esc(t[2])+' · '+t[3].length+' étapes proposées</p><button class="btn sm" style="margin-top:8px" data-a="tpl" data-v="'+t[0]+'">Créer ce projet</button></div>').join('')+'</div>';
    h+='<div class="card stack" style="margin-top:12px"><label class="f">Ou un projet libre<input class="inp" id="nt" maxlength="60" placeholder="Ex. Passer le permis moto"></label><button class="btn sm" data-a="new">Créer</button></div>';
    if(dn.length)h+='<h2>Réalisés</h2><div class="card" style="padding:4px 16px">'+dn.map(x=>'<div class="li"><span class="chip" style="--ks:var(--accent-soft);--k:var(--accent);margin:0">✓</span><b>'+esc(x.t)+'</b><button class="btn sm" data-a="op" data-v="'+x.id+'">Voir</button></div>').join('')+'</div>';
    h+='<p class="note" style="margin-top:14px">Les étapes proposées sont des points de départ : vérifie toujours les règles officielles du moment (visas, administration, fiscalité).</p>'}
  $('#app').innerHTML='<div class="wrap">'+h+'</div>'}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a,v=b.dataset.v;if(!a)return;const d=L(),p=open&&d.p.find(x=>x.id===open);
  if(a==='back'){open=null;render();window.scrollTo(0,0);return}
  if(a==='op'){open=v;render();window.scrollTo(0,0);return}
  if(a==='tpl'){const t=TPL.find(x=>x[0]===v);const np={id:uid(),t:t[1],why:'',dt:'',n:'',st:t[3].map(s=>({t:s,ok:false})),c:today()};d.p.unshift(np);S(d);open=np.id;render();window.scrollTo(0,0);return}
  if(a==='new'){const t=$('#nt').value.trim();if(!t){$('#nt').focus();return}const np={id:uid(),t:t.slice(0,60),why:'',dt:'',n:'',st:[],c:today()};d.p.unshift(np);S(d);open=np.id;render();return}
  if(!p)return;
  if(a==='ck'){p.st[+v].ok=!p.st[+v].ok;S(d);render();if(p.st.every(x=>x.ok))fx({big:true});else if(p.st[+v].ok)fx({});return}
  if(a==='sdel'){p.st.splice(+v,1);S(d);render();return}
  if(a==='sadd'){const t=$('#ns').value.trim();if(!t)return;p.st.push({t:t.slice(0,140),ok:false});S(d);render();return}
  if(a==='psave'){p.why=$('#pw').value.trim().slice(0,160);p.dt=$('#pd').value;p.n=$('#pn').value.slice(0,3000);S(d);render();return}
  if(a==='pdel'){if(!confirm('Supprimer ce projet ?'))return;d.p=d.p.filter(x=>x.id!==p.id);S(d);open=null;render();return}
});
render();
