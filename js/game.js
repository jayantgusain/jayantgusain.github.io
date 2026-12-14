'use strict';
// Habit layer: tabs, XP + levels, daily mission + challenge, streak freeze, weekly report, Learn cards, Jay's Army.
// Rules: XP comes only from today's real ticks (past days can't be edited), no guilt or shame text, no fake numbers.

Object.assign(T,{
tb_today:['Today','आज'],tb_plan:['Plan','प्लान'],tb_prog:['Progress','प्रोग्रेस'],tb_learn:['Learn','सीखें'],
day_h:['Today','आज'],
ms_h:['AAJ KA MISSION','आज का मिशन'],ms_meals:['Tick all meals','सारे खाने टिक करें'],ms_wt:['Morning weight','सुबह का वज़न'],ms_plan:['Made your plan','प्लान बनाया'],
ms_ch:['30-sec challenge','30 सेकंड चैलेंज'],ms_go:['Done ✓','हो गया ✓'],ms_full:['Mission complete 🦁','मिशन पूरा 🦁'],ms_of:['of','में से'],
rw_h:['Surprise reward','सरप्राइज़ इनाम'],rw_jack:['JACKPOT 🦁','जैकपॉट 🦁'],
lv_xp:['XP','XP'],lv_next:['to','तक'],lv_max:['Top level. Sher hai tu 👑','टॉप लेवल। शेर है तू 👑'],lv_up:['Level up! Ab tu','लेवल अप! अब तू'],
lv_how:['How you earn XP','XP कैसे मिलता है'],
lv_list:[['Each meal ticked: +10','Full day: +20 bonus','Morning weight: +15','Daily challenge: +15 to +100 (surprise)','Each Learn card: +10','Making your plan: +50 head start'],['हर टिक किया खाना: +10','पूरा दिन: +20 बोनस','सुबह का वज़न: +15','डेली चैलेंज: +15 से +100 (सरप्राइज़)','हर Learn कार्ड: +10','प्लान बनाना: +50 शुरुआती बढ़त']],
lv_fair:['Only today can be ticked, so XP can\'t be faked. It\'s yours.','सिर्फ़ आज टिक हो सकता है, इसलिए XP नकली नहीं हो सकता। यह तेरी मेहनत है।'],
fz_ok:['❄️ 1 streak freeze ready this week','❄️ इस हफ़्ते 1 स्ट्रीक फ़्रीज़ तैयार'],fz_used:['❄️ Freeze used this week','❄️ इस हफ़्ते फ़्रीज़ इस्तेमाल हो गया'],
fz_saved:['❄️ You missed yesterday, so your weekly streak freeze saved your streak. Koi baat nahi, aaj phir se.','❄️ कल छूट गया, इसलिए हफ़्ते के स्ट्रीक फ़्रीज़ ने स्ट्रीक बचा ली। कोई बात नहीं, आज फिर से।'],
tz_h:['🔒 Unlocks tomorrow','🔒 कल खुलेगा'],tz_ch:['New challenge','नया चैलेंज'],tz_card:['Learn card','Learn कार्ड'],tz_day:['Day','दिन'],tz_streak:['streak','स्ट्रीक'],
wr_h:['Your week','तेरा हफ़्ता'],wr_sun:['Sunday report card 📋','संडे रिपोर्ट कार्ड 📋'],wr_days:['full days','पूरे दिन'],wr_meals:['meals ticked','खाने टिक'],wr_xp:['XP earned','XP कमाया'],wr_wt:['7-day avg','7 दिन औसत'],
wr_g:[['Naya hafta, naya mauka. Start with 1 day.','Good start. Next week aim for 1 more day.','Solid week. Consistency is building.','Sher wala hafta 🦁 Keep it going.'],['नया हफ़्ता, नया मौका। 1 दिन से शुरू करो।','अच्छी शुरुआत। अगले हफ़्ते 1 दिन और।','बढ़िया हफ़्ता। आदत बन रही है।','शेर वाला हफ़्ता 🦁 ऐसे ही चलते रहो।']],
wr_share:['Share my week (tag @jayant.gusain)','मेरा हफ़्ता शेयर करें (@jayant.gusain टैग करें)'],
army_h:['Jay\'s Army','जय की आर्मी'],army_s:['people have made their plan here','लोग यहाँ अपना प्लान बना चुके'],
ln_h:['1-minute lessons','1 मिनट के सबक'],ln_s:['A new card unlocks every day. +10 XP each.','हर दिन नया कार्ड खुलता है। हर एक पर +10 XP।'],ln_done:['Got it ✓ +10 XP','समझ गया ✓ +10 XP'],ln_read:['Done ✓','पूरा ✓'],ln_lock:['Unlocks tomorrow','कल खुलेगा'],ln_reels:['Watch my reels on Instagram','इंस्टाग्राम पर मेरी रील्स देखें']
});

