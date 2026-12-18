'use strict';
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
// Progress hub: waist, key lifts and private progress photos, for months and years. Photos stay in this phone's
// IndexedDB and never leave it unless the person shares their own transformation card.
const PT={
 h:['Progress hub','प्रोग्रेस हब'],s:['The scale alone lies when you lose fat and build muscle together. Track waist, lifts and photos too.','फ़ैट घटे और मसल बने, तो सिर्फ़ वज़न धोखा देता है। कमर, लिफ़्ट और फ़ोटो भी ट्रैक करें।'],
 waist:['Waist','कमर'],waist_s:['At the belly button, relaxed, once a week','नाभि पर, पेट ढीला, हफ़्ते में एक बार'],cm:['cm','cm'],save:['Save','सेव'],
 lifts:['Strength','ताकत'],lifts_s:['Your heaviest set today: the weight and how many reps. Going up over the weeks = you are keeping your muscle.','आज का सबसे भारी सेट: वज़न और कितने रेप्स। हफ़्तों में बढ़े = मसल बची है।'],
 kg:['kg','kg'],reps:['reps','रेप्स'],b:['Bench press','बेंच प्रेस'],q:['Squat','स्क्वाट'],d:['Deadlift','डेडलिफ़्ट'],
 since:['since','से'],first:['First entry saved. Next one shows your change.','पहली एंट्री सेव। अगली बार बदलाव दिखेगा।'],est:['est. max','अनुमानित मैक्स'],
 photos:['Photos','फ़ोटो'],photos_s:['Same spot, same light, every 2-4 weeks. Photos never leave this phone and aren’t in the backup file.','हर 2-4 हफ़्ते, वही जगह, वही रोशनी। फ़ोटो इस फ़ोन से बाहर नहीं जातीं और बैकअप फ़ाइल में नहीं होतीं।'],
 add:['+ Add today’s photo','+ आज की फ़ोटो'],cmp:['Drag to compare','खींचकर तुलना करें'],card:['Make my transformation card','मेरा ट्रांसफ़ॉर्मेशन कार्ड बनाओ'],
 share:['Share to Story','स्टोरी पर शेयर'],dl:['Save image','इमेज सेव'],hold:['Not saving? Press and hold the picture, then Save.','सेव नहीं हो रहा? फ़ोटो को दबाकर रखें, फिर Save।'],del:['Delete this photo','यह फ़ोटो हटाएँ'],
 need2:['Add a second photo in 2-4 weeks to unlock your before/after slider and transformation card.','2-4 हफ़्ते में दूसरी फ़ोटो जोड़ें, फिर बिफ़ोर/आफ़्टर स्लाइडर और ट्रांसफ़ॉर्मेशन कार्ड खुलेगा।'],
 due:['📸 Photo day! It’s been 4 weeks. Same spot, same light.','📸 फ़ोटो डे! 4 हफ़्ते हो गए। वही जगह, वही रोशनी।'],due0:['📸 Take your Day 1 photo. In a month you’ll be glad you did.','📸 अपनी पहली दिन की फ़ोटो लें। एक महीने बाद आप खुश होंगे।'],go:['Open','खोलें'],
 bad:['Check the number','नंबर जाँचें'],day:['Day','दिन'],tr:['MY TRANSFORMATION','मेरा ट्रांसफ़ॉर्मेशन'],wt:['Weight','वज़न'],
 nophoto:['Photos can’t be saved in this browser. Open the app in Safari or Chrome.','इस ब्राउज़र में फ़ोटो सेव नहीं हो सकतीं। Safari या Chrome में खोलें।'],
 stored:['Saved on this phone only','सिर्फ़ इस फ़ोन में सेव']};
