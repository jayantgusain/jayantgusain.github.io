'use strict';
// Food log: what you actually ate today. Ticked plan meals count automatically; anything else is added here.
// Foods: F (pack labels, plan foods) + FD (fooddb.js, IFCT 2017) + PROD (scanned or typed by the user, kept on this phone).
const FT={
 f_h:['Aaj ka khana','आज का खाना'],f_fromplan:['From your plan · tick when eaten','आपके प्लान से · खाने पर टिक करें'],f_extra:['Anything else','और कुछ'],f_streak:['Tick every plan meal = 1 day on your streak.','सारे प्लान मील टिक = स्ट्रीक में 1 दिन।'],f_of:['of','में से'],f_kcal:['kcal eaten','kcal खाया'],f_pro:['protein','प्रोटीन'],
 f_left:['Left today','आज बाकी'],f_over:['over today','आज ज़्यादा'],f_add:['+ Add food','+ खाना जोड़ें'],f_scan:['Scan barcode','बारकोड स्कैन'],
 f_plan:['Ticked plan meals count by themselves.','टिक किए प्लान मील अपने-आप जुड़ जाते हैं।'],f_planrow:['Plan meals ticked','टिक किए प्लान मील'],
 f_copy:['Same as yesterday','कल जैसा ही'],f_none:['Ate something outside the plan? Chai, samosa, a party plate: add it in 2 taps.','प्लान से बाहर कुछ खाया? चाय, समोसा, पार्टी की प्लेट: 2 टैप में जोड़ें।'],
 f_search:['Search: dal, roti, anda, chai…','खोजें: दाल, रोटी, अंडा, चाय…'],f_recent:['Recent','हाल का'],f_all:['All','सब'],f_done:['Done','हो गया'],
 f_added:['Added','जोड़ा'],f_undo:['Undo','वापस'],f_own:['Not here? Add your own','नहीं मिला? खुद जोड़ें'],
 f_name:['Name','नाम'],f_k:['kcal','kcal'],f_p:['Protein (g)','प्रोटीन (g)'],f_save:['Add','जोड़ें'],f_per:['per 100 g, from the pack label','प्रति 100 g, पैक के लेबल से'],
 f_g:['How much did you eat? (g)','कितना खाया? (g)'],f_serv:['for 1 serving','1 सर्विंग के लिए'],
 f_scanning:['Reading the barcode…','बारकोड पढ़ रहे हैं…'],f_look:['Looking it up…','ढूँढ रहे हैं…'],
 f_nobar:["Couldn't read a barcode. Take the photo closer, in good light, or type the number.",'बारकोड नहीं पढ़ पाए। पास से, अच्छी रोशनी में फ़ोटो लें, या नंबर टाइप करें।'],
 f_code:['Barcode number','बारकोड नंबर'],f_find:['Find','ढूँढें'],
 f_miss:['Not in the free database yet. Type kcal and protein from the pack label once; next time it remembers.','अभी फ्री डेटाबेस में नहीं है। एक बार पैक के लेबल से kcal और प्रोटीन टाइप करें; अगली बार याद रहेगा।'],
 f_offl:["You're offline. Type the numbers from the pack label.",'आप ऑफ़लाइन हैं। पैक के लेबल से नंबर टाइप करें।'],
 f_found:['Found. Check the numbers with the pack, then add.','मिल गया। पैक से नंबर मिला लें, फिर जोड़ें।'],
 f_privacy:['Only the barcode number is sent to Open Food Facts, a free public database. Everything else stays on your phone.','सिर्फ़ बारकोड नंबर Open Food Facts (फ्री पब्लिक डेटाबेस) को जाता है। बाकी सब आपके फ़ोन में रहता है।'],
 f_pdone:['Protein target hit ✅ Sher!','प्रोटीन टारगेट पूरा ✅ शेर!'],
 f_overmsg:['A bit over today. No stress, one day never breaks a cut. Back to the plan tomorrow.','आज थोड़ा ज़्यादा हो गया। टेंशन नहीं, एक दिन से कट नहीं टूटता। कल फिर प्लान पर।'],
 f_less:['Less','कम'],f_more:['More','ज़्यादा'],
};
const ft=k=>FT[k][L];
const FCAT=[['ghar',['Ghar ka khana','घर का खाना']],['roti',['Roti & rice','रोटी, चावल']],['protein',['Protein','प्रोटीन']],['snack',['Snacks','स्नैक्स']],['fruit',['Fruits','फल']],['drink',['Drinks','पेय']]];
const FOLD={curd:'protein',banana:'fruit',dal:'ghar',roti:'roti',sabzi:'ghar',whey:'protein',milk:'drink',soya:'protein',paneer:'protein',egg:'protein',white:'protein',chicken:'protein',pb:'snack',kitkat:'snack',rice:'roti',poha:'roti',paratha:'roti',chilla:'roti',upma:'roti',rajma:'ghar',chole:'ghar',sambhar:'ghar',khichdi:'ghar',eggc:'protein',chickc:'protein',oats:'roti',chickr:'protein',ricer:'roti',almond:'snack',walnut:'snack',honey:'snack',oil:'snack'};
const FTAG={curd:'dahi amul yogurt',egg:'anda boiled',white:'anda safedi',chicken:'murga murgh',chickr:'murga murgh',chickc:'murga murgh',soya:'nutrela chunks',roti:'chapati phulka',rice:'chawal bhat',ricer:'chawal',sabzi:'sabji subzi bhindi lauki tori',whey:'protein shake',milk:'doodh dudh',pb:'peanut butter',dal:'moong daal',banana:'kela',kitkat:'chocolate',eggc:'anda',paneer:'amul',oats:'daliya',almond:'badam',walnut:'akhrot',honey:'shahad',oil:'tel sarson'};
let PROD={};try{PROD=JSON.parse(localStorage.getItem('bs-prod')||'{}')}catch(e){}
const saveProd=()=>{try{localStorage.setItem('bs-prod',JSON.stringify(PROD))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function fItem(k){
 if(FD[k])return{n:FD[k][L],u:FD[k][2+L],p:FD[k][4],kc:FD[k][5],c:FD[k][6],tg:FD[k][7]+' '+FD[k][0]+' '+FD[k][1]};
 if(F[k])return{n:fname(k),u:F[k][1],p:F[k][2],kc:F[k][3],c:FOLD[k]||'snack',tg:(FTAG[k]||'')+' '+F[k][0]+' '+fname(k)};
 const x=PROD[k];if(x)return{n:x.n,u:x.b?x.g+' g':(L?'1 सर्विंग':'1 serving'),p:x.p*x.g/100,kc:x.k*x.g/100,c:'mine',tg:x.n+' '+(x.b||'')};return null}
const FKEYS=()=>Object.keys(F).filter(k=>k!='oil').concat(Object.keys(FD),Object.keys(PROD));

const dayE=k=>DAYS[k]||(DAYS[k]={m:[],w:false});
const saveDays=()=>{try{localStorage.setItem('bs-days',JSON.stringify(DAYS))}catch(e){}};
// what the ticked plan meals add up to (uses the person's own swaps)
function planEaten(p,e){let P=0,K=0;if(!p||!e)return[0,0];const SM=swapped(p);for(const m of e.m||[])for(const [k,q] of SM[m]||[]){if(F[k]){P+=F[k][2]*q;K+=F[k][3]*q}}return[P,K]}
function logEaten(e){let P=0,K=0;for(const [k,q] of (e&&e.f)||[]){const it=fItem(k);if(it){P+=it.p*q;K+=it.kc*q}}return[P,K]}
const fq=q=>q==0.5?'½':q%1?Math.floor(q)+'½':String(q);
function renderFood(p){const el=$('food');if(!el||!p)return;const k=todayK(),e=DAYS[k]||{m:[],f:[]};const [pp,pk]=planEaten(p,e),[lp,lk]=logEaten(e);const P=pp+lp,K=pk+lk;
 const pd=typeof partyDelta=='function'?partyDelta(p,k):0;const tk=p.kcal+pd,tp=p.pro,a=Math.min(1,K/tk),over=K>tk+50,pl=Math.max(0,tp-P);
 const yd=DAYS[dkey(dayOff(1))];const canCopy=!(e.f&&e.f.length)&&yd&&yd.f&&yd.f.length;
 const rows=(e.f||[]).map(([fk,q],i)=>{const it=fItem(fk);if(!it)return'';return`<div class="frow"><span class="t"><b>${esc(it.n)}</b><small>${fq(q)} × ${esc(it.u)} · ${Math.round(it.p*q)} g · ${r(it.kc*q)} kcal</small></span><span class="fqb"><button type="button" data-fm="${i}" aria-label="${ft('f_less')}: ${esc(it.n)}">${q<=0.5?'✕':'−'}</button><button type="button" data-fp="${i}" aria-label="${ft('f_more')}: ${esc(it.n)}">+</button></span></div>`}).join('');
 const SM=swapped(p);const MS=Object.keys(p.M).filter(m=>m!='Treat');
 const prow=MS.map(m=>{const l=SM[m]||[];let mp=0,mk=0;for(const [fk,q] of l)if(F[fk]){mp+=F[fk][2]*q;mk+=F[fk][3]*q}const on=(e.m||[]).includes(m);return`<button type="button" class="opt fmeal" data-td="${m}" aria-pressed="${on}"><span class="t"><b>${T.meals[L][m]}</b><small class="fm1">${esc(l.map(([fk,q])=>label(fk,q)).join(', '))}</small><small>${Math.round(mp)} g ${ft('f_pro')} · ${r(mk)} kcal</small></span><span class="ck" aria-hidden="true"></span></button>`}).join('');
 el.innerHTML=`<div class="fcard"><h2>${ft('f_h')}</h2><div class="fh"><div class="fring${over?' over':''}" style="--a:${a}" role="img" aria-label="${r(K)} ${ft('f_of')} ${r(tk)} kcal"><b>${r(K)}</b><small>${ft('f_of')} ${r(tk)}<br>kcal</small></div><div class="fp"><b>${Math.round(P)} <span>/ ${tp} g ${ft('f_pro')}</span></b><div class="gb" role="progressbar" aria-label="${ft('f_pro')}" aria-valuemin="0" aria-valuemax="${tp}" aria-valuenow="${Math.round(P)}"><i style="width:${Math.min(100,P/tp*100)}%"></i></div><small>${over?`${r(K-tk)} kcal ${ft('f_over')}`:`${ft('f_left')}: <b>${r(Math.max(0,tk-K))} kcal</b> · <b>${Math.round(pl)} g</b> ${ft('f_pro')}`}</small></div></div>
 ${P>=tp?`<p class="win">${ft('f_pdone')}</p>`:''}${over?`<p class="fmsg">${ft('f_overmsg')}</p>`:''}
 ${typeof partyChip=='function'?partyChip(p,k):''}<p class="fsec">${ft('f_fromplan')}</p><div class="list fplan">${prow}</div><p class="hint" style="margin:6px 2px 0">${ft('f_streak')}</p><p class="fsec">${ft('f_extra')}</p>${rows?`<div class="flist">${rows}</div>`:`<p class="hint" style="margin:0 2px 8px">${ft('f_none')}</p>`}<div class="fbtns"><button type="button" class="btn" id="fadd">${ft('f_add')}</button><button type="button" class="btn alt" id="fscan">📷 ${ft('f_scan')}</button></div>${canCopy?`<button type="button" class="fcopy" id="fcopy">↺ ${ft('f_copy')} (${yd.f.length})</button>`:''}${typeof partyBtn=='function'?partyBtn():''}${typeof eatBtn=='function'?eatBtn():''}</div>`}
function addFood(k,q){const e=dayE(todayK());e.f=e.f||[];const i=e.f.findIndex(x=>x[0]==k);if(i>=0)e.f[i][1]+=q;else e.f.push([k,q]);saveDays();gc('food-add');try{navigator.vibrate&&navigator.vibrate(8)}catch(z){}refreshFood()}
function refreshFood(){try{renderFood(window._p)}catch(e){console.error(e)}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-fm],[data-fp],#fadd,#fscan,#fcopy');if(!b)return;const e=dayE(todayK());
 if(b.id=='fadd')return openFood();if(b.id=='fscan'){gc('food-scan-tap');return $('fcam').click()}
 if(b.id=='fcopy'){const y=DAYS[dkey(dayOff(1))];e.f=(y.f||[]).map(x=>[x[0],x[1]]);saveDays();gc('food-copy');return refreshFood()}
 const i=+(b.dataset.fm??b.dataset.fp);if(!e.f||!e.f[i])return;if(b.dataset.fp!=null)e.f[i][1]+=e.f[i][1]<1?0.5:1;else{const q=e.f[i][1];e.f[i][1]=q>1?q-1:q-0.5;if(e.f[i][1]<=0)e.f.splice(i,1)}saveDays();refreshFood()});
