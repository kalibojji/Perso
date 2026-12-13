(function(){try{var V='perso-44',L=localStorage,now=Date.now(),lv=L.getItem('perso.core.v'),lt=+L.getItem('perso.core.snapT')||0,why=lv!==V?(lv?'maj':'premiere'):(now-lt>72e6?'auto':null);if(!why||!window.indexedDB)return;
var EX=/^(perso\.pin|perso\.ai|perso\.errlog|perso\.voix\.manque|perso\.core\..*|qt1:.*|jz1:.*|fltm:.*)$/,d={},n=0,c=0,h=2166136261,ks=[];
for(var i=0;i<L.length;i++){var k=L.key(i);if(!EX.test(k))ks.push(k)}ks.sort();
for(var j=0;j<ks.length;j++){var k2=ks[j],v=L.getItem(k2);if(v==null)continue;d[k2]=v;n++;c+=k2.length+v.length;var t=k2+'\u0000'+v+'\u0001';for(var m=0;m<t.length;m++){h^=t.charCodeAt(m);h=Math.imul(h,16777619)}}
var hx=(h>>>0).toString(16);
function done(){try{L.setItem('perso.core.v',V);L.setItem('perso.core.snapT',String(now));L.setItem('perso.core.snapH',hx)}catch(e){}}
if(!n||(why==='auto'&&L.getItem('perso.core.snapH')===hx)){done();return}
var rq=indexedDB.open('perso-core',1);rq.onupgradeneeded=function(){var db=rq.result;if(!db.objectStoreNames.contains('snap'))db.createObjectStore('snap',{keyPath:'id'})};
rq.onsuccess=function(){var db=rq.result;try{var tx=db.transaction('snap','readwrite'),st=tx.objectStore('snap');st.put({id:now,t:new Date(now).toISOString(),raison:why,de:lv||'',v:V,n:n,car:c,h:hx,page:location.pathname.split('/').pop()||'index.html',ls:d});
var cu=st.openCursor(null,'prev'),cnt={},keep={auto:7,maj:5,premiere:1,'avant-restauration':3,manuel:5};cu.onsuccess=function(){var r=cu.result;if(!r)return;var x=r.value.raison;cnt[x]=(cnt[x]||0)+1;if(cnt[x]>(keep[x]||3))r.delete();r.continue()};
tx.oncomplete=function(){done();db.close()};tx.onerror=function(){db.close()}}catch(e){db.close()}};}catch(e){}})();
