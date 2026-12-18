'use strict';
// Food log: what you actually ate today. Ticked plan meals count automatically; anything else is added here.
// Foods: F (pack labels, plan foods) + FD (fooddb.js, IFCT 2017) + PROD (scanned or typed by the user, kept on this phone).
const FT={
 f_h:['Today\'s food','आज का खाना'],f_fromplan:['Jayant\'s plan for you','जयंत का प्लान, आपके लिए'],f_byjay:['Built with the same method I use for my own cut. Desi food, your numbers.','वही तरीका जो मैं अपने कट में इस्तेमाल करता हूँ। देसी खाना, आपके नंबर।'],f_extra:['Added today','आज जोड़ा'],f_streak:['Tick a meal when you eat it. All ticked = 1 day on your streak.','खाना खाने पर टिक करें। सब टिक = स्ट्रीक में 1 दिन।'],f_of:['of','में से'],f_kcal:['kcal eaten','kcal खाया'],f_pro:['protein','प्रोटीन'],
 f_left:['Left today','आज बाकी'],f_kleft:['left today','आज बाकी'],f_carb:['Carbs','कार्ब्स'],f_usual:['Your usual at this time','इस समय आप अक्सर खाते हैं'],f_jm:['Jayant\'s %','जयंत का %'],f_ate:['Ate it','खा लिया'],f_eaten:['Eaten','खाया'],f_eatenh:['Eaten today','आज क्या खाया'],f_nothing:['Nothing yet. Tap + Log food above.','अभी कुछ नहीं। ऊपर + खाना लिखें दबाएँ।'],f_wk:['Tap to see your week','अपना हफ़्ता देखने के लिए दबाएँ'],f_wkshort:['Week','हफ़्ता'],f_wkh:['Your week','आपका हफ़्ता'],f_avg:['Daily average','रोज़ का औसत'],f_wkn:['Days with food logged count. Empty days are skipped.','जिन दिनों खाना लिखा, वही गिने गए। खाली दिन छोड़ दिए।'],f_qk:['Quick add calories','सिर्फ़ कैलोरी जोड़ें'],f_qks:['Restaurant food or don\'t know the dish? Just type the calories.','होटल का खाना या डिश नहीं पता? बस कैलोरी लिखें।'],f_qkn:['Quick calories','सिर्फ़ कैलोरी'],f_qkname:['What was it?','क्या था?'],f_forme:['For you','आपके लिए'],f_prot:['Protein','प्रोटीन'],f_fat:['Fat','फ़ैट'],f_howmuch:['How much did you eat?','कितना खाया?'],f_orgrams:['Or type grams','या ग्राम लिखें'],f_orml:['Or type ml','या ml लिखें'],f_cancel:['Cancel','रद्द करें'],f_upd:['Save','सेव करें'],f_del:['Remove','हटाएँ'],f_c:['Carbs (g)','कार्ब्स (g)'],f_f:['Fat (g)','फ़ैट (g)'],f_opt:['optional','ज़रूरी नहीं'],f_online:['Search packets online','पैकेट ऑनलाइन खोजें'],f_onl2:['Free Open Food Facts database. Check the numbers with your pack.','फ्री Open Food Facts डेटाबेस। अपने पैक से नंबर मिला लें।'],f_onnone:['Nothing found online. Add your own below.','ऑनलाइन नहीं मिला। नीचे खुद जोड़ें।'],f_onerr:["Couldn't search right now. Check your internet.",'अभी खोज नहीं पाए। इंटरनेट देखें।'],f_nomac:['Carbs and fat not known for this food','इस खाने के कार्ब्स/फ़ैट पता नहीं'],f_back:['Back','वापस'],f_searching:['Searching…','खोज रहे हैं…'],f_over:['over today','आज ज़्यादा'],f_add:['+ Log food','+ खाना लिखें'],f_scan:['Scan barcode','बारकोड स्कैन'],
 f_plan:['Ate a plan meal? Just tick it below. It counts by itself.','प्लान का खाना खाया? नीचे बस टिक करें, अपने-आप जुड़ जाएगा।'],f_planrow:['Plan meals ticked','टिक किए प्लान मील'],
 f_copy:['Same as yesterday','कल जैसा ही'],f_none:['Ate something outside the plan? Chai, samosa, a party plate: add it in 2 taps.','प्लान से बाहर कुछ खाया? चाय, समोसा, पार्टी की प्लेट: 2 टैप में जोड़ें।'],
 f_search:['Type what you ate: 2 roti, dal, chai','जो खाया लिखें: 2 रोटी, दाल, चाय'],f_qa:['Add these','ये जोड़ें'],f_qh:['Got it:','समझ गया:'],f_qmiss:['Not found:','नहीं मिला:'],f_qmiss2:['search it on its own below, or add your own.','अकेले नीचे खोजें या खुद जोड़ें।'],f_qadded:['Added # foods','# चीज़ें जोड़ीं'],f_qfix:['Wrong match? Tap ✕ and search it alone.','गलत मिला? ✕ दबाएँ और अकेले खोजें।'],f_recent:['Recent','हाल का'],f_all:['All','सब'],f_done:['Done','हो गया'],
 f_added:['Added','जोड़ा'],f_undo:['Undo','वापस'],f_own:['Not here? Add your own','नहीं मिला? खुद जोड़ें'],
 f_name:['Name','नाम'],f_k:['kcal','kcal'],f_p:['Protein (g)','प्रोटीन (g)'],f_save:['Add','जोड़ें'],f_per:['per 100 g, from the pack label','प्रति 100 g, पैक के लेबल से'],
 f_g:['How much did you eat? (g)','कितना खाया? (g)'],f_serv:['for 1 serving','1 सर्विंग के लिए'],
 f_scanning:['Reading the barcode…','बारकोड पढ़ रहे हैं…'],f_look:['Looking it up…','ढूँढ रहे हैं…'],
 f_nobar:["Couldn't read a barcode. Take the photo closer, in good light, or type the number.",'बारकोड नहीं पढ़ पाए। पास से, अच्छी रोशनी में फ़ोटो लें, या नंबर टाइप करें।'],
 f_code:['Barcode number','बारकोड नंबर'],f_point:['Point at the barcode. It reads by itself.','बारकोड पर कैमरा रखें। अपने-आप पढ़ लेगा।'],f_hard:['Move closer so the barcode fills the box, in good light.','पास लाएँ ताकि बारकोड बॉक्स भर दे, अच्छी रोशनी में।'],f_photo:['Take a photo instead','फ़ोटो लें'],f_type:['Type the number','नंबर टाइप करें'],f_close:['Close','बंद करें'],f_typeit:['Type the number printed under the barcode.','बारकोड के नीचे छपा नंबर टाइप करें।'],
 f_nocam:["The camera can't open here. Take a photo of the barcode, or type its number. Tip: in Instagram, open the app in your browser for live scanning.",'यहाँ कैमरा नहीं खुल रहा। बारकोड की फ़ोटो लें या नंबर टाइप करें। टिप: Instagram में हों तो ऐप ब्राउज़र में खोलें।'],f_find:['Find','ढूँढें'],
 f_nokcal:['Found it, but the free database has no calories for this pack. Type kcal per 100 g from the label once; next time it remembers.','मिल गया, पर फ्री डेटाबेस में इसकी कैलोरी नहीं है। लेबल से 100 g की kcal एक बार लिखें; अगली बार याद रहेगा।'],
 f_miss:['Not in the free database yet. Type kcal and protein from the pack label once; next time it remembers.','अभी फ्री डेटाबेस में नहीं है। एक बार पैक के लेबल से kcal और प्रोटीन टाइप करें; अगली बार याद रहेगा।'],
 f_offl:["You're offline. Type the numbers from the pack label.",'आप ऑफ़लाइन हैं। पैक के लेबल से नंबर टाइप करें।'],
 f_found:['Found. Check the numbers with the pack, then add.','मिल गया। पैक से नंबर मिला लें, फिर जोड़ें।'],
 f_privacy:['Only the barcode number is sent to Open Food Facts, a free public database. Everything else stays on your phone.','सिर्फ़ बारकोड नंबर Open Food Facts (फ्री पब्लिक डेटाबेस) को जाता है। बाकी सब आपके फ़ोन में रहता है।'],
 f_pdone:['Protein target hit ✅ Sher!','प्रोटीन टारगेट पूरा ✅ शेर!'],
 f_overmsg:['A bit over today. No stress, one day never breaks a cut. Back to the plan tomorrow.','आज थोड़ा ज़्यादा हो गया। टेंशन नहीं, एक दिन से कट नहीं टूटता। कल फिर प्लान पर।'],
 f_nova:[['','Not processed','Lightly processed','Processed','Ultra-processed'],['','प्रोसेस नहीं','थोड़ा प्रोसेस्ड','प्रोसेस्ड','अल्ट्रा-प्रोसेस्ड']],f_nova4:['Fine sometimes. Keep most of your day ghar ka khana.','कभी-कभी ठीक है। दिन का ज़्यादा हिस्सा घर का खाना रखें।'],f_less:['Less','कम'],f_more:['More','ज़्यादा'],
};
const ft=k=>FT[k][L];
// How processed a packet is (NOVA group from Open Food Facts), like the new iPhone Health app shows
const novaTag=n=>n>=1&&n<=4?`<span class="nova n${n}">${FT.f_nova[L][n]}</span>${n==4?` <small>${ft('f_nova4')}</small>`:''}`:'';
const FCAT=[['ghar',['Ghar ka khana','घर का खाना']],['street',['Street food','स्ट्रीट फ़ूड']],['sweet',['Sweets','मिठाई']],['roti',['Roti & rice','रोटी, चावल']],['protein',['Protein','प्रोटीन']],['snack',['Snacks','स्नैक्स']],['fruit',['Fruits','फल']],['drink',['Drinks','पेय']]];
const FOLD={curd:'protein',banana:'fruit',dal:'ghar',roti:'roti',sabzi:'ghar',whey:'protein',milk:'drink',soya:'protein',paneer:'protein',egg:'protein',white:'protein',chicken:'protein',pb:'snack',kitkat:'snack',rice:'roti',poha:'roti',paratha:'roti',chilla:'roti',upma:'roti',rajma:'ghar',chole:'ghar',sambhar:'ghar',khichdi:'ghar',eggc:'protein',chickc:'protein',oats:'roti',chickr:'protein',ricer:'roti',almond:'snack',walnut:'snack',honey:'snack',oil:'snack'};
const FTAG={curd:'dahi amul yogurt',egg:'anda boiled',white:'anda safedi',chicken:'murga murgh',chickr:'murga murgh',chickc:'murga murgh',soya:'nutrela chunks',roti:'chapati phulka',rice:'chawal bhat',ricer:'chawal',sabzi:'sabji subzi bhindi lauki tori',whey:'protein shake',milk:'doodh dudh',pb:'peanut butter',dal:'moong daal',banana:'kela',kitkat:'chocolate',eggc:'anda',paneer:'amul',oats:'daliya',almond:'badam',walnut:'akhrot',honey:'shahad',oil:'tel sarson'};
let PROD={};try{PROD=JSON.parse(localStorage.getItem('bs-prod')||'{}')}catch(e){}
const saveProd=()=>{try{localStorage.setItem('bs-prod',JSON.stringify(PROD))}catch(e){}try{QIDX=null}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// it.u = full unit text (also read by the one-line parser), it.u0 = plain unit ("1 katori"), it.d = the detail ("30 g dry, 1 tsp ghee")
// it.cb carbs, it.fa fat, it.fi fibre (g per serving), it.sw = weight of one serving in g/ml (for "I ate 200 g")
const uSplit=u=>{u=String(u||'');let m=u.match(/^([^(]+?)\s*\((.+)\)\s*$/);if(m)return[m[1].trim(),m[2].trim()];m=u.match(/^([^:]{2,24}):\s*(.+)$/);return m?[m[1].trim(),m[2].trim()]:[u,'']};
function fItem(k){
 if(FD[k]){const x=FD[k],[u0,d]=uSplit(x[2+L]);return{n:x[L],u:x[2+L],u0,d,p:x[4],kc:x[5],c:x[6],tg:x[7]+' '+x[0]+' '+x[1],cb:x[8]||0,fa:x[9]||0,fi:x[10]||0,sw:x[11]||100}}
 if(F[k]){const m=(typeof MACF!='undefined'&&MACF[k])||[0,0,0,100],[u0,d]=uSplit(F[k][1]);return{n:fname(k),u:F[k][1],u0,d,p:F[k][2],kc:F[k][3],c:FOLD[k]||'snack',tg:(FTAG[k]||'')+' '+F[k][0]+' '+fname(k),cb:m[0],fa:m[1],fi:m[2],sw:m[3]}}
 const x=PROD[k];if(x){const g=+x.g||100,s1=g/100;return{n:x.n,u:x.b||x.o?g+' g':(L?'1 सर्विंग':'1 serving'),u0:x.b||x.o?g+' g':(L?'1 सर्विंग':'1 serving'),d:x.br||'',p:x.p*s1,kc:x.k*s1,c:'mine',tg:x.n+' '+(x.b||'')+' '+(x.br||''),cb:(+x.c||0)*s1,fa:(+x.f||0)*s1,fi:(+x.fi||0)*s1,sw:x.b||x.o?g:100,nm:x.c==null}}
 return null}
const FKEYS=()=>Object.keys(F).filter(k=>k!='oil').concat(Object.keys(FD),Object.keys(PROD).filter(k=>!PROD[k].q));

const dayE=k=>DAYS[k]||(DAYS[k]={m:[],w:false});
const saveDays=()=>{try{localStorage.setItem('bs-days',JSON.stringify(DAYS))}catch(e){}};
// what the ticked plan meals add up to (uses the person's own swaps)
function planEaten(p,e){let P=0,K=0,C=0,A=0;if(!p||!e)return[0,0,0,0];const SM=swapped(p);for(const m of e.m||[])for(const [k,q] of SM[m]||[]){if(F[k]){const it=fItem(k);P+=F[k][2]*q;K+=F[k][3]*q;C+=it.cb*q;A+=it.fa*q}}return[P,K,C,A]}
function logEaten(e){let P=0,K=0,C=0,A=0;for(const [k,q] of (e&&e.f)||[]){const it=fItem(k);if(it){P+=it.p*q;K+=it.kc*q;C+=it.cb*q;A+=it.fa*q}}return[P,K,C,A]}
// daily carb + fat targets: same split the Plan tab shows
function macroT(p){const fat=Math.round(Math.max(p.kcal*.2/9,Math.min(p.kg*.9,p.kcal*.3/9))),carb=Math.max(0,Math.round((p.kcal-p.pro*4-fat*9)/4));return{fat,carb}}
const fq=q=>{q=Math.round(q*100)/100;return q==0.5?'½':q%1==0.5?Math.floor(q)+'½':q%1?String(Math.round(q*10)/10):String(q)};
// Minutes since midnight: stored quietly with each food so the app can learn what you eat at what time. Never shown as a choice.
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const hhmm=m=>{const h=Math.floor(m/60),mi=m%60;return L?`${h}:${String(mi).padStart(2,'0')}`:`${h%12||12}:${String(mi).padStart(2,'0')} ${h<12?'AM':'PM'}`};
const MORDER={Breakfast:1,Lunch:2,Snack:3,Dinner:4};
function dayTot(p,e){const [pp,pk,pc,pa]=planEaten(p,e),[lp,lk,lc,la]=logEaten(e);return{P:pp+lp,K:pk+lk,C:pc+lc,A:pa+la,lk}}
// "Your usual" at this time of day: the foods you logged within 2 hours of now on the most recent of the last 7 days
function usualMeal(){const nm=nowMin(),e=DAYS[todayK()]||{},near=x=>x[2]!=null&&Math.abs(x[2]-nm)<=120;
 if((e.f||[]).some(near))return null;
 for(let i=1;i<=7;i++){const x=DAYS[dkey(dayOff(i))];const g=((x&&x.f)||[]).filter(y=>near(y)&&fItem(y[0]));if(g.length){const have=new Set((e.f||[]).map(y=>y[0]));const l=g.filter(y=>!have.has(y[0])).slice(0,6).map(y=>[y[0],y[1]]);return l.length?l:null}}
 return null}
function usualHTML(u){let K=0;for(const [k,q] of u)K+=fItem(k).kc*q;return`<button type="button" class="fus" data-fus="1"><span class="t"><small>${ft('f_usual')}</small><b>${esc(u.map(([k])=>fItem(k).n).join(', '))}</b></span><span class="fusk">${r(K)} kcal<span class="fplus" aria-hidden="true">+</span></span></button>`}
function renderFood(p){const el=$('food');if(!el||!p)return;const k=todayK(),e=DAYS[k]||{m:[],f:[]};const {P,K,C,A}=dayTot(p,e);const MT=macroT(p);
 if(DAYS[k]&&DAYS[k].kc!==Math.round(K)){DAYS[k].kc=Math.round(K);saveDays()} // snapshot: what today added up to with today's plan
 const pd=typeof partyDelta=='function'?partyDelta(p,k):0;const tk=p.kcal+pd,tp=p.pro,a=Math.min(1,K/tk),over=K>tk+50;
 const yd=DAYS[dkey(dayOff(1))];const canCopy=!(e.f&&e.f.length)&&!(e.m||[]).length&&yd&&yd.f&&yd.f.length;const us=usualMeal();
 // the one list: Jayant's plan meals (one tap "Ate it") first, then everything you added, in the order you ate it
 const SM=swapped(p);const MS=Object.keys(p.M).filter(m=>m!='Treat'&&(SM[m]||[]).length).sort((x,y)=>(MORDER[x]||9)-(MORDER[y]||9));
 const prow=MS.map(m=>{const l=SM[m]||[];let mp=0,mk=0;for(const [fk,q] of l)if(F[fk]){mp+=F[fk][2]*q;mk+=F[fk][3]*q}const on=(e.m||[]).includes(m);
  return`<button type="button" class="drow dplan${on?' on':''}" data-td="${m}" aria-pressed="${on}"><img src="${FACE}" alt=""><span class="t"><b>${ft('f_jm').replace('%',T.meals[L][m])}</b><small class="fm1">${esc(l.map(([fk,q])=>label(fk,q)).join(', '))}</small><small>${Math.round(mp)} g ${ft('f_pro')} · ${r(mk)} kcal</small></span><span class="ate">${on?'✓ '+ft('f_eaten'):ft('f_ate')}</span></button>`}).join('');
 const fr=(e.f||[]).map((x,i)=>[x,i]).sort((a2,b2)=>(a2[0][2]??0)-(b2[0][2]??0)).map(([[fk,q,tm],i])=>{const it=fItem(fk);if(!it)return'';return`<button type="button" class="drow fedit" data-fe="${i}"><span class="t"><b>${esc(it.n)}</b><small>${q==1?'':fq(q)+' × '}${esc(it.u0)}${tm!=null?` · ${hhmm(tm)}`:''}</small></span><span class="dk">${r(it.kc*q)}<small>kcal</small></span><span class="fchev" aria-hidden="true">›</span></button>`}).join('');
 const W=window._wk||{dots:'',n:0,msg:''};const wkS=W.dots?`${W.msg?`<p class="win">${W.msg}</p>`:''}<div class="fwk"><div class="wk">${W.dots}</div><p class="fstk">${W.n?`🔥 <b>${W.n}${t('st_n')}</b>`:`🔥 ${t('st_0')}`}${typeof freezeLeft=='function'&&freezeLeft()?' · ❄️':''}</p></div>`:'';
 el.innerHTML=`<div class="fcard fsum"><h2>${ft('f_h')}</h2><div class="fh"><button type="button" class="fring${over?' over':''}" id="fring" style="--a:${a}" aria-label="${r(K)} ${ft('f_of')} ${r(tk)} kcal. ${ft('f_wk')}"><b>${r(K)}</b><small>${ft('f_of')} ${r(tk)}<br>kcal</small><i class="fwkh" aria-hidden="true">${ft('f_wkshort')} ›</i></button><div class="fp">${[[ft('f_prot'),P,tp,'mp'],[ft('f_carb'),C,MT.carb,'mc'],[ft('f_fat'),A,MT.fat,'mf']].map(([nm,v,tg,cl])=>`<div class="mrow ${cl}"><span><b>${nm}</b> ${Math.round(v)} / ${tg} g</span><div class="gb" role="progressbar" aria-label="${nm}" aria-valuemin="0" aria-valuemax="${tg}" aria-valuenow="${Math.round(v)}"><i style="width:${tg?Math.min(100,v/tg*100):0}%"></i></div></div>`).join('')}<small>${over?`${r(K-tk)} kcal ${ft('f_over')}`:`<b>${r(Math.max(0,tk-K))} kcal</b> ${ft('f_kleft')}`}</small></div></div>
 ${P>=tp?`<p class="win">${ft('f_pdone')}</p>`:''}${over?`<p class="fmsg">${ft('f_overmsg')}</p>`:''}${typeof partyChip=='function'?partyChip(p,k):''}
 <button type="button" class="btn flog" id="fadd">${ft('f_add')}</button><div class="fsub"><button type="button" class="flink" id="fscan">📷 ${ft('f_scan')}</button>${canCopy?`<button type="button" class="flink" id="fcopy">↺ ${ft('f_copy')}</button>`:''}</div>${us?usualHTML(us):''}${wkS}</div>
 <div class="fcard fday"><h2>${ft('f_eatenh')}</h2><div class="dlist">${prow}${fr||(prow?'':`<p class="hint dnone">${ft('f_nothing')}</p>`)}</div>${prow?`<p class="hint dhint">${ft('f_streak')}</p>`:''}</div>`;
 const pm=$('pmeals');if(pm)pm.innerHTML=''}
function addFood(k,q){const e=dayE(todayK());e.f=e.f||[];const i=e.f.findIndex(x=>x[0]==k);if(i>=0)e.f[i][1]+=q;else e.f.push([k,q,nowMin()]);saveDays();gc('food-add');try{navigator.vibrate&&navigator.vibrate(8)}catch(z){}refreshFood()}
function refreshFood(){try{renderFood(window._p)}catch(e){console.error(e)}}
document.addEventListener('click',ev=>{const u=ev.target.closest('[data-fus]');if(u){const l=usualMeal();if(!l)return;for(const [k,q] of l)addFood(k,q);gc('food-usual');let K=0;for(const [k,q] of l)K+=fItem(k).kc*q;toast(`${ft('f_added')}: ${l.map(([k])=>fItem(k).n).join(', ')} · ${r(K)} kcal`);if(!$('fsheet').hidden)closeFood();return}
 if(ev.target.closest('#fring'))return weekView();
 const b=ev.target.closest('[data-fm],[data-fp],#fadd,#fscan,#fcopy');if(!b)return;const e=dayE(todayK());
 if(b.id=='fadd')return openFood();if(b.id=='fscan'){gc('food-scan-tap');return liveScan()}
 if(b.id=='fcopy'){const y=DAYS[dkey(dayOff(1))];const nm=nowMin();e.f=(y.f||[]).map(x=>[x[0],x[1],x[2]??nm]);saveDays();gc('food-copy');return refreshFood()}
 const i=+(b.dataset.fm??b.dataset.fp);if(!e.f||!e.f[i])return;if(b.dataset.fp!=null)e.f[i][1]+=e.f[i][1]<1?0.5:1;else{const q=e.f[i][1];e.f[i][1]=q>1?q-1:q-0.5;if(e.f[i][1]<=0)e.f.splice(i,1)}saveDays();refreshFood()});

// ---- "How much?" sheet: tap a food (or a logged row) -> pick ½ 1 1½ 2 3 servings or type grams -> live kcal + macros -> one Add
let QS=null;const QOPT=[.5,1,1.5,2,3];
function qtyOpen(k,q,idx){const it=fItem(k);if(!it)return;const sh=$('fsheet'),open=!sh.hidden;
 const back=!open?null:(!$('fl').hidden?'list':($('fform').querySelector('.ytips')?'eat':null));
 QS={k,q:q||1,idx,back,g:null};$('fsh').textContent=it.n;$('fl').hidden=true;$('fq').hidden=$('fcats').hidden=true;{const qc=$('fquick');if(qc)qc.innerHTML=''}
 $('fx').textContent=ft('f_cancel');$('fform').hidden=false;qtyDraw();sh.hidden=false}
function qtyTot(){const it=fItem(QS.k),q=QS.q,m=v=>Math.round(v*q*10)/10;return`<b>${r(it.kc*q)} <span>kcal</span></b><div class="qm"><span><i class="mp"></i>${ft('f_prot')} <b>${m(it.p)} g</b></span><span><i class="mc"></i>${ft('f_carb')} <b>${m(it.cb)} g</b></span><span><i class="mf"></i>${ft('f_fat')} <b>${m(it.fa)} g</b></span></div>${it.nm?`<small>${ft('f_nomac')}</small>`:''}`}
function qtyDraw(){const it=fItem(QS.k),q=QS.q,gOK=it.c!='mine'||!!PROD[QS.k].b||!!PROD[QS.k].o,ed=QS.idx>=0;
 const ml=/\bml\b|glass|गिलास|cup|कप|\bcan\b|bottle/i.test(it.u)?'ml':'g';
 $('fform').innerHTML=`${QS.back?`<button type="button" class="flink qback" id="qback">‹ ${ft('f_back')}</button>`:''}
 <p class="qsub"><b>${esc(it.u0)}</b>${it.d?` · ${esc(it.d)}`:''}</p>
 <p class="qq">${ft('f_howmuch')}</p>
 <div class="qopts" role="group" aria-label="${ft('f_howmuch')}">${QOPT.map(v=>`<button type="button" class="qopt" data-qo="${v}" aria-pressed="${QS.g==null&&q==v}">${fq(v)}</button>`).join('')}</div>
 ${gOK?`<label class="ff qg">${ft(ml=='ml'?'f_orml':'f_orgrams')} <small>${esc(it.u0)} ≈ ${Math.round(it.sw)} ${ml}</small><input id="qgr" type="number" inputmode="decimal" min="1" max="3000" placeholder="${Math.round(it.sw)}" value="${QS.g??''}"></label>`:''}
 <div class="qtot" aria-live="polite">${qtyTot()}</div>
 <button type="button" class="btn" id="qadd">${ed?ft('f_upd'):ft('f_save')}</button>${ed?`<button type="button" class="btn alt qdel" id="qdel">${ft('f_del')}</button>`:''}`}
function qtyBack(){const b=QS&&QS.back;QS=null;if(b=='eat')return openEat();$('fform').hidden=true;$('fform').innerHTML='';$('fx').textContent=ft('f_done');$('fl').hidden=false;$('fq').hidden=$('fcats').hidden=false;$('fsh').textContent=ft('f_add').replace('+ ','');fList()}
function qtyDone(){const it=fItem(QS.k),q=Math.round(QS.q*100)/100;if(!(q>0))return;const e=dayE(todayK());e.f=e.f||[];
 if(QS.idx>=0){if(e.f[QS.idx])e.f[QS.idx][1]=q;saveDays();gc('food-edit');QS=null;toast(ft('f_upd')+' ✓');return closeFood()}
 addFood(QS.k,q);toast(`${ft('f_added')}: ${it.n} · ${r(it.kc*q)} kcal`);if(QS.back)return qtyBack();QS=null;closeFood()}
document.addEventListener('click',ev=>{if(!QS)return;const t=ev.target;const o=t.closest('[data-qo]');
 if(o){QS.q=+o.dataset.qo;QS.g=null;qtyDraw();return}if(t.id=='qback')return qtyBack();if(t.id=='qadd')return qtyDone();
 if(t.id=='qdel'){const e=dayE(todayK());if(e.f&&e.f[QS.idx])e.f.splice(QS.idx,1);saveDays();gc('food-del');QS=null;toast(ft('f_del')+' ✓');return closeFood()}});
document.addEventListener('input',ev=>{if(!QS||ev.target.id!='qgr')return;const g=parseFloat(ev.target.value),it=fItem(QS.k);
 if(g>0&&g<=3000){QS.g=g;QS.q=g/it.sw}else{QS.g=null;QS.q=1}
 document.querySelectorAll('[data-qo]').forEach(b=>b.setAttribute('aria-pressed',QS.g==null&&QS.q==+b.dataset.qo));document.querySelector('.qtot').innerHTML=qtyTot()});
document.addEventListener('keydown',ev=>{if(QS&&ev.key=='Enter'&&ev.target.id=='qgr'){ev.preventDefault();qtyDone()}});
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-fe]');if(!b)return;const e=DAYS[todayK()];const x=e&&e.f&&e.f[+b.dataset.fe];if(x)qtyOpen(x[0],x[1],+b.dataset.fe)});

// ---- Food not in the list? Search Open Food Facts by name (Indian products first, then worldwide)
let OFFR=[];
const offNum=v=>{v=parseFloat(v);return isFinite(v)&&v>=0?v:null};
function offParse(pr){const nu=pr.nutriments||{},sq=offNum(pr.serving_quantity);let k=offNum(nu['energy-kcal_100g']);if(!(k>0))k=(offNum(nu['energy-kj_100g'])||offNum(nu['energy_100g'])||0)/4.184;
 const p=offNum(nu.proteins_100g);if(!(k>0&&k<=950)||p==null||p>100||p*4>k*1.15+8)return null;const br=(pr.brands||'').split(',')[0].trim(),pn=(pr.product_name_en||pr.product_name||'').trim();if(!pn&&!br)return null;
 return{code:String(pr.code||'').replace(/\D/g,''),n:(br&&!pn.toLowerCase().includes(br.toLowerCase())?br+' '+pn:pn||br).trim().slice(0,60),k:Math.round(k*10)/10,p:Math.round(p*10)/10,c:offNum(nu.carbohydrates_100g),f:offNum(nu.fat_100g),fi:offNum(nu.fiber_100g),g:sq&&sq<=1000?Math.round(sq):100,v:parseInt(pr.nova_group)||0}}
async function offGet(q,india){const u=`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=20&fields=code,product_name,product_name_en,brands,nutriments,serving_quantity,nova_group`+(india?'&tagtype_0=countries&tag_contains_0=contains&tag_0=en:india':'');
 const ac=new AbortController();const to=setTimeout(()=>ac.abort(),8000);try{const r0=await fetch(u,{signal:ac.signal});const j=await r0.json();return(j.products||[]).map(offParse).filter(Boolean)}finally{clearTimeout(to)}}
async function offSearch(){const q=($('fq').value||'').trim();if(q.length<3)return;const box=$('fl');gc('food-online');
 const btn=box.querySelector('[data-fon]');if(btn)btn.outerHTML=`<p class="hint qwait" role="status">${ft('f_searching')}</p>`;
 let res=[];try{res=await offGet(q,1);if(!res.length)res=await offGet(q,0)}catch(e){const w=box.querySelector('.qwait');if(w)w.textContent=ft(navigator.onLine?'f_onerr':'f_offl');return}
 if(($('fq').value||'').trim()!==q)return;const seen=new Set();OFFR=res.filter(x=>{const id=x.n.toLowerCase();if(seen.has(id))return false;seen.add(id);return true}).slice(0,12);
 const w=box.querySelector('.qwait');const html=OFFR.length?`<p class="fsec">🔎 ${ft('f_online')}</p>`+OFFR.map((x,i)=>`<button type="button" class="opt fo" data-foff="${i}"><span class="t"><b>${esc(x.n)}</b><small>100 g · ${r(x.k)} kcal · P ${x.p}${x.c!=null?` · C ${Math.round(x.c)}`:''}${x.f!=null?` · F ${Math.round(x.f)}`:''}</small></span><span class="fplus" aria-hidden="true">+</span></button>`).join(''):`<p class="hint">${ft('f_onnone')}</p>`;
 if(w)w.outerHTML=html}
document.addEventListener('click',ev=>{if(ev.target.closest('[data-fon]'))return offSearch();const b=ev.target.closest('[data-foff]');if(!b)return;const x=OFFR[+b.dataset.foff];if(!x)return;
 const key=x.code?'b:'+x.code:'o:'+Date.now().toString(36);const o={n:x.n,k:x.k,p:x.p,g:x.g,b:x.code||'',o:1};if(x.c!=null)o.c=x.c;if(x.f!=null)o.f=x.f;if(x.fi!=null)o.fi=x.fi;if(x.v)o.v=x.v;
 PROD[key]=Object.assign(PROD[key]||{},o);saveProd();gc('food-online-pick');qtyOpen(key,1,-1)});

// ---- Week view: tap the ring -> last 7 days of calories and protein against the target
function weekView(){const p=window._p;if(!p)return;const tk=p.kcal,tp=p.pro;let rows='',n=0,sK=0,sP=0,mx=tk*1.3;const ds=[];
 for(let i=6;i>=0;i--){const d=dayOff(i),k=dkey(d),e=DAYS[k];const has=e&&((e.f||[]).length||(e.m||[]).length);const T0=has?dayTot(p,e):{K:0,P:0};if(has){n++;sK+=T0.K;sP+=T0.P;mx=Math.max(mx,T0.K)}ds.push([d,T0,has,i==0])}
 for(const [d,T0,has,td] of ds){const nm=d.toLocaleDateString(L?'hi-IN':'en-IN',{weekday:'short'});
  rows+=`<div class="wrow${td?' td':''}"><span class="wd">${nm}</span><div class="wbar"><i style="width:${Math.min(100,T0.K/mx*100)}%" class="${T0.K>tk+50?'ov':''}"></i><b style="left:${tk/mx*100}%"></b></div><span class="wv">${has?`${r(T0.K)}<small>${Math.round(T0.P)} g</small>`:'–'}</span></div>`}
 $('fsh').textContent=ft('f_wkh');$('fl').hidden=true;$('fq').hidden=$('fcats').hidden=true;{const qc=$('fquick');if(qc)qc.innerHTML=''}$('fx').textContent=ft('f_done');$('fform').hidden=false;
 $('fform').innerHTML=`<div class="wavg"><div><small>${ft('f_avg')}</small><b>${n?r(sK/n):'–'} <span>/ ${r(tk)} kcal</span></b></div><div><small>${ft('f_prot')}</small><b>${n?Math.round(sP/n):'–'} <span>/ ${tp} g</span></b></div></div>
 <div class="wlist" role="img" aria-label="${ft('f_wkh')}">${rows}</div><p class="hint">${ft('f_wkn')}</p>`;$('fsheet').hidden=false;gc('food-week')}
// ---- Type what you ate in one line (Hinglish, English or Hindi): "2 roti, 1 katori dal, chai, aadha plate biryani"
// Runs on the phone: numbers and portion words are read, each food is matched to the food list. Nothing is sent anywhere.
const QN={ek:1,one:1,do:2,two:2,teen:3,three:3,char:4,chaar:4,four:4,panch:5,paanch:5,five:5,che:6,chhe:6,six:6,saat:7,seven:7,aath:8,eight:8,aadha:.5,adha:.5,aadhi:.5,adhi:.5,half:.5,dedh:1.5,dhai:2.5,'एक':1,'दो':2,'तीन':3,'चार':4,'पांच':5,'पाँच':5,'छह':6,'आधा':.5,'आधी':.5,'डेढ़':1.5,'ढाई':2.5};
const QSTOP=new Set('katori katoris bowl bowls plate plates glass glasses cup cups piece pieces pc pcs slice slices scoop scoops serving servings khaya khayi khaye khaa kha liya li liye pi piya piyi pee aaj maine mene i ate had have a an of the some thoda thodi bas me mein mai ka ki ke wala wali wale with saath sath nashta breakfast lunch dinner snack raat subah dopahar shaam and aur or plus also bhi big small bada badi chota choti medium full cooked homemade ghar se tbsp tsp spoon chammach कटोरी प्लेट गिलास कप पीस और के की का साथ में खाया खाई खाए पी लिया'.split(' '));
const QPREF={roti:'roti',rotis:'roti',chapati:'roti',chapatti:'roti',phulka:'roti',dal:'dal',dhal:'dal',rice:'rice',chaval:'rice',chawal:'rice',bhat:'rice',anda:'egg',ande:'egg',egg:'egg',eggs:'egg',chai:'chai',tea:'chai',milk:'milk',dudh:'milk',doodh:'milk',paner:'paneer100',paneer:'paneer100',chicken:'chickc',murga:'chickc',sabzi:'sabzi',sabji:'sabzi',subzi:'sabzi',dahi:'dahi',curd:'dahi',banana:'banana',kela:'banana',coffee:'coffee',paratha:'paratha',parantha:'paratha',biryani:'biryani',samosa:'samosa',whey:'whey',shake:'whey',omelette:'omelette',omlet:'omelette',poha:'poha',upma:'upma',idli:'idli',dosa:'dosa',rajma:'rajma',chole:'chole',chhole:'chole',khichdi:'khichdi',oats:'oats',apple:'apple',seb:'apple',mango:'mango',aam:'mango',soya:'soya',ladoo:'ladoo',laddu:'ladoo',maggi:'',bread:'',
 'रोटी':'roti','दाल':'dal','चावल':'rice','अंडा':'egg','अंडे':'egg','चाय':'chai','दूध':'milk','पनीर':'paneer100','दही':'dahi','केला':'banana','सब्ज़ी':'sabzi','सब्जी':'sabzi','पराठा':'paratha'};
const qn=w=>w.toLowerCase().replace(/[’']/g,'').replace(/(.)\1+/g,'$1').replace(/w/g,'v').replace(/z/g,'j').replace(/ph/g,'f').replace(/ee/g,'i');
let QIDX=null;
function qIndex(){const m={};for(const k of FKEYS()){const it=fItem(k);if(!it)continue;const ws=new Set((it.n+' '+it.tg).toLowerCase().replace(/[^a-z0-9\u0900-\u097f ]/g,' ').split(/\s+/).filter(Boolean).map(qn));
  for(const w of ws){(m[w]=m[w]||[]).push(k);if(w.length>3&&w.endsWith('s'))(m[w.slice(0,-1)]=m[w.slice(0,-1)]||[]).push(k)}}return m}
const QPORT=/^(katori|katoris|bowl|bowls|plate|plates|glass|glasses|cup|cups|serving|servings|scoop|scoops|कटोरी|प्लेट|गिलास|कप)$/;
// "6 golgappe" when one serving is "6 puri" = 1 serving
function qUnitN(k,it){if(k=='omelette'||k=='anda_bh')return 0;const m=String(it.u||'').match(/^(\d+)\s+(?!g\b|ml\b|g,|ml,)/);return m?+m[1]:0}
function qUnitG(it){const u=String(it.u||'');const m=u.match(/^(\d+)\s*(g|ml)\b/)||u.match(/,\s*(\d+)\s*(g|ml)$/);return m?+m[1]:0}
function qParse(text){QIDX=QIDX||qIndex();const out=[],miss=[];
 const chunks=String(text).toLowerCase().replace(/½/g,' .5 ').split(/[,;+&\n]|\band\b|\baur\b|\bwith\b|और/);
 for(const ch of chunks){const tk=ch.replace(/(\d)(g|gm|gms|ml|gram|grams)\b/g,'$1 $2').replace(/[^a-z0-9.\u0900-\u097f ]/g,' ').split(/\s+/).filter(Boolean);
  let q=null,gr=null,last=-1,lastQ=false,port=false;for(let i=0;i<tk.length;){const w=tk[i];
   if(/^\d+(\.\d+)?$/.test(w)||/^\.\d+$/.test(w)){const v=parseFloat(w);if(/^(g|gm|gms|gram|grams|ml)$/.test(tk[i+1]||'')){gr=v;i+=2}else{q=v;i++}continue}
   if(QN[w]!=null&&!(w=='do'&&q!=null)){q=QN[w];i++;continue}
   if(QPORT.test(w)){port=true;i++;continue}
   if(QSTOP.has(w)||/^(g|gm|gms|gram|grams|ml)$/.test(w)){i++;continue}
   let hit=null,len=0;
   for(let n=Math.min(3,tk.length-i);n>=1&&!hit;n--){const win=tk.slice(i,i+n).filter(x=>!QSTOP.has(x)).map(qn);if(!win.length)continue;
    const pk=QPREF[w]??QPREF[qn(w)]??(w.length>3&&w.endsWith('s')?QPREF[w.slice(0,-1)]:undefined);if(n==1&&pk&&fItem(pk)){hit=pk;len=1;break}
    let c=null;for(const x of win){const l=QIDX[x]||(x.length>3&&x.endsWith('s')?QIDX[x.slice(0,-1)]:null)||[];c=c==null?l.slice():c.filter(k=>l.includes(k));if(!c.length)break}
    if(c&&c.length){const sc=k=>fItem(k).n.split(' ').length-(q!=null&&qUnitN(k,fItem(k))==q?10:0);c.sort((a,b)=>sc(a)-sc(b));hit=c[0];len=n}}
   if(!hit){if(w.length>1&&!/^\d/.test(w))miss.push(w);i++;continue}
   let qq=q!=null?q:1;if(gr!=null){const ug=qUnitG(fItem(hit));qq=ug?gr/ug:qq}else if(q!=null&&!port){const un=qUnitN(hit,fItem(hit));if(un>1)qq=q/un}
   // "3 ande ka omelette": the eggs are the omelette (1 omelette = 2 eggs)
   if((hit=='omelette'||hit=='anda_bh')&&last>=0&&out[last][0]=='egg'&&q==null){qq=out[last][1]/2;out.splice(last,1)}
   qq=Math.max(.5,Math.round(qq*2)/2);const j=out.findIndex(x=>x[0]==hit);if(j>=0){out[j][1]+=qq;last=j}else{out.push([hit,qq]);last=out.length-1}lastQ=q!=null||gr!=null;q=null;gr=null;port=false;i+=len}
  // "golgappe 6": a number after the food
  if(q!=null&&last>=0&&!lastQ){const k=out[last][0],un=port?0:qUnitN(k,fItem(k));out[last][1]=Math.max(.5,Math.round((un>1?q/un:q)*2)/2)}}
 return{items:out,miss:[...new Set(miss)]}}
let QP=null;
function quickCard(text){const t=(text||'').trim();if(!t){QP=null;return''}
 const r0=qParse(t);const multi=/[\d,½+&\n]|\band\b|\baur\b|और/.test(t)||r0.items.length>1||t.split(/\s+/).some(w=>QN[w.toLowerCase()]!=null);
 if(!multi||!r0.items.length){QP=null;return''}QP=r0;let P=0,K=0;for(const [k,q] of r0.items){const it=fItem(k);P+=it.p*q;K+=it.kc*q}
 return`<div class="qcard"><p class="qh">${ft('f_qh')}</p>${r0.items.map(([k,q],i)=>{const it=fItem(k);return`<div class="qrow"><span class="t"><b>${fq(q)} × ${esc(it.n)}</b><small>${esc(it.u)} · ${Math.round(it.p*q)} g · ${r(it.kc*q)} kcal</small></span><button type="button" class="qx" data-qx="${i}" aria-label="${ft('f_less')}: ${esc(it.n)}">✕</button></div>`}).join('')}
 ${r0.miss.length?`<p class="qmiss">${ft('f_qmiss')} <b>${esc(r0.miss.join(', '))}</b>. ${ft('f_qmiss2')}</p>`:`<p class="qmiss">${ft('f_qfix')}</p>`}
 <button type="button" class="btn" id="qadd">${ft('f_qa')} · ${Math.round(P)} g ${ft('f_pro')} · ${r(K)} kcal</button></div>`}
document.addEventListener('click',e=>{const x=e.target.closest('[data-qx]');if(x&&QP){QP.items.splice(+x.dataset.qx,1);const el=$('fquick');if(!QP.items.length){el.innerHTML='';return}
  // redraw from the edited list
  const keep=QP;el.innerHTML=quickCardFrom(keep);return}
 if(e.target.closest('#qadd')&&QP&&QP.items.length){const n=QP.items.length;for(const [k,q] of QP.items)addFood(k,q);gc('food-quick/'+n);toast(ft('f_qadded').replace('#',n));QP=null;$('fq').value='';closeFood()}});
function quickCardFrom(r0){QP=r0;let P=0,K=0;for(const [k,q] of r0.items){const it=fItem(k);P+=it.p*q;K+=it.kc*q}
 return`<div class="qcard"><p class="qh">${ft('f_qh')}</p>${r0.items.map(([k,q],i)=>{const it=fItem(k);return`<div class="qrow"><span class="t"><b>${fq(q)} × ${esc(it.n)}</b><small>${esc(it.u)} · ${Math.round(it.p*q)} g · ${r(it.kc*q)} kcal</small></span><button type="button" class="qx" data-qx="${i}" aria-label="${ft('f_less')}: ${esc(it.n)}">✕</button></div>`}).join('')}<button type="button" class="btn" id="qadd">${ft('f_qa')} · ${Math.round(P)} g ${ft('f_pro')} · ${r(K)} kcal</button></div>`}
// ---- Add-food sheet
let FCATSEL='';
// Learns you: foods ranked by how often you ate them around this time of day (last 30 days); recent days count a bit more
function recentKeys(){const nm=nowMin(),sc={};for(let i=0;i<30;i++){const x=DAYS[dkey(dayOff(i))];for(const [k,,tm] of (x&&x.f)||[]){if(!fItem(k)||(PROD[k]&&PROD[k].q))continue;const d=tm==null?240:Math.min(Math.abs(tm-nm),1440-Math.abs(tm-nm));sc[k]=(sc[k]||0)+(d<=90?3:d<=180?1.5:.5)*(1-i/40)}}
 return Object.keys(sc).sort((a,b)=>sc[b]-sc[a]).slice(0,14)}
function fRow(k){const it=fItem(k);return`<button type="button" class="opt fo" data-fa="${esc(k)}"><span class="t"><b>${esc(it.n)}</b><small>${esc(it.u0)} · ${r(it.kc)} kcal · P ${Math.round(it.p*10)/10} · C ${Math.round(it.cb)} · F ${Math.round(it.fa)}</small></span><span class="fplus" aria-hidden="true">+</span></button>`}
function fList(){const q=($('fq').value||'').trim().toLowerCase();let ks;const qc=$('fquick');if(qc)qc.innerHTML=quickCard($('fq').value);
 if(q){const w=q.split(/\s+/);ks=FKEYS().filter(k=>{const it=fItem(k);if(!it)return false;const h=(it.n+' '+it.tg).toLowerCase();return w.every(x=>h.includes(x))}).slice(0,40);if(QP&&!ks.length)ks=[]}
 else if(FCATSEL)ks=FKEYS().filter(k=>{const it=fItem(k);return it&&(FCATSEL=='mine'?it.c=='mine':it.c==FCATSEL)});
 else{const rc=recentKeys();ks=rc.length?rc:['roti','toor','sabzi','rice','dahi','chai','egg','omelette','banana','paneer100','peanut','samosa']}
 const us=!q&&!FCATSEL?usualMeal():null;
 $('fl').innerHTML=(us?usualHTML(us):'')+(ks.length?ks.map(fRow).join(''):'')+(q.length>=3?`<button type="button" class="opt fo onl" data-fon="1"><span class="t"><b>🔎 ${ft('f_online')}: “${esc(q)}”</b><small>${ft('f_onl2')}</small></span><span class="fplus" aria-hidden="true">›</span></button>`:'')+`<button type="button" class="opt fo own" data-fown="1"><span class="t"><b>${ft('f_own')}</b></span><span class="fplus" aria-hidden="true">✎</span></button><button type="button" class="opt fo own" data-fqk="1"><span class="t"><b>⚡ ${ft('f_qk')}</b><small>${ft('f_qks')}</small></span><span class="fplus" aria-hidden="true">›</span></button>`;
 $('fcats').innerHTML=[['',[ft('f_forme'),ft('f_forme')]]].concat(FCAT,Object.keys(PROD).length?[['mine',['My foods','मेरे फ़ूड']]]:[]).map(([c,n])=>`<button type="button" class="fchip" data-fc="${c}" aria-pressed="${FCATSEL==c&&!q}">${n[L]}</button>`).join('')}
function openFood(){QS=null;FCATSEL='';$('fform').hidden=true;$('fl').hidden=false;$('fq').hidden=$('fcats').hidden=false;$('fq').value='';$('fsh').textContent=ft('f_add').replace('+ ','');$('fq').placeholder=ft('f_search');$('fx').textContent=ft('f_done');fList();$('fsheet').hidden=false;setTimeout(()=>$('fq').focus({preventScroll:true}),50)}
function closeFood(){QS=null;$('fsheet').hidden=true;try{renderToday(window._p)}catch(e){refreshFood()}}
document.addEventListener('input',e=>{if(e.target.id=='fq'){FCATSEL='';$('fform').hidden=true;$('fl').hidden=false;fList()}});
document.addEventListener('click',e=>{const t=e.target;if(t.id=='fx'&&QS&&QS.back)return qtyBack();if(t.id=='fx'||t.id=='fsheet')return closeFood();
 const c=t.closest('[data-fc]');if(c){FCATSEL=c.dataset.fc;$('fq').value='';fList();return}
 const a=t.closest('[data-fa]');if(a)return qtyOpen(a.dataset.fa,1,-1);
 if(t.closest('[data-fown]'))return ownForm();if(t.closest('[data-fqk]'))return quickForm();
 if(t.id=='fsave')return saveForm();if(t.id=='fcodego')return lookup(($('fcode').value||'').replace(/\D/g,''))});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('fsheet').hidden)closeFood()});