// ---- Add-food sheet
let FCATSEL='';
function recentKeys(){const seen=[];for(let i=0;i<30&&seen.length<12;i++){const x=DAYS[dkey(dayOff(i))];for(const [k] of (x&&x.f)||[])if(!seen.includes(k)&&fItem(k))seen.push(k)}return seen}
function fRow(k){const it=fItem(k);return`<button type="button" class="opt fo" data-fa="${esc(k)}"><span class="t"><b>${esc(it.n)}</b><small>${esc(it.u)} · ${Math.round(it.p*10)/10} g ${ft('f_pro')} · ${r(it.kc)} kcal</small></span><span class="fplus" aria-hidden="true">+</span></button>`}
function fList(){const q=($('fq').value||'').trim().toLowerCase();let ks;
 if(q){const w=q.split(/\s+/);ks=FKEYS().filter(k=>{const it=fItem(k);if(!it)return false;const h=(it.n+' '+it.tg).toLowerCase();return w.every(x=>h.includes(x))}).slice(0,40)}
 else if(FCATSEL)ks=FKEYS().filter(k=>{const it=fItem(k);return it&&(FCATSEL=='mine'?it.c=='mine':it.c==FCATSEL)});
 else{const rc=recentKeys();ks=rc.length?rc:['roti','toor','sabzi','rice','dahi','chai','egg','omelette','banana','paneer100','peanut','samosa']}
 $('fl').innerHTML=(ks.length?ks.map(fRow).join(''):'')+`<button type="button" class="opt fo own" data-fown="1"><span class="t"><b>${ft('f_own')}</b></span><span class="fplus" aria-hidden="true">✎</span></button>`;
 $('fcats').innerHTML=[['',[ft('f_recent'),ft('f_recent')]]].concat(FCAT,Object.keys(PROD).length?[['mine',['My foods','मेरे फ़ूड']]]:[]).map(([c,n])=>`<button type="button" class="fchip" data-fc="${c}" aria-pressed="${FCATSEL==c&&!q}">${n[L]}</button>`).join('')}