// ---------- small helpers ----------
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const todayK=()=>dkey(new Date());
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const isoWeek=k=>{const d=new Date(k+'T12:00:00');d.setDate(d.getDate()+3-(d.getDay()+6)%7);const w1=new Date(d.getFullYear(),0,4);return d.getFullYear()+'-'+(1+Math.round(((d-w1)/864e5-3+(w1.getDay()+6)%7)/7))};
const dayNo=k=>Math.floor(new Date(k+'T12:00:00').getTime()/864e5);
let LEARN=LS.get('bs-learn',[]);

// ---------- daily challenge (same for everyone on a date; reward fixed per date so it can't be re-rolled) ----------
const CH=[
['💧','Drink 2 glasses of water before lunch.','लंच से पहले 2 गिलास पानी पिएँ।'],
['🚶','Walk 10 minutes after dinner.','डिनर के बाद 10 मिनट टहलें।'],
['🥚','Eat the protein first in every meal today.','आज हर खाने में प्रोटीन पहले खाएँ।'],
['💪','10 push-ups right now (knee push-ups count).','अभी 10 पुश-अप (घुटनों वाले भी चलेंगे)।'],
['🍵','Half the sugar in your chai today.','आज चाय में आधी चीनी।'],
['📸','Take a progress photo: same light, same pose.','प्रोग्रेस फोटो लें: वही रोशनी, वही पोज़।'],
['😴','Phone away 30 minutes before sleep tonight.','आज रात सोने से 30 मिनट पहले फ़ोन दूर।'],
['🥄','Measure your tadka oil with a spoon today.','आज तड़के का तेल चम्मच से नापें।'],
['🪜','Take the stairs instead of the lift today.','आज लिफ़्ट की जगह सीढ़ियाँ।'],
['🥗','Add one extra katori of sabzi to a meal.','किसी एक खाने में एक कटोरी सब्ज़ी ज़्यादा।'],
['🧘','2 minutes of slow deep breathing, now.','अभी 2 मिनट धीरे-धीरे गहरी साँसें।'],
['🍫','Craving? Drink a glass of water and wait 10 minutes first.','क्रेविंग? पहले एक गिलास पानी और 10 मिनट रुकें।'],
['🦵','20 squats right now.','अभी 20 स्क्वॉट।'],
['📝','Plan tomorrow\'s food tonight.','कल का खाना आज रात प्लान करें।'],
['🚰','Fill a bottle, keep it on your desk, finish it.','बोतल भरें, डेस्क पर रखें, खत्म करें।'],
['🏃','1,000 extra steps today.','आज 1,000 कदम ज़्यादा।'],
['🍽️','Eat one meal without your phone.','एक खाना बिना फ़ोन के खाएँ।'],
['🧂','Skip the packet namkeen today.','आज पैकेट वाली नमकीन छोड़ें।'],
['🧍','Stand up for 2 minutes every hour.','हर घंटे 2 मिनट खड़े हो जाएँ।'],
['🗓️','Put your gym time in your calendar.','जिम का समय कैलेंडर में डालें।'],
['🍋','Nimbu paani instead of a cold drink today.','आज कोल्ड ड्रिंक की जगह नींबू पानी।']];
const chOf=k=>CH[hash(k+'c')%CH.length];
const rewardOf=k=>{const r=hash(k+'r')%100;return r<3?100:r<15?40:r<45?25:15};
const LINES=[['Sher! 🦁','शेर! 🦁'],['Yeh hui na baat 💪','यह हुई न बात 💪'],['Aag laga di 🔥','आग लगा दी 🔥'],['Discipline > motivation','डिसिप्लिन > मोटिवेशन'],['Chhota kadam, bada result','छोटा कदम, बड़ा रिज़ल्ट']];