// own food / product form. mode 'own': kcal+protein for 1 serving. mode 'prod': per 100 g + grams eaten.
let FMODE=null;
function formHTML(o){const per=o.mode=='prod';if(o.mode=='quick')return`<p class="hint fmsg2">${ft('f_qks')}</p>
 <div class="ff2"><label class="ff">${ft('f_k')}<input id="fk" type="number" inputmode="numeric" min="1" max="5000"></label><label class="ff">${ft('f_p')} <small>${ft('f_opt')}</small><input id="fpro" type="number" inputmode="decimal" min="0" max="300"></label></div>
 <label class="ff">${ft('f_qkname')} <small>${ft('f_opt')}</small><input id="fn" maxlength="60" placeholder="${ft('f_qkn')}"></label>
 <p class="ferr" id="ferr" role="alert"></p><button type="button" class="btn" id="fsave">${ft('f_save')}</button>`;return`${o.msg?`<p class="hint fmsg2">${o.msg}</p>`:''}
 <label class="ff">${ft('f_name')}<input id="fn" maxlength="60" value="${esc(o.n||'')}"></label>
 <div class="ff2"><label class="ff">${ft('f_k')} <small>${per?ft('f_per'):ft('f_serv')}</small><input id="fk" type="number" inputmode="decimal" min="0" max="2000" value="${o.k??''}"></label>
 <label class="ff">${ft('f_p')} <small>${per?ft('f_per'):ft('f_serv')}</small><input id="fpro" type="number" inputmode="decimal" min="0" max="100" value="${o.p??''}"></label></div>
 <div class="ff2"><label class="ff">${ft('f_c')} <small>${ft('f_opt')}</small><input id="fcb" type="number" inputmode="decimal" min="0" max="${per?100:500}" value="${o.c??''}"></label>
 <label class="ff">${ft('f_f')} <small>${ft('f_opt')}</small><input id="ffa" type="number" inputmode="decimal" min="0" max="${per?100:300}" value="${o.f??''}"></label></div>
 ${per?`<label class="ff">${ft('f_g')}<input id="fgr" type="number" inputmode="decimal" min="1" max="2000" value="${o.g||100}"></label>`:''}
 <p class="ferr" id="ferr" role="alert"></p><button type="button" class="btn" id="fsave">${ft('f_save')}</button>
 ${per?`<p class="hint">${ft('f_privacy')}</p>`:''}`}
