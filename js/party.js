'use strict';
// Shaadi / party mode: eat a little less on the days before a big day, then enjoy it. Weekly calories stay the same.
// Safety: at most 200 kcal less a day, never below the adult floor (1,200 F / 1,500 M), no banking for under-18s.
const YT={
 btn:['🎉 Shaadi or party coming?','🎉 शादी या पार्टी आने वाली है?'],h:['Shaadi / party mode','शादी / पार्टी मोड'],
 s:['Eat a little less on the days before, then enjoy the big day without guilt. Your week stays on track.','पहले के दिनों में थोड़ा कम खाओ, फिर बड़ा दिन बिना टेंशन एन्जॉय करो। हफ़्ता ट्रैक पर रहेगा।'],
 when:['When is it?','कब है?'],big:['How big?','कितना बड़ा?'],
 sz:[['400','Small party','छोटी पार्टी','a few snacks + dessert','कुछ स्नैक्स + मीठा'],['800','Shaadi / dawat','शादी / दावत','full plate + dessert','पूरी प्लेट + मीठा'],['1200','Full feast','पूरी दावत','starters, plate, 2 desserts','स्टार्टर, प्लेट, 2 मीठे']],
 go:['Plan it','प्लान बनाओ'],cancel:['Cancel party plan','पार्टी प्लान हटाओ'],
 bank:['Saving for','बचत'],today_less:['less today','आज कम'],roti:['about','लगभग'],rotis:['roti less','रोटी कम'],
 day:['Party day','पार्टी का दिन'],extra:['extra to enjoy','एक्स्ट्रा एन्जॉय करो'],
 summary:['less a day before it, so you can enjoy','पहले रोज़ कम, ताकि आप एन्जॉय कर सकें'],on:['on','को'],same:['Your weekly total stays the same.','हफ़्ते का कुल वही रहेगा।'],
 capped:['(capped so you never eat too little)','(सीमित, ताकि आप कभी बहुत कम न खाएँ)'],
 teen:['Under 18: no saving up. Just enjoy the party, eat protein first, and get back to the plan the next day.','18 से कम: बचत नहीं। बस पार्टी एन्जॉय करो, पहले प्रोटीन खाओ, अगले दिन प्लान पर लौटो।'],
 gain:['You’re gaining, so no saving up needed. Enjoy it fully.','आप वज़न बढ़ा रहे हैं, बचत की ज़रूरत नहीं। पूरा एन्जॉय करो।'],
 none:['It’s today, so there are no days to save up. Enjoy it with the tips below and get back to the plan tomorrow.','आज ही है, तो बचत के दिन नहीं हैं। नीचे के टिप्स के साथ एन्जॉय करो, कल से प्लान पर।'],
 floor:['Your plan is already at the safe minimum, so no saving up. Enjoy the day with the tips below and get back to the plan tomorrow.','आपका प्लान पहले से सुरक्षित न्यूनतम पर है, तो बचत नहीं। नीचे के टिप्स के साथ एन्जॉय करो, कल से प्लान पर।'],enjoy:['enjoy it, tips inside','एन्जॉय करो, टिप्स अंदर'],
 tips_h:['At the party','पार्टी में'],
 tips:[['Fill half the plate with paneer tikka, tandoori chicken, dal or salad first.','प्लेट का आधा हिस्सा पहले पनीर टिक्का, तंदूरी चिकन, दाल या सलाद से भरो।'],
  ['Pick 1-2 fried starters you really love, skip the rest.','1-2 तले स्टार्टर जो सच में पसंद हैं, बाकी छोड़ो।'],
  ['One dessert, eaten slowly. Second one only if it’s amazing.','एक मीठा, आराम से। दूसरा सिर्फ़ अगर कमाल का हो।'],
  ['A glass of water between plates. Dance floor counts as cardio 💃','प्लेटों के बीच एक गिलास पानी। डांस फ़्लोर भी कार्डियो है 💃'],
  ['Next morning: weight jumps from salt and water, not fat. Back to the plan, no punishment.','अगली सुबह: वज़न नमक और पानी से बढ़ता है, फ़ैट से नहीं। प्लान पर लौटो, कोई सज़ा नहीं।']],
 fest_h:['Festival guides','त्योहार गाइड'],
 fest:[['🪔 Diwali','🪔 दिवाली','Use party mode for the main day. Keep mithai to 1-2 pieces a day in the week. Kaju katli, laddoo and barfi are dense, so add each one in Aaj ka khana (use “Add your own” with the box label). Gift dry fruits, roasted makhana or protein-rich boxes.','मुख्य दिन के लिए पार्टी मोड। हफ़्ते में रोज़ 1-2 मिठाई। काजू कतली, लड्डू और बर्फ़ी भारी हैं, हर एक आज का खाना में जोड़ो (डिब्बे के लेबल से “खुद जोड़ें”)। गिफ़्ट में ड्राई फ्रूट, भुना मखाना या प्रोटीन वाले डिब्बे।'],
  ['🌸 Navratri vrat','🌸 नवरात्रि व्रत','Sabudana and aloo are mostly carbs. Keep protein up with paneer, curd, milk, makhana and peanuts (all vrat-friendly). Kuttu or singhara roti instead of puri. Log it in Aaj ka khana like any day.','साबूदाना और आलू ज़्यादातर कार्ब हैं। प्रोटीन के लिए पनीर, दही, दूध, मखाना, मूंगफली (सब व्रत में चलते हैं)। पूरी की जगह कुट्टू या सिंघाड़े की रोटी। आज का खाना में रोज़ की तरह लिखो।'],
  ['🌙 Ramzan roza','🌙 रमज़ान रोज़ा','Sehri: protein + slow carbs (eggs or paneer, oats or roti, curd) and water. Iftar: 2-3 dates and water first, then a normal plate with protein. Split your daily calories between sehri and iftar; fried items only a few.','सहरी: प्रोटीन + धीमे कार्ब (अंडे या पनीर, ओट्स या रोटी, दही) और पानी। इफ़्तार: पहले 2-3 खजूर और पानी, फिर प्रोटीन वाली प्लेट। रोज़ की कैलोरी सहरी और इफ़्तार में बाँटो; तला हुआ थोड़ा।'],
  ['🎨 Holi / Lohri','🎨 होली / लोहड़ी','One big day: use party mode. Gujiya and rewri are dense, so pick your favourite and enjoy a few. Drink water, and thandai counts as a dessert.','एक बड़ा दिन: पार्टी मोड। गुजिया और रेवड़ी भारी हैं, पसंद वाली चुनकर थोड़ी एन्जॉय करो। पानी पियो, ठंडाई भी मीठे में गिनो।']]};
