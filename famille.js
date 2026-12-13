const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ds(new Date());
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const K='perso.famille';
const blank=()=>({dt:[],gf:[],qt:{},qh:[],mn:{},doc:{},rp:{},cs:[]});
const L=()=>Object.assign(blank(),get(K,{}));
const S=d=>set(K,d);
const TY={an:'Anniversaire',ma:'Mariage',fe:'Fête',au:'Autre'};
const IDEAS=[
['Couple','Un repas à deux sans téléphone','Même à la maison, une fois bébé couché : table mise, téléphones dans une autre pièce.'],
['Couple','Une balade à deux','30 minutes de marche, juste pour parler. Pose-lui une vraie question sur ce qu\'elle vit en ce moment.'],
['Couple','Un mot écrit','Un petit mot laissé quelque part : une chose précise que tu apprécies chez elle cette semaine.'],
['Couple','Reprendre une tâche à ta charge','Choisis une tâche qu\'elle fait d\'habitude et fais-la toute la semaine, sans le dire.'],
['Couple','Lui offrir du temps libre','Garde bébé deux heures pour qu\'elle fasse ce qu\'elle veut, seule.'],
['Couple','Le point de la semaine','Dix minutes le dimanche : ce qui a été dur, ce qui a été bien, ce qu\'on prévoit.'],
['Couple','Revoir vos souvenirs','Regardez ensemble les photos de votre mariage ou de vos débuts.'],
['Couple','Cuisiner ensemble','Un plat que vous n\'avez jamais fait, à deux.'],
['Couple','Prévoir une sortie','Réserve une sortie dans le mois : restaurant, visite, week-end. L\'attente fait partie du plaisir.'],
['Couple','Demander plutôt que deviner','« Qu\'est-ce qui te ferait du bien cette semaine ? » Puis fais-le.'],
['Famille','Le bain du soir, c\'est toi','Toute la semaine, le bain ou le coucher de bébé est ton moment avec lui.'],
['Famille','Sortie au parc','Une heure dehors tous les trois, sans écran.'],
['Famille','Lire une histoire chaque soir','Même 5 minutes, avec la même voix et le même rituel.'],
['Famille','Une visite à la famille','Appeler ou rendre visite à tes parents ou à ceux de ta femme.'],
['Famille','Une photo de famille','Une vraie photo de vous trois, à imprimer plus tard.'],
['Famille','Petit-déjeuner ensemble','Le week-end, un vrai petit-déjeuner à table tous ensemble.'],
['Famille','Une promenade nature','Forêt, bord de lac, bord de mer : bébé découvre, vous respirez.'],
['Famille','Rendre service à un proche','Aider un voisin, un frère, une sœur. Montrer l\'exemple se transmet.'],
['Famille','Une soirée jeux','Quand bébé grandit : jeux simples, rires, pas d\'écran.'],
['Famille','Écrire un souvenir pour plus tard','Une lettre à ton enfant, à lui donner quand il sera grand.'],
['Soi','Prendre des nouvelles d\'un ami','Un appel à un ami que tu n\'as pas eu depuis longtemps.'],
['Soi','Une sadaqa en famille','Choisir ensemble une cause et donner, même un peu.'],['Couple','Apprendre ensemble','Une leçon d\'arabe ou une sourate apprise à deux, un soir par semaine.'],['Couple','Lui demander son avis','Sur une décision de travail ou d\'organisation : elle voit souvent ce que tu ne vois pas.'],['Couple','Une soirée sans parler du quotidien','Pas d\'organisation, pas de factures : seulement vous deux.'],['Couple','Lui écrire ce que tu admires','Trois qualités précises, sur un papier qu\'elle peut garder.'],['Couple','Préparer son petit-déjeuner','Un matin de week-end, avant qu\'elle se lève.'],['Couple','Planifier un projet à deux','Un voyage, une omra, un aménagement : rêver ensemble à voix haute.'],['Famille','Prier ensemble','Une prière par jour en famille, même courte.'],['Famille','Un dîner sans écran tous les soirs','La télévision éteinte, les téléphones loin de la table.'],['Famille','La bibliothèque','Choisir des livres pour bébé, et un pour vous.'],['Famille','Un appel vidéo aux grands-parents','Bébé change vite : ils adorent le voir.'],['Famille','Cuisiner une recette de famille','Celle de ta mère ou de la sienne, pour la transmettre.'],['Soi','Une heure pour toi, sans culpabilité','Sport, lecture ou balade : on donne mieux quand on a rechargé.']];
const MT=[
['Chauffage et air','Entretien de la chaudière','12','Obligatoire chaque année pour une chaudière gaz, fioul ou bois, par un professionnel. Garde l\'attestation.'],
['Chauffage et air','Purger les radiateurs','12','Avant l\'hiver, pour un chauffage à eau chaude. Vérifie ensuite la pression de la chaudière (souvent 1 à 1,5 bar à froid).'],
['Chauffage et air','Nettoyer les bouches de VMC','6','Dans la cuisine et les pièces d\'eau. Eau savonneuse, sans dérégler les bouches.'],
['Chauffage et air','Changer ou laver les filtres VMC double flux','6','Plus souvent en ville ou près d\'un chantier.'],
['Chauffage et air','Nettoyer les filtres de la clim ou de la PAC','3','Et faire contrôler l\'étanchéité par un professionnel selon la charge en fluide.'],
['Chauffage et air','Ramoner le conduit','12','Obligatoire si tu as une cheminée, un poêle ou une chaudière à conduit, souvent deux fois par an selon ta commune.'],
['Sécurité','Tester les détecteurs de fumée','1','Appuie sur le bouton test. Change la pile ou le détecteur si besoin (durée de vie d\'environ 10 ans).'],
['Sécurité','Tester le disjoncteur différentiel','6','Bouton « T » du tableau électrique : il doit couper. Remets-le ensuite.'],
['Sécurité','Vérifier la trousse de secours','6','Dates de péremption, pansements, désinfectant, thermomètre, sérum physiologique pour bébé.'],
['Sécurité','Vérifier l\'extincteur','12','Aiguille dans le vert, plomb intact.'],
['Eau','Nettoyer la hotte et son filtre','3','Filtre métal au lave-vaisselle, filtre charbon à changer selon la notice.'],
['Eau','Détartrer la robinetterie et la douche','3','Vinaigre blanc sur les mousseurs et la pomme de douche.'],
['Eau','Vérifier les joints de la salle de bains','6','Un joint noirci ou décollé laisse passer l\'eau : à refaire avant le dégât.'],
['Eau','Manœuvrer le robinet d\'arrivée d\'eau','12','Ferme-le et rouvre-le pour qu\'il ne se bloque pas, et sache où il est en cas de fuite.'],
['Eau','Vérifier le groupe de sécurité du chauffe-eau','1','Actionne-le quelques secondes pour éviter l\'entartrage.'],
['Maison','Nettoyer le réfrigérateur et la grille arrière','6','Dépoussiérer la grille arrière réduit la consommation.'],
['Maison','Nettoyer le filtre du lave-linge et du lave-vaisselle','2','Un filtre encrassé donne des mauvaises odeurs et des pannes.'],
['Maison','Faire le tri des papiers','12','Garder ce qui doit l\'être, numériser le reste.'],
['Voiture','Pression des pneus','1','À froid, avec les valeurs de la portière conducteur.'],
['Voiture','Révision et contrôle technique','12','Vérifie aussi les essuie-glaces et les niveaux avant l\'hiver.']];
const DOCS=['Livret de famille','Actes de naissance','Carnet de santé de bébé','Contrat de travail et fiches de paie','Bail ou acte de propriété','Assurance habitation','Assurance auto et carte grise','Mutuelle','Avis d\'imposition','Garanties et factures des appareils','Diplômes et habilitations'];
let tab=(()=>{const h=(location.hash||'').replace('#','');return['dt','gf','qt','rp','mn'].indexOf(h)>=0?h:'dt'})();
function week(){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return ds(d)}
function nextOcc(x){const t=new Date();t.setHours(0,0,0,0);const[m,dd]=x.md.split('-').map(Number);let n=new Date(t.getFullYear(),m-1,dd);if(n<t)n=new Date(t.getFullYear()+1,m-1,dd);return n}
function daysTo(x){const t=new Date();t.setHours(0,0,0,0);return Math.round((nextOcc(x)-t)/864e5)}
function hero(t,b,p,bar){return'<div class="hero"><span class="eyebrow">'+t+'</span><b>'+b+'</b>'+(p?'<p>'+p+'</p>':'')+(bar!=null?'<div class="bar"><i style="width:'+Math.max(0,Math.min(100,bar))+'%"></i></div>':'')+'</div>'}
function dtLine(x){const n=daysTo(x),o=nextOcc(x),yrs=x.y?o.getFullYear()-x.y:null;return'<div class="li"><span class="chip" style="--ks:var(--accent-soft);--k:var(--accent);margin:0;min-width:58px;text-align:center">'+(n===0?'Aujourd\'hui':n===1?'Demain':'J-'+n)+'</span><div><b>'+esc(x.n)+'</b><small>'+TY[x.t]+' · '+o.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+(yrs!=null&&yrs>0?' · '+(x.t==='ma'?yrs+' an'+(yrs>1?'s':'')+' de mariage':x.t==='an'?yrs+' an'+(yrs>1?'s':''):yrs+' ans'):'')+'</small></div><div style="display:flex;gap:6px"><button class="x" data-a="ics" data-v="'+x.id+'" aria-label="Ajouter au calendrier" title="Calendrier">📅</button><button class="x" data-a="ddel" data-v="'+x.id+'" aria-label="Supprimer">×</button></div></div>'}
function dtV(d){
  const L2=d.dt.slice().sort((a,b)=>daysTo(a)-daysTo(b)),nx=L2[0];
  let h='<span class="eyebrow">Ceux qui comptent</span><h1>Famille et maison</h1>';
  h+=nx?hero('Prochaine date',esc(nx.n),(daysTo(nx)===0?'C\'est aujourd\'hui !':'Dans '+daysTo(nx)+' jour'+(daysTo(nx)>1?'s':''))+(d.gf.some(g=>!g.o&&g.p===nx.n)?' · Tu as des idées de cadeau notées.':daysTo(nx)<=21?' · Pense à une idée de cadeau.':'')):hero('Les dates importantes','Ajoute tes dates','Anniversaires, mariage, fêtes : avec un compte à rebours et un rappel dans ton calendrier une semaine avant.');
  const soon=L2.filter(x=>daysTo(x)<=30);
  if(soon.length)h+='<h2>Dans les 30 jours</h2><div class="card" style="padding:4px 16px">'+soon.map(dtLine).join('')+'</div>';
  const rest=L2.filter(x=>daysTo(x)>30);
  if(rest.length)h+='<h2>Plus tard</h2><div class="card" style="padding:4px 16px">'+rest.map(dtLine).join('')+'</div>';
  h+='<h2>Ajouter une date</h2><div class="card stack"><label class="f">Pour qui, ou quoi<input class="inp" id="dn" maxlength="50" placeholder="Ex. Ma femme, notre mariage, mon fils"></label><div class="seg">'+Object.keys(TY).map((k,i)=>'<button class="segb'+(i===0?' on':'')+'" data-a="dty" data-v="'+k+'">'+TY[k]+'</button>').join('')+'</div><label class="f">Date (l\'année sert à compter les années)<input class="inp" id="dd" type="date"></label><button class="btn primary" data-a="dadd">Ajouter</button><p class="note">Le bouton 📅 crée un rappel annuel dans ton calendrier, avec une alerte une semaine avant.</p></div>';
  return h}
