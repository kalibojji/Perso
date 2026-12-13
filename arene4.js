const PCE={K:'♚\uFE0E',Q:'♛\uFE0E',R:'♜\uFE0E',B:'♝\uFE0E',N:'♞\uFE0E',P:'♟\uFE0E'};
let EC=null;
const ecS=()=>{try{return JSON.parse(localStorage.getItem('perso.echecs')||'{}')}catch(e){return{}}};
function ecNew(i){const z=PZ[i];EC={i,P:CH.fen(z[0]),n:z[1],t:z[2],mv:0,sel:null,msg:'',st:'play',last:null}}
function ecNext(){const s=ecS(),fr=PZ.map((_,i)=>i).filter(i=>!s[i]);ecNew(fr.length?fr[0]:Math.floor(Math.random()*PZ.length))}
function ecV(){if(!EC)ecNext();const e=EC,s=ecS(),done=Object.keys(s).length,L=e.sel!=null?CH.legal(e.P).filter(m=>m[0]===e.sel).map(m=>m[1]):[];
  let h=back()+'<span class="eyebrow">Stratégie</span><h1>Problèmes d\'échecs</h1><p class="sub">'+(done)+' / '+PZ.length+' résolus · Les blancs jouent et font mat en '+e.n+' coup'+(e.n>1?'s':'')+'.</p>';
  h+='<div class="card" style="padding:10px"><b>'+esc(e.t)+'</b>'+(s[e.i]?' <small class="muted">· déjà résolu</small>':'')+'</div>';
  h+='<div style="display:grid;grid-template-columns:repeat(8,1fr);max-width:380px;margin:12px auto 0;border:2px solid var(--fg);border-radius:6px;overflow:hidden">'+e.P.b.map((p,i)=>{const r=i>>3,c=i&7,dk=(r+c)%2===1,sel=e.sel===i,tg=L.indexOf(i)>=0,lt=e.last&&(e.last[0]===i||e.last[1]===i);const bg=sel?'#f6d36b':lt?(dk?'#c9b458':'#e8d98a'):dk?'#b58863':'#f0d9b5';const w=p&&p===p.toUpperCase();return'<button data-a="ecc" data-v="'+i+'" aria-label="'+CH.sqn(i)+(p?' '+p:'')+'" style="aspect-ratio:1;border:0;padding:0;background:'+bg+';position:relative;font-size:clamp(22px,8vw,36px);line-height:1;color:'+(w?'#fff':'#111')+';text-shadow:'+(w?'0 0 2px #000,0 0 1px #000':'none')+'">'+(p?PCE[p.toUpperCase()]:'')+(tg?'<i style="position:absolute;inset:36%;border-radius:50%;background:rgb(0 0 0/28%)"></i>':'')+(c===0?'<small style="position:absolute;left:2px;top:1px;font-size:9px;color:'+(dk?'#f0d9b5':'#b58863')+';text-shadow:none">'+(8-r)+'</small>':'')+(r===7?'<small style="position:absolute;right:2px;bottom:1px;font-size:9px;color:'+(dk?'#f0d9b5':'#b58863')+';text-shadow:none">'+'abcdefgh'[c]+'</small>':'')+'</button>'}).join('')+'</div>';
  if(e.msg)h+='<div class="alert" style="margin-top:10px">'+esc(e.msg)+'</div>';
  h+='<div class="two" style="margin-top:10px">'+(e.st==='play'?'<button class="btn ghost" data-a="echint">Indice</button>':'<button class="btn ghost" data-a="ecretry">Recommencer</button>')+'<button class="btn'+(e.st==='win'?' primary':'')+'" data-a="ecnext">Problème suivant</button></div>';
  h+='<div class="alert">Méthode des joueurs : regarde d\'abord tous les <b>échecs</b> possibles, puis toutes les <b>prises</b>, puis les <b>menaces</b>. Pour chaque échec, compte les cases de fuite du roi adverse et ce qui peut s\'interposer ou prendre.</div>';
  h+='<h2>Tous les problèmes</h2><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px">'+PZ.map((z,i)=>'<button class="btn sm" style="padding:0;min-height:38px'+(i===e.i?';border:2px solid var(--accent)':'')+(s[i]?';background:var(--accent-soft)':'')+'" data-a="ecgo" data-v="'+i+'">'+(i+1)+'</button>').join('')+'</div>';
  return h}
function ecMove(to){const e=EC,m=CH.legal(e.P).filter(x=>x[0]===e.sel&&x[1]===to);if(!m.length){const p=e.P.b[to];e.sel=p&&p===p.toUpperCase()?to:null;render();return}
  const mv=m.find(x=>!x[2]||x[2]==='Q')||m[0];e.P=CH.play(e.P,mv);e.last=mv;e.sel=null;e.mv++;
  const R=CH.legal(e.P);
  if(!R.length){if(CH.inCheck(e.P)){e.st='win';e.msg='Échec et mat !';const s=ecS();if(!s[e.i]){s[e.i]=1;try{localStorage.setItem('perso.echecs',JSON.stringify(s))}catch(x){}rec('ec',Object.keys(s).length)}fx({})}else{e.st='lose';e.msg='Pat : le roi noir n\'a plus de coup mais n\'est pas en échec. C\'est nul.'}render();return}
  if(e.mv>=e.n){e.st='lose';e.msg='Pas mat. Regarde les cases de fuite du roi et recommence.';render();return}
  let rep=R.find(r=>!CH.mateIn(CH.play(e.P,r),e.n-e.mv))||R[Math.floor(Math.random()*R.length)];
  setTimeout(()=>{if(EC!==e)return;e.P=CH.play(e.P,rep);e.last=rep;e.msg='Les noirs répondent '+CH.sqn(rep[0])+'-'+CH.sqn(rep[1])+'. À toi, mat en '+(e.n-e.mv)+'.';render()},450);render()}
EXTV.ec=ecV;
Object.assign(EXTA,{ecc:v=>{const e=EC;if(e.st!=='play')return;const i=+v,p=e.P.b[i];if(e.sel!=null&&e.sel!==i&&!(p&&p===p.toUpperCase())){ecMove(i);return}if(e.sel!=null&&p&&p===p.toUpperCase()&&e.sel!==i){e.sel=i;render();return}if(e.sel!=null&&CH.legal(e.P).some(m=>m[0]===e.sel&&m[1]===i)){ecMove(i);return}e.sel=p&&p===p.toUpperCase()?(e.sel===i?null:i):null;render()},
echint:()=>{const e=EC,m=CH.mateIn(e.P,e.n-e.mv);if(m){e.sel=m[0];e.msg='Joue la pièce en '+CH.sqn(m[0])+'.'}render()},ecretry:()=>{ecNew(EC.i);render()},ecnext:()=>{const s=ecS();const fr=PZ.map((_,i)=>i).filter(i=>!s[i]&&i!==EC.i);ecNew(fr.length?fr[0]:(EC.i+1)%PZ.length);render()},ecgo:v=>{ecNew(+v);render()}});
G.ec=['Problèmes d\'échecs',PZ.length+' mats en 1 et en 2 coups, tous vérifiés par ordinateur.','Problèmes résolus'];
