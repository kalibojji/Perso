const CH=(()=>{const N=[[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]],KD=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]],BD=[[-1,-1],[-1,1],[1,-1],[1,1]],RD=[[-1,0],[1,0],[0,-1],[0,1]];
const W=p=>p&&p===p.toUpperCase(),own=(p,w)=>p&&(W(p)===w);
function fen(f){const[b,s]=f.split(' '),B=[];b.split('/').forEach(r=>{for(const c of r){if(/\d/.test(c))for(let i=0;i<+c;i++)B.push('');else B.push(c)}});return{b:B,w:s!=='b'}}
const at=(B,r,c)=>r>=0&&r<8&&c>=0&&c<8?B[r*8+c]:undefined;
function attacked(B,sq,byW){const r=sq>>3,c=sq&7;
  for(const[a,d]of N){const p=at(B,r+a,c+d);if(p&&W(p)===byW&&p.toUpperCase()==='N')return true}
  for(const[a,d]of KD){const p=at(B,r+a,c+d);if(p&&W(p)===byW&&p.toUpperCase()==='K')return true}
  const pr=byW?r+1:r-1;for(const d of[-1,1]){const p=at(B,pr,c+d);if(p&&W(p)===byW&&p.toUpperCase()==='P')return true}
  for(const[D,T]of[[BD,'BQ'],[RD,'RQ']])for(const[a,d]of D){let i=1;for(;;){const p=at(B,r+a*i,c+d*i);if(p===undefined)break;if(p){if(W(p)===byW&&T.includes(p.toUpperCase()))return true;break}i++}}
  return false}
function inCheck(P){const k=P.b.indexOf(P.w?'K':'k');return attacked(P.b,k,!P.w)}
function pseudo(P){const B=P.b,w=P.w,M=[];
  for(let s=0;s<64;s++){const p=B[s];if(!own(p,w))continue;const r=s>>3,c=s&7,t=p.toUpperCase();
    const add=(r2,c2)=>{const q=at(B,r2,c2);if(q===undefined||own(q,w))return false;const to=r2*8+c2;if(t==='P'&&(r2===0||r2===7)){for(const pp of'QN')M.push([s,to,w?pp:pp.toLowerCase()])}else M.push([s,to]);return!q};
    if(t==='N')N.forEach(([a,d])=>add(r+a,c+d));
    else if(t==='K')KD.forEach(([a,d])=>add(r+a,c+d));
    else if(t==='P'){const dr=w?-1:1,st=w?6:1;if(at(B,r+dr,c)===''){add(r+dr,c);if(r===st&&at(B,r+2*dr,c)==='')add(r+2*dr,c)}for(const d of[-1,1]){const q=at(B,r+dr,c+d);if(q&&!own(q,w))add(r+dr,c+d)}}
    else{const D=t==='B'?BD:t==='R'?RD:BD.concat(RD);for(const[a,d]of D){let i=1;while(add(r+a*i,c+d*i))i++}}}
  return M}
function play(P,m){const b=P.b.slice();b[m[1]]=m[2]||b[m[0]];b[m[0]]='';return{b,w:!P.w}}
function legal(P){return pseudo(P).filter(m=>{const Q=play(P,m),k=Q.b.indexOf(P.w?'K':'k');return!attacked(Q.b,k,Q.w)})}
function mated(P){return inCheck(P)&&legal(P).length===0}
function mateIn(P,n){for(const m of legal(P)){const Q=play(P,m),R=legal(Q);if(!R.length){if(inCheck(Q))return m;continue}if(n>1&&R.every(r=>mateIn(play(Q,r),n-1)))return m}return null}
const sqn=s=>'abcdefgh'[s&7]+(8-(s>>3));
return{fen,legal,play,mated,inCheck,mateIn,sqn}})();
