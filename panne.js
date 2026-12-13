const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=(k,d)=>{try{const v=localStorage.getItem(k);if(v==null)return d;const x=JSON.parse(v);if(d!==null&&typeof d==='object'){if(x===null||typeof x!=='object'||Array.isArray(d)!==Array.isArray(x))return d}else if(typeof d==='number'&&typeof x!=='number')return d;return x}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fx=o=>{try{window.persoFx&&window.persoFx.confetti(o||{})}catch(e){}};
const SC=[
{t:'La CTA qui s\'arrête toute seule',lv:'Facile',ctx:'CTA 3, mise en service en cours. À chaque démarrage, le ventilateur de soufflage tourne environ 20 secondes puis tout s\'arrête. La supervision affiche « Défaut débit soufflage ».',ck:[
['Tension et protections de l\'armoire','Tout est sous tension, aucune protection déclenchée.',5,0],
['Code défaut du variateur','Aucun défaut au variateur : c\'est l\'automate qui coupe l\'ordre de marche.',5,1],
['Sens de rotation du ventilateur','Correct, vérifié par impulsion la semaine dernière.',10,0],
['Encrassement des filtres','Filtres neufs, perte de charge faible.',10,0],
['Position des registres','Registres d\'air neuf et de soufflage ouverts, fins de course OK.',10,0],
['Pressostat de preuve de débit','Les tubes + et − sont inversés : le pressostat voit une pression négative et ne bascule jamais.',10,1],
['Temporisation de preuve de débit dans l\'automate','Réglée à 20 s, valeur normale.',5,0]],
ca:['Le variateur est mal paramétré','Les tubes du pressostat sont inversés','Les filtres sont colmatés','La temporisation est trop courte'],ok:1,fix:'Remettre les tubes dans le bon sens (+ côté refoulement, − côté aspiration ou atmosphère selon le schéma), vérifier que le pressostat bascule, puis noter la valeur de réglage. Bon chemin : l\'absence de défaut variateur montre que c\'est la commande qui coupe, et le message pointe la preuve de débit.'},
{t:'Une partie des FFU ne répond plus',lv:'Moyen',ctx:'Zone B, 40 FFU sur un même bus Modbus RTU. Ce matin, les FFU 29 à 40 sont en défaut de communication. Les FFU 1 à 28 répondent normalement. Hier soir, une équipe a travaillé dans le faux plafond.',ck:[
['Paramètres de communication de l\'automate','Vitesse et parité inchangées depuis la mise en service.',5,0],
['Adresses des FFU 29 à 40','Adresses correctes, aucun doublon.',20,0],
['Alimentation électrique des FFU 29 à 40','Les FFU sont alimentés et tournent à leur vitesse par défaut.',10,1],
['Résistance entre A et B au bout du bus','Environ 120 Ω au lieu de 60 Ω : une seule terminaison est vue depuis ce point, le bus est coupé quelque part.',10,1],
['Bornier du bus sur le FFU 28','Câble d\'arrivée et de départ bien serrés.',10,0],
['Bornier du bus sur le FFU 29','Le câble d\'arrivée est sorti de la borne A : arraché pendant les travaux.',10,1],
['Remplacer le convertisseur de l\'automate','Aucun changement : les FFU 1 à 28 répondaient déjà.',30,0]],
ca:['Un conflit d\'adresses','Une coupure du bus entre le FFU 28 et le FFU 29','Une panne de l\'automate','Un défaut d\'alimentation des FFU'],ok:1,fix:'Resserrer le câble dans la borne A du FFU 29, vérifier 60 Ω entre A et B, puis relancer la communication. Bon chemin : quand tout ce qui est après un point précis tombe d\'un coup, on cherche une coupure de la guirlande à cet endroit, pas un problème de paramétrage.'},
{t:'La batterie chaude reste froide',lv:'Moyen',ctx:'La température de soufflage de la CTA 5 reste à 12 °C pour une consigne de 19 °C. La vanne PICV de la batterie chaude est commandée à 100 %. Le réseau d\'eau chaude a été mis en route hier.',ck:[
['Température de départ de l\'eau chaude','70 °C au départ de la chaufferie : normal.',10,0],
['Vannes d\'isolement de la batterie','Ouvertes.',5,0],
['Retour de position du servomoteur de la PICV','Le servomoteur est bien à 100 % d\'ouverture.',5,1],
['Purge de la batterie','Un peu d\'air au premier purgeur, puis de l\'eau : rien de bloquant.',10,0],
['Pression différentielle aux bornes de la PICV','8 kPa mesurés, pour 20 kPa minimum nécessaires à cette vanne.',15,1],
['Consigne de la pompe du réseau','Pompe en pression constante réglée trop bas lors de la mise en route.',10,1],
['Remplacer la sonde de soufflage','La sonde mesure juste, comparée à un thermomètre de contrôle.',20,0]],
ca:['Une sonde de soufflage défectueuse','De l\'air dans la batterie','Une pression différentielle insuffisante pour la PICV','Une eau trop froide'],ok:2,fix:'Relever la consigne de la pompe pour garantir la pression différentielle minimale au point le plus défavorisé, puis vérifier le débit. Bon chemin : une PICV ouverte à 100 % qui ne passe pas son débit, c\'est presque toujours la ΔP disponible.'},
{t:'Le variateur de pompe en défaut à chaque arrêt',lv:'Facile',ctx:'Pompe P2, variateur neuf. Elle démarre et tourne normalement. À chaque arrêt demandé par la GTB, le variateur se met en défaut « surtension du bus continu ».',ck:[
['Tension d\'alimentation du variateur','400 V sur les trois phases, stable.',5,0],
['Isolement du moteur','Bon, mesuré câble débranché du variateur.',20,0],
['Rampe de décélération','Réglée à 1 seconde pour une pompe avec beaucoup d\'inertie.',5,1],
['Type d\'arrêt paramétré','Arrêt sur rampe, pas en roue libre.',5,1],
['Câble blindé moteur','Blindage repris à 360° : conforme.',10,0]],
ca:['Un défaut d\'isolement du moteur','Une décélération trop rapide','Une tension réseau trop haute','Un câble moteur non blindé'],ok:1,fix:'Allonger la rampe de décélération (par exemple 10 à 20 s) ou passer en arrêt en roue libre si le procédé le permet. Le moteur freiné trop vite renvoie de l\'énergie au variateur. Bon chemin : le défaut n\'apparaît qu\'à l\'arrêt, donc on regarde ce qui se passe à l\'arrêt.'},
{t:'La salle propre passe en dépression',lv:'Difficile',ctx:'Salle ISO 7, consigne +15 Pa par rapport au couloir. Depuis ce matin, la supervision affiche −5 Pa. Aucune alarme sur la CTA. Le débit de soufflage est normal.',ck:[
['Fermeture des portes et du sas','Portes fermées, ferme-portes en bon état.',5,0],
['Débit de soufflage mesuré','Conforme au débit nominal.',15,0],
['Débit d\'extraction mesuré','30 % au-dessus du nominal.',15,1],
['Position du registre de régulation d\'extraction','Bloqué grand ouvert alors que la régulation demande 40 %.',10,1],
['Alimentation du servomoteur du registre d\'extraction','Pas de 24 V : le fusible du bornier de commande est fondu. Ce servomoteur s\'ouvre en position de repli quand il perd son alimentation.',10,1],
['Étalonnage du capteur de pression différentielle','Le capteur mesure juste.',20,0],
['Bouches de reprise bouchées','Propres.',10,0]],
ca:['Un capteur de pression faux','Une porte restée ouverte','Le registre d\'extraction bloqué ouvert faute d\'alimentation','Un soufflage insuffisant'],ok:2,fix:'Remplacer le fusible, chercher pourquoi il a fondu (court-circuit sur un servomoteur ou un câble), puis vérifier que la cascade de pression revient à +15 Pa. Bon chemin : soufflage normal mais pression basse, donc on regarde l\'extraction, puis ce qui commande l\'extraction.'},
{t:'Le différentiel saute à la mise en chauffe',lv:'Moyen',ctx:'Une batterie électrique en gaine de 24 kW. Le disjoncteur différentiel 300 mA de son départ déclenche à chaque mise en chauffe, surtout le lundi matin. Le reste de la semaine, ça tient la plupart du temps.',ck:[
['Courant consommé à la mise en chauffe','Conforme à la puissance, équilibré sur les trois phases.',10,0],
['Réglage du différentiel','300 mA, type conforme.',5,0],
['Isolement des résistances à froid, le lundi matin','Faible : environ 0,3 MΩ sur un étage.',20,1],
['Isolement des mêmes résistances après une heure de chauffe','Plus de 50 MΩ : l\'humidité s\'est évaporée.',20,1],
['Serrage des connexions','Correct.',10,0],
['Sécurité de surchauffe','Fonctionne, pas en cause.',10,0]],
ca:['Une surcharge du circuit','Un différentiel défectueux','Un défaut d\'isolement d\'une résistance quand elle est humide','Une sécurité de surchauffe en défaut'],ok:2,fix:'Remplacer l\'étage de résistances défectueux (l\'isolant a pris l\'humidité) et vérifier l\'étanchéité de la gaine et l\'absence de condensation à l\'arrêt. Bon chemin : un défaut qui dépend de l\'humidité et disparaît à chaud, c\'est un isolement à mesurer à froid.'},
{t:'Le groupe froid coupe en haute pression',lv:'Moyen',ctx:'Été, 34 °C dehors. Le groupe d\'eau glacée à condensation par air s\'arrête plusieurs fois par jour sur « défaut haute pression ». Il redémarre après réarmement.',ck:[
['Pression haute en fonctionnement','Elle monte jusqu\'au seuil de sécurité en quelques minutes.',10,1],
['Charge en fluide frigorigène','Sous-refroidissement normal : pas de surcharge évidente.',20,0],
['État des batteries du condenseur','Propres, nettoyées au printemps.',10,0],
['Fonctionnement des ventilateurs du condenseur','Deux ventilateurs sur quatre ne tournent pas.',10,1],
['Alimentation et condensateurs des ventilateurs arrêtés','Tension présente, condensateurs de démarrage gonflés et hors service.',15,1],
['Débit d\'eau glacée','Conforme, pas de défaut de débit.',10,0]],
ca:['Une surcharge en fluide','Des batteries de condenseur encrassées','Des ventilateurs de condenseur à l\'arrêt (condensateurs HS)','Un débit d\'eau insuffisant'],ok:2,fix:'Remplacer les condensateurs des ventilateurs, vérifier leur sens de rotation et leur courant. Sans ces ventilateurs, la chaleur n\'est plus évacuée et la haute pression grimpe, surtout par forte chaleur. Bon chemin : haute pression, donc on regarde d\'abord ce qui évacue la chaleur au condenseur.'},
{t:'Le point de rosée remonte en salle sèche',lv:'Difficile',ctx:'Salle sèche de fabrication de cellules, consigne de point de rosée −40 °C. Depuis la nuit, il remonte lentement et atteint −28 °C. Pas d\'alarme sur la CTA principale.',ck:[
['Portes et sas de la salle','Fermés, pressions conformes.',5,0],
['Débit d\'air neuf','Conforme.',10,0],
['Rotation de la roue dessiccante','La roue ne tourne plus.',10,1],
['Moteur de la roue','Il tourne : c\'est la courroie d\'entraînement qui est cassée.',10,1],
['Température de l\'air de régénération','Normale, la batterie de régénération chauffe.',10,0],
['Étalonnage de la sonde de point de rosée','Conforme lors du dernier contrôle.',20,0]],
ca:['Une fuite d\'air au niveau des portes','Une sonde de point de rosée déréglée','La roue dessiccante à l\'arrêt (courroie cassée)','Une batterie de régénération en panne'],ok:2,fix:'Remplacer la courroie, vérifier la vitesse de rotation de la roue, et ajouter un contrôleur de rotation remonté en GTB pour détecter ce défaut tout de suite la prochaine fois. Bon chemin : sans alarme CTA mais l\'air n\'est plus séché, on regarde l\'organe qui sèche l\'air.'},
{t:'Le volet de désenfumage ne s\'ouvre pas',lv:'Moyen',ctx:'Essai de désenfumage avec le bureau de contrôle. À la commande, le volet du niveau 2 reste fermé. Les autres volets s\'ouvrent.',ck:[
['Ordre envoyé par la centrale de sécurité','La centrale envoie bien la commande sur ce volet.',5,0],
['Tension de télécommande au niveau du volet','0 V au lieu de 24 V au bornier du volet.',10,1],
['Alimentation électrique de sécurité (AES) de cette ligne','En défaut : la batterie est hors service.',10,1],
['Mécanisme du volet, réarmé à la main','Il s\'ouvre correctement à la main.',15,0],
['Fusible de la ligne','En bon état.',5,0]],
ca:['Un mécanisme de volet bloqué','Une alimentation de sécurité défaillante','Une erreur de programmation de la centrale','Un fusible fondu'],ok:1,fix:'Remplacer les batteries de l\'alimentation de sécurité, refaire l\'essai complet et le consigner au registre. Bon chemin : la commande part, mais aucune tension n\'arrive au volet : on remonte vers ce qui fournit cette tension.'},
{t:'La sonde affiche −50 °C',lv:'Facile',ctx:'En supervision, la sonde de reprise de la CTA 7 affiche −50 °C depuis ce matin. Hier, elle affichait 21 °C. Des électriciens ont posé des chemins de câbles dans la zone.',ck:[
['Paramétrage du type de sonde dans l\'automate','PT1000, correct et inchangé.',5,0],
['Résistance mesurée au bornier de l\'automate, câble raccordé','8 Ω : presque un court-circuit.',10,1],
['Résistance de la sonde seule, câble débranché','1 078 Ω, soit environ 20 °C : la sonde est bonne.',10,1],
['État du câble dans le faux plafond','Écrasé par une agrafe sur le nouveau chemin de câbles.',15,1],
['Remplacer la sonde','Aucun changement : −50 °C toujours.',20,0]],
ca:['Une sonde morte','Un court-circuit sur le câble','Un mauvais paramétrage','Un câble coupé'],ok:1,fix:'Remplacer le tronçon de câble endommagé. Pour une sonde à résistance, une valeur très basse oriente vers un court-circuit, une valeur maximale vers une coupure. Bon chemin : séparer la sonde du câble avec deux mesures.'}];
const K='perso.panne';
let cur=null;
function hero(t,b,p){return'<div class="hero"><span class="eyebrow">'+t+'</span><b>'+b+'</b>'+(p?'<p>'+p+'</p>':'')+'</div>'}
function render(){const d=get(K,{});let h;
  if(cur==null){h='<span class="eyebrow">Entraînement au diagnostic</span><h1>Simulateur de panne</h1>'+hero('Comme sur le chantier','Choisis tes vérifications, trouve la cause','Chaque vérification coûte du temps. Le meilleur dépanneur trouve juste, avec le moins de vérifications inutiles.')+'<div class="stack" style="margin-top:12px">'+SC.map((s,i)=>'<button class="card" data-a="go" data-v="'+i+'" style="text-align:left;cursor:pointer;width:100%"><div class="row2"><b style="font-size:17px">'+esc(s.t)+'</b><small class="muted">'+esc(s.lv)+'</small></div><small class="muted">'+(d[i]?'Meilleur : '+d[i].tm+' min'+(d[i].ok?' ✓':''):'Pas encore fait')+'</small></button>').join('')+'</div><a class="btn" style="margin-top:12px;text-decoration:none;color:inherit" href="pro.html">Revoir les leçons de dépannage dans Pro</a>'}
  else{const s=SC[cur.i],tm=cur.done.reduce((a,k)=>a+s.ck[k][2],0);
    h='<button class="btn sm" data-a="back" style="margin-bottom:12px">‹ Les pannes</button><span class="eyebrow">'+esc(s.lv)+' · '+tm+' min passées</span><h1>'+esc(s.t)+'</h1><div class="card" style="margin-top:12px"><p style="margin:0;line-height:1.55">'+esc(s.ctx)+'</p></div>';
    if(cur.done.length)h+='<h2>Tes constats</h2><div class="card" style="padding:4px 16px">'+cur.done.map(k=>'<div class="pr"><i>✓</i><div><b>'+esc(s.ck[k][0])+'</b><span>'+esc(s.ck[k][1])+'</span></div></div>').join('')+'</div>';
    if(cur.ans==null){const left=s.ck.map((c,k)=>[c,k]).filter(z=>cur.done.indexOf(z[1])<0);if(left.length)h+='<h2>Que vérifies-tu ?</h2><div class="stack">'+left.map(z=>'<button class="btn" style="justify-content:space-between;text-align:left" data-a="ck" data-v="'+z[1]+'"><span>'+esc(z[0][0])+'</span><small class="muted">'+z[0][2]+' min</small></button>').join('')+'</div>';h+='<h2>Ton diagnostic</h2><div class="stack">'+s.ca.map((c,k)=>'<button class="btn" style="justify-content:flex-start;text-align:left" data-a="ans" data-v="'+k+'">'+esc(c)+'</button>').join('')+'</div>'}
    else{const ok=cur.ans===s.ok,useless=cur.done.filter(k=>!s.ck[k][3]).length;h+=hero(ok?'Bon diagnostic':'Ce n\'était pas ça',ok?tm+' minutes, '+useless+' vérification'+(useless>1?'s':'')+' inutile'+(useless>1?'s':''):'La cause : '+esc(s.ca[s.ok]),esc(s.fix))+'<h2>Les vérifications qui menaient à la cause</h2><div class="card" style="padding:4px 16px">'+s.ck.filter(c=>c[3]).map((c,k)=>'<div class="pr"><i>'+(k+1)+'</i><div><b>'+esc(c[0])+'</b><span>'+esc(c[1])+'</span></div></div>').join('')+'</div><button class="btn primary" style="margin-top:12px" data-a="back">Autre panne</button>'}}
  $('#app').innerHTML='<div class="wrap">'+h+'</div>'}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const a=b.dataset.a,v=b.dataset.v;if(!a)return;
  if(a==='go'){cur={i:+v,done:[],ans:null};render();window.scrollTo(0,0);return}
  if(a==='back'){cur=null;render();window.scrollTo(0,0);return}
  if(a==='ck'){cur.done.push(+v);render();return}
  if(a==='ans'){cur.ans=+v;const s=SC[cur.i],tm=cur.done.reduce((p,k)=>p+s.ck[k][2],0),ok=cur.ans===s.ok,d=get(K,{});if(ok&&(!d[cur.i]||!d[cur.i].ok||tm<d[cur.i].tm))d[cur.i]={tm,ok:true};else if(!d[cur.i])d[cur.i]={tm,ok:false};set(K,d);if(ok)fx({big:true});render();window.scrollTo(0,0);return}
});
render();