function showForm(o){FMODE=o;{const qc=$('fquick');if(qc)qc.innerHTML=''}QP=null;$('fl').hidden=true;$('fq').hidden=$('fcats').hidden=true;$('fform').hidden=false;$('fform').innerHTML=formHTML(o);$('fsheet').hidden=false;setTimeout(()=>{const x=o.n?(o.k!==''&&o.k!=null?$('fgr')||$('fk'):$('fk')):$('fn');x&&x.focus({preventScroll:true})},60)}
function quickForm(){$('fsh').textContent=ft('f_qk');showForm({mode:'quick'});setTimeout(()=>{const x=$('fk');x&&x.focus({preventScroll:true})},80)}
function ownForm(){$('fsh').textContent=ft('f_own');showForm({mode:'own',n:($('fq').value||'').trim()})}
function saveForm(){if(FMODE.mode=='quick'){const k=parseFloat($('fk').value),p=parseFloat($('fpro').value)||0,n=($('fn').value||'').trim().slice(0,60)||ft('f_qkn');
  if(!(k>0&&k<=5000)||!(p>=0&&p*4<=k*1.15+8)){$('ferr').textContent=L?'कैलोरी लिखें (1 से 5000)।':'Type the calories (1 to 5,000).';return}
  const key='q:'+Date.now().toString(36);PROD[key]={n,k,p,g:100,q:1};saveProd();addFood(key,1);gc('food-quick');toast(`${ft('f_added')}: ${n} · ${r(k)} kcal`);return closeFood()}
 const n=($('fn').value||'').trim().slice(0,60),k=parseFloat($('fk').value),p=parseFloat($('fpro').value)||0,per=FMODE.mode=='prod',g=per?parseFloat($('fgr').value):100;
 if(!n||(per&&($('fpro').value||'').trim()==='')||!((per?k>0:k>=0)&&k<=(per?950:3000))||!(p>=0&&p<=100)||!(g>=1&&g<=2000)||(per&&p*4>k*1.15+8)){$('ferr').textContent=L?'पैक से नाम, kcal और प्रोटीन भरें (प्रोटीन न हो तो 0 लिखें)।':'Fill in the name, kcal and protein from the pack (type 0 if it has no protein).';return}
 const key=per&&FMODE.code?'b:'+FMODE.code:'c:'+Date.now().toString(36);PROD[key]=per?Object.assign({n,k,p,g,b:FMODE.code||''},FMODE.nova?{v:FMODE.nova}:{}):{n,k,p,g:100};
 {const cb=parseFloat($('fcb').value),fa=parseFloat($('ffa').value),mx=per?100:500;if(cb>=0&&cb<=mx)PROD[key].c=cb;if(fa>=0&&fa<=mx)PROD[key].f=fa;if(per&&FMODE.fi!=null)PROD[key].fi=FMODE.fi}saveProd();addFood(key,1);gc(per?'food-barcode-add':'food-custom');toast(`${ft('f_added')}: ${n}`);closeFood()}