// ---------- XP + levels ----------
const LV=[[0,'Cub','🐾'],[200,'Shikari','🐆'],[500,'Jawaan Sher','🦁'],[1000,'Sher','🏆'],[2000,'Babbar Sher','👑']];
function dayXP(k){const x=DAYS[k];if(!x)return 0;let v=10*(x.m||[]).filter(m=>MEALS.includes(m)).length;if(full(k))v+=20;if(+x.kg>0)v+=15;if(x.c)v+=rewardOf(k);return v}
function totalXP(){let v=localStorage.getItem('bs-done')=='1'?50:0;for(const k in DAYS)v+=dayXP(k);return v+10*LEARN.length}
function level(xp){let i=0;while(i+1<LV.length&&xp>=LV[i+1][0])i++;return{i,name:LV[i][1],ico:LV[i][2],cur:LV[i][0],next:LV[i+1]?LV[i+1][0]:null,nname:LV[i+1]?LV[i+1][1]:null}}
function lvlBar(xp,big){const l=level(xp),pc=l.next?Math.min(1,(xp-l.cur)/(l.next-l.cur)):1;
 return`<div class="lvl${big?' big':''}"><span class="li">${l.ico}</span><div class="lt"><b>${l.name} · ${xp} ${t('lv_xp')}</b><div class="gb"><i style="width:${Math.max(3,pc*100)}%"></i></div><small>${l.next?`${l.next-xp} ${t('lv_xp')} ${t('lv_next')} ${LV[l.i+1][2]} ${l.nname}`:t('lv_max')}</small></div></div>`}

// ---------- streak freeze: 1 per week, used automatically for yesterday ----------
function autoFreeze(){const y=dkey(dayOff(1)),y2=dkey(dayOff(2));if(full(y)||FRZ.includes(y))return false;
 if(!(full(y2)||FRZ.includes(y2)))return false; // no streak to save
 if(FRZ.some(k=>isoWeek(k)==isoWeek(y)))return false;
 FRZ.push(y);LS.set('bs-frz',FRZ);gc('streak-freeze');return true}
const freezeLeft=()=>!FRZ.some(k=>isoWeek(k)==isoWeek(todayK()));

// ---------- tabs ----------
let TAB='today';
function setTab(tb,quiet){TAB=tb;document.querySelectorAll('#s-res .tab').forEach(e=>e.classList.toggle('on',e.id=='tab-'+tb));
 document.querySelectorAll('#tabbar [data-tab]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab==tb)));if(!quiet){scrollTo(0,0);gc('tab-'+tb)}}
function onShow(i){const res=i>=Q.length;$('tabbar').hidden=!res;document.body.classList.toggle('tabs',res);if(res&&!onShow.did){onShow.did=true;setTab(RET?'today':'plan',true)}}
$('tabbar').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b){try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}setTab(b.dataset.tab)}});
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();setTab(a.dataset.go)}});