const yt=k=>YT[k][L];
const PY={get(){try{return JSON.parse(localStorage.getItem('bs-party')||'null')}catch(e){return null}},set(v){try{v?localStorage.setItem('bs-party',JSON.stringify(v)):localStorage.removeItem('bs-party')}catch(e){}}};
const dAdd=(k,n)=>{const d=new Date(k+'T00:00:00');d.setDate(d.getDate()+n);return dkey(d)};
// Build a plan for a party on date `on` (YYYY-MM-DD) with `extra` kcal wanted
function partyPlan(p,on,extra){const today=dkey(new Date()),floor=S.sex=='f'?1200:1500;
 if(p.teen||S.goal=='gain')return{on,extra,days:[],red:0,got:0,nob:p.teen?'teen':'gain'};
 const before=[];for(let i=1;i<=6;i++){const k=dAdd(on,-i);if(k<today)break;before.unshift(k)}
 const cap=Math.max(0,Math.min(200,p.kcal-floor));if(!cap)return{on,extra,days:[],red:0,got:0,nob:'floor'};if(!before.length)return{on,extra,days:[],red:0,got:0};
 const red=Math.min(cap,Math.ceil(extra/before.length/10)*10);return{on,extra,days:before,red,got:red*before.length}}
function partyDelta(p,k){const y=PY.get();if(!y)return 0;if(y.on<dkey(new Date()))return 0;if(k==y.on)return y.got||0;if((y.days||[]).includes(k))return -y.red;return 0}
function partyChip(p,k){const y=PY.get();if(!y||y.on<dkey(new Date()))return'';const nm=YT.sz.find(s=>s[0]==String(y.extra));const lbl=nm?nm[1+L]:'';
 if(k==y.on)return`<button type="button" class="ychip on" id="yopen">🎉 ${yt('day')}: ${y.got?`<b>+${r(y.got)} kcal</b> ${yt('extra')}`:yt('enjoy')}</button>`;
 if((y.days||[]).includes(k))return`<button type="button" class="ychip" id="yopen">🎉 ${yt('bank')} ${esc(lbl)} (${fmtD(y.on)}): <b>${y.red} kcal</b> ${yt('today_less')} · ${yt('roti')} ${Math.max(1,Math.round(y.red/102))} ${yt('rotis')}</button>`;
 return`<button type="button" class="ychip" id="yopen">🎉 ${esc(lbl)} · ${fmtD(y.on)}</button>`}