// ---- Barcode: live camera (or a photo) -> code (BarcodeDetector, else zxing-cpp WASM loaded on demand) -> Open Food Facts
let ZX=null;const loadZX=()=>ZX||(ZX=new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/vendor/zxing-wasm-reader.js?v=1';s.onload=()=>{const Z=window.ZXingWASM;Z.prepareZXingModule({overrides:{locateFile:(p,pre)=>p.endsWith('.wasm')?new URL('js/vendor/zxing_reader.wasm',location.href).href:pre+p},fireImmediately:true});ok(Z)};s.onerror=e=>{ZX=null;no(e)};document.head.appendChild(s)}));
const BFMT=['EAN13','EAN8','UPCA','UPCE'];let BD=null;
if('BarcodeDetector' in window){try{BarcodeDetector.getSupportedFormats().then(f=>{if(f.includes('ean_13'))BD=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e']})}).catch(()=>{})}catch(e){}}
const okCode=t=>typeof t=='string'&&/^\d{8,14}$/.test(t)?t:null;
async function readCanvas(c,hard){if(BD){try{const r=await BD.detect(c);const t=r.map(x=>okCode(x.rawValue)).find(Boolean);if(t)return t}catch(e){}}
 const Z=await loadZX();const id=c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height);
 const r=await Z.readBarcodes(id,{formats:BFMT,tryHarder:hard,tryRotate:true,tryInvert:false,tryDownscale:true,maxNumberOfSymbols:1});const g=r.find(x=>x.isValid);return g?okCode(g.text):null}
function drawTo(src,sw,sh,L,rot,cut){const sc=Math.min(1,L/Math.max(sw,sh));const w=sw*sc,h=sh*sc,r=rot*Math.PI/180;const cw=Math.round(Math.abs(w*Math.cos(r))+Math.abs(h*Math.sin(r))),ch=Math.round(Math.abs(w*Math.sin(r))+Math.abs(h*Math.cos(r)));
 const c=document.createElement('canvas');c.width=cw;c.height=ch;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.fillStyle='#fff';x.fillRect(0,0,cw,ch);x.translate(cw/2,ch/2);x.rotate(r);
 if(cut)x.drawImage(src,cut[0],cut[1],cut[2],cut[3],-w/2,-h/2,w,h);else x.drawImage(src,-w/2,-h/2,w,h);return c}
async function decodeFile(file){const bmp=await createImageBitmap(file);const t0=Date.now();
 for(const [L,rot] of [[1600,0],[4100,0],[1000,0],[2400,-20],[2400,20],[1600,-38],[1600,38]]){if(Date.now()-t0>9000)break;const t=await readCanvas(drawTo(bmp,bmp.width,bmp.height,L,rot),true);if(t)return t}
 return null}
// Live scanner: point the camera, it reads by itself. Falls back to photo / typing when the camera isn't allowed (e.g. some in-app browsers).
let LSC=null;
function liveStop(){if(!LSC)return;LSC.on=false;clearTimeout(LSC.hint);if(LSC.st)LSC.st.getTracks().forEach(t=>t.stop());const el=$('lsc');if(el)el.remove();document.removeEventListener('visibilitychange',liveVis);LSC=null}
function liveVis(){if(document.hidden)liveStop()}
async function liveScan(){if(LSC)return;if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){gc('scan-live-none');return scanUI(ft('f_nocam'))}
 const el=document.createElement('div');el.id='lsc';el.className='lsc';el.setAttribute('role','dialog');el.setAttribute('aria-label',ft('f_scan'));
 el.innerHTML=`<video playsinline muted autoplay></video><div class="lbox"><i></i></div><p class="lmsg" aria-live="polite">${ft('f_point')}</p><div class="lbt"><button type="button" id="lsphoto">${ft('f_photo')}</button><button type="button" id="lstype">${ft('f_type')}</button></div><button type="button" id="lsx" aria-label="${ft('f_close')}">✕</button>`;
 document.body.appendChild(el);LSC={on:true};const ls=LSC;document.addEventListener('visibilitychange',liveVis);gc('scan-live-open');
 try{ls.st=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}}})}
 catch(e){const n=e&&e.name||'err';liveStop();gc('scan-live-fail/'+n);return scanUI(ft('f_nocam'))}
 if(!ls.on){ls.st.getTracks().forEach(t=>t.stop());return}
 const tr=ls.st.getVideoTracks()[0];try{const cap=tr.getCapabilities?tr.getCapabilities():{};if(cap.focusMode&&cap.focusMode.includes('continuous'))await tr.applyConstraints({advanced:[{focusMode:'continuous'}]})}catch(e){}
 const v=el.querySelector('video');v.srcObject=ls.st;try{await v.play()}catch(e){}
 loadZX().catch(()=>{});ls.hint=setTimeout(()=>{const m=el.querySelector('.lmsg');if(m&&ls.on)m.textContent=ft('f_hard')},9000);
 let n=0;const tick=async()=>{if(!ls.on)return;if(v.readyState>=2&&v.videoWidth){const vw=v.videoWidth,vh=v.videoHeight;const cw=vw*.86,chh=Math.min(vh*.5,cw*.75);
   const c=drawTo(v,cw,chh,1280,0,[(vw-cw)/2,(vh-chh)/2,cw,chh]);let t=null;try{t=await readCanvas(c,(n++%3)==2)}catch(e){}
   if(t&&ls.on){liveStop();try{navigator.vibrate&&navigator.vibrate(40)}catch(e){}gc('scan-read');gc('scan-live-read');return lookup(t)}}
  if(ls.on)setTimeout(tick,120)};tick()}
