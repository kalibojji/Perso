(function(){
'use strict';
const PT=[],DIM=45,HT=48;
let POL=null,CLE=null;
const NV=s=>s.replace(/[\u064B-\u0652\u0670\u0640]/g,'');
function cle(){
  if(CLE)return CLE;
  const L=String(window.MED_CLE||'').split('\n'),FT=String(window.MED_FR||'').split('\n'),FR={},NF=['trois','quatre','cinq','six','sept','huit','neuf','dix'],out=[];for(let i=0;i+1<FT.length;i+=2)FR[FT[i].slice(1)]=FT[i+1].split(';');
  const M=['ثَلَاثَةُ','أَرْبَعَةُ','خَمْسَةُ','سِتَّةُ','سَبْعَةُ','ثَمَانِيَةُ','تِسْعَةُ','عَشَرَةُ'],F=['ثَلَاثُ','أَرْبَعُ','خَمْسُ','سِتُّ','سَبْعُ','ثَمَانِي','تِسْعُ','عَشْرُ'];
  for(let i=0;i+1<L.length;i+=2){
    const h=L[i].slice(1).split('|'),m=/^(\d+)([ABC]?)\.(\w+)$/.exec(h[0]);if(!m)continue;
    let a=L[i+1].split(';'),fr=FR[h[0]]||[];const k=h[2]||'';if(k.charAt(0)==='#')fr=fr.flatMap(w=>NF.map(n=>n+' '+w));
    if(k.charAt(0)==='#'){const o=[];a.forEach(w=>{const f=k==='#f'||w.charAt(0)==='-',z=w.replace('-','');(f?F:M).forEach(n=>o.push(n+' '+z))});a=o}
    out.push({id:h[0],l:+m[1],p:m[2],e:m[3],t:h[1],libre:k==='~',num:/^\d+$/.test(m[3])&&k.charAt(0)!=='#',a:a.map((x,n)=>{const b=(x.match(/\[([^\]]+)\]/g)||[]).map(y=>y.slice(1,-1));return{t:x.replace(/[\[\]]/g,''),b:b.length===1&&b[0]!==x.replace(/[\[\]]/g,'')?b[0]:'',h:x,fr:fr[n]||''}})});
  }
  return CLE=out;
}
function polices(){
  if(POL)return POL;
  const f=new FontFace('PersoLecture','url(lecture.woff2)');
  return POL=f.load().then(x=>{document.fonts.add(x);return document.fonts.load('90px "Scheherazade New"','بَ').catch(()=>0)}).then(()=>['PersoLecture','"Scheherazade New"']);
}
function comps(m,w,h){
  const l=new Int32Array(w*h),st=[null],q=new Int32Array(w*h);let n=0;
  for(let s=0;s<w*h;s++){
    if(!m[s]||l[s])continue;
    n++;let a=0,b=0,x0=w,x1=0,y0=h,y1=0,sy=0,sx=0;q[b++]=s;l[s]=n;
    while(a<b){
      const p=q[a++],x=p%w,y=(p-x)/w;sy+=y;sx+=x;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(let j=y>0?-1:0;j<=(y<h-1?1:0);j++)for(let i=x>0?-1:0;i<=(x<w-1?1:0);i++){const z=p+j*w+i;if(m[z]&&!l[z]){l[z]=n;q[b++]=z}}
    }
    st.push({i:n,x:x0,y:y0,w:x1-x0+1,h:y1-y0+1,a:b,cx:sx/b,cy:sy/b});
  }
  return{l,st,n};
}
function flou(a,w,h,s){
  if(!PT[s*10]){const r=Math.ceil(s*3),k=[];let t=0;for(let i=-r;i<=r;i++){const v=Math.exp(-i*i/(2*s*s));k.push(v);t+=v}PT[s*10]={r,k:k.map(v=>v/t)}}
  const{r,k}=PT[s*10],b=new Float32Array(w*h),c=new Float32Array(w*h);
  const mi=(i,n)=>{if(n===1)return 0;while(i<0||i>=n)i=i<0?-i:2*n-2-i;return i};
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0;for(let i=-r;i<=r;i++)v+=a[y*w+mi(x+i,w)]*k[i+r];b[y*w+x]=v}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0;for(let i=-r;i<=r;i++)v+=b[mi(y+i,h)*w+x]*k[i+r];c[y*w+x]=v}
  return c;
}
function maigre(m,w,h){
  const N=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&m[y*w+x]?1:0;
  for(let g=1;g;){
    g=0;
    for(let k=0;k<2;k++){
      const d=[];
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        if(!m[y*w+x])continue;
        const p=[N(x,y-1),N(x+1,y-1),N(x+1,y),N(x+1,y+1),N(x,y+1),N(x-1,y+1),N(x-1,y),N(x-1,y-1)],b=p[0]+p[1]+p[2]+p[3]+p[4]+p[5]+p[6]+p[7];
        if(b<2||b>6)continue;
        let a=0;for(let i=0;i<8;i++)if(!p[i]&&p[(i+1)%8])a++;
        if(a!==1)continue;
        if(k===0?(p[0]&&p[2]&&p[4])||(p[2]&&p[4]&&p[6]):(p[0]&&p[2]&&p[6])||(p[0]&&p[4]&&p[6]))continue;
        d.push(y*w+x);
      }
      if(d.length)g=1;d.forEach(i=>m[i]=0);
    }
  }
  return m;
}
function reduit(m,w,h,x0,x1,q){
  const W=Math.max(4,Math.floor((x1-x0)*q)),H=Math.max(4,Math.floor(h*q)),o=new Float32Array(W*H),fx=(x1-x0)/W,fy=h/H;
  for(let Y=0;Y<H;Y++){
    const ya=Y*fy,yb=ya+fy;
    for(let X=0;X<W;X++){
      const xa=x0+X*fx,xb=xa+fx;let s=0;
      for(let y=Math.floor(ya);y<yb&&y<h;y++){const wy=Math.min(y+1,yb)-Math.max(y,ya);for(let x=Math.floor(xa);x<xb&&x<x1;x++)if(m[y*w+x])s+=wy*(Math.min(x+1,xb)-Math.max(x,xa))}
      o[Y*W+X]=s/(fx*fy);
    }
  }
  return{o,W,H};
}
function base(m,w,h){
  const p=new Float32Array(h);for(let y=0;y<h;y++){let s=0;for(let x=0;x<w;x++)s+=m[y*w+x];p[y]=s}
  let b=0,v=-1;for(let y=0;y<h;y++){let s=0;for(let k=-2;k<=2;k++)s+=(p[y+k]||0)*[1,4,6,4,1][k+2];if(s>v){v=s;b=y}}
  return{b,v};
}
function redresse(m,w,h){
  const b0=base(m,w,h);let best={v:b0.v,b:b0.b,t:0};
  const P=[];for(let i=0;i<w*h;i++)if(m[i])P.push(i);
  for(let t=-.14;t<=.1401;t+=.01){
    if(Math.abs(t)<.005)continue;
    const p=new Float32Array(h);for(const i of P){const x=i%w,y=Math.round((i-x)/w-(x-w/2)*t);if(y>=0&&y<h)p[y]++}
    let v=-1,b=0;for(let y=0;y<h;y++){let s=0;for(let k=-2;k<=2;k++)s+=(p[y+k]||0)*[1,4,6,4,1][k+2];if(s>v){v=s;b=y}}
    if(v>best.v*(best.t===0?1.03:1))best={v,b,t};
  }
  if(!best.t)return{m,b:best.b};
  const o=new Uint8Array(w*h);for(const i of P){const x=i%w,y=Math.round((i-x)/w-(x-w/2)*best.t);if(y>=0&&y<h)o[y*w+x]=1}
  for(let y=1;y<h-1;y++)for(let x=0;x<w;x++)if(!o[y*w+x]&&o[(y-1)*w+x]&&o[(y+1)*w+x])o[y*w+x]=1;
  return{m:o,b:best.b};
}
function traits(m0,w,h){
  const R=redresse(m0,w,h),m=R.m,b=R.b,C=comps(m,w,h),st=C.st;
  const hs=[];for(let i=1;i<=C.n;i++){const s=st[i];if(s.y<=b&&b<=s.y+s.h+2&&s.h>8)hs.push(s.h)}
  if(!hs.length)hs.push(30);hs.sort((a,b)=>a-b);const pi=(hs.length-1)*.85,H=hs[Math.floor(pi)]+(hs[Math.ceil(pi)]-hs[Math.floor(pi)])*(pi%1);
  const r=new Uint8Array(C.n+1);let x0=w,x1=0,na=0;
  for(let i=1;i<=C.n;i++){
    const s=st[i],mx=Math.max(s.w,s.h);
    if(s.y<=b+.12*H&&s.y+s.h>=b-.18*H&&mx>.2*H){r[i]=1;x0=Math.min(x0,s.x);x1=Math.max(x1,s.x+s.w);na+=s.a}
    else if(Math.abs(s.cy-b)<.11*H&&mx<.22*H)r[i]=0;
    else if(s.y>b+1.1*H||s.y+s.h<b-2.1*H)r[i]=0;
    else r[i]=2;
  }
  if(na<20)return null;
  const A=new Uint8Array(w*h),K=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++){const k=r[C.l[i]];if(k===1)A[i]=1;else if(k===2)K[i]=1}
  const q=30/H,a=reduit(A,w,h,x0,x1,q),k=reduit(K,w,h,x0,x1,q),W=a.W,s=new Uint8Array(W*a.H);
  for(let i=0;i<s.length;i++)s[i]=a.o[i]>.3?1:0;
  maigre(s,W,a.H);
  const y0=80-Math.floor(b*q),I=[];let z=0;
  for(let x=0;x<W;x++){let v=0;for(let y=0;y<HT&&!v;y++){const Y=y+46-y0;if(Y>=0&&Y<a.H&&s[Y*W+x])v=1}z=v?0:z+1;if(z<=1)I.push(x)}
  const n=I.length;if(n<4)return null;
  const c=new Float32Array(n*HT),d=new Float32Array(n*160);
  for(let y=0;y<HT;y++){const Y=y+46-y0;if(Y<0||Y>=a.H)continue;for(let x=0;x<n;x++)c[y*n+x]=s[Y*W+I[x]]}
  for(let y=0;y<160;y++){const Y=y-y0;if(Y<0||Y>=k.H)continue;for(let x=0;x<n;x++)d[y*n+x]=k.o[Y*W+I[x]]}
  const g=flou(c,n,HT,1.6),V=[0,1,2,3].map(()=>new Float32Array(n*HT)),cl=(i,N)=>i<0?-i:i>=N?2*N-2-i:i;
  for(let y=0;y<HT;y++)for(let x=0;x<n;x++){
    const G=(i,j)=>g[cl(y+j,HT)*n+cl(x+i,n)];
    const gx=G(1,-1)+2*G(1,0)+G(1,1)-G(-1,-1)-2*G(-1,0)-G(-1,1),gy=G(-1,1)+2*G(0,1)+G(1,1)-G(-1,-1)-2*G(0,-1)-G(1,-1),mg=Math.hypot(gx,gy);
    if(mg<1e-6)continue;
    let an=Math.atan2(gy,gx);if(an<0)an+=Math.PI;if(an>=Math.PI)an-=Math.PI;an=an/Math.PI*4;
    for(let j=0;j<4;j++){let e=Math.abs(an-j);e=Math.min(e,4-e);if(e<1)V[j][y*n+x]=mg*(1-e)}
  }
  const U=V.map(v=>flou(v,n,HT,1.5));U.push(flou(c,n,HT,1.5));
  const kb=flou(d,n,160,2.2),Z=[[20,44],[40,66],[64,77],[83,94],[92,112]],nn=Math.ceil(n/2),F=new Float32Array(nn*DIM);
  for(let x=0;x<nn;x++){
    const X=x*2;let t=0;
    for(let j=0;j<5;j++)for(let e=0;e<8;e++){let v=0;for(let y=e*6;y<e*6+6;y++)v+=U[j][y*n+X];if(j===4)v*=2;F[x*DIM+j*8+e]=v;t+=v*v}
    t=Math.sqrt(t)+.15;for(let j=0;j<40;j++)F[x*DIM+j]/=t;
    for(let j=0;j<5;j++){let v=0;for(let y=Z[j][0];y<Z[j][1];y++)v+=kb[y*n+X];F[x*DIM+40+j]=v/(v+2.5)}
  }
  const X=new Float32Array(nn);for(let x=0;x<nn;x++)X[x]=x0+(I[x*2]+.5)/q;
  return{F,n:nn,X};
}
let CV=null;const MEM=new Map();
function modele(t,f){
  const k=f+t;if(MEM.has(k))return MEM.get(k);
  if(!CV){CV=document.createElement('canvas');CV.height=150}
  let c=CV.getContext('2d',{willReadFrequently:true});const ft='45px '+f;c.font=ft;c.direction='rtl';
  const w=Math.ceil(c.measureText(t).width)+44;if(CV.width<w||CV.width>w+500){CV.width=w+60;c=CV.getContext('2d',{willReadFrequently:true})}
  c.font=ft;c.direction='rtl';c.textAlign='right';c.textBaseline='alphabetic';c.fillStyle='#fff';c.fillRect(0,0,CV.width,150);c.fillStyle='#000';c.fillText(t,w-20,92);
  const d=c.getImageData(0,0,w,150).data,m=new Uint8Array(w*150);for(let i=0;i<m.length;i++)m[i]=d[i*4]<145?1:0;
  const r=traits(m,w,150);
  if(r){r.L=[];let i=0;while(i<t.length){let j=i+1;while(j<t.length&&/[\u064B-\u0652\u0670]/.test(t[j]))j++;if(t[i]!==' '){const a=c.measureText(t.slice(0,i)).width,b=c.measureText(t.slice(0,j)).width;r.L.push({c:t[i],v:t.slice(i+1,j),x:w-20-(a+b)/2,l:Math.abs(b-a),p:i})}i=j}}
  MEM.set(k,r);return r;
}
function dist(a,b,pen,lim){
  const n=a.n,m=b.n;if(Math.max(n,m)>2.2*Math.min(n,m)+8)return 9;
  let p=new Float32Array(m+1).fill(1e9),c=new Float32Array(m+1);p[0]=0;const A=a.F,B=b.F,bd=Math.max(12,Math.round(.35*Math.max(n,m)));
  for(let i=0;i<n;i++){
    c.fill(1e9);const o=i*DIM,md=Math.round(i*m/n),j0=Math.max(0,md-bd),j1=Math.min(m,md+bd+1);let mi=1e9;
    for(let j=j0;j<j1;j++){
      const q=j*DIM;let v=p[j];const u=p[j+1]+pen,l=c[j]+pen;if(u<v)v=u;if(l<v)v=l;if(v>=1e8)continue;
      let d=1;for(let k=0;k<40;k++)d-=A[o+k]*B[q+k];for(let k=40;k<DIM;k++){const z=A[o+k]-B[q+k];d+=z*z}
      c[j+1]=v+d;if(v+d<mi)mi=v+d;
    }
    if(lim&&mi/n>lim)return 9;
    const t=p;p=c;c=t;
  }
  return p[m]/n;
}
function cout(F,t,P,lim){let b=9;for(const f of P){const m=modele(t,f);if(m)b=Math.min(b,dist(F,m,.2,lim))}return b}
function aligne(a,b){
  const n=a.n,m=b.n,D=new Float32Array((n+1)*(m+1)).fill(1e9),B=new Uint8Array((n+1)*(m+1)),A=a.F,Q=b.F,W=m+1;D[0]=0;
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){
    const o=(i-1)*DIM,q=(j-1)*DIM;let d=1;for(let k=0;k<40;k++)d-=A[o+k]*Q[q+k];
    let v=D[(i-1)*W+j-1],z=1;if(D[(i-1)*W+j]+.2<v){v=D[(i-1)*W+j]+.2;z=2}if(D[i*W+j-1]+.2<v){v=D[i*W+j-1]+.2;z=3}D[i*W+j]=v+d;B[i*W+j]=z;
  }
  const P=new Int16Array(m).fill(-1);let i=n,j=m;while(i>0&&j>0){if(P[j-1]<0)P[j-1]=i-1;const z=B[i*W+j];if(z===1){i--;j--}else if(z===2)i--;else j--}
  return P;
}
function details(l,t,police){
  const M=modele(t,police);if(!M||!M.L)return[];
  const P=aligne(l.f,M),w=l.w,H=l.H;
  if(!l.R){const R=redresse(l.m,w,l.h),C=comps(R.m,w,l.h);l.R={b:R.b,st:C.st.slice(1)}}
  const b=l.R.b,st=l.R.st,pos=x=>{let k=0;for(let j=1;j<M.n;j++)if(Math.abs(M.X[j]-x)<Math.abs(M.X[k]-x))k=j;return l.f.X[Math.max(0,P[k])]};
  const pt=st.filter(s=>s.a>=5&&Math.max(s.w,s.h)<.26*H&&Math.abs(s.cy-b)>.13*H),o=[];
  M.L.forEach(q=>{
    const x=pos(q.x),haut='شثة'.indexOf(q.c)>=0;
    if(haut)o.push({c:q.c,n:pt.filter(s=>Math.abs(s.cx-x)<.62*H&&s.cy<b-.2*H).length});
  });
  return o;
}
function grille(v,w,h,pc){
  const T=40,W=Math.ceil(w/T),H=Math.ceil(h/T),g=new Float32Array(W*H);
  for(let Y=0;Y<H;Y++)for(let X=0;X<W;X++){const a=[];for(let y=Y*T;y<Math.min(h,Y*T+T);y+=3)for(let x=X*T;x<Math.min(w,X*T+T);x+=3)a.push(v[y*w+x]);a.sort((p,q)=>p-q);g[Y*W+X]=a[Math.floor((a.length-1)*pc)]}
  const s=flou(g,W,H,.8);
  return(x,y)=>{const u=Math.max(0,Math.min(W-1.001,x/T-.5)),z=Math.max(0,Math.min(H-1.001,y/T-.5)),i=Math.floor(u),j=Math.floor(z),a=u-i,b=z-j,i2=Math.min(W-1,i+1),j2=Math.min(H-1,j+1);return(s[j*W+i]*(1-a)+s[j*W+i2]*a)*(1-b)+(s[j2*W+i]*(1-a)+s[j2*W+i2]*a)*b};
}
function encre(cv){
  const w=cv.width,h=cv.height,d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,N=w*h,g=new Float32Array(N),c=new Float32Array(N),q=[];
  for(let i=0,j=0;i<N;i++,j+=4)g[i]=Math.max(d[j],d[j+1]);
  const fm=grille(g,w,h,.7);for(let y=8;y<h;y+=17)for(let x=8;x<w;x+=17){const j=(y*w+x)*4,b=fm(x,y);if(b>90&&g[y*w+x]>.93*b)q.push(d[j+2]/Math.max(1,d[j]))}
  q.sort((p,r)=>p-r);const G=q.length?Math.max(1,Math.min(3,1.17/Math.max(.2,q[q.length>>1]))):1;
  const jaune=q.length&&q[q.length>>1]<.9;
  for(let i=0,j=0;i<N;i++,j+=4){g[i]=Math.min(d[j],d[j+1]);c[i]=d[j+2]*G-d[j]}
  const fg=grille(g,w,h,.7),fc=grille(c,w,h,.5),m=new Uint8Array(N),k=new Float32Array(N),e=new Float32Array(N);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,b=fg(x,y);if(b<(jaune?32:45))continue;const v=1-g[i]/b;k[i]=v;if(v>.17){m[i]=1;e[i]=c[i]-fc(x,y)}}
  const C=comps(m,w,h),S=C.st;for(let i=1;i<=C.n;i++){S[i].k=0;S[i].c=0}
  for(let i=0;i<N;i++){const l=C.l[i];if(l){const s=S[l];if(k[i]>s.k)s.k=k[i];s.c+=e[i]}}
  for(let i=1;i<=C.n;i++)S[i].c/=S[i].a;
  return{C,w,h,jaune};
}
function seuil(S,jaune){
  const Q=S.filter(s=>s.a>=130&&Math.max(s.w,s.h)>=26).map(s=>Math.max(-30,Math.min(30,s.c))).sort((a,b)=>a-b),n=Q.length;if(n<12)return[6,3];
  let t=0,g=0,bv=-1,b=6;Q.forEach(v=>t+=v);for(let i=0;i<n-1;i++){g+=Q[i];const p=(i+1)/n,m1=g/(i+1),m2=(t-g)/(n-i-1),v=p*(1-p)*(m2-m1)*(m2-m1);if(v>bv){bv=v;b=(Q[i]+Q[i+1])/2}}
  const H=Q.filter(v=>v>b),m=H.length?H[H.length>>1]:12,K=Q.filter(v=>v<=b);if(jaune&&H.length>5&&K.length>5&&m>-9&&m-K[K.length>>1]>9)return[Math.max(-13,Math.min(4,b)),Math.max(-14,Math.min(3,b-1.5))];return[Math.max(1.5,Math.min(7,Math.max(b,m*.5))),Math.max(.8,Math.min(3,m*.33))];
}
function lignes(E,noir){
  const{C,w,h}=E,S=C.st.slice(1).filter(s=>s.a>=7&&s.k>.22&&s.w<Math.max(w*.5,Math.min(w*.95,300))&&s.h<Math.max(h*.12,Math.min(h*.85,230))),[TB,TP]=noir?[0,0]:seuil(S,E.jaune);
  const G=S.filter(s=>s.a>=130&&(noir||s.c>TB)&&Math.max(s.w,s.h)>=26);
  if(!G.length)return[];
  const hs=G.map(s=>s.h).sort((a,b)=>a-b),H=hs[Math.floor(hs.length*.7)];
  G.forEach(s=>{const p=new Float32Array(s.h);for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++)if(C.l[(s.y+y)*w+s.x+x]===s.i)p[y]++;let b=0,v=-1;for(let y=0;y<s.h;y++){const t=(p[y-1]||0)+2*p[y]+(p[y+1]||0);if(t>=v){v=t;b=y}}s.b=s.y+b;s.pl=v/4});
  const T=G.filter(s=>s.pl>=.55*H||s.h>=.8*H).sort((a,b)=>b.x-a.x),L=[];
  let pt=0,pv=-1;for(let k0=-14;k0<=14;k0++){const t=k0/100,z={};T.forEach(s=>{if(s.pl<.55*H)return;const u=(s.b-t*s.cx)/(H/5),k=Math.floor(u),f=u-k;z[k]=(z[k]||0)+s.pl*(1-f);z[k+1]=(z[k+1]||0)+s.pl*f});let v=0;for(const k in z)v+=z[k]*z[k];if(!k0)v*=1.03;if(v>pv){pv=v;pt=t}}
  const B=s=>s.b-pt*s.cx;
  T.forEach(s=>{
    let bl=null,bd=1e9;
    L.forEach(l=>{const u=l.g[l.g.length-1],gap=u.x-(s.x+s.w),dy=Math.abs(B(s)-l.b);if(gap<(noir===2?1.15:7)*H&&dy<.5*H&&dy<bd){bd=dy;bl=l}});
    if(bl){bl.g.push(s);if(s.pl>.5*H)bl.b=bl.b*.5+B(s)*.5}else L.push({g:[s],b:B(s)});
  });
  for(let i=0;i<L.length;i++)for(let j=L.length-1;j>i;j--){
    const a=L[i].g,b=L[j].g,ax=Math.min(...a.map(s=>s.x)),aX=Math.max(...a.map(s=>s.x+s.w)),bx=Math.min(...b.map(s=>s.x)),bX=Math.max(...b.map(s=>s.x+s.w));
    const pet=a.length<b.length?a:b,gr=pet===a?b:a,px=Math.min(...pet.map(s=>s.x)),pX=Math.max(...pet.map(s=>s.x+s.w));
    if((pet.length>2||pX-px>2.2*H)&&!(L.length===2&&pet.length<5&&pX-px<.75*(Math.max(aX,bX)-Math.min(ax,bx))&&pet.every(s=>s.h<1.05*H)))continue;
    if(Math.max(ax,bx)-Math.min(aX,bX)>(noir===2?.6:1.5)*H)continue;
    const cy=pet.reduce((u,s)=>u+s.cy,0)/pet.length,v=gr.slice().sort((u,s)=>Math.abs(u.cx-px)-Math.abs(s.cx-px))[0];
    if(Math.abs(cy-v.b)<(L.length===2?1.9:.75)*H){L[i].g=gr.concat(pet);L[i].b=B(v);L.splice(j,1)}
  }
  const out=[];
  L.forEach(l=>{
    const x0=Math.min(...l.g.map(s=>s.x)),x1=Math.max(...l.g.map(s=>s.x+s.w));
    const q=l.g.filter(s=>s.pl>.5*H);const z=q.length?q:l.g;let sw=0,sx=0,sy=0,xx=0,xy=0;z.forEach(s=>{const p=s.pl;sw+=p;sx+=p*s.cx;sy+=p*s.b;xx+=p*s.cx*s.cx;xy+=p*s.cx*s.b});
    const den=sw*xx-sx*sx;let a=den>sw*sw*H*H*2?(sw*xy-sx*sy)/den:pt;a=Math.max(pt-.05,Math.min(pt+.05,a));const b=(sy-a*sx)/sw;
    if(x1-x0>.8*H)out.push({x0,x1,a,b,n:l.g.length,b0:a*(x0+x1)/2+b-pt*(x0+x1)/2});
  });
  out.sort((p,q)=>(p.a*(p.x0+p.x1)/2+p.b)-(q.a*(q.x0+q.x1)/2+q.b));
  const by=(l,x)=>l.a*x+l.b;
  const own=new Int32Array(C.n+1).fill(-1),corps=out.map(()=>[]);
  const dedans=(s,l)=>{const y=by(l,s.cx);return s.y<=y+.15*H&&s.y+s.h>=y-.22*H&&s.h<2.2*H};
  const B2=S.filter(s=>s.a>=45&&(noir||s.c>TP)&&Math.max(s.w,s.h)>=.24*H&&(s.a>=130||Math.min(s.w,s.h)>=.17*H));B2.forEach(s=>{if(s.b===undefined)s.b=s.y+s.h*.8});
  for(let k=0;k<6;k++){
    let g=0;
    B2.forEach(s=>{
      if(own[s.i]>=0)return;
      let bi=-1,bd=1e9;
      out.forEach((l,i)=>{
        if(!dedans(s,l))return;
        const gap=s.x>l.x1?s.x-l.x1:s.x+s.w<l.x0?l.x0-s.x-s.w:0;
        if(gap>(noir===2?.75:2.2)*H)return;
        const d=Math.abs(s.b-by(l,s.cx))+gap*.2;if(d<bd){bd=d;bi=i}
      });
      if(bi>=0){own[s.i]=bi;corps[bi].push(s);const l=out[bi];l.x0=Math.min(l.x0,s.x);l.x1=Math.max(l.x1,s.x+s.w);g=1}
    });
    if(!g)break;
  }
  const col=out.map((l,i)=>{
    const t=new Float32Array(w).fill(1e9),u=new Float32Array(w).fill(-1e9);
    corps[i].forEach(s=>{for(let x=s.x;x<s.x+s.w;x++)for(let y=s.y;y<s.y+s.h;y++)if(C.l[y*w+x]===s.i){if(y<t[x])t[x]=y;if(y>u[x])u[x]=y}});
    return{t,u};
  });
  const boucle=s=>{
    if(Math.max(s.w,s.h)<.17*H)return false;
    let xx=0,yy=0,xy=0;for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++)if(C.l[(s.y+y)*w+s.x+x]===s.i){const u=s.x+x-s.cx,v=s.y+y-s.cy;xx+=u*u;yy+=v*v;xy+=u*v}
    const t=(xx+yy)/2,d=Math.sqrt((xx-yy)*(xx-yy)/4+xy*xy);return (t-d)/(t+d)>.13;
  };
  S.forEach(s=>{
    if(own[s.i]>=0||(!noir&&s.a>=130&&s.c<4))return;
    const bo=boucle(s);
    let bi=-1,bd=1e9;
    out.forEach((l,i)=>{
      if(s.cx<l.x0-.4*H||s.cx>l.x1+.35*H)return;
      const y=by(l,s.cx),up=y-(s.y+s.h),dn=s.y-y;
      if(up>1.9*H||dn>1.05*H||bo&&dn>.05*H)return;
      let d=1e9;const X0=Math.max(0,Math.floor(s.cx-.35*H)),X1=Math.min(w-1,Math.ceil(s.cx+.35*H));
      for(let x=X0;x<=X1;x+=2){const t=col[i].t[x],u=col[i].u[x];if(t>1e8)continue;const e=s.y+s.h<=t+2?t-(s.y+s.h):s.y>=u-2?(s.y-u)*1.15:0;const z=Math.max(0,e)+Math.abs(x-s.cx)*.25;if(z<d)d=z}
      if(d>1e8)d=(up>0?up:dn>0?dn:0)+.4*H;
      if(d<bd){bd=d;bi=i}
    });
    if(bd<.95*H)own[s.i]=bi;
  });
  return out.map((l,i)=>{
    const p=Math.round(.55*H),x0=Math.max(0,Math.floor(l.x0-p)),x1=Math.min(w,Math.ceil(l.x1+p)),ya=Math.min(by(l,x0),by(l,x1)),yb=Math.max(by(l,x0),by(l,x1)),y0=Math.max(0,Math.floor(ya-2.1*H)),y1=Math.min(h,Math.ceil(yb+1.4*H)),W=x1-x0,Hh=y1-y0,m=new Uint8Array(W*Hh);
    let nb=0;for(let y=0;y<Hh;y++)for(let x=0;x<W;x++){const c=C.l[(y+y0)*w+x+x0];if(c&&own[c]===i){m[y*W+x]=1;nb++}}
    return{m,w:W,h:Hh,x:x0,y:y0,nb,lar:(l.x1-l.x0)/H,H,b0:l.b0,g0:l.x0,g1:l.x1};
  }).filter((l,i)=>l.nb>150&&corps[i].reduce((a,s)=>a+s.a,0)>.6*H*8);
}
function rangees(L){
  const Z=[],H=L.length?L[0].H:1;
  L.slice().sort((a,b)=>a.b0-b.b0).forEach(l=>{let q=null,v=.55*H;Z.forEach(z=>{const d=Math.abs(z.b-l.b0);if(d<v&&!z.g.some(o=>Math.min(o.g1,l.g1)-Math.max(o.g0,l.g0)>.3*H)){v=d;q=z}});if(q){q.g.push(l);q.b=q.g.reduce((a,o)=>a+o.b0,0)/q.g.length}else Z.push({b:l.b0,g:[l]})});
  return Z.map(z=>{
    const g=z.g.sort((a,b)=>a.g0-b.g0),c=[];
    for(let i=0;i<g.length;i++){let k=i;c.push(g[i]);while(k+1<g.length&&g[k+1].g0-g[k].g1<2.6*H&&k-i<5){k++;c.push(joint(g.slice(i,k+1)))}}
    return{b:z.b,c};
  });
}
function joint(g){
  const x0=Math.min(...g.map(l=>l.x)),y0=Math.min(...g.map(l=>l.y)),x1=Math.max(...g.map(l=>l.x+l.w)),y1=Math.max(...g.map(l=>l.y+l.h)),w=x1-x0,h=y1-y0,m=new Uint8Array(w*h);let nb=0;
  g.forEach(l=>{nb+=l.nb;for(let y=0;y<l.h;y++)for(let x=0;x<l.w;x++)if(l.m[y*l.w+x])m[(y+l.y-y0)*w+x+l.x-x0]=1});
  const a=Math.min(...g.map(l=>l.g0)),b=Math.max(...g.map(l=>l.g1));return{m,w,h,x:x0,y:y0,nb,H:g[0].H,lar:(b-a)/g[0].H,b0:g[0].b0,g0:a,g1:b};
}
function variantes(t){
  const w=t.split(' '),o=[],p=(i,y,k)=>{if(y!==w[i])o.push({t:w.slice(0,i).concat([y],w.slice(i+1)).join(' '),i,k,w:y})};
  const FI={'\u064C':['\u064F','\u064D'],'\u064F':['\u0650','\u064E'],'\u0650':['\u064F','\u064E'],'\u064D':['\u064C','\u0650'],'\u064E':['\u064F','\u0650'],'\u064B':['\u064C']};
  w.forEach((x,i)=>{
    if(x==='؟')return;const n=NV(x),z=x.slice(-1);
    if(n.length>2&&FI[z]&&!/^(هذه|هذا|ذلك|تلك|أين|من|كيف|هؤلاء|أولئك|الآن|خلف|أمام|تحت)$/.test(n)&&!/(ون|ين|ان)$/.test(n))FI[z].forEach(q=>p(i,x.slice(0,-1)+q,'fin'));
    if(/ة[\u064B-\u0650]$/.test(x))p(i,x.slice(0,-3)+z,'fem');
    ({'هذه':['هَذَا'],'هذا':['هَذِهِ'],'هي':['هُوَ'],'هو':['هِيَ'],'ذلك':['تِلْكَ'],'تلك':['ذَلِكَ'],'أولئك':['تِلْكَ','ذَلِكَ'],'هؤلاء':['هَذِهِ','هَذَا'],'هم':['هُنَّ','هُوَ'],'هن':['هُمْ','هِيَ'],'الذي':['الَّتِي'],'التي':['الَّذِي'],'أنت':[],'أنتم':['أَنْتَ','أَنْتُنَّ'],'أنتن':['أَنْتُمْ','أَنْتِ'],'أنا':['نَحْنُ'],'نحن':['أَنَا'],'هذان':['هَاتَانِ'],'هاتان':['هَذَانِ'],'في':['عَلَى'],'على':['فِي'],'إلى':['مِنَ'],'أمام':['خَلْفَ'],'خلف':['أَمَامَ']}[n]||[]).forEach(q=>p(i,q,'mot'));
  });
  return o;
}
function sansFin(l){
  const w=l.w,h=l.h,C=comps(l.m,w,h),st=C.st.slice(1).filter(s=>Math.max(s.w,s.h)>.3*l.H).sort((a,b)=>a.x-b.x);if(st.length<3)return null;
  const a=st[0];let k=1;while(k<st.length&&st[k].x<a.x+a.w)k++;
  if(k>=st.length||st[k].x-(a.x+a.w)<.12*l.H||a.w>.8*l.H)return null;
  const lim=a.x+a.w+2,m=l.m.slice();for(let y=0;y<h;y++)for(let x=0;x<lim;x++)m[y*w+x]=0;return traits(m,w,h);
}
function cl(l,t,P,lim){
  if(!/؟$/.test(t))return cout(l.f,t,P,lim)*l.f.n;
  if(l.f2===undefined)l.f2=sansFin(l);
  const u=t.replace(/\s*؟$/,'');let a=Math.min(cout(l.f,t,P,lim),cout(l.f,u,P,lim))*l.f.n;if(l.f2)a=Math.min(a,cout(l.f2,u,P,lim)*l.f.n);return a;
}
const ecr=a=>{const o=[];[a.b,a.t].forEach(t=>{if(!t)return;o.push(t);if(/؟./.test(t))o.push(t.replace(/؟/g,'').replace(/\s+/g,' ').trim())});return o};
function finale(l){
  const w=l.w,h=l.h,R=redresse(l.m,w,h),b=R.b,C=comps(R.m,w,h),st=C.st,H=l.H,body=[],mk=[];
  for(let i=1;i<=C.n;i++){
    const s=st[i],mx=Math.max(s.w,s.h);
    if(s.y<=b+.12*H&&s.y+s.h>=b-.18*H&&mx>.24*H)body.push(s);
    else if(mx>=.17*H&&s.a>=20&&Math.abs(s.cy-b)>.15*H)mk.push(s);
  }
  if(!body.length)return null;
  const x0=Math.min(...body.map(s=>s.x)),L=mk.filter(s=>s.cx<x0+.62*H&&s.cx>x0-.45*H);
  mk.forEach(s=>{let xx=0,yy=0,xy=0;for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++)if(C.l[(s.y+y)*w+s.x+x]===s.i){const u=s.x+x-s.cx,v=s.y+y-s.cy;xx+=u*u;yy+=v*v;xy+=u*v}const t=(xx+yy)/2,d=Math.sqrt((xx-yy)*(xx-yy)/4+xy*xy);s.r=(t-d)/(t+d)});
  const up=L.filter(s=>s.cy<b-.35*H),dn=mk.filter(s=>s.cy>b+.1*H&&s.cx<x0+.9*H&&s.cx>x0-.5*H&&s.h<.6*H);
  const pts=st.slice(1).filter(s=>s.a>=5&&Math.max(s.w,s.h)<.26*H&&s.cx<x0+.6*H&&s.cx>x0-.4*H&&s.cy<b-.3*H&&s.cy>b-1.15*H).length;
  const inf=up.concat(dn).map(s=>[+(s.w/H).toFixed(2),+(s.h/H).toFixed(2),+s.r.toFixed(2),s.cy<b?1:0]);
  let c='';
  if(up.length){const X0=Math.min(...up.map(s=>s.x)),X1=Math.max(...up.map(s=>s.x+s.w)),lo=up.filter(s=>s.r>.075);const y0=Math.min(...up.map(s=>s.y));const top=lo.filter(s=>s.y<y0+.35*H);const wd=top.length?Math.max(...top.map(s=>s.x+s.w))-Math.min(...top.map(s=>s.x)):0;
    c=top.length&&wd>.4*H||top.filter(s=>s.h>.28*H).length>1?'\u064C':top.length===1&&top[0].r>.3?'?':top.length?'\u064F':up.length>1&&X1-X0<.9*H&&up.every(s=>s.r<=.075)?'?':'\u064E'}
  else if(dn.length)c=dn.length>1?'\u064D':'\u0650';
  return{c,inf,pts};
}
const pause=()=>new Promise(r=>setTimeout(r,0));
let MES=null;
function largeur(t){if(!MES)MES=document.createElement('canvas').getContext('2d');MES.font='45px PersoLecture';MES.direction='rtl';return MES.measureText(t).width/34}
function sens(src){
  const k=Math.min(1,1000/Math.max(src.width,src.height)),c=document.createElement('canvas');c.width=Math.max(8,Math.round(src.width*k));c.height=Math.max(8,Math.round(src.height*k));
  const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(src,0,0,c.width,c.height);const w=c.width,h=c.height,d=x.getImageData(0,0,w,h).data,N=w*h,g=new Float32Array(N);
  for(let i=0,j=0;i<N;i++,j+=4)g[i]=(d[j]+d[j+1])/2;
  const f=grille(g,w,h,.7),m=new Uint8Array(N);for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=y*w+X,b=f(X,y);if(b>=45&&1-g[i]/b>.16)m[i]=1}
  const C=comps(m,w,h),pt=[],ok=new Uint8Array(C.n+1);for(let i=1;i<=C.n;i++){const s=C.st[i];ok[i]=s.a>5&&Math.max(s.w,s.h)<Math.max(w,h)*.16&&s.a<s.w*s.h*.85?1:0}
  for(let i=0;i<N;i++)if(C.l[i]&&ok[C.l[i]])pt.push(i%w,(i/w)|0);
  const pas=Math.max(1,Math.ceil(pt.length/2/30000)),D=Math.ceil(Math.hypot(w,h)),LB=150,NB=Math.ceil(2*D/LB)+1,HH=new Float32Array(NB*(2*D+8)),note=a=>{const s=Math.sin(a),t=Math.cos(a),Z=2*D+8;HH.fill(0);let n=0;for(let i=0;i<pt.length;i+=2*pas){const x=pt[i],y=pt[i+1],v=y*t-x*s+D,q=Math.floor(v),z=v-q,b=Math.floor((x*t+y*s+D)/LB)*Z;HH[b+q]+=1-z;HH[b+q+1]+=z;n++}let e=0;for(let b=0;b<NB;b++){const o=b*Z;let T=0;for(let i=4;i<Z-4;i++){const u=HH[o+i]+HH[o+i-1]+HH[o+i+1]-(HH[o+i+4]+HH[o+i+3]+HH[o+i-3]+HH[o+i-4])*.75;if(u>0)T+=u*u}e+=T}return e/Math.max(1,n)/pas};
  if(pt.length<60)return{a:0,q:0};
  const cher=b=>{let A=b,M=-1;for(let t=-22;t<=22;t++){const v=note(b+t*Math.PI/180)*(t===0?1.02:1);if(v>M){M=v;A=b+t*Math.PI/180}}const c0=A;for(let t=-4;t<=4;t++){const v=note(c0+t*Math.PI/720);if(v>M){M=v;A=c0+t*Math.PI/720}}return{A,M}};
  const p=cher(0),v=cher(Math.PI/2);return p.M*1.08>=v.M?{a:p.A,q:0,p:p.M,v:v.M}:{a:v.A,q:1,p:p.M,v:v.M};
}
function tourne(src,a,k,zone){
  const w=src.width,h=src.height,ca=Math.abs(Math.cos(a)),sa=Math.abs(Math.sin(a)),W=w*ca+h*sa,H=w*sa+h*ca,z=zone||{x:0,y:0,w:W,h:H},c=document.createElement('canvas');c.width=Math.max(8,Math.round(z.w*k));c.height=Math.max(8,Math.round(z.h*k));
  const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);x.setTransform(k,0,0,k,-z.x*k,-z.y*k);x.translate(W/2,H/2);x.rotate(-a);x.drawImage(src,-w/2,-h/2);x.setTransform(1,0,0,1,0,0);return{c,W,H};
}
async function lirePhoto(src,opt){
  opt=opt||{};const dit=opt.dit||(()=>0),nat=opt.nat||1;dit(.02);await pause();
  const D0=performance.now(),ES=[],S=sens(src);await pause();let best=null,jn=0;
  const essai=async(a,p0,p1,bas,nr)=>{
    const D=Math.max(src.width*Math.abs(Math.cos(a))+src.height*Math.abs(Math.sin(a)),src.width*Math.abs(Math.sin(a))+src.height*Math.abs(Math.cos(a)));
    let k=Math.min(1,2400/D),T=tourne(src,a,k),E=encre(T.c);await pause();jn=E.jaune;E.terne=E.jaune;E.jaune=E.jaune&&bas;let EE=E;let L=lignes(E,nr),no=0;
    if(!L.length){const Q=lignes(E,1);if(Q.length&&Q.length<45){L=Q;no=1}}
    if(L.length){
      const H=L[0].H,m=2.2*H,x0=Math.max(0,Math.min(...L.map(l=>l.x))-m),y0=Math.max(0,Math.min(...L.map(l=>l.y))-m),x1=Math.min(T.c.width,Math.max(...L.map(l=>l.x+l.w))+m),y1=Math.min(T.c.height,Math.max(...L.map(l=>l.y+l.h))+m);
      let q=k*Math.max(.6,Math.min(2.6,68/H));const zw=(x1-x0)/k,zh=(y1-y0)/k;q=Math.min(q,Math.sqrt(5.6e6/(zw*zh)));
      if(q/k>1.15||q/k<.8){T=tourne(src,a,q,{x:x0/k,y:y0/k,w:zw,h:zh});EE=null}
    }
    const r=await analyser(T.c,Object.assign({},opt,{bas,nr,E:EE,net:L.length?L[0].H/k*nat:99,dit:v=>dit(p0+(p1-p0)*v)}));r.cv=T.c;r.a=a;ES.push([nr||0,+a.toFixed(2),r.top,+(r.tot||0).toFixed(2),r.n,Math.round(performance.now()-D0)]);return r;
  };
  const fort=r=>r.enNoir?opt.ex?r.tot>.5:r.tot>1&&r.pts>=.14&&r.marge>1.3:opt.ex?r.pts>=.1&&r.part>.3:r.pts>=.13&&r.marge>1.25&&r.part>=.5&&(r.n>2||r.pts>=.27);
  best=await essai(S.a,.04,.7);
  if(jn&&!fort(best)||jn&&best.part<.85){const r=await essai(S.a,.6,.75,1);if(r.tot*Math.min(1,r.part+.2)>best.tot*Math.min(1,best.part+.2))best=r}
  const large=r=>!opt.zone&&r&&r.n&&r.tot>1&&r.pts>=.14&&r.marge>1.3;
  if(!opt.zone&&!fort(best)){const r=await essai(S.a,.62,.86,0,2);r.enNoir=1;if(large(r)&&r.tot>best.tot*1.2||opt.ex&&r.tot>best.tot*1.2)best=r}
  if(opt.zone){const r=await essai(S.a,.6,.75,0,1);if(r.tot>best.tot)best=r}
  if(!fort(best)){const r=await essai(S.a+Math.PI,.7,.9);if(r.tot>best.tot)best=r}
  if(!fort(best)&&S.q!==undefined&&Math.max(S.p,S.v)<1.5*Math.min(S.p,S.v)){const b=S.a+(S.q?-1:1)*Math.PI/2,r=await essai(b,.9,.97);if(r.tot>best.tot)best=r;if(!fort(best)){const t=await essai(b+Math.PI,.9,.97);if(t.tot>best.tot)best=t}if(!opt.zone&&!fort(best)){const t=await essai(b,.92,.98,0,2);t.enNoir=1;if(fort(t)&&t.tot>best.tot)best=t}}
  best.sur=fort(best);best.es=ES;dit(1);return best;
}
function juger(l,e,j,t,P,o){
  const a=e.a[j],n=l.f.n;if(!t){let b=9;ecr(a).forEach(u=>{const d=cl(l,u,P)/n;if(d<b){b=d;t=u}});if(!t)t=a.b||a.t}
  const d0=cl(l,t,P);if(o.terne)return{ex:e,j,t,a,d:d0/n,v:null,fv:'',pt:0,l,s:'voir'};
  let bv=null;variantes(t).forEach(v=>{const d=cl(l,v.t,P)-d0;if(!bv||d<bv.d)bv={d,...v}});
  const fl=o.net!==undefined&&o.net<42?2.4:1;let v=bv&&bv.d<fl*(/؟./.test(a.t)?-4:t.trim().endsWith(bv.w)?bv.k==='fin'?-1:-1.5:-2.2)?bv:null;const fi=finale(l),z=t.replace(/\s*؟$/,'').slice(-1);let fv='',pt=0;
  if(fi&&l.H>50&&/ة[\u064B-\u0650]?$/.test(t)&&!fi.pts)pt='ة';
  if(!pt&&!v&&l.H>50&&/[شثة]/.test(t)){const m=details(l,t,P[0]).find(x=>!x.n);if(m)pt=m.c}
  if(!v&&fi&&fi.c&&fi.c!=='?'&&/[\u064B-\u0650]/.test(z)&&fi.c!==z&&!/؟$/.test(t)&&!(fi.c==='\u064E'&&z==='\u064B'))fv=fi.c;
  if(!v&&!fv&&fi&&!fi.c&&/[\u064C\u064F]/.test(z)&&l.H>50)fv='0';
  return{ex:e,j,t,a,d:d0/n,v,fv,pt,l,s:d0/n>.6||o.doute?'flou':v?'faute':fv?'fin':pt?'pts':'ok'};
}
async function analyser(cv,opt){
  opt=opt||{};const P=await polices(),dit=opt.dit||(()=>0);dit(.05);await pause();
  const E=opt.E||encre(cv);await pause();E.terne=E.terne||E.jaune;E.jaune=E.jaune&&opt.bas;let L=lignes(E,opt.nr),noir=0;if(!opt.nr&&(!L.length||L.length===1&&L[0].lar<2)){const Q=lignes(E,1);if(Q.length>L.length&&Q.length<40){L=Q;noir=1}}dit(.2);await pause();
  if(!L.length)return{ex:null,l:[],tot:0,pts:0,part:0};
  L.forEach(l=>{l.f=traits(l.m,l.w,l.h)});
  let RG=null,V=L.filter(l=>l.f);
  if(opt.nr===2){RG=rangees(V);for(const z of RG){z.c.forEach(l=>{if(!l.f)l.f=traits(l.m,l.w,l.h)});z.c=z.c.filter(l=>l.f&&l.lar>1);await pause()}RG=RG.filter(z=>z.c.length);V=RG.flatMap(z=>z.c)}
  if(!V.length)return{ex:null,l:[],tot:0,pts:0,part:0};const NL=RG?RG.length:V.length;
  let EX=cle();if(opt.ex)EX=EX.filter(e=>e.id===opt.ex);else if(opt.l)EX=EX.filter(e=>e.l===opt.l);
  const cand=EX.map(e=>{
    const g=V.map(l=>{let b=9;e.a.forEach(a=>ecr(a).forEach(t=>{const r=Math.abs(Math.log(largeur(t)/l.lar));if(r<b)b=r}));return Math.max(0,.4-b)}).sort((a,b)=>b-a).slice(0,e.a.length);
    return{e,s:-g.reduce((a,b)=>a+b,0)/Math.sqrt(Math.max(3,Math.min(V.length,e.a.length)))};
  }).sort((a,b)=>a.s-b.s);
  const R=[],vu=new Set();let fini=0;const gain=x=>x.p.reduce((s,[i,j])=>s+SAUT-x.co[i][j].d,0);
  const essai=async(li,d0,d1)=>{
    for(let c=0;c<li.length;c++){
      const e=li[c];if(vu.has(e.id))continue;vu.add(e.id);const co=[];
      const mes=(l,a)=>{let b={d:9,t:a.b||a.t,l};ecr(a).forEach(t=>{const r=Math.log(largeur(t)/l.lar);if(Math.abs(r)>(RG?.32:.5))return;const d=cl(l,t,[P[0]],.7)/l.f.n;if(d<b.d)b={d,t,l}});return b};
      for(let i=0;i<NL;i++)co.push(e.a.map(a=>{if(!RG)return mes(V[i],a);let b=null;RG[i].c.forEach(l=>{const q=mes(l,a);if(!b||q.d<b.d-(l.g0<b.l.g0-l.H?-.07:.03))b=q});return b}));
      R.push({e,co,...chemin(co,e.a.length)});
      dit(d0+(d1-d0)*c/li.length);await pause();
      if(!opt.ex&&c>5&&!fini){const w=R.find(x=>x.p.length>2&&gain(x)/x.p.length>.25&&gain(x)>1.4&&new Set(x.p.map(([i,j])=>x.co[i][j].t)).size>3);if(w){fini=1;break}}
    }
  };
  await essai(cand.slice(0,opt.ex?1:RG?75:Math.max(26,Math.round(400/V.length))).map(c=>c.e),.2,.65);
  R.sort((a,b)=>gain(b)-gain(a));
  if(!opt.ex&&!opt.l&&R.length){const l0=R[0].e.l;await essai(EX.filter(e=>Math.abs(e.l-l0)<1),.65,.8);opt.pres=l0}
  dit(.82);await pause();
  let G=blocs(R,NL,opt);const out=[];
  if(noir&&!opt.ex){const k=G.reduce((a,g)=>a+g.p.length,0),z=G.reduce((a,g)=>a+g.gain,0);if(k<.6*V.length||z<.13*k)G=[]}
  for(const g of G){
    for(const[i,j]of g.p)out.push(juger(g.co[i][j].l,g.e,j,g.co[i][j].t,P,{net:opt.net,terne:E.terne||!!RG,doute:g.co[i].some((c,k)=>k!==j&&c.d<g.co[i][j].d-(V.length<3?0:.06)&&NV(c.t)!==NV(g.co[i][j].t))}));
    dit(.9);await pause();
  }
  const pris=new Set(out.map(o=>o.l));if(!RG)V.forEach(l=>{if(!pris.has(l))out.push({ex:null,l})});
  out.sort((a,b)=>a.l.y-b.l.y);dit(1);
  return{ex:G.map(g=>g.e),l:out,marge:(()=>{const G0=G.length?gain(R[0]):0,o=R.find(r=>!G.some(g=>g.e===r.e));return G0/Math.max(.05,o?gain(o):0)})(),top:R.slice(0,4).map(r=>[r.e.id,+gain(r).toFixed(2)]),n:NL,noir,terne:!!E.terne,net:opt.net,tot:G.reduce((a,g)=>a+g.gain,0),pts:G.length?G.reduce((a,g)=>a+g.gain,0)/G.reduce((a,g)=>a+g.p.length,0):0,part:G.reduce((a,g)=>a+g.p.length,0)/NL};
}
const SAUT=.62;
function chemin(co,m,sel){
  const n=co.length,D=[],B=[];
  for(let i=0;i<=n;i++){D.push(new Float32Array(m+1).fill(1e9));B.push(new Int8Array(m+1))}
  for(let j=0;j<=m;j++)D[0][j]=0;
  for(let i=1;i<=n;i++)for(let j=0;j<=m;j++){
    let v=D[i-1][j]+SAUT,b=1;
    if(j>0){const w=D[i-1][j-1]+Math.min(co[i-1][j-1].d,9);if(w<v){v=w;b=2}if(D[i][j-1]+.004<v){v=D[i][j-1]+.004;b=3}}
    D[i][j]=v;B[i][j]=b;
  }
  let j=0;for(let k=1;k<=m;k++)if(D[n][k]<D[n][j])j=k;
  const s=D[n][j]/n,p=[];let i=n;
  while(i>0){const b=B[i][j];if(b===2){p.push([i-1,j-1]);i--;j--}else if(b===3)j--;else i--}
  return{s,p:p.reverse()};
}
function blocs(R,n,opt){
  const g=[],pris=new Set();let r=R.slice();
  for(let k=0;k<4&&r.length;k++){
    const z=r.map(x=>{const p=x.p.filter(([i])=>!pris.has(i));let gain=0;p.forEach(([i,j])=>gain+=SAUT-x.co[i][j].d);if(k>0&&opt.pres&&x.e.l!==opt.pres)gain*=.5;return{e:x.e,co:x.co,p,gain}}).sort((a,b)=>b.gain-a.gain)[0];
    if(!z||z.p.length<(opt.ex||n<3?1:2)||(k>0&&z.gain<(opt.nr===2?.15:.12)*z.p.length)||k>0&&opt.nr===2&&z.gain<.3*g[0].gain)break;
    g.push(z);z.p.forEach(([i])=>pris.add(i));r=r.filter(x=>x.e!==z.e);if(opt.ex)break;
  }
  return g;
}
async function ouvrir(file){
  const u=URL.createObjectURL(file);
  try{const im=new Image();await new Promise((k,n)=>{im.onload=k;im.onerror=n;im.src=u});if(im.decode)await im.decode().catch(()=>0);return toile(im,im.naturalWidth,im.naturalHeight)}finally{URL.revokeObjectURL(u)}
}
function toile(im,w,h,r){
  r=r||{x:0,y:0,w:1,h:1};const sw=w*r.w,sh=h*r.h,k=Math.min(1,2576/Math.max(sw,sh)),c=document.createElement('canvas');c.width=Math.round(sw*k);c.height=Math.round(sh*k);
  const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(im,w*r.x,h*r.y,sw,sh,0,0,c.width,c.height);return c;
}