// ---------- main render (called from renderToday) ----------
let LASTLV=+(localStorage.getItem('bs-lvl')||-1),FROZE=null;
function renderGame(p,n,best){const k=todayK(),x=DAYS[k]||{m:[]};
 if(FROZE===null){FROZE=autoFreeze();if(FROZE){renderToday(p);return}}
 const d=new Date();$('hday').textContent=t('day_h')+' · '+d.toLocaleDateString(L?'hi-IN':'en-IN',{weekday:'short',day:'numeric',month:'short'});
 // streak banner: freeze status
 const sk=$('streak');if(sk&&!sk.querySelector('.fz'))sk.insertAdjacentHTML('beforeend',`<span class="fz">${freezeLeft()?'❄️':''}</span>`);
 // mission
 const ch=chOf(k),mealsOk=MEALS.every(m=>(x.m||[]).includes(m)),wtOk=+x.kg>0,chOk=!!x.c,first=S.start&&S.start.d==k&&localStorage.getItem('bs-done')=='1';
 const items=(first?[[t('ms_plan'),true]]:[]).concat([[`${t('ms_meals')} (${(x.m||[]).filter(m=>MEALS.includes(m)).length}/${MEALS.length})`,mealsOk],[t('ms_wt'),wtOk],[`${t('ms_ch')}`,chOk]]);
 const dn=items.filter(i=>i[1]).length,all=dn==items.length,rw=rewardOf(k);
 $('mission').innerHTML=`<div class="mis${all?' done':''}"><div class="mh"><b>${t('ms_h')}</b><span>${dn} ${t('ms_of')} ${items.length}</span></div><div class="gb"><i style="width:${dn/items.length*100}%"></i></div>
 <ul>${items.map(([s,ok])=>`<li class="${ok?'ok':''}">${ok?'✓':'○'} ${s}</li>`).join('')}</ul>
 <div class="chal"><span class="ce">${ch[0]}</span><span class="ct">${L?ch[2]:ch[1]}</span>${chOk?`<span class="rw">+${rw} XP</span>`:`<button type="button" id="chgo">${t('ms_go')}</button>`}</div>
 ${all?`<p class="win">${t('ms_full')}</p>`:''}${FROZE?`<p class="frz">${t('fz_saved')}</p>`:''}</div>`;
 // level
 const xp=totalXP(),l=level(xp);$('lvlmini').innerHTML=`<a href="#" data-go="prog" class="lvlink">${lvlBar(xp)}</a>`;
 $('lvlcard').innerHTML=`<div class="card">${lvlBar(xp,true)}<div class="lvls">${LV.map(([v,nm,ic],i)=>`<span class="${i<=l.i?'on':''}"><b>${ic}</b>${nm}<small>${v} XP</small></span>`).join('')}</div><h3 class="gh">${t('lv_how')}</h3><ul class="tips">${T.lv_list[L].map(s=>`<li>${s}</li>`).join('')}</ul><p class="hint">${t('lv_fair')}</p><p class="hint">${freezeLeft()?t('fz_ok'):t('fz_used')}</p></div>`;
 if(LASTLV>=0&&l.i>LASTLV){toast(`${t('lv_up')} ${l.ico} ${l.name}!`);confetti();gc('level-'+l.i)}LASTLV=l.i;try{localStorage.setItem('bs-lvl',l.i)}catch(e){}
 // teaser: tomorrow
 const tm=dkey(dayOff(-1)),nc=chOf(tm),nl=nextLesson();
 $('teaser').innerHTML=`<div class="tease"><b>${t('tz_h')}</b><div class="tz"><span>${nc[0]} ${t('tz_ch')}</span>${nl?`<span>${nl[0]} ${t('tz_card')}: ${L?nl[2]:nl[1]}</span>`:''}<span>🔥 ${t('tz_day')} ${(full(k)?n:n+1)+1} ${t('tz_streak')}</span></div></div>`;
 // weekly report: Today on Sundays, Progress always
 const wr=weekHTML();$('weekrep2').innerHTML=wr;$('weekrep').innerHTML=d.getDay()==0?wr.replace(t('wr_h'),t('wr_sun')):'';
 renderLearn();renderArmy()}

// challenge done -> surprise reward
document.addEventListener('click',e=>{if(e.target.id!='chgo')return;const k=todayK(),x=DAYS[k]||(DAYS[k]={m:[],w:false});if(x.c)return;x.c=1;try{localStorage.setItem('bs-days',JSON.stringify(DAYS))}catch(z){}
 const rw=rewardOf(k),ln=LINES[hash(k+'l')%LINES.length][L];gc('challenge-done');try{navigator.vibrate&&navigator.vibrate([15,30,15])}catch(z){}
 toast(rw>=100?`${t('rw_jack')} +${rw} XP · ${ln}`:`🎁 ${t('rw_h')}: +${rw} XP · ${ln}`,rw>=40);if(rw>=40)confetti();renderToday(window._p)});

function toast(msg,big){document.querySelectorAll('.toast').forEach(e=>e.remove());const el=document.createElement('div');el.className='toast'+(big?' big':'');el.setAttribute('role','status');el.textContent=msg;document.body.appendChild(el);setTimeout(()=>el.classList.add('out'),2600);setTimeout(()=>el.remove(),3100)}