function gfV(d){
  const ps=[...new Set(d.dt.map(x=>x.n).concat(d.gf.map(g=>g.p)))].filter(Boolean);
  let h='<span class="eyebrow">Note-les dès que tu y penses</span><h1>Idées de cadeaux</h1><p class="sub">Quand quelqu\'un dit « j\'aimerais bien… », note-le ici tout de suite.</p>';
  const by={};d.gf.forEach(g=>{(by[g.p||'Sans nom']=by[g.p||'Sans nom']||[]).push(g)});
  Object.keys(by).sort().forEach(p=>{const L2=by[p].sort((a,b)=>(a.o?1:0)-(b.o?1:0));h+='<h2>'+esc(p)+'</h2><div class="card" style="padding:4px 16px">'+L2.map(g=>'<div class="li"><button class="ck'+(g.o?' on':'')+'" data-a="gof" data-v="'+g.id+'" aria-pressed="'+!!g.o+'" aria-label="Offert">'+(g.o?'✓':'')+'</button><div><b style="'+(g.o?'text-decoration:line-through;opacity:.6':'')+'">'+esc(g.t)+'</b>'+(g.o?'<small>Offert</small>':'')+'</div><button class="x" data-a="gdel" data-v="'+g.id+'" aria-label="Supprimer">×</button></div>').join('')+'</div>'});
  if(!d.gf.length)h+='<div class="card" style="margin-top:16px"><p class="note">Aucune idée pour l\'instant.</p></div>';
  h+='<h2>Nouvelle idée</h2><div class="card stack"><label class="f">Pour<input class="inp" id="gp" list="gpl" maxlength="40" placeholder="Ex. Ma femme"><datalist id="gpl">'+ps.map(p=>'<option value="'+esc(p)+'">').join('')+'</datalist></label><label class="f">L\'idée<input class="inp" id="gt" maxlength="120" placeholder="Ex. le livre dont elle a parlé, un parfum précis"></label><button class="btn primary" data-a="gadd">Ajouter</button></div>';
  return h}
