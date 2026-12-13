
const W=[0.212,1.2931,2.3065,8.2956,6.4133,0.8334,3.0194,0.001,1.8722,0.1666,0.796,1.4835,0.0614,0.2629,1.6483,0.6014,1.8729,0.5425,0.0912,0.0658,0.1542];
const SMIN=0.001,SMAX=36500,RET=0.9,MAXI=365;
const r8=x=>Math.round(x*1e8)/1e8,cl=(v,a,b)=>Math.min(Math.max(v,a),b);
const DECAY=-W[20],FACTOR=r8(Math.exp(Math.log(0.9)/DECAY)-1);
function R(t,s){return r8(Math.pow(1+FACTOR*t/s,DECAY))}
function initS(g){return cl(W[g-1],SMIN,SMAX)}
function initD(g){return r8(W[4]-Math.exp((g-1)*W[5])+1)}
function nextD(d,g){const dd=-W[6]*(g-3),nd=d+r8(dd*(10-d)/9);return cl(r8(W[7]*initD(4)+(1-W[7])*nd),1,10)}
function recallS(d,s,r,g){const hp=g===2?W[15]:1,eb=g===4?W[16]:1;return r8(cl(s*(1+Math.exp(W[8])*(11-d)*Math.pow(s,-W[9])*(Math.exp((1-r)*W[10])-1)*hp*eb),SMIN,SMAX))}
function forgetS(d,s,r){return r8(cl(W[11]*Math.pow(d,-W[12])*(Math.pow(s+1,W[13])-1)*Math.exp((1-r)*W[14]),SMIN,SMAX))}
function shortS(s,g){const si=Math.pow(s,-W[19])*Math.exp(W[17]*(g-3+W[18]));return r8(cl(s*(g>=2?Math.max(si,1):si),SMIN,SMAX))}
function next(st,t,g){
 if(!st)return {d:cl(initD(g),1,10),s:initS(g)};
 const d=st.d,s=st.s,r=R(t,s);let ns;
 if(t===0)ns=shortS(s,g);
 else if(g===1){const f=forgetS(d,s,r);ns=cl(r8(s/Math.exp(W[17]*W[18])),SMIN,f)}
 else ns=recallS(d,s,r,g);
 return {d:nextD(d,g),s:ns};
}
function interval(s){return Math.min(MAXI,Math.max(1,Math.round(s/FACTOR*(Math.pow(RET,1/DECAY)-1))))}
function box(s){return s<1.5?1:s<4?2:s<10?3:s<25?4:s<60?5:6}
const LEG=[1,3,7,14,30,60];
function pd(x){const p=x.split('-').map(Number);return new Date(p[0],p[1]-1,p[2])}
function fmt(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function today(){return fmt(new Date())}
function add(n){const d=new Date();d.setDate(d.getDate()+n);return fmt(d)}
function days(a,b){return Math.round((pd(b)-pd(a))/864e5)}
function review(c,g,id){
 const td=today();
 if(!c.fs&&c.b>0){const iv=LEG[c.b-1]||1;c.fs={s:iv,d:5};if(!c.lr){const due=c.d||td;const l=pd(due);l.setDate(l.getDate()-iv);c.lr=fmt(l)}}
 const t=c.lr?Math.max(0,days(c.lr,td)):0;
 c.fs=next(c.fs||null,t,g);c.lr=td;c.r=(c.r||0)+1;
 if(g===1){c.b=0;c.d=td}else{const iv=interval(c.fs.s);c.d=add(iv);c.b=Math.max(1,box(c.fs.s))}
 if(id&&api.sink)try{api.sink(id,g)}catch(e){}
 return c;
}
function mature(c){return !!c&&((c.r||0)>=3||(c.b||0)>=3)}
function grade(c,ok,o){o=o||{};if(!ok)return 1;if(o.mcq)return mature(c)?0:2;if(o.hint||(o.ms||0)>8000)return 2;return o.easy?4:3}
function rate(c,ok,o,id){const g=grade(c,ok,o);if(!g)return c;return review(c,g,id)}
function sib(ids,cards,key){const seen={},out=[],tm=add(1);ids.forEach(k=>{const w=key(k);if(w===null||w===undefined){out.push(k);return}if(seen[w]){const c=cards[k];if(c)c.d=tm;return}seen[w]=1;out.push(k)});return out}
function retr(c){if(!c||!c.fs||!c.lr)return null;return R(Math.max(0,days(c.lr,today())),c.fs.s)}