function openFood(){FCATSEL='';$('fform').hidden=true;$('fl').hidden=false;$('fq').hidden=$('fcats').hidden=false;$('fq').value='';$('fsh').textContent=ft('f_add').replace('+ ','');$('fq').placeholder=ft('f_search');$('fx').textContent=ft('f_done');fList();$('fsheet').hidden=false;setTimeout(()=>$('fq').focus({preventScroll:true}),50)}
function closeFood(){$('fsheet').hidden=true;refreshFood()}
document.addEventListener('input',e=>{if(e.target.id=='fq'){FCATSEL='';$('fform').hidden=true;$('fl').hidden=false;fList()}});
document.addEventListener('click',e=>{const t=e.target;if(t.id=='fx'||t.id=='fsheet')return closeFood();
 const c=t.closest('[data-fc]');if(c){FCATSEL=c.dataset.fc;$('fq').value='';fList();return}
 const a=t.closest('[data-fa]');if(a){const k=a.dataset.fa;addFood(k,1);const it=fItem(k);toast(`${ft('f_added')}: ${it.n} · ${Math.round(it.p)} g · ${r(it.kc)} kcal`);a.classList.add('just');setTimeout(()=>a.classList.remove('just'),600);return}
 if(t.closest('[data-fown]'))return ownForm();
 if(t.id=='fsave')return saveForm();if(t.id=='fcodego')return lookup(($('fcode').value||'').replace(/\D/g,''))});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('fsheet').hidden)closeFood()});