const pt=k=>PT[k][L];
// Feature drop switch: false = hidden from the public; Jay previews with ?beta=1 (remembered on that phone, ?beta=0 turns it off)
const HUB_PUBLIC=true;
try{const u=new URL(location.href);if(u.searchParams.has('beta')){localStorage.setItem('bs-beta',u.searchParams.get('beta')=='0'?'0':'1');u.searchParams.delete('beta');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash)}}catch(e){}
const hubOn=()=>{try{return HUB_PUBLIC||localStorage.getItem('bs-beta')=='1'}catch(e){return HUB_PUBLIC}};
const LIFTS=['b','q','d'];
const e1rm=(kg,r)=>r<=1?kg:kg*(1+r/30);
const fmtD=k=>{const d=new Date(k+'T00:00:00');return d.toLocaleDateString(L?'hi-IN':'en-IN',{day:'numeric',month:'short'})};
const histOf=f=>Object.keys(DAYS).sort().map(k=>[k,f(DAYS[k])]).filter(x=>x[1]!=null&&isFinite(x[1]));
const waistHist=()=>histOf(x=>+x.waist>0?+x.waist:null);
const liftHist=l=>histOf(x=>x.lf&&x.lf[l]?e1rm(+x.lf[l][0],+x.lf[l][1]):null);
function spark(h,unit,lowGood){if(h.length<2)return h.length?`<p class="hint">${pt('first')}</p>`:'';
 const v=h.map(x=>x[1]),lo=Math.min(...v),hi=Math.max(...v),pad=(hi-lo)*.15||1,t0=new Date(h[0][0]).getTime(),t1=new Date(h[h.length-1][0]).getTime()||t0+1;
 const X=k=>6+(new Date(k).getTime()-t0)/Math.max(1,t1-t0)*288,Y=y=>6+(hi+pad-y)/(hi-lo+2*pad)*52;
 const pts=h.map(([k,y])=>`${X(k).toFixed(1)},${Y(y).toFixed(1)}`).join(' ');const d=v[v.length-1]-v[0],good=lowGood?d<0:d>0;
 return`<svg class="hsv" viewBox="0 0 300 64" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="var(--y)" stroke-width="2.5" stroke-linejoin="round"/>${h.map(([k,y])=>`<circle cx="${X(k).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3" fill="var(--y)"/>`).join('')}</svg>
 <p class="hd"><b class="${d==0?'':good?'up':'dn'}">${d>0?'+':d<0?'−':''}${Math.abs(d).toFixed(1)} ${unit}</b> ${pt('since')} ${fmtD(h[0][0])}</p>`}