function qtIdx(d){const w=week();if(d.qt[w]&&d.qt[w].i!=null)return d.qt[w].i;let s=[...w].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,11);const used=new Set(d.qh.slice(-12).map(x=>x.i));let i=s%IDEAS.length,g=0;while(used.has(i)&&g++<IDEAS.length)i=(i+1)%IDEAS.length;return i}
function qtV(d){
  const w=week(),i=qtIdx(d),x=IDEAS[i],dn=!!(d.qt[w]&&d.qt[w].ok),n=d.qh.filter(h=>h.ok).length;
  let h='<span class="eyebrow">Une idée par semaine</span><h1>Temps ensemble</h1>';
  h+=hero('Cette semaine · '+x[0],esc(x[1]),esc(x[2]));
  h+='<div class="two" style="margin-top:12px"><button class="btn'+(dn?'':' primary')+'" data-a="qok">'+(dn?'✓ Fait':'C\'est fait')+'</button><button class="btn" data-a="qsw">Une autre idée</button></div>';
  h+='<div class="kpi"><div><b>'+n+'</b><span>moments faits</span></div><div><b>'+d.qh.filter(h=>h.ok&&IDEAS[h.i]&&IDEAS[h.i][0]==='Couple').length+'</b><span>à deux</span></div><div><b>'+d.qh.filter(h=>h.ok&&IDEAS[h.i]&&IDEAS[h.i][0]==='Famille').length+'</b><span>en famille</span></div></div>';
  const past=d.qh.filter(h=>h.ok).slice(-8).reverse();
  if(past.length)h+='<h2>Derniers moments</h2><div class="card" style="padding:4px 16px">'+past.map(p=>'<div class="jr"><div><b>'+esc((IDEAS[p.i]||['',''])[1])+'</b><br><small>Semaine du '+esc(new Date(p.w+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'}))+'</small></div><span></span></div>').join('')+'</div>';
  h+='<h2>Sorties en famille autour de Lyon</h2><div class="card" style="padding:4px 16px">'+[['Parc de la Tête d\'Or','Le jardin zoologique gratuit, les grandes serres, le lac et les aires de jeux.'],['Musée des Confluences','Sciences et sociétés, des salles qui plaisent aux petits comme aux grands.'],['Aquarium de Lyon','À La Mulatière : poissons, requins et bassins tactiles.'],['Grand Parc Miribel Jonage','Plans d\'eau, plages, balades à vélo ou en poussette.'],['Parc de la Feyssine','À Villeurbanne, au bord du Rhône : grands espaces verts et calmes.'],['Domaine de Lacroix-Laval','À Marcy-l\'Étoile : parc boisé, aires de jeux, château.'],['Les berges du Rhône','Une promenade plate et longue, idéale en poussette.'],['La colline de Fourvière','Le jardin du Rosaire et la vue sur toute la ville.']].map((p,i)=>'<div class="pr"><i>'+(i+1)+'</i><div><b>'+p[0]+'</b><span>'+p[1]+'</span></div></div>').join('')+'</div><p class="note" style="margin-top:6px">Vérifie les horaires et les tarifs avant de partir.</p>';
  h+='<h2>Toutes les idées</h2><div class="card" style="padding:4px 16px">'+IDEAS.map((x,k)=>'<div class="pr"><i>'+(k+1)+'</i><div><b>'+esc(x[1])+'</b><span>'+esc(x[0])+' · '+esc(x[2])+'</span></div></div>').join('')+'</div>';
  return h}
function mnDue(d,x,i){const last=d.mn[i];if(!last)return -1;const n=new Date(last+'T12:00:00');n.setMonth(n.getMonth()+ +x[2]);return Math.round((n-new Date())/864e5)}
function mnV(d){
  const st=MT.map((x,i)=>({x,i,n:mnDue(d,x,i)}));
  const late=st.filter(s=>s.n<0&&d.mn[s.i]),never=st.filter(s=>!d.mn[s.i]),ok=st.filter(s=>s.n>=0);
  let h='<span class="eyebrow">Entretien de la maison</span><h1>Maison</h1>';
  h+=hero('État de la maison',ok.length+' / '+MT.length+' à jour',late.length?late.length+' tâche'+(late.length>1?'s':'')+' en retard.':'Coche une tâche quand tu la fais : l\'appli calcule la prochaine échéance.',ok.length/MT.length*100);
  const row=s=>'<div class="li" style="align-items:start"><button class="ck'+(s.n>=0?' on':'')+'" data-a="mdo" data-v="'+s.i+'" aria-label="Fait aujourd\'hui">'+(s.n>=0?'✓':'')+'</button><div><b>'+esc(s.x[1])+'</b><small>'+esc(s.x[3])+'</small><br><small><b>'+(!d.mn[s.i]?'Jamais noté':s.n<0?'En retard de '+(-s.n)+' jour'+(-s.n>1?'s':''):'Prochaine fois dans '+s.n+' jour'+(s.n>1?'s':''))+'</b> · tous les '+(s.x[2]==='12'?'ans':s.x[2]+' mois')+'</small></div><span></span></div>';
  if(late.length)h+='<h2>En retard</h2><div class="card" style="padding:4px 16px">'+late.map(row).join('')+'</div>';
  const groups=[...new Set(MT.map(x=>x[0]))];
  groups.forEach(g=>{const L2=st.filter(s=>s.x[0]===g&&!(s.n<0&&d.mn[s.i]));if(L2.length)h+='<h2>'+esc(g)+'</h2><div class="card" style="padding:4px 16px">'+L2.map(row).join('')+'</div>'});
  h+='<h2>Où sont mes documents importants ?</h2><div class="card stack"><p class="note">Note seulement l\'endroit (classeur bleu, dossier « Maison » du drive…), jamais de numéros.</p>'+DOCS.map((x,i)=>'<label class="f">'+esc(x)+'<input class="inp" data-doc="'+i+'" value="'+esc(d.doc[i]||'')+'" maxlength="80" placeholder="Où est-il rangé ?"></label>').join('')+'<button class="btn sm" data-a="dsave">Enregistrer</button></div>';
  return h}
const MEALS=['Couscous au poulet','Tajine de poulet aux olives','Chorba','Lentilles aux carottes','Pois chiches en sauce','Riz au poulet et légumes','Poisson au four et pommes de terre','Pâtes à la viande hachée','Omelette aux légumes','Soupe de légumes','Salade composée au thon','Boulettes de viande sauce tomate','Gratin de légumes','Curry de poulet au riz','Hamburgers maison halal','Pizza maison','Purée et steak haché','Galettes et fromage'];
const JR=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
function rpV(d){const w=week(),R=d.rp[w]||{};
  let h='<span class="eyebrow">Décider une fois, ne plus y penser</span><h1>Repas de la semaine</h1><p class="sub">Décidez ensemble le dimanche : moins de stress, moins de gaspillage, moins de repas pris dehors.</p>';
  h+='<datalist id="ml">'+MEALS.map(m=>'<option value="'+esc(m)+'">').join('')+'</datalist><div class="stack" style="margin-top:14px">'+JR.map((j,i)=>{const x=R[i]||{};return'<div class="card"><b>'+j+'</b><div class="two" style="margin-top:8px"><label class="f">Midi<input class="inp" list="ml" data-rp="'+i+'" data-k="m" value="'+esc(x.m||'')+'"></label><label class="f">Soir<input class="inp" list="ml" data-rp="'+i+'" data-k="s" value="'+esc(x.s||'')+'"></label></div></div>'}).join('')+'</div><div class="two" style="margin-top:10px"><button class="btn" data-a="rpauto">Proposer des idées</button><button class="btn" data-a="rpclear">Vider la semaine</button></div>';
  const left=d.cs.filter(c=>!c.ok).length;
  h+='<h2>Liste de courses · '+left+' article'+(left>1?'s':'')+'</h2><div class="card" style="padding:4px 16px">'+(d.cs.length?d.cs.map((c,i)=>'<div class="li"><button class="ck'+(c.ok?' on':'')+'" data-a="csck" data-v="'+i+'" aria-label="Pris">'+(c.ok?'✓':'')+'</button><b style="font-weight:600;'+(c.ok?'text-decoration:line-through;opacity:.55':'')+'">'+esc(c.t)+'</b><button class="x" data-a="csdel" data-v="'+i+'" aria-label="Retirer">×</button></div>').join(''):'<p class="note" style="padding:12px 0">Liste vide.</p>')+'</div><div class="card stack" style="margin-top:10px"><label class="f">Ajouter (sépare par des virgules)<input class="inp" id="csn" placeholder="Ex. poulet, riz, oignons, lait"></label><div class="two"><button class="btn sm" data-a="csadd">Ajouter</button><button class="btn sm" data-a="csclean">Retirer ce qui est pris</button></div></div>';
  return h}
function tabbar(){return'<nav class="tabbar" aria-label="Sections">'+[['dt','Dates'],['gf','Cadeaux'],['qt','Ensemble'],['rp','Repas'],['mn','Maison']].map(o=>'<button class="tb'+(tab===o[0]?' on':'')+'" data-t="'+o[0]+'"'+(tab===o[0]?' aria-current="page"':'')+'>'+o[1]+'</button>').join('')+'</nav>'}
let ty='an';
function render(){const d=L();const h=tab==='rp'?rpV(d):tab==='gf'?gfV(d):tab==='qt'?qtV(d):tab==='mn'?mnV(d):dtV(d);$('#app').innerHTML='<div class="wrap">'+h+'</div>'+tabbar();if(tab==='dt')document.querySelectorAll('[data-a="dty"]').forEach(b=>b.classList.toggle('on',b.dataset.v===ty))}
function toast(t){let e=document.getElementById('tst');if(!e){e=document.createElement('div');e.id='tst';e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(86px + env(safe-area-inset-bottom));background:var(--fg);color:var(--bg);padding:10px 16px;border-radius:999px;font-weight:700;font-size:14px;z-index:50;transition:opacity .3s';document.body.appendChild(e)}e.textContent=t;e.style.opacity=1;clearTimeout(e._t);e._t=setTimeout(()=>e.style.opacity=0,1800)}
function ics(x){const o=nextOcc(x),y=o.getFullYear(),dt=y+pad(o.getMonth()+1)+pad(o.getDate()),n=new Date(o);n.setDate(n.getDate()+1);const de=n.getFullYear()+pad(n.getMonth()+1)+pad(n.getDate()),st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');const sum=(TY[x.t]+' : '+x.n).replace(/[,;\\]/g,' ');
  const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Perso//FR','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:'+x.id+'@perso','DTSTAMP:'+st,'DTSTART;VALUE=DATE:'+dt,'DTEND;VALUE=DATE:'+de,'RRULE:FREQ=YEARLY','SUMMARY:'+sum,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+sum+' dans une semaine','TRIGGER:-P7D','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+sum,'TRIGGER:PT9H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(t);a.download=(x.n.replace(/[^\wÀ-ÿ -]/g,'')||'date')+'.ics';document.body.appendChild(a);a.click();a.remove();toast('Valide l\'ajout au calendrier')}
document.addEventListener('change',ev=>{const e=ev.target;if(e.dataset.rp!=null){const d=L(),w=week();d.rp[w]=d.rp[w]||{};const x=d.rp[w][e.dataset.rp]=d.rp[w][e.dataset.rp]||{};x[e.dataset.k]=e.value.trim().slice(0,60);S(d)}});
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=L(),a=b.dataset.a,v=b.dataset.v;
  if(b.dataset.t){tab=b.dataset.t;try{history.replaceState(null,'','#'+tab)}catch(e){}render();window.scrollTo(0,0);return}
  if(!a)return;
  if(a==='rpauto'){const w=week();d.rp[w]=d.rp[w]||{};const pool=MEALS.slice().sort(()=>Math.random()-.5);let k=0;for(let i=0;i<7;i++){const x=d.rp[w][i]=d.rp[w][i]||{};if(!x.m)x.m=pool[k++%pool.length];if(!x.s)x.s=pool[k++%pool.length]}Object.keys(d.rp).sort().slice(0,-8).forEach(z=>delete d.rp[z]);S(d);render();return}
  if(a==='rpclear'){if(!confirm('Vider les repas de la semaine ?'))return;delete d.rp[week()];S(d);render();return}
  if(a==='csadd'){$('#csn').value.split(',').map(x=>x.trim()).filter(Boolean).forEach(t=>d.cs.push({t:t.slice(0,60),ok:false}));S(d);render();return}
  if(a==='csck'){d.cs[+v].ok=!d.cs[+v].ok;S(d);render();return}
  if(a==='csdel'){d.cs.splice(+v,1);S(d);render();return}
  if(a==='csclean'){d.cs=d.cs.filter(c=>!c.ok);S(d);render();return}
  if(a==='dty'){ty=v;document.querySelectorAll('[data-a="dty"]').forEach(x=>x.classList.toggle('on',x.dataset.v===ty));return}
  if(a==='dadd'){const n=$('#dn').value.trim(),dd=$('#dd').value;if(!n){$('#dn').focus();return}if(!dd){$('#dd').focus();return}const[yy,mm,jj]=dd.split('-');const y=+yy;d.dt.push({id:uid(),n:n.slice(0,50),t:ty,md:mm+'-'+jj,y:y>=1900&&y<=new Date().getFullYear()?y:null});S(d);render();toast('Date ajoutée');return}
  if(a==='ddel'){if(!confirm('Supprimer cette date ?'))return;d.dt=d.dt.filter(x=>x.id!==v);S(d);render();return}
  if(a==='ics'){const x=d.dt.find(z=>z.id===v);if(x)ics(x);return}
  if(a==='gadd'){const t=$('#gt').value.trim();if(!t){$('#gt').focus();return}d.gf.push({id:uid(),p:$('#gp').value.trim().slice(0,40),t:t.slice(0,120),o:false});S(d);render();toast('Idée notée');return}
  if(a==='gof'){const g=d.gf.find(x=>x.id===v);if(g){g.o=!g.o;S(d);render();if(g.o)fx({})}return}
  if(a==='gdel'){d.gf=d.gf.filter(x=>x.id!==v);S(d);render();return}
  if(a==='qok'){const w=week(),i=qtIdx(d);d.qt[w]={i:i,ok:!(d.qt[w]&&d.qt[w].ok)};d.qh=d.qh.filter(h=>h.w!==w);if(d.qt[w].ok){d.qh.push({w:w,i:i,ok:1});fx({})}d.qh=d.qh.slice(-200);Object.keys(d.qt).sort().slice(0,-60).forEach(k=>delete d.qt[k]);S(d);render();return}
  if(a==='qsw'){const w=week();let i=(qtIdx(d)+1+Math.floor(Math.random()*(IDEAS.length-1)))%IDEAS.length;d.qt[w]={i:i,ok:false};d.qh=d.qh.filter(h=>h.w!==w);S(d);render();return}
  if(a==='mdo'){const i=+v,t=today();d.mp=d.mp||{};if(d.mn[i]===t){if(d.mp[i])d.mn[i]=d.mp[i];else delete d.mn[i];delete d.mp[i]}else{if(d.mn[i])d.mp[i]=d.mn[i];d.mn[i]=t;fx({})}S(d);render();return}
  if(a==='dsave'){document.querySelectorAll('[data-doc]').forEach(e=>{const x=e.value.trim().slice(0,80);if(x)d.doc[e.dataset.doc]=x;else delete d.doc[e.dataset.doc]});S(d);toast('Enregistré');return}
});
render();