// ---------- weekly report ----------
function weekStats(){let fd=0,mt=0,xp=0;for(let i=0;i<7;i++){const k=dkey(dayOff(i)),x=DAYS[k];if(full(k))fd++;if(x)mt+=(x.m||[]).filter(m=>MEALS.includes(m)).length;xp+=dayXP(k)}
 const w=wtrend();return{fd,mt,xp,a7:w.n7>=3?w.a7:null,dw:w.n7>=3&&w.a0!=null&&w.pts.slice(0,7).filter(v=>v!=null).length>=3?w.a7-w.a0:null}}
function weekHTML(){const s=weekStats(),g=s.fd>=6?3:s.fd>=4?2:s.fd>=1?1:0;
 return`<div class="card wrep"><h3 class="gh">${t('wr_h')}</h3><div class="wgrid"><div><b>${s.fd}/7</b><small>${t('wr_days')}</small></div><div><b>${s.mt}</b><small>${t('wr_meals')}</small></div><div><b>+${s.xp}</b><small>${t('wr_xp')}</small></div>${s.a7!=null?`<div><b>${s.a7.toFixed(1)}</b><small>${t('wr_wt')}${s.dw!=null?` (${s.dw>0?'+':s.dw<0?'−':''}${Math.abs(s.dw).toFixed(1)})`:''}</small></div>`:''}</div><p class="hint">${T.wr_g[L][g]}</p><button class="btn alt" type="button" id="wshare">${t('wr_share')}</button></div>`}
document.addEventListener('click',async e=>{if(e.target.id!='wshare')return;gc('week-share');const s=weekStats(),xp=totalXP(),l=level(xp),c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),ff='-apple-system,BlinkMacSystemFont,Inter,"Noto Sans Devanagari",system-ui,sans-serif';
 x.fillStyle='#000';x.fillRect(0,0,1080,1920);const g=x.createRadialGradient(540,700,50,540,700,900);g.addColorStop(0,'rgba(255,190,20,.25)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920);
 x.textAlign='center';x.fillStyle='#ffd60a';x.font=`800 72px ${ff}`;x.fillText(L?'मेरा हफ़्ता':'MY WEEK',540,330);
 x.fillStyle='#fff';x.font=`900 300px ${ff}`;x.fillText(s.fd+'/7',540,700);x.fillStyle='#98989d';x.font=`600 44px ${ff}`;x.fillText(L?'पूरे दिन, प्लान पर':'full days on plan',540,780);
 const row=(k,v,y)=>{x.fillStyle='#98989d';x.font=`600 40px ${ff}`;x.fillText(k,540,y);x.fillStyle='#fff';x.font=`800 76px ${ff}`;x.fillText(v,540,y+86)};
 row(L?'खाने टिक किए':'Meals ticked',String(s.mt),920);row(L?'लेवल':'Level',`${l.ico} ${l.name} · ${xp} XP`,1120);if(s.dw!=null)row(L?'7 दिन का औसत वज़न':'7-day avg weight',`${s.dw>0?'+':s.dw<0?'−':''}${Math.abs(s.dw).toFixed(1)} kg`,1320);
 x.fillStyle='#1c1c1e';x.beginPath();x.roundRect(80,1560,920,170,40);x.fill();x.fillStyle='#fff';x.font=`700 40px ${ff}`;x.fillText(L?'अपना फ्री प्लान बनाएँ':'Make your free plan',540,1632);x.fillStyle='#ffd60a';x.font=`800 48px ${ff}`;x.fillText('@jayant.gusain',540,1694);
 const b=await new Promise(r=>c.toBlob(r,'image/png'));if(!b)return;const f=new File([b],'my-week.png',{type:'image/png'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'My week',text:'@jayant.gusain'});return}}catch(err){if(err.name=='AbortError')return}
 const v=$('sv');v.querySelector('img').src=c.toDataURL('image/png');v.hidden=false});