function partyBtn(){return PY.get()&&PY.get().on>=dkey(new Date())?'':`<button type="button" class="ybtn" id="yopen">${yt('btn')}</button>`}
let YSEL={d:null,x:'800'};
function openParty(){const p=window._p;if(!p)return;const y=PY.get(),today=dkey(new Date());if(y&&y.on>=today){YSEL={d:y.on,x:String(y.extra)}}else YSEL={d:dAdd(today,3),x:'800'};
 $('fsh').textContent=yt('h');$('fq').hidden=$('fcats').hidden=true;$('fl').hidden=true;$('fform').hidden=false;$('fx').textContent=ft('f_done');renderParty();$('fsheet').hidden=false;gc('party-open')}
function renderParty(){const p=window._p,today=dkey(new Date());const days=[...Array(15)].map((_,i)=>dAdd(today,i));const pl=partyPlan(p,YSEL.d,+YSEL.x),y=PY.get(),active=y&&y.on>=today;
 const wd=d=>new Date(d+'T00:00:00').toLocaleDateString(L?'hi-IN':'en-IN',{weekday:'short'});
 const sum=pl.nob?`<p class="ysum">${yt(pl.nob)}</p>`:pl.got?`<p class="ysum"><b>${pl.red} kcal</b> ${yt('summary')} <b>+${r(pl.got)} kcal</b> ${yt('on')} ${fmtD(pl.on)}. ${yt('same')} ${pl.got<+YSEL.x?yt('capped'):''}</p>`:`<p class="ysum">${yt('none')}</p>`;
 $('fform').innerHTML=`<p class="hint" style="margin:0">${yt('s')}</p><p class="fsec">${yt('when')}</p><div class="ydays">${days.map(d=>`<button type="button" class="yd" data-yd="${d}" aria-pressed="${d==YSEL.d}"><small>${wd(d)}</small><b>${new Date(d+'T00:00:00').getDate()}</b></button>`).join('')}</div>
 <p class="fsec">${yt('big')}</p><div class="list">${YT.sz.map(s=>`<button type="button" class="opt" data-yx="${s[0]}" aria-pressed="${YSEL.x==s[0]}"><span class="t"><b>${s[1+L]}</b><small>${s[3+L]} · ~${s[0]} kcal</small></span><span class="ck" aria-hidden="true"></span></button>`).join('')}</div>
 ${sum}<button type="button" class="btn" id="ygo">${yt('go')}</button>${active?`<button type="button" class="btn alt" id="ycancel">${yt('cancel')}</button>`:''}
 <p class="fsec">${yt('tips_h')}</p><ul class="ytips">${YT.tips.map(t=>`<li>${t[L]}</li>`).join('')}</ul>
 <p class="fsec">${yt('fest_h')}</p>${YT.fest.map(f=>`<details class="yfest"><summary>${f[L]}</summary><p>${f[2+L]}</p></details>`).join('')}`}
document.addEventListener('click',e=>{const t=e.target;const yo=t.closest&&t.closest('#yopen');if(yo){openParty();return}
 const yd=t.closest&&t.closest('[data-yd]');if(yd){YSEL.d=yd.dataset.yd;renderParty();return}
 const yx=t.closest&&t.closest('[data-yx]');if(yx){YSEL.x=yx.dataset.yx;renderParty();return}
 if(t.id=='ygo'){const pl=partyPlan(window._p,YSEL.d,+YSEL.x);PY.set(pl);gc('party-set/'+YSEL.x);toast('🎉 '+(pl.got?`−${pl.red} kcal × ${pl.days.length} → +${r(pl.got)} kcal`:yt('h')));closeFood();return}
 if(t.id=='ycancel'){PY.set(null);gc('party-cancel');closeFood()}});