// ---- photos in IndexedDB
const PDB={db:null,open(){return this.db||(this.db=new Promise((ok,no)=>{try{const r=indexedDB.open('jg-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p',{keyPath:'d'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}))},
 async tx(mode,fn){const db=await this.open();return new Promise((ok,no)=>{const t=db.transaction('p',mode),s=t.objectStore('p');const r=fn(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})},
 all(){return this.tx('readonly',s=>s.getAll())},put(o){return this.tx('readwrite',s=>s.put(o))},del(d){return this.tx('readwrite',s=>s.delete(d))}};
let PH=[],PURL={},PH_OK=true,CMP=[null,null];
async function loadPhotos(){try{PH=(await PDB.all()||[]).sort((a,b)=>a.d<b.d?-1:1)}catch(e){PH=[];PH_OK=false}for(const u of Object.values(PURL))URL.revokeObjectURL(u);PURL={};for(const p of PH)PURL[p.d]=URL.createObjectURL(p.blob);
 if(PH.length>=2){if(!CMP[0]||!PURL[CMP[0]])CMP[0]=PH[0].d;if(!CMP[1]||!PURL[CMP[1]])CMP[1]=PH[PH.length-1].d}}
async function shrink(file){const bmp=await createImageBitmap(file);const sc=Math.min(1,1280/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
 return new Promise(ok=>c.toBlob(b=>ok({blob:b,w:c.width,h:c.height}),'image/jpeg',.85))}
// ---- render
function renderHub(){const el=$('hub');if(!el||!done)return;if(!hubOn()){el.innerHTML='';const n=$('hubnudge');if(n)n.innerHTML='';return}const w=waistHist(),today=DAYS[dkey(new Date())]||{};
 const liftRows=LIFTS.map(l=>{const h=liftHist(l),last=h.length?h[h.length-1][1]:null;return`<details class="hl"${h.length?' open':''}><summary><b>${pt(l)}</b>${lastOf(l)?`<span>${setT(lastOf(l)[0],lastOf(l)[1])}</span>`:''}</summary>${spark(h,'kg',false)}
  <div class="hin"><input id="lk_${l}" type="number" inputmode="decimal" min="1" max="400" step="0.5" placeholder="${pt('kg')}" aria-label="${pt(l)} ${pt('kg')}"><input id="lr_${l}" type="number" inputmode="numeric" min="1" max="30" placeholder="${pt('reps')}" aria-label="${pt(l)} ${pt('reps')}"><button type="button" class="hsave" data-hl="${l}">${pt('save')}</button></div></details>`}).join('');
 const thumbs=PH.map(p=>`<div class="pth${p.d==CMP[1]||p.d==CMP[0]?' on':''}"><button type="button" class="pimg" data-pv="${p.d}" aria-label="${fmtD(p.d)}"><img src="${PURL[p.d]}" alt=""><span>${fmtD(p.d)}</span></button><button type="button" class="px" data-pd="${p.d}" aria-label="${pt('del')}: ${fmtD(p.d)}">✕</button></div>`).join('');
 const opts=sel=>PH.map(p=>`<option value="${p.d}"${p.d==sel?' selected':''}>${fmtD(p.d)}</option>`).join('');
 const cmp=PH.length>=2?`<div class="cmp" id="cmp"><img src="${PURL[CMP[1]]}" alt="${fmtD(CMP[1])}"><div class="cb" id="cb"><img src="${PURL[CMP[0]]}" alt="${fmtD(CMP[0])}"></div><i class="cl" id="cl"></i></div>
  <input type="range" id="cr" min="0" max="100" value="50" aria-label="${pt('cmp')}"><div class="csel"><select id="c0" aria-label="Before">${opts(CMP[0])}</select><span>→</span><select id="c1" aria-label="After">${opts(CMP[1])}</select></div>
  <button type="button" class="btn" id="tcard">${pt('card')}</button><div id="tout"></div>`:PH.length?`<p class="hint">${pt('need2')}</p>`:'';
 el.innerHTML=`<div class="fcard hub"><h2>${pt('h')}</h2><p class="hint" style="margin-top:0">${pt('s')}</p>
 <h3>${pt('waist')}</h3><p class="hint">${pt('waist_s')}</p>${spark(w,'cm',S.goal!='gain')}
 <div class="hin"><input id="hw" type="number" inputmode="decimal" min="40" max="200" step="0.5" placeholder="${pt('cm')}" aria-label="${pt('waist')} cm" value="${+today.waist>0?today.waist:''}"><button type="button" class="hsave" data-hw="1">${+today.waist>0?'✓':pt('save')}</button></div>
 <h3>${pt('lifts')}</h3><p class="hint">${pt('lifts_s')}</p>${liftRows}
 <h3>${pt('photos')}</h3><p class="hint">${PH_OK?pt('photos_s'):pt('nophoto')}</p>
 ${PH_OK?`<button type="button" class="btn alt" id="padd">${pt('add')}</button>`:''}${thumbs?`<div class="pgrid">${thumbs}</div>`:''}${cmp}</div>`;
 renderNudge()}
// ---- "Your body" tiles on Today (like the iPhone Health summary): waist, photos, strength are always one tap away
const BT={h:['Your body','आपकी बॉडी'],add:['Add','जोड़ें'],due:['This week','इस हफ़्ते'],ago:['# days ago','# दिन पहले'],tod:['Today','आज'],
 ph0:['Day 1 photo','पहली फ़ोटो'],take:['📸 Take today’s photo','📸 आज की फ़ोटो लें'],all:['Compare before / after ›','पहले / बाद तुलना करें ›'],
 nph:['# photos','# फ़ोटो'],yd:['Yesterday','कल'],wt:['Weight','वज़न'],tap:['tap to add today','आज का जोड़ें'],start:['Start weight','शुरुआत का'],wsub:['Once a week','हफ़्ते में एक बार'],lsub:['Your gym lifts','जिम की लिफ़्ट'],wnote:['Same time daily: morning, after toilet, before food. Only the weekly average matters.','रोज़ एक ही समय: सुबह, टॉयलेट के बाद, खाने से पहले। सिर्फ़ हफ़्ते का औसत मायने रखता है।'],last:['Last','पिछला'],nph1:['1 photo','1 फ़ोटो'],best:['Best','बेस्ट'],x:['Done','हो गया'],saved:['Saved ✓','सेव ✓']};
const bt=k=>BT[k][L];
const agoT=k=>{const n=Math.round((new Date(dkey(new Date())+'T00:00:00')-new Date(k+'T00:00:00'))/864e5);return n<=0?bt('tod'):n==1?bt('yd'):bt('ago').replace('#',n)};
const agoN=k=>Math.round((new Date(dkey(new Date())+'T00:00:00')-new Date(k+'T00:00:00'))/864e5);
// last logged set of any lift, e.g. ['b',60,8,'2026-12-18']
function lastSet(){const ks=Object.keys(DAYS).sort().reverse();for(const k of ks){const lf=DAYS[k].lf;if(lf)for(const l of LIFTS)if(lf[l])return[l,+lf[l][0],+lf[l][1],k]}return null}
const setT=(kg,r)=>`${+kg} kg × ${r}`;
function lastKgD(){const ks=Object.keys(DAYS).sort().reverse();for(const k of ks)if(+DAYS[k].kg>0)return[+DAYS[k].kg,k];return null}
function renderNudge(){const el=$('hubnudge');if(!el||!done||!hubOn())return;const w=waistHist(),lw=w.length?w[w.length-1]:null,lp=PH.length?PH[PH.length-1]:null,ls=lastSet(),kw=lastKgD();
 const tile=(id,ic,name,val,sub,due,img)=>`<button type="button" class="btile${due?' due':''}" data-bt="${id}"><span class="bti">${img?`<img src="${img}" alt="">`:ic}</span><span class="btn2">${name}${due?` <i>${bt('due')}</i>`:''}</span><b>${val}</b><small>${sub}</small></button>`;
 const wToday=kw&&agoN(kw[1])<=0;
 el.innerHTML=`<div class="body"><h2>${bt('h')}</h2><div class="btiles">`+
  tile('weight','⚖️',bt('wt'),kw?`${kw[0]} kg`:`${+S.kg} kg`,wToday?bt('tod')+' ✓':kw?agoT(kw[1]):bt('start'),false)+
  tile('waist','📏',pt('waist'),lw?`${lw[1]} cm`:bt('add'),lw?agoT(lw[0]):bt('wsub'),lw?agoN(lw[0])>=7:false)+
  (PH_OK?tile('photo','📸',pt('photos'),lp?(PH.length==1?bt('nph1'):bt('nph').replace('#',PH.length)):bt('add'),lp?agoT(lp.d):bt('ph0'),lp?agoN(lp.d)>=14:false,lp?PURL[lp.d]:''):'')+
  tile('lift','🏋️',pt('lifts'),ls?setT(ls[1],ls[2]):bt('add'),ls?`${pt(ls[0])} · ${agoT(ls[3])}`:bt('lsub'),false)+
  `</div></div>`}
function lastOf(l){const ks=Object.keys(DAYS).sort().reverse();for(const k of ks){const x=DAYS[k].lf;if(x&&x[l])return[+x[l][0],+x[l][1],k]}return null}
function bSheet(kind){const w=waistHist(),today=DAYS[dkey(new Date())]||{};let h='',b='';
 if(kind=='weight'){h=bt('wt');const e=today;b=`<p class="hint" style="margin-top:0">${bt('wnote')}</p><div class="hin"><input id="tw" type="number" inputmode="decimal" min="35" max="200" step="0.1" placeholder="kg" aria-label="${bt('wt')} kg" value="${+e.kg>0?e.kg:''}"><button type="button" class="hsave" id="twb">${pt('save')}</button></div>${typeof trendHTML=='function'?trendHTML():''}`}
 else if(kind=='waist'){h=pt('waist');b=`<p class="hint" style="margin-top:0">${pt('waist_s')}</p>${spark(w,'cm',S.goal!='gain')}<div class="hin"><input id="bw" type="number" inputmode="decimal" min="40" max="200" step="0.5" placeholder="${pt('cm')}" aria-label="${pt('waist')} cm" value="${+today.waist>0?today.waist:''}"><button type="button" class="hsave" id="bwsave">${pt('save')}</button></div>`}
 else if(kind=='lift'){h=pt('lifts');b=`<p class="hint" style="margin-top:0">${pt('lifts_s')}</p>`+LIFTS.map(l=>{const hh=liftHist(l),last=hh.length?hh[hh.length-1][1]:null;const ls=lastOf(l);return`<div class="blift"><p><b>${pt(l)}</b>${ls?` <small>${bt('last')}: ${setT(ls[0],ls[1])} · ${fmtD(ls[2])}</small>`:''}</p><div class="hin"><input id="sk_${l}" type="number" inputmode="decimal" min="1" max="400" step="0.5" placeholder="${pt('kg')}" aria-label="${pt(l)} ${pt('kg')}"><input id="sr_${l}" type="number" inputmode="numeric" min="1" max="30" placeholder="${pt('reps')}" aria-label="${pt(l)} ${pt('reps')}"><button type="button" class="hsave" data-sl="${l}">${pt('save')}</button></div></div>`}).join('')}
 else{h=pt('photos');const lp=PH.length?PH[PH.length-1]:null;b=`<p class="hint" style="margin-top:0">${pt('photos_s')}</p>${lp?`<div class="bphoto"><img src="${PURL[lp.d]}" alt="${fmtD(lp.d)}"><span>${fmtD(lp.d)}</span></div>`:''}<button type="button" class="btn" id="bpadd">${bt('take')}</button>${PH.length?`<button type="button" class="btn alt" id="bpall" style="margin-top:8px">${bt('all')}</button>`:''}`}
 $('bshh').textContent=h;$('bshb').innerHTML=b;$('bshx').textContent=bt('x');$('bsh').hidden=false;gc('body-open/'+kind)}
const bClose=()=>{$('bsh').hidden=true};
document.addEventListener('click',e=>{const t=e.target,tl=t.closest&&t.closest('[data-bt]');if(tl)return bSheet(tl.dataset.bt);
 if(t.id=='bshx'||t.id=='bsh')return bClose();
 if(t.id=='bwsave'){const v=parseFloat($('bw').value);if(!(v>=40&&v<=200)){toast(pt('bad'));return}saveDay(x=>x.waist=+v.toFixed(1));gc('waist-log');toast(bt('saved'));bClose();renderHub();return}
 if(t.dataset&&t.dataset.sl){const l=t.dataset.sl,kg=parseFloat($('sk_'+l).value),r=parseInt($('sr_'+l).value,10);if(!(kg>=1&&kg<=400&&r>=1&&r<=30)){toast(pt('bad'));return}
  const before=liftHist(l).reduce((m,x)=>Math.max(m,x[1]),0);saveDay(x=>{x.lf=x.lf||{};const o=x.lf[l];if(!o||e1rm(kg,r)>e1rm(+o[0],+o[1]))x.lf[l]=[kg,r]});gc('lift-log');
  if(before&&e1rm(kg,r)>before){toast('🏆 PR! '+pt(l)+' '+setT(kg,r),true);try{confetti()}catch(z){}}else toast(bt('saved'));renderHub();bSheet('lift');return}
 if(t.id=='bpadd'){bClose();$('pcam').click();return}
 if(t.id=='bpall'){bClose();document.querySelector('[data-tab=prog]')?.click();{const f=$('pf-body');if(f)f.open=true}setTimeout(()=>$('hub')?.querySelector('.pgrid,#padd')?.scrollIntoView({behavior:'smooth',block:'center'}),80);return}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('bsh').hidden)bClose()});
// ---- actions
function saveDay(fn){const k=dkey(new Date()),x=DAYS[k]||(DAYS[k]={m:[],w:false});fn(x);try{localStorage.setItem('bs-days',JSON.stringify(DAYS))}catch(e){}}
document.addEventListener('click',async e=>{const t=e.target;
 if(t.dataset&&t.dataset.hw){const v=parseFloat($('hw').value);if(!(v>=40&&v<=200)){toast(pt('bad'));return}saveDay(x=>x.waist=+v.toFixed(1));gc('waist-log');try{navigator.vibrate&&navigator.vibrate(8)}catch(z){}renderHub();return}
 if(t.dataset&&t.dataset.hl){const l=t.dataset.hl,kg=parseFloat($('lk_'+l).value),r=parseInt($('lr_'+l).value,10);if(!(kg>=1&&kg<=400&&r>=1&&r<=30)){toast(pt('bad'));return}
  const before=liftHist(l).reduce((m,x)=>Math.max(m,x[1]),0);saveDay(x=>{x.lf=x.lf||{};const o=x.lf[l];if(!o||e1rm(kg,r)>e1rm(+o[0],+o[1]))x.lf[l]=[kg,r]});gc('lift-log');if(before&&e1rm(kg,r)>before){toast('🏆 PR! '+pt(l)+' '+setT(kg,r),true);try{confetti()}catch(z){}}renderHub();return}
 if(t.id=='padd'){$('pcam').click();return}
 if(t.closest&&t.closest('#hgo')){document.querySelector('[data-tab=prog]')?.click();{const f=$('pf-body');if(f)f.open=true}setTimeout(()=>$('hub')?.scrollIntoView({behavior:'smooth'}),80);return}
 const th=t.closest&&t.closest('[data-pd]');if(th){confirmDel(th.dataset.pd);return}
 const pv=t.closest&&t.closest('[data-pv]');if(pv){if(PH.length>=2){const d=pv.dataset.pv;if(d<CMP[0])CMP[0]=d;else CMP[1]=d;if(CMP[0]==CMP[1])CMP[0]=PH[0].d;renderHub();$('cmp')?.scrollIntoView({behavior:'smooth',block:'center'})}return}
 if(t.id=='tcard'){makeCard();return}
 if(t.id=='tshare'){shareCard();return}});
let DELARM=null;function confirmDel(d){if(DELARM!==d){DELARM=d;toast(pt('del')+'? '+(L?'फिर से टैप करें':'Tap again'));setTimeout(()=>{if(DELARM===d)DELARM=null},3000);return true}
 DELARM=null;PDB.del(d).then(loadPhotos).then(renderHub);gc('photo-del');return true}
document.addEventListener('change',async e=>{const t=e.target;
 if(t.id=='pcam'){const f=t.files&&t.files[0];t.value='';if(!f)return;try{const s=await shrink(f);await PDB.put({d:dkey(new Date()),...s});gc('photo-add');await loadPhotos();CMP[1]=dkey(new Date());renderHub();toast(pt('stored'))}catch(x){console.error(x);PH_OK=false;renderHub()}return}
 if(t.id=='c0'||t.id=='c1'){CMP[t.id=='c0'?0:1]=t.value;renderHub()}});
document.addEventListener('input',e=>{if(e.target.id=='cr'){const v=e.target.value;const cb=$('cb'),cl=$('cl');if(cb)cb.style.clipPath=`inset(0 ${100-v}% 0 0)`;if(cl)cl.style.left=v+'%'}});
// ---- transformation card (1080x1920 story)
let CARD=null;
function nearest(h,k){let best=null,bd=1e9;const t=new Date(k).getTime();for(const [d,v] of h){const dd=Math.abs(new Date(d).getTime()-t);if(dd<bd){bd=dd;best=v}}return bd<=10*864e5?best:null}
async function makeCard(){const a=PH.find(p=>p.d==CMP[0]),b=PH.find(p=>p.d==CMP[1]);if(!a||!b)return;gc('transform-card');
 const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),ff='-apple-system,BlinkMacSystemFont,Inter,"Noto Sans Devanagari",sans-serif';
 x.fillStyle='#0b0b0c';x.fillRect(0,0,1080,1920);x.fillStyle='#ffd60a';x.font=`800 76px ${ff}`;x.textAlign='center';x.fillText(pt('tr'),540,170);
 const days=Math.round((new Date(b.d)-new Date(a.d))/864e5);x.fillStyle='#fff';x.font=`600 40px ${ff}`;x.fillText(`${fmtD(a.d)} → ${fmtD(b.d)} · ${days} ${L?'दिन':'days'}`,540,240);
 const draw=async(p,dx)=>{const img=await createImageBitmap(p.blob);const W=500,H=860,s=Math.max(W/img.width,H/img.height),sw=W/s,sh=H/s;x.save();x.beginPath();x.roundRect(dx,300,W,H,28);x.clip();x.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,dx,300,W,H);x.restore();
  x.fillStyle='rgba(0,0,0,.6)';x.beginPath();x.roundRect(dx+20,300+H-80,200,58,29);x.fill();x.fillStyle='#fff';x.font=`700 32px ${ff}`;x.textAlign='center';x.fillText(fmtD(p.d),dx+120,300+H-40)};
 await draw(a,30);await draw(b,550);
 const rows=[];const wh=Object.keys(DAYS).sort().map(k=>[k,+DAYS[k].kg]).filter(v=>v[1]>0);const w0=nearest(wh,a.d),w1=nearest(wh,b.d);if(w0&&w1)rows.push([pt('wt'),w1-w0,'kg']);
 const ww=waistHist(),z0=nearest(ww,a.d),z1=nearest(ww,b.d);if(z0&&z1)rows.push([pt('waist'),z1-z0,'cm']);
 for(const l of LIFTS){const h=liftHist(l),l0=nearest(h,a.d),l1=nearest(h,b.d);if(l0&&l1&&Math.abs(l1-l0)>=1){rows.push([pt(l),l1-l0,'kg']);if(rows.length>=4)break}}
 let y=1250;for(const [n,d,u] of rows.slice(0,4)){x.fillStyle='#1c1c1e';x.beginPath();x.roundRect(80,y,920,100,24);x.fill();x.textAlign='left';x.fillStyle='#bbb';x.font=`600 40px ${ff}`;x.fillText(n,120,y+64);x.textAlign='right';x.fillStyle='#ffd60a';x.font=`800 48px ${ff}`;x.fillText(`${d>0?'+':d<0?'−':''}${Math.abs(d).toFixed(1)} ${u}`,960,y+66);y+=120}
 x.textAlign='center';x.fillStyle='#fff';x.font=`700 44px ${ff}`;x.fillText('@jayant.gusain',540,1790);x.fillStyle='#bbb';x.font=`500 32px ${ff}`;x.fillText(L?'Khuraak ऐप, फ्री: jayantgusain.github.io':'Khuraak app, free: jayantgusain.github.io',540,1845);
 CARD=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9));const u=URL.createObjectURL(CARD);
 $('tout').innerHTML=`<img class="tprev" src="${u}" alt="${pt('tr')}"><div class="fbtns"><button type="button" class="btn" id="tshare">${pt('share')}</button><a class="btn alt" download="jayant-gusain-transformation.jpg" href="${u}">${pt('dl')}</a></div><p class="hint" style="text-align:center">${pt('hold')}</p>`}
async function shareCard(){if(!CARD)return;const f=new File([CARD],'jayant-gusain-transformation.jpg',{type:'image/jpeg'});gc('transform-share');
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name=='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),500)}
loadPhotos().then(()=>{try{renderHub()}catch(e){console.error(e)}});