// ---------- Learn ----------
const LN=[
['🥚','Protein first','प्रोटीन पहले',['Protein keeps you full the longest and protects your muscle while you eat less.','Put the protein on your plate first: dal, curd, paneer, soya, eggs or chicken. Then roti or rice.','Easy win: one Amul High Protein curd cup (400 g) = 25 g protein.'],['प्रोटीन सबसे देर तक पेट भरा रखता है और कम खाते समय मसल बचाता है।','प्लेट में पहले प्रोटीन रखें: दाल, दही, पनीर, सोया, अंडे या चिकन। फिर रोटी या चावल।','आसान जीत: Amul High Protein दही का एक कप (400 g) = 25 g प्रोटीन।']],
['⚖️','The scale lies daily','तराज़ू रोज़ झूठ बोलता है',['Your weight can jump 0.5 to 1 kg overnight from water, salt, carbs and toilet timing. That is not fat.','Weigh every morning after the toilet, before food. Judge only the 7-day average.','A good cut usually shows 0.25 to 0.75 kg a week on that average.'],['पानी, नमक, कार्ब्स और टॉयलेट के समय से वज़न रातों-रात 0.5 से 1 kg बढ़ सकता है। वह फैट नहीं है।','रोज़ सुबह टॉयलेट के बाद, खाने से पहले वज़न लें। सिर्फ़ 7 दिन का औसत देखें।','अच्छे कट में इस औसत पर आमतौर पर हर हफ़्ते 0.25 से 0.75 kg कम होता है।']],
['🫗','Hidden calories','छुपी कैलोरी',['1 tsp oil or ghee is about 40 kcal. 1 tbsp is about 120.','Tadka, parathas and restaurant food hide most of it, and it can easily add a few hundred calories a day.','For one week, pour oil with a spoon. You will see where the calories go.'],['1 छोटा चम्मच तेल या घी ≈ 40 कैलोरी। 1 बड़ा चम्मच ≈ 120।','तड़का, पराठे और बाहर का खाना इसे छुपा देते हैं, और यह आसानी से रोज़ कुछ सौ कैलोरी जोड़ देता है।','एक हफ़्ते तेल चम्मच से डालें। पता चल जाएगा कैलोरी कहाँ जा रही है।']],
['🍫','Treats can fit','मीठा भी फिट हो सकता है',['Fat loss comes from calories over weeks, not from "clean" or "junk" labels.','I had 4 KitKats on 14 Dec and still hit 164 g protein.','The rule: protein first, then fit the treat inside your calories. Plan it, don\'t freestyle.'],['फैट लॉस हफ़्तों की कैलोरी से होता है, "क्लीन" या "जंक" के लेबल से नहीं।','मैंने 14 दिसंबर को 4 KitKat खाए और फिर भी 164 g प्रोटीन पूरा किया।','नियम: पहले प्रोटीन, फिर ट्रीट को कैलोरी में फिट करो। प्लान करो, फ्रीस्टाइल नहीं।']],
['🫘','The truth about dal','दाल का सच',['1 katori moong dal (30 g dry) gives about 7 g protein for about 100 kcal.','Good food, but not enough protein on its own.','Pair it with curd, paneer, soya or eggs. 25 g dry soya chunks = about 13 g protein.'],['1 कटोरी मूंग दाल (30 g सूखी) में लगभग 7 g प्रोटीन, लगभग 100 कैलोरी।','अच्छा खाना है, पर अकेले प्रोटीन के लिए काफ़ी नहीं।','इसके साथ दही, पनीर, सोया या अंडे लें। 25 g सूखे सोया चंक्स = लगभग 13 g प्रोटीन।']],
['🏋️','Lift heavy on a cut','कट में भी भारी वज़न',['Training is the signal that tells your body to keep muscle while you eat less.','Try to keep your weights the same, or add a rep.','If your strength drops a lot for 2+ weeks, the deficit may be too big. Eat a little more.'],['ट्रेनिंग ही बॉडी को बताती है कि कम खाते हुए भी मसल बचाओ।','वज़न उतना ही रखें, या एक रेप बढ़ाएँ।','अगर 2+ हफ़्ते ताकत बहुत गिरे, तो डेफ़िसिट शायद ज़्यादा है। थोड़ा ज़्यादा खाएँ।']],
['🚶','Steps beat extra cardio','कदम, ज़्यादा कार्डियो से बेहतर',['Walking burns calories without making you very hungry.','Add 2,000 steps a day before you add any cardio.','Easiest start: a 10-minute walk after dinner.'],['चलने से कैलोरी जलती है और भूख ज़्यादा नहीं बढ़ती।','कोई भी कार्डियो जोड़ने से पहले रोज़ 2,000 कदम बढ़ाएँ।','सबसे आसान शुरुआत: डिनर के बाद 10 मिनट टहलना।']],
['😴','Sleep is a fat-loss tool','नींद भी फैट लॉस का हथियार',['Short sleep makes you hungrier and more snacky the next day, and your training suffers.','Aim for 7+ hours.','Phone away 30 minutes before bed makes it easier.'],['कम नींद से अगले दिन भूख और स्नैकिंग बढ़ती है, और ट्रेनिंग खराब होती है।','7+ घंटे का लक्ष्य रखें।','सोने से 30 मिनट पहले फ़ोन दूर रखने से आसान होता है।']]];
function unlockedN(){const st=S.start&&S.start.d?S.start.d:todayK();return Math.min(LN.length,2+Math.max(0,dayNo(todayK())-dayNo(st)))}
function nextLesson(){const u=unlockedN();return u<LN.length?LN[u]:null}
function renderLearn(){const u=unlockedN();
 $('learn').innerHTML=`<p class="sub">${t('ln_s')}</p>`+LN.map((c,i)=>i<u?`<details class="lcard${LEARN.includes(i)?' read':''}"><summary><span class="le">${c[0]}</span><b>${L?c[2]:c[1]}</b>${LEARN.includes(i)?'<span class="lk">✓</span>':''}</summary><ul>${c[L?4:3].map(s=>`<li>${s}</li>`).join('')}</ul>${LEARN.includes(i)?`<p class="hint">${t('ln_read')}</p>`:`<button class="btn" type="button" data-ln="${i}">${t('ln_done')}</button>`}</details>`:`<div class="lcard lock"><span class="le">🔒</span><b>${L?c[2]:c[1]}</b><small>${i==u?t('ln_lock'):''}</small></div>`).join('')+`<a class="btn alt" style="margin-top:14px" href="https://www.instagram.com/jayant.gusain/reels/" target="_blank" rel="noopener">${t('ln_reels')}</a>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ln]');if(!b)return;const i=+b.dataset.ln;if(!LEARN.includes(i)){LEARN.push(i);LS.set('bs-learn',LEARN);gc('learn-'+i);toast('+10 XP 📚')}const open=i;renderToday(window._p);const d=document.querySelectorAll('#learn details')[open];if(d)d.open=true});

// ---------- Jay's Army: real count from GoatCounter only; hidden until it loads ----------
let ARMY=null;
function renderArmy(){const el=$('army');if(ARMY!=null&&ARMY>=25)el.innerHTML=`<div class="army"><span>🦁</span><div><b>${ARMY.toLocaleString('en-IN')}</b> ${t('army_s')}<small>${t('army_h')}</small></div></div>`;else el.innerHTML=''}
if(/(^|\.)github\.io$/.test(location.hostname)){
 fetch('https://jayantgusain.goatcounter.com/counter/'+encodeURIComponent('army-join')+'.json').then(r=>r.ok?r.json():null).then(j=>{if(j&&j.count!=null){const n=parseInt(String(j.count).replace(/\D/g,''),10);if(n>0){ARMY=n;renderArmy()}}}).catch(()=>{})}
// count each device once when its plan is first made
function armyJoin(tries=0){if(localStorage.getItem('bs-army')||!/(^|\.)github\.io$/.test(location.hostname))return;if(!(window.goatcounter&&window.goatcounter.count)){if(tries<10)setTimeout(()=>armyJoin(tries+1),1500);return}try{localStorage.setItem('bs-army','1')}catch(e){}gc('army-join')}
document.addEventListener('click',e=>{if(e.target.id=='next'&&localStorage.getItem('bs-done')=='1')setTimeout(armyJoin,1200)},true);
if(localStorage.getItem('bs-done')=='1')setTimeout(armyJoin,2500);
