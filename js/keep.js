'use strict';
// Keep people's history safe without accounts:
// 1) a daily copy of the app's saved data in IndexedDB, put back automatically if the browser's quick storage
//    (localStorage) is emptied on its own;
// Runs before core.js so a restore happens before the app reads its data.
// 0) answers carried over in the link (#jg=… or ?jg=…) when someone hops from Instagram's browser to Chrome/Safari,
//    or opens the home-screen icon for the first time. Only fills an empty app; never overwrites.
(function(){try{const h=location.hash.match(/[#&]jg=([A-Za-z0-9_-]+)/),q=new URLSearchParams(location.search),v=(h&&h[1])||q.get('jg');if(!v)return;
 const has=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
 if(!has('bs-calc2')&&!has('bs-days')){const d=JSON.parse(decodeURIComponent(escape(atob(v.replace(/-/g,'+').replace(/_/g,'/')))));
  if(d&&typeof d=='object'&&typeof d['bs-calc2']=='string')for(const [k,x] of Object.entries(d))if(/^bs-[a-z0-9-]+$/.test(k)&&typeof x=='string')localStorage.setItem(k,x);window._jgIn=1}
 q.delete('jg');const qs=q.toString();history.replaceState(null,'',location.pathname+(qs?'?'+qs:''))}catch(e){}})();
(function(){
 const open=()=>new Promise((ok,no)=>{try{const r=indexedDB.open('jg-keep',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}});
 const get=db=>new Promise(ok=>{try{const q=db.transaction('s').objectStore('s').get('last');q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)}catch(e){ok(null)}});
 const put=(db,v)=>new Promise(ok=>{try{const t=db.transaction('s','readwrite');t.objectStore('s').put(v,'last');t.oncomplete=ok;t.onerror=ok}catch(e){ok()}});
 const LS=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
 const empty=()=>!LS('bs-calc2')&&!LS('bs-days');
 window.KEEP={snap:async()=>{try{if(empty())return;const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('bs-'))data[k]=localStorage.getItem(k)}const db=await open();await put(db,{at:Date.now(),data})}catch(e){}}};
 (async()=>{try{if(!empty())return;let once=false;try{once=sessionStorage.getItem('jg-restored')=='1'}catch(e){}if(once)return;
  const db=await open(),s=await get(db);if(!s||!s.data||!s.data['bs-calc2'])return;
  for(const [k,v] of Object.entries(s.data))if(typeof v=='string'&&k.startsWith('bs-'))localStorage.setItem(k,v);
  try{sessionStorage.setItem('jg-restored','1')}catch(e){}location.reload()}catch(e){}})();
 addEventListener('visibilitychange',()=>{if(document.visibilityState=='hidden')KEEP.snap()});
 addEventListener('pagehide',()=>KEEP.snap());
 setTimeout(()=>KEEP.snap(),4000);
})();
// No reminder card: Jay's rule (14 Dec) is no chores for users. Kept as a no-op so callers stay simple.
function renderKeep(){}
document.addEventListener('click',e=>{if(e.target.id=='bksave'){try{localStorage.setItem('bs-bkat',dkey(new Date()))}catch(z){}}},true);
