(function(){
'use strict';
try{var st0=document.createElement('style');st0.textContent='#acc_j .card,#acc_s .card,#acc_p .card,#rvcard .card{padding:16px}';document.head.appendChild(st0)}catch(e){}
if(window.PersoAccueil)return;
var MODS=['medine','english','deutsch','pro','savoir','quiz'],NOM={quiz:'Culture',medine:'Arabe',medineg:'Arabe (règles)',english:'Anglais',deutsch:'Allemand',pro:'CVC',savoir:'Savoir'};
var RN={L:'Séance libre',A:'Force A',B:'Force B',E:'Endurance',I:'Fractionné',M:'Mobilité',P:'Prévention',X:'Pause active',Y:'Marche'};
var ROT={3:['A','E','B'],4:['A','E','B','M'],5:['A','E','B','I','M']};
var EL={},OPT={};
function get(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function obj(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
function set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function p2(n){return(n<10?'0':'')+n}
function ds(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
function today(){return ds(new Date())}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function cfg(){var c=obj(get('perso.acc',{}));c.t=[5,15,30,60].indexOf(+c.t)>=0?+c.t:15;c.mix=obj(c.mix);MODS.concat(['sport']).forEach(function(m){if(c.mix[m]===undefined)c.mix[m]=1});c.spc=+c.spc>=6&&+c.spc<=40?+c.spc:15;return c}
function act(){return obj(get('perso.act',{}))}
function noteAct(min,rev){var a=act(),t=today(),x=obj(a[t]);x.min=(+x.min||0)+min;x.rev=(+x.rev||0)+rev;x.ses=(+x.ses||0)+1;a[t]=x;var ks=Object.keys(a).sort();if(ks.length>400)ks.slice(0,ks.length-400).forEach(function(k){delete a[k]});set('perso.act',a)}
function guideNext(k,n){var s=obj(get(k,{})),g=obj(obj(s.guide).done);for(var i=1;i<=n;i++)if(g[i]===undefined)return{n:i,fait:Object.keys(g).length};return{n:0,fait:Object.keys(g).length}}
var TRK={evd:[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19,21,23,25,27,28,29,30,35,36,37,38,39,24,44,45],pro:[1,2,4,5,6,8,9,12,13,14,15,17,18,20,21,26,29,30,31,32,33,34,40,41,42,22,23,43]};
function enNext(){var s=obj(get('english-pro-v1',{})),g=obj(obj(s.guide).done),L=TRK[s.track];if(!L){var r=guideNext('english-pro-v1',45);r.tot=45;return r}var n=0;for(var i=0;i<L.length;i++)if(g[L[i]]===undefined){n=L[i];break}return{n:n,fait:L.filter(function(u){return g[u]!==undefined}).length,tot:L.length,tr:s.track}}
function lecons(){var o=[],m=guideNext('medine-vocab-v1',23),e=enNext(),dc=obj(obj(get('perso.deutsch.cours',{})).done),pr=obj(obj(get('perso.pro.v1',{})).done),sv=obj(obj(get('perso.savoir.v1',{})).done);
 if(m.n)o.push({m:'medine',t:'Médine · leçon guidée '+m.n,h:'medine.html',fait:m.fait,tot:23});
 if(e.n)o.push({m:'english',t:'English'+(e.tr==='pro'?' Professional':e.tr==='evd'?' Everyday':'')+' · unité '+e.n,h:'english.html',fait:e.fait,tot:e.tot});
 var dn=0;for(var i=0;i<12;i++)if(dc[i]===undefined){dn=i+1;break}if(dn)o.push({m:'deutsch',t:'Deutsch · leçon '+dn,h:'deutsch.html',fait:Object.keys(dc).length,tot:12});
 if(Object.keys(pr).length<40)o.push({m:'pro',t:'Pro CVC · leçon suivante',h:'pro.html',fait:Object.keys(pr).length,tot:40});
 o.push({m:'savoir',t:'Savoir · leçon suivante',h:'savoir.html',fait:Object.keys(sv).length,tot:0});
 return o}
function sport(){var r=obj(get('reprise.v1',{}));if(!r.prof)return null;var t=today(),H=(Array.isArray(r.hist)?r.hist:[]).concat((Array.isArray(r.libre)?r.libre:[]).filter(function(x){return x&&x.d}).map(function(x){return{d:x.d,ty:x.k==='mobil'?'M':'L',min:x.min,lib:x.k}})).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0}),m=new Date();m.setDate(m.getDate()-((m.getDay()+6)%7));var a=ds(m);var wk=H.filter(function(x){return x&&x.d>=a&&'XYP'.indexOf(x.ty)<0}).length,j=+r.prof.j||3,rot=ROT[j]||ROT[3],nx=rot[(+r.ri||0)%rot.length],fait=H.some(function(x){return x&&x.d===t&&'XY'.indexOf(x.ty)<0}),ci=obj(obj(r.ci)[t]);
 var t0=new Date();t0.setDate(t0.getDate()-29);var s0=ds(t0),m30=H.filter(function(x){return x&&x.d>=s0&&'XYP'.indexOf(x.ty)<0}).length;
 return{fait:fait,wk:wk,j:j,prevue:!fait&&wk<j,nx:RN[nx]||nx,der:H.slice(-3).reverse(),ci:ci.score!=null?+ci.score:null,m30:m30}}
function plan(c){var R=window.PersoRevision,min=c.t,budget=min*60,les=null,L=lecons();for(var i=0;i<L.length;i++)if(c.mix[L[i].m]){les=L[i];break}
 if(!R)return Promise.resolve({ids:[],par:{},les:les,sp:c.mix.sport?sport():null,min:min});
 var ok=function(g){var mm=g.split(':')[0];if(mm==='medineg')mm='medine';return!!c.mix[mm]};var ids=R.dus(function(g){return ok(g)});
 return R.contenus(ids.slice(0,300)).then(function(C){var dispo=ids.filter(function(g){return C[g]});var lesSec=les?(dispo.length?Math.max(240,budget*0.4):budget):0;var n=Math.max(0,Math.floor((budget-lesSec)/c.spc));if(dispo.length&&n<5)n=Math.min(5,dispo.length);var pick=[],by={},ord=[];dispo.forEach(function(g){var m=g.split(':')[0];if(!by[m]){by[m]=[];ord.push(m)}by[m].push(g)});var k=0;while(pick.length<n){var any=false;ord.forEach(function(m){if(pick.length<n&&by[m][k]){pick.push(by[m][k]);any=true}});if(!any)break;k++}
  var par={};pick.forEach(function(g){var m=g.split(':')[0];par[m]=(par[m]||0)+1});var sp=c.mix.sport?sport():null;return{ids:pick,par:par,les:les,sp:sp&&sp.prevue?sp:null,min:min,lesMin:Math.round(lesSec/60)}})}
function resume(p){var parts=[];if(p.ids.length)parts.push(p.ids.length+' révision'+(p.ids.length>1?'s':'')+' ('+Object.keys(p.par).map(function(m){return NOM[m]+' '+p.par[m]}).join(', ')+')');if(p.les)parts.push((p.ids.length?'puis ':'')+p.les.t);var s=parts.join(' ');if(!s)s='Rien de prévu : choisis au moins une matière dans « Ajuster ».';return s}
var PL=null,OUV=false;
function semaine(off){var m=new Date();m.setHours(12,0,0,0);m.setDate(m.getDate()-((m.getDay()+6)%7)-7*off);var a=ds(m),e=new Date(m);e.setDate(e.getDate()+6);return{a:a,b:ds(e)}}
function bilanSem(){var R=window.PersoRevision,rv=obj(get('perso.rev',{})),jm=obj(rv.jm),w1=semaine(1),w2=semaine(2),sum=function(w){var n=0;Object.keys(jm).forEach(function(d){if(d>=w.a&&d<=w.b){var x=obj(jm[d]);Object.keys(x).forEach(function(m){n+=+x[m]||0})}});return n};
 var r=obj(get('reprise.v1',{})),H=(Array.isArray(r.hist)?r.hist:[]).concat(Array.isArray(r.libre)?r.libre:[]),sp=function(w){return H.filter(function(x){return x&&x.d>=w.a&&x.d<=w.b&&!(x.ty&&'XYP'.indexOf(x.ty)>=0)}).length},j=r.prof?+r.prof.j||3:0;
 var act=obj(get('perso.act',{})),jours={};Object.keys(jm).forEach(function(d){if(d>=w1.a&&d<=w1.b)jours[d]=1});H.forEach(function(x){if(x&&x.d>=w1.a&&x.d<=w1.b)jours[x.d]=1});Object.keys(act).forEach(function(d){if(d>=w1.a&&d<=w1.b)jours[d]=1});
 var st=R?R.stats():{du:0,retard:0,diff:0},sg=[];
 if(st.retard>30)sg.push('Ton retard de révisions atteint '+st.retard+' notions : choisis 30 minutes deux jours cette semaine.');
 if(j&&sp(w1)<j)sg.push('Il a manqué '+(j-sp(w1))+' séance'+(j-sp(w1)>1?'s':'')+' de sport : ajoute un rappel dans ton calendrier pour les caler.');
 if(st.diff>=10)sg.push(st.diff+' notions difficiles : elles passent en premier dans « Mes '+cfg().t+' minutes ».');
 var nj=Object.keys(jours).length;if(nj<4)sg.push('Tu as été actif '+nj+' jour'+(nj>1?'s':'')+' sur 7 : vise 5 jours, même 5 minutes suffisent.');
 if(!sg.length)sg.push('Semaine régulière : garde le même rythme.');
 return{w:w1.a,rev:sum(w1),rev2:sum(w2),sp:sp(w1),sp2:sp(w2),j:j,jours:nj,sg:sg}}
function bilanHtml(){var c=cfg(),b=bilanSem();if(c.bil===b.w)return'';if(!b.rev&&!b.sp&&!b.jours)return'';var d=function(a,x){var v=a-x;return v?' <span class="note" style="margin:0">('+(v>0?'+':'')+v+')</span>':''};
 return'<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="eyebrow">Bilan de la semaine dernière</span><button class="link" data-acc="bilok" style="background:none;border:0;color:var(--muted);padding:0">Masquer</button></div><p style="margin:6px 0">'+b.rev+' révisions'+d(b.rev,b.rev2)+' · '+b.sp+(b.j?' / '+b.j:'')+' séances de sport'+d(b.sp,b.sp2)+' · '+b.jours+' jour'+(b.jours>1?'s':'')+' actif'+(b.jours>1?'s':'')+'</p><ul style="margin:6px 0 0;padding-left:18px">'+b.sg.map(function(x){return'<li class="note" style="margin:3px 0">'+esc(x)+'</li>'}).join('')+'</ul><p class="note" style="margin:8px 0 0;font-size:12px">Calculé sur ce téléphone à partir de tes données, sans IA.</p></div>'}
function ics(){var c=cfg(),h=/^\d{2}:\d{2}$/.test(c.h||'')?c.h:'07:30',t=new Date();t.setDate(t.getDate()+1);var d=t.getFullYear()+p2(t.getMonth()+1)+p2(t.getDate()),hm=h.replace(':','')+'00',st=new Date(),stamp=st.getUTCFullYear()+p2(st.getUTCMonth()+1)+p2(st.getUTCDate())+'T'+p2(st.getUTCHours())+p2(st.getUTCMinutes())+'00Z',u='https://kalibojji.github.io/Perso/';
 var ev=function(id,rr,dt,hh,sum,desc){return['BEGIN:VEVENT','UID:'+id+'@perso','DTSTAMP:'+stamp,'DTSTART:'+dt+'T'+hh,'DURATION:PT15M','RRULE:'+rr,'SUMMARY:'+sum,'DESCRIPTION:'+desc,'URL:'+u,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+sum,'TRIGGER:PT0M','END:VALARM','END:VEVENT'].join('\r\n')};
 var dim=new Date();dim.setDate(dim.getDate()+((7-dim.getDay())%7||7));var dd=dim.getFullYear()+p2(dim.getMonth()+1)+p2(dim.getDate());
 var txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Perso//FR','CALSCALE:GREGORIAN',ev('perso-mes-minutes','FREQ=DAILY',d,hm,'Perso · Mes '+c.t+' minutes','Ouvre Perso et lance ta session.'),ev('perso-bilan','FREQ=WEEKLY;BYDAY=SU',dd,'200000','Perso · Bilan de la semaine','Regarde ton bilan et prépare la semaine.'),'END:VCALENDAR'].join('\r\n');
 var b=new Blob([txt],{type:'text/calendar'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='perso-rappels.ics';document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
function journee(){var el=EL.j;if(!el)return;var c=cfg(),R=window.PersoRevision,aj=R?R.aujourdhui():{},rv=Object.keys(aj).reduce(function(a,k){return a+aj[k]},0),ac=obj(act()[today()]),sp=sport(),pl=obj(get('perso.plan',{}))[today()]||[];
 var bits=[];bits.push(rv+' révision'+(rv>1?'s':''));if(ac.min)bits.push(ac.min+' min de session');if(sp)bits.push(sp.fait?'séance de sport faite':sp.prevue?'séance prévue : '+sp.nx:'pas de séance prévue');bits.push((Array.isArray(pl)?pl.length:0)+' / 5 objectifs');
 var h='<div class="card" style="margin-top:12px"><span class="eyebrow">Ma journée</span><p class="note" style="margin:4px 0 10px">'+esc(bits.join(' · '))+'</p>'+
 (R&&c.t<30&&R.stats().du>60?'<p class="note" style="margin:0 0 8px">Suggestion : '+R.stats().du+' révisions en attente, prends 30 minutes aujourd\'hui pour résorber le retard.</p>':'')+'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px" role="group" aria-label="Temps disponible">'+[5,15,30,60].map(function(t){return'<button class="btn sm" style="width:auto;min-width:64px;padding:0 12px'+(c.t===t?';background:var(--accent,#0d6b62);color:#fff;border-color:transparent':'')+'" data-acc="t" data-v="'+t+'" aria-pressed="'+(c.t===t)+'">'+t+' min</button>'}).join('')+'</div>'+
 '<button class="btn primary" data-acc="go" style="min-height:64px;font-size:19px;flex-direction:column;gap:2px"><b>Mes '+c.t+' minutes</b><small style="font-weight:500;font-size:13px;opacity:.9" id="acc_res">'+(PL?esc(resume(PL)):'Préparation…')+'</small></button>'+
 (PL&&PL.sp?'<p class="note" style="margin:8px 0 0">Ensuite : ta séance de sport prévue ('+esc(PL.sp.nx)+').</p>':'')+
 '<details style="margin-top:10px"'+(OUV?' open':'')+'><summary class="note" data-acc="ouv">Ajuster la répartition</summary><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'+MODS.concat(['sport']).map(function(m){var on=!!c.mix[m];return'<button class="btn sm" style="width:auto;padding:0 12px'+(on?'':';opacity:.55;text-decoration:line-through')+'" data-acc="mix" data-v="'+m+'" aria-pressed="'+on+'">'+(m==='sport'?'Sport (si prévu)':NOM[m])+'</button>'}).join('')+'</div><p class="note" style="margin:8px 0 0">Les révisions dues passent en premier, les notions difficiles d\'abord. Le temps restant va à la leçon suivante de la première matière cochée (ordre : arabe, anglais, allemand, CVC, savoir). Le sport n\'est proposé que si une séance est prévue.</p><div style="display:flex;gap:8px;align-items:center;margin-top:10px"><label class="note" style="margin:0">Rappel à <input type="time" id="acc_h" value="'+esc(/^\d{2}:\d{2}$/.test(c.h||'')?c.h:'07:30')+'" style="font:inherit;padding:6px;border-radius:8px;border:1px solid var(--line)"></label><button class="btn sm" style="width:auto;padding:0 12px" data-acc="ics">Ajouter au calendrier</button></div><p class="note" style="margin:6px 0 0">Crée un rappel quotidien et un rappel de bilan le dimanche dans l\'app Calendrier : Perso ne peut pas envoyer de notifications lui-même.</p></details></div>'+bilanHtml();
 el.innerHTML=h}
function rafraichir(){var c=cfg();journee();plan(c).then(function(p){PL=p;journee()}).catch(function(){})}
function monSport(){var el=EL.s;if(!el)return;var s=sport();
 if(!s){el.innerHTML='<div class="card" style="margin-top:12px"><span class="eyebrow">Mon sport</span><p class="note" style="margin:6px 0 10px">Configure ton programme dans Reprise (2 minutes) pour voir ici ta séance prévue et ta récupération.</p><a class="btn" href="reprise.html">Ouvrir Reprise</a></div>';return}
 el.innerHTML='<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="eyebrow">Mon sport</span><span class="note" style="margin:0">'+s.wk+' / '+s.j+' cette semaine</span></div><p style="margin:6px 0;font-size:18px;font-weight:800">'+(s.fait?'Séance faite aujourd\'hui ✓':s.prevue?'Séance prévue : '+esc(s.nx):'Objectif de la semaine atteint')+'</p>'+
 (s.ci!=null?'<p class="note" style="margin:0 0 6px">Forme du jour : <b>'+s.ci+' / 100</b>'+(s.ci<45?' · séance allégée conseillée (indication, pas un avis médical)':'')+'</p>':'<p class="note" style="margin:0 0 6px">Récupération : fais le check-in du matin pour adapter ta journée.</p>')+
 (s.der.length?'<div class="note" style="margin:0 0 10px">Dernières séances : '+s.der.map(function(x){return esc((x.d||'').slice(8)+'/'+(x.d||'').slice(5,7)+' '+(RN[x.ty]||x.ty||'')+(x.min?' '+Math.round(x.min)+' min':''))}).join(' · ')+'</div>':'')+
 '<a class="btn" href="reprise.html">'+(s.prevue?'Lancer la séance':'Ouvrir Reprise')+'</a></div>'}
function progression(){var el=EL.p;if(!el)return;var R=window.PersoRevision,st=R?R.stats():{mods:{}},L=lecons(),by={};L.forEach(function(x){by[x.m]=x});
 var sol=function(m){var t=0;[m,m==='medine'?'medineg':''].forEach(function(k){var x=k&&st.mods[k];if(x)t+=(x.niv.solide||0)+(x.niv['maîtrisé']||0)});return t};
 var m=guideNext('medine-vocab-v1',23),e=enNext(),dc=Object.keys(obj(obj(get('perso.deutsch.cours',{})).done)).length,pr=Object.keys(obj(obj(get('perso.pro.v1',{})).done)).length,sp=sport();
 var rows=[['Arabe','#12906f',m.fait,23,'leçons guidées',sol('medine')+' notions solides'],['Anglais','#3b78e0',e.fait,e.tot,'unités'+(e.tr==='pro'?' (Professional)':e.tr==='evd'?' (Everyday)':''),sol('english')+' notions solides'],['Sport','#22a35c',sp?sp.m30:0,sp?Math.round(sp.j*4.3):12,'séances en 30 jours',sp?'':'programme non configuré'],['Allemand','#c8352b',dc,12,'leçons',sol('deutsch')+' notions solides'],['CVC et électricité','#e07a1f',pr,40,'leçons',sol('pro')+' notions solides']];
 el.innerHTML='<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="eyebrow">Ma progression</span><button class="link" data-acc="prog" style="background:none;border:0;color:var(--accent,#0d6b62);font-weight:700;padding:0">Tout voir ›</button></div>'+rows.map(function(r){var p=r[3]?Math.min(100,Math.round(r[2]/r[3]*100)):0;return'<div style="margin-top:10px"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+r[0]+'</b><span class="note" style="margin:0">'+r[2]+' / '+r[3]+' '+r[4]+'</span></div><div style="height:7px;border-radius:7px;background:var(--line,rgba(0,0,0,.08));margin:5px 0 2px"><i style="display:block;height:100%;width:'+p+'%;background:'+r[1]+';border-radius:7px"></i></div>'+(r[5]?'<span class="note" style="margin:0">'+r[5]+'</span>':'')+'</div>'}).join('')+'<p class="note" style="margin:10px 0 0">Une notion est solide quand la mémoire calculée tient plus de 3 semaines.</p></div>'}
function etape2(p,r){var UI=window.PersoRevisionUI;var ov=UI.vue();var c=cfg();if(r&&r.n>=5&&!r.quitte){var spc=r.ms/1000/r.n;c.spc=Math.round(Math.min(40,Math.max(6,c.spc*0.7+spc*0.3)));set('perso.acc',c)}
 var mn=r?Math.max(1,Math.round(r.ms/60000)):0;if(r&&r.n)noteAct(mn,r.n);
 var h='<div style="max-width:560px;margin:0 auto"><span class="eyebrow">Mes '+p.min+' minutes</span>';
 if(r&&r.quitte){h+='<h1 style="margin:4px 0 14px">Session interrompue</h1><div class="card"><p style="margin:0">'+r.n+' révision'+(r.n>1?'s':'')+' faite'+(r.n>1?'s':'')+' en '+mn+' min. Elles sont enregistrées.</p></div><button class="btn primary" style="margin-top:14px" data-acc="fin">Fermer</button></div>';ov.innerHTML=h;return}
 h+='<h1 style="margin:4px 0 14px">'+(r&&r.n?'Révisions faites':'Étape suivante')+'</h1>';
 if(r&&r.n)h+='<div class="card"><p style="margin:0"><b>'+r.n+'</b> révision'+(r.n>1?'s':'')+' en '+mn+' min'+(r.faux?' · '+r.faux+' à retravailler (elles reviennent aujourd\'hui)':'')+'.</p></div>';
 if(p.les)h+='<h2>'+(r&&r.n?'Puis environ '+Math.max(3,p.min-mn)+' min de leçon':'Ta leçon')+'</h2><a class="card" href="'+p.les.h+'" data-acc="les" style="display:block;text-decoration:none;color:inherit"><b style="font-size:18px">'+esc(p.les.t)+'</b><span class="note" style="display:block;margin:4px 0 0">'+(p.les.tot?p.les.fait+' / '+p.les.tot+' faites · ':'')+'Ouvre la leçon et suis-la jusqu\'au bout.</span></a>';
 if(p.sp)h+='<h2>Ensuite</h2><a class="card" href="reprise.html" data-acc="les" style="display:block;text-decoration:none;color:inherit"><b>Séance de sport prévue : '+esc(p.sp.nx)+'</b><span class="note" style="display:block;margin:4px 0 0">'+p.sp.wk+' / '+p.sp.j+' cette semaine</span></a>';
 h+='<button class="btn primary" style="margin-top:14px" data-acc="'+(p.les?'lesgo':'fin')+'">'+(p.les?'Ouvrir la leçon':'Terminer')+'</button>'+(p.les?'<button class="btn" style="margin-top:8px" data-acc="fin">Terminer pour aujourd\'hui</button>':'')+'</div>';
 ov.innerHTML=h;ov.scrollTop=0;EL.cur=p}
function lancer(){var c=cfg(),UI=window.PersoRevisionUI;if(!UI)return;plan(c).then(function(p){PL=p;if(!p.ids.length&&!p.les){journee();return}if(p.ids.length)UI.lancer({ids:p.ids,titre:'Mes '+c.t+' minutes',fin:function(r){etape2(p,r)}});else etape2(p,null)})}
document.addEventListener('click',function(ev){var b=ev.target.closest('[data-acc]');if(!b)return;var a=b.getAttribute('data-acc'),c=cfg();
 if(a==='t'){c.t=+b.getAttribute('data-v');set('perso.acc',c);PL=null;rafraichir();return}
 if(a==='mix'){var m=b.getAttribute('data-v');c.mix[m]=c.mix[m]?0:1;set('perso.acc',c);OUV=true;PL=null;rafraichir();return}
 if(a==='ouv'){OUV=!OUV;return}
 if(a==='go'){ev.preventDefault();lancer();return}
 if(a==='fin'){var UI=window.PersoRevisionUI;if(UI)UI.fermerVue();PL=null;if(OPT.refresh)OPT.refresh();else tout();return}
 if(a==='lesgo'){var p=EL.cur;if(p&&p.les)location.href=p.les.h;return}
 if(a==='prog'){if(OPT.prog)OPT.prog();return}
 if(a==='ics'){var hi=document.getElementById('acc_h');if(hi&&/^\d{2}:\d{2}$/.test(hi.value)){c.h=hi.value;set('perso.acc',c)}ics();return}
 if(a==='bilok'){c.bil=semaine(1).a;set('perso.acc',c);journee();return}
});
function tout(){rafraichir();monSport();progression();var rv=document.getElementById('rvcard');if(rv&&window.PersoRevisionUI)PersoRevisionUI.carte(rv)}
function monter(els,opt){EL={j:els.j,s:els.s,p:els.p,cur:EL.cur};OPT=opt||{};tout()}
window.addEventListener('perso-rev',function(){PL=null;if(EL.j)tout()});
window.PersoAccueil={monter:monter,plan:function(){return plan(cfg())},sport:sport,lecons:lecons};
})();