// own food / product form. mode 'own': kcal+protein for 1 serving. mode 'prod': per 100 g + grams eaten.
let FMODE=null;
function formHTML(o){const per=o.mode=='prod';return`${o.msg?`<p class="hint fmsg2">${o.msg}</p>`:''}
 <label class="ff">${ft('f_name')}<input id="fn" maxlength="60" value="${esc(o.n||'')}"></label>
 <div class="ff2"><label class="ff">${ft('f_k')} <small>${per?ft('f_per'):ft('f_serv')}</small><input id="fk" type="number" inputmode="decimal" min="0" max="2000" value="${o.k??''}"></label>
 <label class="ff">${ft('f_p')} <small>${per?ft('f_per'):ft('f_serv')}</small><input id="fpro" type="number" inputmode="decimal" min="0" max="100" value="${o.p??''}"></label></div>
 ${per?`<label class="ff">${ft('f_g')}<input id="fgr" type="number" inputmode="decimal" min="1" max="2000" value="${o.g||100}"></label>`:''}
 <p class="ferr" id="ferr" role="alert"></p><button type="button" class="btn" id="fsave">${ft('f_save')}</button>
 ${per?`<p class="hint">${ft('f_privacy')}</p>`:''}`}
function showForm(o){FMODE=o;$('fl').hidden=true;$('fq').hidden=$('fcats').hidden=true;$('fform').hidden=false;$('fform').innerHTML=formHTML(o);$('fsheet').hidden=false;setTimeout(()=>{const x=o.n?(o.k!==''&&o.k!=null?$('fgr')||$('fk'):$('fk')):$('fn');x&&x.focus({preventScroll:true})},60)}
function ownForm(){$('fsh').textContent=ft('f_own');showForm({mode:'own',n:($('fq').value||'').trim()})}
function saveForm(){const n=($('fn').value||'').trim().slice(0,60),k=parseFloat($('fk').value),p=parseFloat($('fpro').value)||0,per=FMODE.mode=='prod',g=per?parseFloat($('fgr').value):100;
 if(!n||!(k>=0&&k<=(per?950:3000))||!(p>=0&&p<=100)||!(g>=1&&g<=2000)||(per&&p*4>k*1.15+8)){$('ferr').textContent=L?'नाम और सही नंबर भरें (प्रोटीन kcal से ज़्यादा नहीं हो सकता)।':'Add a name and real numbers (protein can’t be more than the kcal allow).';return}
 const key=per&&FMODE.code?'b:'+FMODE.code:'c:'+Date.now().toString(36);PROD[key]=per?{n,k,p,g,b:FMODE.code||''}:{n,k,p,g:100};saveProd();addFood(key,1);gc(per?'food-barcode-add':'food-custom');toast(`${ft('f_added')}: ${n}`);closeFood()}