document.addEventListener('click',e=>{const id=e.target&&e.target.id;if(id=='lsx'){liveStop();return}
 if(id=='lsphoto'||id=='fphoto'){liveStop();gc('scan-photo-tap');return $('fcam').click()}
 if(id=='lstype'){liveStop();gc('scan-type-tap');scanUI(ft('f_typeit'));setTimeout(()=>{const i=$('fcode');if(i)i.focus()},50)}});
function scanUI(msg){$('fsh').textContent=ft('f_scan');$('fx').textContent=ft('f_done');$('fl').hidden=true;$('fq').hidden=$('fcats').hidden=true;$('fform').hidden=false;$('fform').innerHTML=`<p class="hint fmsg2">${msg}</p><div class="ff2"><label class="ff">${ft('f_code')}<input id="fcode" type="text" inputmode="numeric" maxlength="14" autocomplete="off"></label><button type="button" class="btn" id="fcodego" style="align-self:end;flex:none;width:auto;padding:0 22px">${ft('f_find')}</button></div><button type="button" class="ybtn" id="fphoto">📷 ${ft('f_photo')}</button><p class="hint">${ft('f_privacy')}</p>`;$('fsheet').hidden=false}
async function lookup(code){if(!/^\d{8,14}$/.test(code)){scanUI(ft('f_nobar'));return}
 if(PROD['b:'+code]&&+PROD['b:'+code].k>0){const x=PROD['b:'+code];gc('scan-known');$('fsh').textContent=x.n;return showForm({mode:'prod',code,nova:x.v||0,n:x.n,k:x.k,p:x.p,g:x.g,c:x.c,f:x.f,fi:x.fi,msg:ft('f_found')+(x.v?'<br>'+novaTag(x.v):'')})}
 scanUI(ft('f_look'));$('fcode').value=code;
 if(!navigator.onLine){gc('scan-offline');return showForm({mode:'prod',code,msg:ft('f_offl')})}
 try{const ac=new AbortController();const to=setTimeout(()=>ac.abort(),7000);const res=await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=product_name,product_name_en,brands,nutriments,serving_quantity,nova_group`,{signal:ac.signal});clearTimeout(to);const j=await res.json();const pr=j&&j.status==1&&j.product;const nu=pr&&pr.nutriments||{};
  const pos=v=>{v=parseFloat(v);return v>0&&isFinite(v)?v:null};const sq=pos(pr&&pr.serving_quantity);
  // Open Food Facts entries are typed in by volunteers: kcal can be missing, 0, only in kJ, or only per serving. Use the first real number; never accept 0.
  let k=pos(nu['energy-kcal_100g'])||(pos(nu['energy-kj_100g'])||pos(nu['energy_100g'])||0)/4.184||(sq&&pos(nu['energy-kcal_serving'])?nu['energy-kcal_serving']*100/sq:0)||(sq&&pos(nu['energy-kj_serving'])?nu['energy-kj_serving']/4.184*100/sq:0)||null;
  if(k!=null&&k>950)k=null;let p=nu['proteins_100g']!=null&&nu['proteins_100g']!==''?parseFloat(nu['proteins_100g']):(sq&&pos(nu['proteins_serving'])?nu['proteins_serving']*100/sq:null);if(!(p>=0&&p<=100)||(k&&p*4>k*1.15+8))p=null;
  if(pr&&k!=null){gc('scan-found');const br=(pr.brands||'').split(',')[0].trim(),pn=(pr.product_name_en||pr.product_name||'').trim();const n=(br&&!pn.toLowerCase().includes(br.toLowerCase())?br+' '+pn:pn||br).trim().slice(0,60);$('fsh').textContent=ft('f_scan');const nv=parseInt(pr.nova_group)||0;const m1=v=>{v=parseFloat(v);return isFinite(v)&&v>=0&&v<=100?Math.round(v*10)/10:undefined};return showForm({mode:'prod',code,nova:nv,n,k:Math.round(k*10)/10,p:p!=null?Math.round(p*10)/10:'',g:Math.round(sq||0)||100,c:m1(nu.carbohydrates_100g),f:m1(nu.fat_100g),fi:m1(nu.fiber_100g),msg:ft('f_found')+(nv?'<br>'+novaTag(nv):'')})}
  gc(pr?'scan-nokcal':'scan-miss');const br2=pr?(pr.brands||'').split(',')[0].trim():'',pn2=pr?(pr.product_name_en||pr.product_name||'').trim():'';showForm({mode:'prod',code,n:(br2&&!pn2.toLowerCase().includes(br2.toLowerCase())?br2+' '+pn2:pn2||br2).trim().slice(0,60),p:p!=null?Math.round(p*10)/10:'',g:Math.round(sq||0)||100,msg:ft(pr?'f_nokcal':'f_miss')})}
 catch(e){gc('scan-error');showForm({mode:'prod',code,msg:navigator.onLine?ft('f_miss'):ft('f_offl')})}}
document.addEventListener('change',async e=>{if(e.target.id!='fcam')return;const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;scanUI(ft('f_scanning'));
 let code=null;try{code=await decodeFile(f)}catch(x){console.error(x)}gc(code?'scan-read':'scan-unread');if(code)lookup(code);else scanUI(ft('f_nobar'))});