const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const AR='font-family:var(--font-ar);direction:rtl;text-align:right;line-height:1.9';
const nom=e=>'Leçon '+e.l+(e.p?' ('+({A:'أ',B:'ب',C:'ج'})[e.p]+')':'')+(/^\d+$/.test(e.e)?' · Exercice '+e.e:'');
const surl=h=>esc(h).replace(/\[([^\]]+)\]/g,'<b style="font-weight:400;color:var(--accent,inherit);border-bottom:2px solid currentColor">$1</b>');
const VO={'\u064C':'deux damma ـٌ','\u064F':'damma ـُ','\u0650':'kasra ـِ','\u064D':'deux kasra ـٍ','\u064E':'fatha ـَ','\u064B':'deux fatha ـً'};
const ST={ok:['Correspond','var(--good,#1d6b3a)'],faute:['Différence trouvée','var(--bad,#b3261e)'],fin:['Regarde la fin','var(--warn,#8a5a00)'],pts:['Regarde les points','var(--warn,#8a5a00)'],flou:['Mal lu','var(--warn,#8a5a00)'],voir:['Compare toi-même','var(--warn,#8a5a00)'],juste:['Juste','var(--good,#1d6b3a)'],non:['À revoir','var(--bad,#b3261e)']};
const FX={ok:'#1d6b3a',juste:'#1d6b3a',faute:'#b3261e',non:'#b3261e',fin:'#8a5a00',pts:'#8a5a00',flou:'#8a5a00',voir:'#8a5a00'};
const KH='perso.medphoto';
const lire=()=>{try{const v=JSON.parse(localStorage.getItem(KH)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}};
let TOUT=0,Z=null,BOX=null,SRC=null,RES=null,BUSY=0;
function dire(x){
  const v=x.v;
  if(x.s==='faute')return v.k==='fem'?'On dirait « <span lang="ar" dir="rtl">'+esc(v.w)+'</span> » : le ة du féminin semble manquer.':v.k==='fin'?'La fin du mot « <span lang="ar" dir="rtl">'+esc(x.t.split(' ')[v.i])+'</span> » ressemble plutôt à '+(VO[v.w.slice(-1)]||'une autre voyelle')+'.':'On dirait « <span lang="ar" dir="rtl">'+esc(v.w)+'</span> » au lieu de « <span lang="ar" dir="rtl">'+esc(x.t.split(' ')[v.i])+'</span> ».';
  if(x.s==='fin'&&x.fv==='0')return'Je ne vois pas la dernière voyelle au-dessus du mot.';
  if(x.s==='fin')return'La dernière voyelle ressemble à '+VO[x.fv]+'.';
  if(x.s==='pts')return'Je ne vois pas les points du <span lang="ar">'+x.pt+'</span>.';
  if(x.s==='voir')return RES.enNoir?'':'La lumière est trop jaune pour vérifier les voyelles.';
  if(x.s==='flou')return'L\'écriture est difficile à lire ici : compare toi-même.';
  return'';
}
function options(sel){let l=0,h='';cle().forEach(e=>{if(e.l!==l){if(l)h+='</optgroup>';l=e.l;h+='<optgroup label="Leçon '+l+'">'}h+='<option value="'+e.id+'"'+(sel===e.id?' selected':'')+'>'+esc(nom(e).replace(/^Leçon \d+ ?/,'').replace(/^· /,'')||'')+(/^\d+$/.test(e.e)?' : ':'')+esc(e.t)+'</option>'});return h+(l?'</optgroup>':'')}
function vignette(l){
  const m=Math.round(l.H*.2),x=Math.max(0,l.x-m),y=Math.max(0,l.y+Math.round(l.H*.15)),w=Math.min(RES.cv.width-x,l.w+2*m),h=Math.min(RES.cv.height-y,l.h-Math.round(l.H*.25)),c=document.createElement('canvas'),k=Math.min(1,900/w);
  c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(RES.cv,x,y,w,h,0,0,c.width,c.height);c.style.cssText='display:block;max-width:100%;max-height:120px;height:auto;margin-left:auto;border-radius:8px';c.setAttribute('role','img');c.setAttribute('aria-label','Ta ligne sur la photo');return c;
}
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(h!==undefined)e.innerHTML=h;return e};
function bouton(t,f,c){const b=el('button',c||'flex:1;min-height:46px;padding:0 8px;font-size:15px');b.type='button';b.className='btn';b.textContent=t;b.onclick=f;return b}
function garder(){const y=window.scrollY;noter();rendu();suivi();window.scrollTo(0,y)}
async function placer(x,v){
  const i=RES.l.indexOf(x);if(i<0)return;
  if(v==='')RES.l[i]={ex:null,l:x.l};else{const[id,j]=v.split('#'),e=cle().find(q=>q.id===id);if(!e)return;const P=await polices();RES.l[i]=Object.assign(juger(x.l,e,+j,'',P,{net:RES.net,terne:RES.terne}),{main:1});if(!RES.ex.includes(e))RES.ex.push(e)}
  RES.ex=RES.ex.filter(e=>RES.l.some(q=>q.ex===e));garder();
}
function numeros(x){
  const E=RES.ex.length?RES.ex:[],s=el('select','width:100%;margin-top:8px');s.className='search sel';s.setAttribute('aria-label','Numéro de cette ligne dans le livre');
  let h='<option value="" disabled'+(x.ex?'':' selected')+'>Choisir le numéro</option>';E.forEach(e=>{h+='<optgroup label="'+esc(nom(e))+'">'+e.a.slice(0,90).map((a,j)=>'<option value="'+e.id+'#'+j+'"'+(x.ex===e&&x.j===j?' selected':'')+'>'+(j+1)+'. '+esc(a.b||a.t)+'</option>').join('')+'</optgroup>'});
  if(x.ex)h+='<option value="">Aucune de ces réponses</option>';s.innerHTML=h;s.onchange=()=>placer(x,s.value);return s;
}
function carte(x){
  const e=x.ex,s=etat(x),bon=s==='ok'||s==='juste',d=el('div','border-left:4px solid '+ST[s][1]);d.className='phl phx';d.dataset.i=RES.l.indexOf(x);
  d.appendChild(el('div','','<div class="phs9">'+num(e,x.j)+'<b style="color:'+ST[s][1]+'">'+(bon?'✓ ':'')+(e.libre&&!bon&&s!=='non'?'Autre réponse ?':ST[s][0])+'</b></div>'));
  d.appendChild(el('span','','Ton écriture')).className='phk';d.appendChild(vignette(x.l));
  if(!x.moi&&dire(x))d.appendChild(el('p','margin:6px 0 0;font-size:15px',dire(x)));
  d.appendChild(el('span','',e.libre?'Exemple de réponse':'Réponse')).className='phk';const q=el('div','',surl(x.a.h));q.lang='ar';q.dir='rtl';q.className='pha9';d.appendChild(q);if(x.a.fr){const t=el('p','',esc(x.a.fr));t.className='phf';d.appendChild(t)}
  const m=el('details','','<summary>Ce n\'est pas ça ?</summary>');m.addEventListener('toggle',()=>{if(!m.open||m.querySelector('select'))return;const b=el('div','display:flex;gap:8px;margin-top:4px');
  [['juste','C\'est juste'],['non','J\'ai une faute']].forEach(([k,l])=>{const u=bouton(l,()=>{x.moi=x.moi===k?'':k;x.vu=1;garder()},'flex:1;min-height:46px;padding:0 8px;font-size:15px'+(x.moi===k?';border-color:'+ST[k][1]+';font-weight:700':''));u.setAttribute('aria-pressed',x.moi===k?'true':'false');b.appendChild(u)});m.appendChild(b);m.appendChild(numeros(x))});d.appendChild(m);return d;
}
function plan(){
  const c=RES.cv,L=RES.l;if(!L.length)return null;const H=L[0].l.H,x0=Math.max(0,Math.min(...L.map(x=>x.l.x))-1.9*H),y0=Math.max(0,Math.min(...L.map(x=>x.l.y))),x1=Math.min(c.width,Math.max(...L.map(x=>x.l.x+x.l.w))+H),y1=Math.min(c.height,Math.max(...L.map(x=>x.l.y+x.l.h))),w=x1-x0,h=y1-y0,k=Math.min(1,1000/w),z=document.createElement('canvas');
  z.width=Math.round(w*k);z.height=Math.round(h*k);{const g=z.getContext('2d');g.drawImage(c,x0,y0,w,h,0,0,z.width,z.height);if(!TOUT&&(RES.sur||RES.oui)&&L.some(x=>x.ex)){g.fillStyle='rgba(255,255,255,.72)';g.beginPath();g.rect(0,0,z.width,z.height);L.forEach(x=>{const a=(x.l.x-x0-H*.2)*k,b=(x.l.y+x.l.h*.14-y0)*k,W=(x.l.w+H*.4)*k,T=x.l.h*.74*k;g.moveTo(a,b);g.lineTo(a,b+T);g.lineTo(a+W,b+T);g.lineTo(a+W,b);g.closePath()});g.fill('evenodd')}}z.style.cssText='display:block;width:100%;height:auto';z.setAttribute('role','img');z.setAttribute('aria-label','Ta photo avec les lignes lues');
  const o=el('div','position:relative;border-radius:14px;overflow:hidden;margin-top:12px;border:1px solid var(--line)');o.className='phm';o.appendChild(z);
  const su=RES.sur||RES.oui;L.forEach((y,i)=>{const x=su?y:{l:y.l},s=x.ex?etat(x):'',q=x.ex?FX[s]:'#5b5b66',bon=s==='ok'||s==='juste',b=el('button','position:absolute;left:'+(100*(x.l.x-x0-H*.2)/w)+'%;top:'+(100*(x.l.y+x.l.h*.2-y0)/h)+'%;width:'+(100*(x.l.w+H*.4)/w)+'%;height:'+(100*x.l.h*.62/h)+'%;min-height:0;padding:0;margin:0;border:2px '+(x.ex?'solid':'dashed')+' '+q+';border-radius:8px;background:transparent;box-shadow:0 0 0 1px rgba(255,255,255,.6)','<span style="position:absolute;right:100%;margin-right:3px;top:50%;transform:translateY(-50%);white-space:nowrap;min-width:20px;padding:0 4px;height:20px;border-radius:7px;background:'+q+';color:#fff;font:700 13px/20px system-ui,sans-serif;text-align:center">'+(x.ex?(bon?'✓':'!')+(x.ex.num?' '+(x.j+1):''):'?')+'</span>');b.type='button';b.setAttribute('aria-label',(x.ex?(x.ex.num?'Numéro '+(x.j+1)+' : ':'')+ST[s][0]:'Ligne non reconnue'));b.onclick=()=>{const t=BOX.querySelector('.phx[data-i="'+i+'"]');if(!t)return;const p=t.closest('details.phg');if(p)p.open=true;t.scrollIntoView({block:'center',behavior:'smooth'})};o.appendChild(b)});
  return o;
}
function outils(o){const b=el('div','display:flex;gap:8px;margin-top:8px');b.appendChild(bouton('Entourer mon texte',zone));b.appendChild(bouton('Autre photo',()=>BOX.querySelector('input').click()));o.appendChild(b)}
function zone(){
  if(!SRC||BUSY)return;const o=BOX.querySelector('.phr');o.textContent='';let a=RES?RES.a0||0:0,T=null,R=null;
  o.appendChild(el('p','margin:14px 0 6px;font-size:16px','<b>Entoure tes réponses avec le doigt</b><br><span class="note">Prends seulement ton écriture, sans le texte imprimé.</span>'));
  const c=el('div','position:relative;border-radius:14px;overflow:hidden;border:1px solid var(--line);touch-action:none;user-select:none;-webkit-user-select:none');c.className='phz';o.appendChild(c);
  const r=el('div','position:absolute;border:3px solid #fff;outline:2px solid #1d6b3a;border-radius:6px;background:rgba(29,107,58,.14);display:none;pointer-events:none');
  const montre=()=>{T=tourne(SRC,a,Math.min(1,1100/Math.max(SRC.width,SRC.height)));T.c.style.cssText='display:block;width:100%;height:auto;pointer-events:none';c.textContent='';c.appendChild(T.c);c.appendChild(r);r.style.display='none';R=null;ok.disabled=true};
  let d=null;const pos=e=>{const q=c.getBoundingClientRect();return[Math.max(0,Math.min(1,(e.clientX-q.left)/q.width)),Math.max(0,Math.min(1,(e.clientY-q.top)/q.height))]};
  c.addEventListener('pointerdown',e=>{d=pos(e);try{c.setPointerCapture(e.pointerId)}catch(z){}e.preventDefault()});
  c.addEventListener('pointermove',e=>{if(!d)return;const p=pos(e);R={x:Math.min(d[0],p[0]),y:Math.min(d[1],p[1]),w:Math.abs(d[0]-p[0]),h:Math.abs(d[1]-p[1])};r.style.cssText+=';display:block;left:'+100*R.x+'%;top:'+100*R.y+'%;width:'+100*R.w+'%;height:'+100*R.h+'%'});
  const fin=()=>{d=null;ok.disabled=!(R&&R.w>.06&&R.h>.02)};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);
  const b=el('div','display:flex;gap:8px;margin-top:8px');b.appendChild(bouton('Tourner',()=>{a+=Math.PI/2;montre()}));
  const ok=bouton('Lire cette zone',()=>{const k=Math.min(1,Math.sqrt(6e6/(R.w*T.W*R.h*T.H))),z=tourne(SRC,a,k,{x:R.x*T.W,y:R.y*T.H,w:R.w*T.W,h:R.h*T.H});lancer(choix(),z.c)});ok.className='btn primary';b.appendChild(ok);o.appendChild(b);montre();o.scrollIntoView({block:'start',behavior:'smooth'});
}
const choix=()=>{const s=BOX&&BOX.querySelector('.phe');return s?s.value:''};
function rendu(){
  const o=BOX.querySelector('.phr');if(!o)return;o.textContent='';if(!RES)return;
  const T=RES.l.filter(x=>x.ex),D=el('div');D.setAttribute('role','status');o.appendChild(D);
  if(!T.length||!RES.sur&&!RES.oui){
    const C=(RES.top||[]).filter(x=>x[1]>.15).slice(0,3).map(x=>cle().find(e=>e.id===x[0])).filter(Boolean);
    D.innerHTML='<h2 style="margin:18px 0 4px">'+(RES.l.length?'Quel exercice est-ce ?':'Je ne vois pas d\'écriture')+'</h2><p class="note" style="margin:0">'+(RES.l.length?'J\'ai trouvé '+RES.l.length+' ligne'+(RES.l.length>1?'s':'')+', mais je ne suis pas sûr de l\'exercice.':'Rapproche-toi, évite l\'ombre, ou choisis l\'exercice en haut : les réponses et leur traduction s\'affichent.')+'</p>';
    const m=plan();if(m)o.appendChild(m);
    if(RES.l.length){C.forEach(e=>o.appendChild(bouton(nom(e)+' : '+e.t,()=>{const s=BOX.querySelector('.phe');s.value=e.id;lancer(e.id,RES.src)},'display:block;width:100%;min-height:50px;margin-top:8px;padding:8px 12px;font-size:15px;text-align:left')));const s=el('select','width:100%;margin-top:8px');s.className='search sel';s.setAttribute('aria-label','Choisir l\'exercice');s.innerHTML='<option value="">Un autre exercice…</option>'+options('');s.onchange=()=>{if(!s.value)return;BOX.querySelector('.phe').value=s.value;lancer(s.value,RES.src)};o.appendChild(s)}
    outils(o);return;
  }
  const c=T.filter(x=>/^(ok|juste)$/.test(etat(x))).length,N=RES.l.filter(x=>!x.ex);
  D.innerHTML='<h2 style="margin:18px 0 4px">'+(RES.terne&&!c||RES.enNoir&&!c?T.length+' réponses retrouvées':c+' sur '+T.length+' correspondent')+'</h2><p class="note" style="margin:0">'+(RES.enNoir?'<b>Pas de stylo bleu sur la page.</b> J\'ai retrouvé ta colonne, mais je ne peux pas vérifier tes voyelles : compare avec la réponse.':RES.terne?'<b>Lumière trop jaune.</b> J\'ai retrouvé l\'exercice, mais pas vérifié les voyelles. Reprends près d\'une fenêtre pour ça.':'Ton écriture est mise en avant, le texte du livre est estompé. Relis quand même les voyelles au milieu des mots : une faute peut m\'échapper.')+'</p>';
  const m=plan();if(m){o.appendChild(m);const b=bouton(TOUT?'Voir seulement mon écriture':'Voir toute la page',()=>{TOUT=TOUT?0:1;const y=window.scrollY;rendu();window.scrollTo(0,y)},'width:100%;min-height:46px;margin-top:8px;font-size:15px');o.appendChild(b)}outils(o);
  RES.ex.slice().sort((a,b)=>Math.min(...T.filter(x=>x.ex===a).map(x=>x.l.y))-Math.min(...T.filter(x=>x.ex===b).map(x=>x.l.y))).forEach(e=>{
    const h=el('h2','margin:24px 0 0');h.textContent=nom(e);o.appendChild(h);const p=el('p','margin:2px 0 8px');p.className='note';p.textContent=e.t+(e.libre?'. Plusieurs réponses sont possibles.':'');o.appendChild(p);
    const k=el('div','');k.className='card phc9';const Y=T.filter(x=>x.ex===e),vus=e.a.map((a,i)=>Y.filter(x=>x.j===i)),gr=e.a.length>40;let saut=0;
    e.a.forEach((a,i)=>{if(vus[i].length){vus[i].forEach(x=>k.appendChild(carte(x)))}else if(gr)saut++;else{const q=el('div','',ligneCle(e,i)+'<p class="note phm9">'+(i===0&&/modèle/.test(e.t)?'Le modèle du livre.':'Je n\'ai pas vu ta réponse.')+'</p>');k.appendChild(q)}});o.appendChild(k);
    if(saut){const n=el('details','padding:10px 14px;margin-top:8px','<summary style="min-height:44px;display:flex;align-items:center">Les '+saut+' autres réponses</summary>'+e.a.map((a,i)=>vus[i].length?'':ligneCle(e,i)).join(''));n.className='card';o.appendChild(n)}
  });
  if(N.length){const h=el('h3','margin:22px 0 2px;font-size:18px');h.textContent='Lignes non reconnues ('+N.length+')';o.appendChild(h);N.forEach(x=>{const d=el('div','padding:12px 14px;margin-top:8px');d.className='card phx';d.dataset.i=RES.l.indexOf(x);d.appendChild(vignette(x.l));d.appendChild(numeros(x));d.appendChild(bouton('Ignorer cette ligne',()=>{RES.l=RES.l.filter(y=>y!==x);garder()},'width:100%;min-height:46px;margin-top:8px;font-size:15px'));o.appendChild(d)})}
}
const num=(e,i)=>'<b class="phn">'+(i+1)+'</b>';
const ligneCle=(e,i)=>'<div class="phl"><div class="pht">'+num(e,i)+'<span lang="ar" dir="rtl" class="pha9">'+surl(e.a[i].h)+'</span></div>'+(e.a[i].fr?'<p class="phf">'+esc(e.a[i].fr)+'</p>':'')+'</div>';
const etat=x=>x.moi||x.s;
function noter(){
  if(!RES||!RES.k||!RES.sur&&!RES.oui)return;const T=RES.l.filter(x=>x.ex);if(!T.length)return;
  const L=lire().filter(x=>x.k!==RES.k);L.unshift({k:RES.k,d:new Date().toISOString().slice(0,10),e:RES.ex.map(e=>e.id),n:T.length,b:T.filter(x=>etat(x)==='ok'||etat(x)==='juste').length,f:T.filter(x=>/^(faute|fin|pts|non)$/.test(etat(x))&&!(x.ex.libre&&x.moi!=='non')).map(x=>x.ex.id+'#'+x.j)});
  try{localStorage.setItem(KH,JSON.stringify(L.slice(0,60)))}catch(e){}
}
function suivi(){
  const o=BOX.querySelector('.phs');if(!o)return;const L=lire();if(!L.length){o.innerHTML='';return}
  const C={};cle().forEach(e=>C[e.id]=e);const q=new Map();
  L.slice().reverse().forEach(x=>{(x.e||[]).forEach(id=>{for(const k of[...q.keys()])if(k.indexOf(id+'#')===0)q.delete(k)});(x.f||[]).forEach(k=>q.set(k,1))});
  const F=[...q.keys()].reverse().map(k=>{const[a,j]=k.split('#'),e=C[a];return e&&e.a[j]?{e,a:e.a[j],j:+j}:null}).filter(Boolean);
  o.innerHTML=(F.length?'<details class="card" style="padding:10px 14px;margin-top:12px"><summary>À refaire sur papier ('+F.length+')</summary><p class="note" style="margin:6px 0">Refais-les dans ton cahier avec le livre, puis touche pour voir la réponse.</p>'+F.slice(0,30).map(x=>'<details style="border-top:1px solid var(--line);padding:8px 0"><summary>'+esc(nom(x.e))+(x.e.num?', n° '+(x.j+1):'')+'</summary><div lang="ar" style="'+AR+';font-size:24px">'+surl(x.a.h)+'</div></details>').join('')+'</details>':'')+'<details class="card" style="padding:10px 14px;margin-top:8px"><summary>Mes pages corrigées ('+L.length+')</summary>'+L.slice(0,20).map(x=>'<div style="display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--line);padding:8px 0;font-size:15px"><span>'+(x.e||[]).map(i=>C[i]?esc(nom(C[i])):'').filter(Boolean).join('<br>')+'</span><span class="note" style="white-space:nowrap">'+esc(String(x.d||'').split('-').reverse().slice(0,2).join('/'))+' · '+(+x.b||0)+'/'+(+x.n||0)+'</span></div>').join('')+'</details>';
}
let PCT=0;
function barre(v){PCT=v;const p=BOX&&BOX.querySelector('.php');if(p){p.hidden=!BUSY;p.firstElementChild.style.width=Math.max(4,Math.round(v*100))+'%'}}
async function lancer(id,cv){
  if(!SRC||BUSY)return;BUSY=1;RES=null;barre(0);BOX.querySelector('.phr').textContent='';boutons(true);let q=null;const src=cv||SRC;
  try{q=await lirePhoto(src,{ex:id||'',zone:!!cv&&cv!==SRC,dit:barre})}catch(e){}
  BUSY=0;barre(1);if(!BOX)return;boutons(false);const h=BOX.querySelector('.phr');if(!h)return;
  if(!q){h.innerHTML='<p role="alert" class="note" style="margin-top:12px">La lecture a échoué. Reprends la photo ou réessaie.</p>';outils(h);return}
  q.k=SRC.k=SRC.k||Date.now();q.src=src;q.oui=!!id&&q.l.some(x=>x.ex);q.a0=cv?0:q.a;RES=q;noter();rendu();suivi();if(h.isConnected&&h.scrollIntoView)h.scrollIntoView({block:'start',behavior:'smooth'});
}
function boutons(o){BOX.querySelectorAll('.pha,.phe').forEach(b=>b.disabled=o)}
const CSS9='.phl{padding:12px 14px;border-top:1px solid var(--line)}.card.phc9{padding:0;overflow:hidden}.phc9>:first-child,.phc9>:first-child>.phl{border-top:0}.pht{display:flex;gap:12px;align-items:baseline;justify-content:space-between}.phs9{display:flex;gap:10px;align-items:center;font-size:15px}.phn{flex:none;min-width:28px;height:28px;border-radius:9px;background:var(--line);font-size:15px;line-height:28px;text-align:center}.pha9{display:block;font-family:var(--font-ar);direction:rtl;text-align:right;font-size:25px;line-height:1.8;overflow-wrap:anywhere}.phf{margin:2px 0 0;font-size:16px;line-height:1.4}.phk{display:block;margin-top:8px;font-size:13px;color:var(--muted)}.phm9{margin:0;padding:0 14px 12px}.phx details summary{min-height:44px;display:flex;align-items:center;font-size:15px;color:var(--muted)}';
function vue(box,o){
  if(!document.getElementById('phcss')){const s=document.createElement('style');s.id='phcss';s.textContent=CSS9;document.head.appendChild(s)}
  BOX=box;Z=o||{};const av=box.querySelector('.phe')?choix():Z.e||'';
  box.innerHTML='<input type="file" accept="image/*" hidden aria-label="Photo de l\'exercice"><label class="note" style="display:block;margin-bottom:4px">Exercice<select class="search sel phe" style="display:block;width:100%;margin-top:4px"><option value="">Reconnaître tout seul</option>'+options(av)+'</select></label><button type="button" class="btn primary pha" style="width:100%;min-height:54px;margin-top:8px">Prendre ou choisir une photo</button><p class="note" style="margin:8px 0 0">Au stylo bleu, l\'appli sépare ton écriture du texte du livre et la vérifie. Lumière du jour, sans ombre. Page encore vide ? Choisis l\'exercice : les réponses et leur traduction s\'affichent tout de suite. La photo reste sur ton téléphone et n\'est pas gardée.</p><div class="phq"></div><div class="php" hidden style="height:8px;border-radius:4px;background:var(--line);overflow:hidden;margin-top:12px"><i style="display:block;height:100%;width:4%;background:var(--accent,currentColor);border-radius:4px;transition:width .2s"></i></div><div class="phr"></div><div class="phs"></div>';
  const f=box.querySelector('input'),S=box.querySelector('.phe');
  box.querySelector('.pha').onclick=()=>f.click();
  f.onchange=async()=>{const x=f.files&&f.files[0];f.value='';if(!x)return;try{SRC=await ouvrir(x)}catch(e){box.querySelector('.phr').innerHTML='<p role="alert" class="note" style="margin-top:12px">Cette image ne s\'ouvre pas.</p>';return}RES=null;lancer(choix())};
  const rep=()=>{const q=box.querySelector('.phq'),e=S.value&&cle().find(x=>x.id===S.value);q.innerHTML=e?'<details class="card" style="padding:10px 14px;margin-top:12px"><summary style="min-height:44px;display:flex;align-items:center"><b>Voir les '+e.a.length+' réponses et leur traduction</b></summary>'+(e.libre?'<p class="note">Exemples : d\'autres réponses sont possibles.</p>':'')+e.a.map((a,i)=>ligneCle(e,i)).join('')+'</details>':''};rep();
  S.onchange=()=>{Z.choisi&&Z.choisi(S.value);rep();if(SRC)lancer(S.value,RES&&RES.src)};
  boutons(!!BUSY);if(BUSY)barre(PCT);if(RES)rendu();suivi();
}
window.PersoPhoto={nom,surl,ligneCle,tourne,sens,lirePhoto,details,vue,cl,finale,cle,analyser,ouvrir,toile,encre,lignes,traits,modele,cout,polices,variantes};
})();