// ---- Barcode: photo -> code (BarcodeDetector, else ZXing loaded on demand) -> Open Food Facts
let ZX=null;const loadZX=()=>ZX||(ZX=new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/vendor/zxing.min.js';s.onload=()=>ok(window.ZXing);s.onerror=no;document.head.appendChild(s)}));
async function decodeFile(file){const bmp=await createImageBitmap(file);const sc=Math.min(1,1400/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
 if('BarcodeDetector' in window){try{const d=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']});const r=await d.detect(c);if(r[0])return r[0].rawValue}catch(e){}}
 const Z=await loadZX();const hints=new Map();hints.set(Z.DecodeHintType.TRY_HARDER,true);hints.set(Z.DecodeHintType.POSSIBLE_FORMATS,[Z.BarcodeFormat.EAN_13,Z.BarcodeFormat.EAN_8,Z.BarcodeFormat.UPC_A,Z.BarcodeFormat.UPC_E]);
 const rd=new Z.MultiFormatReader();rd.setHints(hints);for(const rot of [0,90]){let cv=c;if(rot){cv=document.createElement('canvas');cv.width=c.height;cv.height=c.width;const x=cv.getContext('2d');x.translate(cv.width/2,cv.height/2);x.rotate(Math.PI/2);x.drawImage(c,-c.width/2,-c.height/2)}
  try{const bb=new Z.BinaryBitmap(new Z.HybridBinarizer(new Z.HTMLCanvasElementLuminanceSource(cv)));return rd.decode(bb).getText()}catch(e){}}
 return null}
function scanUI(msg){$('fsh').textContent=ft('f_scan');$('fl').hidden=true;$('fq').hidden=$('fcats').hidden=true;$('fform').hidden=false;$('fform').innerHTML=`<p class="hint fmsg2">${msg}</p><div class="ff2"><label class="ff">${ft('f_code')}<input id="fcode" type="text" inputmode="numeric" maxlength="14" autocomplete="off"></label><button type="button" class="btn" id="fcodego" style="align-self:end">${ft('f_find')}</button></div><p class="hint">${ft('f_privacy')}</p>`;$('fsheet').hidden=false}
async function lookup(code){if(!/^\d{8,14}$/.test(code)){scanUI(ft('f_nobar'));return}
 if(PROD['b:'+code]){const x=PROD['b:'+code];gc('scan-known');$('fsh').textContent=x.n;return showForm({mode:'prod',code,n:x.n,k:x.k,p:x.p,g:x.g,msg:ft('f_found')})}
 scanUI(ft('f_look'));$('fcode').value=code;
 if(!navigator.onLine){gc('scan-offline');return showForm({mode:'prod',code,msg:ft('f_offl')})}
 try{const ac=new AbortController();const to=setTimeout(()=>ac.abort(),7000);const res=await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=product_name,product_name_en,brands,nutriments,serving_quantity`,{signal:ac.signal});clearTimeout(to);const j=await res.json();const pr=j&&j.status==1&&j.product;const nu=pr&&pr.nutriments||{};
  let k=nu['energy-kcal_100g'];if(k==null&&nu['energy_100g']!=null)k=nu['energy_100g']/4.184;const p=nu['proteins_100g'];
  if(pr&&k!=null){gc('scan-found');const n=[(pr.brands||'').split(',')[0],pr.product_name_en||pr.product_name].filter(Boolean).join(' ').trim().slice(0,60);$('fsh').textContent=ft('f_scan');return showForm({mode:'prod',code,n,k:Math.round(k*10)/10,p:p!=null?Math.round(p*10)/10:'',g:Math.round(+pr.serving_quantity)||100,msg:ft('f_found')})}
  gc('scan-miss');showForm({mode:'prod',code,n:pr&&(pr.product_name||'')||'',msg:ft('f_miss')})}
 catch(e){gc('scan-error');showForm({mode:'prod',code,msg:navigator.onLine?ft('f_miss'):ft('f_offl')})}}
document.addEventListener('change',async e=>{if(e.target.id!='fcam')return;const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;scanUI(ft('f_scanning'));
 let code=null;try{code=await decodeFile(f)}catch(x){console.error(x)}gc(code?'scan-read':'scan-unread');if(code)lookup(code);else scanUI(ft('f_nobar'))});
