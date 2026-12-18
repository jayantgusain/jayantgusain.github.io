'use strict';
// Engine, questions, results, checklist, backup, install. Shared top-level names are used by game.js and boot.js.
// [name, unit, protein g, kcal] per 1 unit
const F={
curd:['Amul High Protein curd','400 g cup',25,272],
banana:['Banana','1 medium',1.3,105],
dal:['Moong dal','1 katori (30 g dry)',7.2,98],
roti:['Roti, no ghee','30 g atta each',4,102],
sabzi:['Green sabzi, 1 tsp oil','1 katori',3,90],
whey:['Whey in water','1 scoop, MB Raw 30 g',24,119],
milk:['Toned milk','250 ml, Amul Taaza',7.5,145],
soya:['Soya chunks','25 g dry, Nutrela',13.25,88.5],
paneer:['Amul High Protein paneer','50 g',12.5,85],
egg:['Whole egg','1 large',6.3,72],
white:['Egg white','1 large',3.6,17],
chicken:['Chicken breast','50 g cooked',15.5,82.7],
pb:['Peanut butter','1 tbsp, 16 g Pintola',4.8,102],
kitkat:['KitKat','1 bar, 28 g',0,140],
rice:['Rice, cooked','1 katori, 150 g',4.1,195],
// Ghar ka khana: home recipe estimates built from raw ingredients
poha:['Poha','1 plate: 40 g dry, 10 g peanuts, 1 tsp oil',5.5,250],
paratha:['Aloo paratha','1: 40 g atta, 50 g aloo, 1 tsp ghee',6.3,225],
chilla:['Besan chilla','1 big: 40 g besan, 1 tsp oil',9,210],
upma:['Upma','1 plate: 40 g suji, 1 tsp oil',5.4,205],
rajma:['Rajma','1 katori: 30 g dry, 1 tsp oil',7.8,175],
chole:['Chole','1 katori: 30 g dry, 1 tsp oil',7.1,185],
sambhar:['Sambhar','1 katori: 20 g dry toor, 1 tsp oil',5.3,135],
khichdi:['Moong khichdi','1 bowl: 25 g rice, 25 g moong, 1 tsp ghee',7.8,220],
eggc:['Egg curry','2 eggs, 1 tsp oil',13.6,220],
chickc:['Chicken curry','100 g cooked, 1 tsp oil',32,240],
// Akela mode: raw weights (USDA raw chicken breast, raw rice, oats; Nutrela soya label)
oats:['Oats','40 g dry',5.3,152],
chickr:['Chicken breast, boiled','100 g raw',22.5,120],
ricer:['Rice','50 g raw',3.6,183],
almond:['Almonds','8 almonds, 10 g',2.1,58],
walnut:['Walnuts','4 walnuts, 16 g',2.4,105],
honey:['Honey','1 tsp, 7 g',0,21],
oil:['Mustard oil','1 tsp, 4.5 g',0,40]};
const GB=['poha','paratha','chilla','upma'],GC=['rajma','chole','sambhar','khichdi','eggc','chickc'];
const PAIR={rajma:'rice',sambhar:'rice',chole:'roti',eggc:'roti',chickc:'roti',khichdi:''};
const W=[['Snack','whey',1]];
const STEPS={
veg:[[['Breakfast','curd',1]],W,[['Dinner','soya',2]],[['Lunch','paneer',2]],[['Dinner','paneer',2]],[['Lunch','dal',1]],[['Lunch','soya',1]],[['Snack','curd',1]],[['Dinner','soya',1]]],
egg:[[['Breakfast','egg',2],['Breakfast','white',4]],W,[['Dinner','soya',2]],[['Lunch','paneer',2]],[['Breakfast','white',3]],[['Dinner','paneer',2]],[['Lunch','dal',1]],[['Snack','curd',1]],[['Lunch','soya',1]]],
nv:[[['Breakfast','egg',2],['Breakfast','white',4]],[['Lunch','chicken',3]],W,[['Dinner','chicken',3]],[['Snack','curd',1]],[['Breakfast','white',3]],[['Lunch','chicken',1]],[['Dinner','chicken',1]]]};
let S={sex:'m',age:25,cm:172,kg:70,bfc:'0',steps:'0',train:'3.5',goal:'cut',pace:3,diet:'veg',whey:'y',gb:'',gc:[],cook:'ghar'};
try{Object.assign(S,JSON.parse(localStorage.getItem('bs-calc2')||'{}'))}catch(e){}
// First visit: nothing pre-ticked, so nobody gets a plan for answers they never gave
try{if(!localStorage.getItem('bs-calc2'))Object.assign(S,{sex:'',age:'',cm:'',kg:'',bfc:'',steps:'',train:'',goal:'',diet:'',whey:'n'})}catch(e){}
const FACE='data:image/jpeg;base64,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';
const CO={sex:['Chal shuru karte hain. 30 second, promise 🤝','चल शुरू करते हैं। 30 सेकंड, प्रॉमिस 🤝'],body:['Sach sach daalna, plan tabhi kaam karega 😄','सच-सच डालना, प्लान तभी काम करेगा 😄'],bfc:['Mirror dekh ke honest answer. Koi judge nahi kar raha.','शीशा देखकर ईमानदार जवाब। कोई जज नहीं कर रहा।'],steps:['Gym ke bahar ka din. Office chair waalo, main dekh raha hoon 👀','जिम के बाहर का दिन। ऑफ़िस चेयर वालों, मैं देख रहा हूँ 👀'],train:['Main 6 din PPL karta hoon. Tu jitna sach mein karta hai, utna daal.','मैं 6 दिन PPL करता हूँ। तू जितना सच में करता है, उतना डाल।'],goal:['Mera goal tha fat kam, muscle zyada. Tera kya hai?','मेरा गोल था फैट कम, मसल ज़्यादा। तेरा क्या है?'],pace:['Balanced best hai. Zyada fast gaya toh muscle bhi jaayega.','संतुलित सबसे अच्छा है। ज़्यादा तेज़ गए तो मसल भी जाएगा।'],diet:['Veg ho ya non-veg, protein dono mein poora hoga.','वेज हो या नॉन-वेज, प्रोटीन दोनों में पूरा होगा।'],ghar:['Main akela rehta hoon, 10 min mein khana ready. Tera scene kya hai?','मैं अकेला रहता हूँ, 10 मिनट में खाना तैयार। तेरा सीन क्या है?'],
res:['Yeh raha tera plan. Ab bas roz tick karna hai 🔥','यह रहा तेरा प्लान। अब बस रोज़ टिक करना है 🔥'],ret:['Wapas aa gaya? Badhiya. Aaj ka din bhi apna 💪','वापस आ गया? बढ़िया। आज का दिन भी अपना 💪']};
const coach=k=>CO[k]?`<div class="coach"><img src="${FACE}" alt="Jayant"><p>${CO[k][L]}</p></div>`:'';
const FIMG={soya:'soya',paneer:'paneer',egg:'egg',eggc:'egg',white:'white',dal:'dal',chicken:'chicken',chickr:'chicken',chickc:'chicken',curd:'curd',pb:'pb',whey:'whey',milk:'milk',chole:'chole'};
const FEMO={banana:'🍌',roti:'🫓',paratha:'🫓',sabzi:'🥗',rice:'🍚',ricer:'🍚',oats:'🥣',almond:'🌰',walnut:'🌰',honey:'🍯',oil:'🫗',kitkat:'🍫',poha:'🍛',chilla:'🥞',upma:'🍲',rajma:'🫘',sambhar:'🍲',khichdi:'🍲'};
const ficon=k=>FIMG[k]?`<img class="fi" src="img/${FIMG[k]}.jpg" alt="" loading="lazy" onerror="this.outerHTML='<span class=&quot;fi&quot;>🍽️</span>'">`:`<span class="fi" aria-hidden="true">${FEMO[k]||'🍽️'}</span>`;
const $=id=>document.getElementById(id);
try{document.getElementById('baimg2').src=document.getElementById('baimg').src}catch(e){}
const r=n=>Math.round(n).toLocaleString('en-IN');
function plan(){
 const cl=(v,a,b,d)=>{v=+v;return v>=a&&v<=b?v:d};
 const kg=cl(S.kg,35,160,70),age=cl(S.age,15,70,25),cm=cl(S.cm,135,210,172),bfc=+S.bfc||0,bf=bfc?(S.sex=='f'?[0,20,26,32,38]:[0,14,19,25,32])[bfc]:0;
 const lbm=bf?kg*(1-bf/100):0;
 // Resting burn: Katch-McArdle when body fat is known, else Mifflin-St Jeor
 const bmr=bf?370+21.6*lbm:10*kg+6.25*cm-5*age+(S.sex=='f'?-161:5);
 // Daily movement (steps) as a multiplier, plus weight training on top (about 5 MET for an hour, net of rest)
 const neat=[1.2,1.3,1.4,1.5][+S.steps||0];
 // Gym days raise the activity factor like the standard tables (3-5 days about 1.55, 6-7 days about 1.725)
 const m=bmr*(neat+.05*(+S.train||0));
 // Fat loss pace: leaner people lose slower (0.5-1% of body weight a week)
 const lean=bf?(S.sex=='f'?bf<=24:bf<=15):false;
 const big=bf?(S.sex=='f'?bf>=36:bf>=30):false;
 const recRate=bf?(lean?.0065:big?.0085:.0075):.0075;
 const teen=age<18;
 const pace0={s:2,r:3,f:4}[S.pace]||Math.min(5,Math.max(1,+S.pace||3));
 // Under 18 and still growing: fat loss capped at Slow
 const pace=teen&&S.goal=='cut'?Math.min(pace0,2):pace0;
 // Healthy fat-loss pace: 0.5-1% of body weight a week; lean people stay at the low end to keep muscle
 const rate=S.goal=='recomp'?.005:[0,.0035,.005,recRate,lean?.0075:.0085,lean?.0085:.01][pace];
 // Healthy gain: lean gain +150/+250/+400, skinny gain +300/+450/+600 kcal
 const surplus=S.goal=='gain'?[0,100,150,250,350,450][pace]:S.goal=='bulk'?[0,200,300,450,550,650][pace]:0;
 // Minimum: 1,200 women / 1,500 men (NIH, AHA/ACC/TOS 2013); under 18 never below resting burn
 const floor=teen?Math.max(bmr,S.sex=='f'?1200:1500):(S.sex=='f'?1200:1500);
 let kcal=Math.round((S.goal=='cut'?Math.max(floor,m-Math.min(rate*kg*7700/7,m*.3)):S.goal=='recomp'?Math.max(floor,m-rate*kg*7700/7):(S.goal=='gain'||S.goal=='bulk')?m+surplus:m)/50)*50;
 // Protein: 2.7 g per kg lean mass on a cut (Helms 2014: 2.3-3.1), else 2.2; without body fat 2.2/1.8 g per kg body weight (Morton 2018: 1.6-2.2)
 if(m-kcal>m*.3)kcal+=50;
 kcal+=(+S.adj||0);if((S.goal=='cut'||S.goal=='recomp')&&kcal<floor)kcal=Math.ceil(floor/50)*50;
 const refW=Math.min(kg,25*(cm/100)**2);
 const cutting=S.goal=='cut'||S.goal=='recomp',nogym=!(+S.train);
 // No gym yet on a cut: 2.0 g/kg lean mass or 1.6 g/kg body weight is enough (Leidy 2015: 1.2-1.6 g/kg when losing weight)
 const pro=Math.round(cutting&&nogym?(lbm?lbm*2.0:refW*1.6):lbm?lbm*(cutting?(lean?2.9:2.4):2.5):refW*(cutting?2.2:2.0));
 // Research range: cutting 2.3-3.1 g/kg lean mass (Helms 2014), else 1.6-2.2 g/kg body weight (Morton 2018)
 const proLo=Math.round(cutting&&nogym?(lbm?lbm*1.8:refW*1.2):lbm?lbm*(cutting?2.3:2.0):refW*(cutting?1.8:1.6)),proHi=Math.round(cutting&&nogym?(lbm?lbm*2.4:refW*2.0):lbm?lbm*(cutting?3.1:2.8):refW*(cutting?2.4:2.2));
 const wk=(S.goal=='cut'||S.goal=='recomp')?((m-kcal)*7/7700):(S.goal=='gain'||S.goal=='bulk')?((kcal-m)*7/7700):0;
 if(S.cook=='akela'){
  // Akela rehta hoon: Jay's own 10-minute bachelor day (about 2,100 kcal, 170 g protein), adjusted to your numbers
  const v=S.diet=='veg',e=S.diet!='nv',wy=S.whey=='y';
  const M={Breakfast:[['oats',2],['curd',1],['banana',1],['almond',1],['walnut',1],['honey',1]],Lunch:[[e?'paneer':'chickr',2],['ricer',2],['oil',1]],Snack:wy?[['whey',1]]:[],Dinner:[['soya',v?4:2],['oil',1]].concat(v?[]:[['egg',3],['white',2]])};
  const sum=i=>Object.values(M).flat().reduce((t,[k,q])=>t+F[k][i]*q,0);
  const get=(mm,k)=>(M[mm].find(x=>x[0]==k)||[0,0])[1];
  const ch=(mm,k,d)=>{const x=M[mm].find(y=>y[0]==k);if(x){x[1]+=d;if(x[1]<=0)M[mm].splice(M[mm].indexOf(x),1)}else if(d>0)M[mm].push([k,d])};
  // 1) over calories: drop extras, then extra protein above target, then carbs
  const cutA=[['Breakfast','honey',0],['Breakfast','walnut',0]];
  const cutP=[['Dinner','white',0],['Dinner','soya',1],['Dinner','egg',1],['Lunch','chickr',1],['Lunch','paneer',1],['Snack','whey',0]];
  const cutC=[['Breakfast','oats',1],['Lunch','ricer',1],['Breakfast','almond',0],['Breakfast','banana',0],['Lunch','ricer',0],['Breakfast','oats',0]];
  const drop=L=>{for(const [mm,k,min] of L)if(get(mm,k)>min){ch(mm,k,-1);return true}return false};
  for(let g=0;g<40&&sum(3)>kcal+40;g++){if(drop(cutA))continue;
   let ok=false;for(const [mm,k,min] of cutP)if(get(mm,k)>min&&sum(2)-F[k][2]>=pro-3){ch(mm,k,-1);ok=true;break}
   if(ok||drop(cutC))continue;break}
  // 2) protein short: add 10-minute protein, trading carbs for it when calories are tight
  const addP=[['Dinner','soya'],e?['Lunch','paneer']:['Dinner','white'],['Snack','curd'],e?['Dinner','soya']:['Lunch','chickr']].concat(wy&&!get('Snack','whey')?[['Snack','whey']]:[]);
  const q=k=>k=='white'?2:1;
  for(let g=0;g<20&&sum(2)<pro-3;g++){const c=addP.find(([mm,k])=>sum(3)+F[k][3]*q(k)<=kcal+40);if(c){ch(c[0],c[1],q(c[1]));continue}if(!drop(cutA.concat(cutC.slice(0,4))))break}
  // 3) room left: KitKat on a cut, then rice, oats, banana, milk, peanut butter
  const treat=(S.goal=='cut'||S.goal=='recomp')&&kcal-sum(3)>=140+300;
  let room=kcal-sum(3)-(treat?140:0);
  const fill=[['Lunch','ricer',2],['Breakfast','oats',1],['Snack','banana',1],['Dinner','ricer',2],['Snack','milk',1],['Breakfast','oats',1],['Lunch','ricer',2],['Snack','pb',2],['Dinner','ricer',2],['Snack','banana',1],['Breakfast','milk',1]];
  for(const [mm,k,n] of fill)for(let j=0;j<n;j++){if(room<F[k][3])break;ch(mm,k,1);room-=F[k][3]}
  const ord=['oats','curd','banana','almond','walnut','honey','chickr','paneer','soya','egg','white','ricer','oil'];for(const mm in M)M[mm].sort((a,b)=>(ord.indexOf(a[0])+99)%99-(ord.indexOf(b[0])+99)%99);
  if(treat)M.Treat=[['kitkat',1]];
  for(const k in M)if(!M[k].length)delete M[k];
  return{gskip:false,ghar:false,akela:true,teen,bfc,kg,kcal,pro,proLo,proHi,M,P:sum(2),K:sum(3),bmr,m,wk,bf,lean,pace}
 }
 const okC=k=>k=='eggc'?S.diet!='veg':k=='chickc'?S.diet=='nv':true;
 const gb=GB.includes(S.gb)?S.gb:'',gc=(Array.isArray(S.gc)?S.gc:[]).filter(k=>GC.includes(k)&&okC(k)).slice(0,2);
 const CUR={Lunch:gc[0]||'',Dinner:gc[1]||''};
 const meal=c=>c?[[c,1],['sabzi',1]]:null;
 const M={Breakfast:[],Lunch:meal(CUR.Lunch)||[['dal',1],['roti',1],['sabzi',1]],Snack:[],Dinner:meal(CUR.Dinner)||[['roti',1],['sabzi',1]]};
 const carbOf=mm=>CUR[mm]?PAIR[CUR[mm]]:'roti';
 const add=(mm,k,q)=>{const e=M[mm].find(x=>x[0]==k);e?e[1]+=q:M[mm].unshift([k,q])};
 const sum=i=>Object.values(M).flat().reduce((s,[k,q])=>s+F[k][i]*q,0);
 const st=(STEPS[S.diet]||STEPS.veg).filter(s=>S.whey=='y'||s!==W).map(s=>s.map(([mm,k,q])=>{const c=CUR[mm];if(c&&k=='dal')return null;if(c=='chickc'&&k=='chicken')return[mm,'chickc',Math.max(1,Math.round(q/2))];return[mm,k,q]}).filter(Boolean)).filter(s=>s.length);
 const done=[],sub=(mm,k,q)=>{const e=M[mm].find(x=>x[0]==k);e[1]-=q;if(!e[1])M[mm].splice(M[mm].indexOf(e),1)};
 for(let i=0;i<20&&sum(2)<pro-3;i++){
  const s=i<st.length?st[i]:st[st.length-3+(i-st.length)%3];
  if(sum(3)+s.reduce((t,[,k,q])=>t+F[k][3]*q,0)>kcal-60)break;
  s.forEach(([mm,k,q])=>add(mm,k,q));done.push(s);
 }
 // Home breakfast comes after protein, so protein always fits first; trade a base roti for it if needed
 let gskip=false;if(gb){const fits=()=>sum(3)+F[gb][3]<=kcal+40;while(!fits()&&done.length){const s=done[done.length-1],sp=s.reduce((t,[,k,q])=>t+F[k][2]*q,0);if(sum(2)-sp<pro-5)break;s.forEach(([mm,k,q])=>sub(mm,k,q));done.pop()}
 if(!fits())for(const mm of ['Dinner','Lunch']){const e=M[mm].find(x=>x[0]=='roti'||x[0]=='rice');if(e&&!fits()){e[1]--;if(!e[1])M[mm].splice(M[mm].indexOf(e),1)}}if(fits())M.Breakfast.push([gb,1]);else gskip=true}
 const treat=(S.goal=='cut'||S.goal=='recomp')&&kcal-sum(3)>=140+300;
 let room=kcal-sum(3)-(treat?140:0);
 // Every curry needs its roti or rice: trade the last protein booster for one if protein still fits
 for(const mm of ['Lunch','Dinner']){if(!CUR[mm]||!carbOf(mm)||M[mm].some(x=>x[0]=='roti'||x[0]=='rice'))continue;
  while(room<F.roti[3]&&done.length){const s=done[done.length-1],sp=s.reduce((t,[,k,q])=>t+F[k][2]*q,0),sk=s.reduce((t,[,k,q])=>t+F[k][3]*q,0);if(sum(2)-sp+F.roti[2]<pro-5)break;s.forEach(([m3,k,q])=>sub(m3,k,q));done.pop();room+=sk}
  if(room>=F.roti[3]){const k=room>=F[carbOf(mm)][3]?carbOf(mm):'roti';add(mm,k,1);room-=F[k][3]}}
 const fill=[['Lunch','roti',8],['Breakfast','banana',1],['Snack','milk',1],['Lunch','rice',3],['Breakfast','pb',3],['Snack','banana',1],['Breakfast','milk',1],['Dinner','rice',2],['Snack','pb',2],['Breakfast','banana',1],['Dinner','milk',1]];
 const CM=['Lunch','Dinner'].filter(mm=>carbOf(mm));
 for(const [mm,k,n] of fill)for(let j=0;j<n;j++){let m2=mm,k2=k;if(k=='roti'){if(!CM.length)break;m2=CM[j%CM.length];k2=carbOf(m2);if(room<F[k2][3])k2='roti'}else if(k=='rice'&&!carbOf(mm))m2=CM[0]||'Snack';if(room<F[k2][3])break;add(m2,k2,1);room-=F[k2][3]}
 // home dish first, then its roti or rice
 for(const mm of ['Breakfast','Lunch','Dinner']){const rk=k=>k==CUR[mm]||k==gb?0:k=='roti'||k=='rice'?1:2;if(CUR[mm]||mm=='Breakfast')M[mm].sort((a,b)=>rk(a[0])-rk(b[0]))}
 if(treat)M.Treat=[['kitkat',1]];
 for(const k in M)if(!M[k].length)delete M[k];
 return{gskip,ghar:!!(gb||gc.length),teen,bfc,kg,kcal,pro,proLo,proHi,M,P:sum(2),K:sum(3),bmr,m,wk,bf,lean,pace}
}


const T={
back:['‹ Back','‹ पीछे'],tag:['Natural · 5-month cut','नैचुरल · 5 महीने का कट'],h_intro:['What I eat to look like this','ऐसी बॉडी के लिए मैं क्या खाता हूँ'],
intro:['Answer 9 quick questions. Get your calories, protein and a full desi day of food, made the way I run my own cut.','9 आसान सवालों के जवाब दो। अपनी कैलोरी, प्रोटीन और पूरे दिन का देसी खाना पाओ, बिल्कुल वैसे जैसे मैं अपना कट करता हूँ।'],
f1:['30 seconds','30 सेकंड'],f1s:['One tap per question','हर सवाल पर एक टैप'],f2:['Free, no sign-up','फ्री, कोई साइन-अप नहीं'],f2s:['Nothing leaves your phone','आपका डेटा फ़ोन में ही रहता है'],f3:['Real science','असली साइंस'],f3s:['The same maths coaches use','वही हिसाब जो कोच इस्तेमाल करते हैं'],
start:['Start','शुरू करें'],cont:['Continue','आगे'],see:['See my plan','मेरा प्लान देखें'],fine:['30 seconds · free · no sign-up','30 सेकंड · फ्री · कोई साइन-अप नहीं'],of:['of','/'],
h_plan:['Your plan','आपका प्लान'],kday:['calories a day','कैलोरी रोज़'],pday:['Protein a day','रोज़ प्रोटीन'],wchg:['Weight change','वज़न में बदलाव'],perwk:['per week','हर हफ़्ते'],
h_proj:['Where this takes you','12 हफ़्ते में आप कहाँ होंगे'],h_mac:['Your macros','आपके मैक्रोज़'],h_day:['Your desi day','आपका देसी दिन'],
daysub:['Tap any food to swap it for the same protein. Weigh dal, soya and atta dry.','किसी भी खाने पर टैप करके उतने ही प्रोटीन वाला दूसरा खाना चुनें। दाल, सोया और आटा सूखा तौलें।'],
h_chk:['Weekly check-in','हफ़्ते का चेक-इन'],chksub:['Day 1? Just start. Weigh yourself every morning, then come back in 7 days (link in my bio) and save the average. The plan tells you if your calories should change.','पहला दिन? बस शुरू करें। रोज़ सुबह वज़न लें, फिर 7 दिन बाद यहाँ आएँ (लिंक मेरी बायो में है) और औसत सेव करें। प्लान बताएगा कि कैलोरी बदलनी है या नहीं।'],
avgw:['This week\'s average','इस हफ़्ते का औसत'],avgws:['kg, from your morning weigh-ins','kg, सुबह के वज़न से'],savewk:['Save this week','यह हफ़्ता सेव करें'],
bk_h:['Your progress is safe','आपकी प्रोग्रेस सुरक्षित है'],bk_s:['Everything stays on this phone. No account, your plan is never uploaded (only anonymous visit counts, no cookies). New phone, or opening this from Instagram and then Safari/Chrome? Save a backup here and restore it there, so your streak and weights come with you.','सब कुछ इसी फ़ोन पर रहता है। कोई अकाउंट नहीं, आपका प्लान कभी अपलोड नहीं होता (सिर्फ़ गुमनाम विज़िट गिनती, कोई कुकी नहीं)। नया फ़ोन, या इंस्टाग्राम से खोलकर फिर Safari/Chrome में? यहाँ बैकअप सेव करें और वहाँ रिस्टोर करें, ताकि स्ट्रीक और वज़न साथ आएँ।'],bk_save:['Save a backup','बैकअप सेव करें'],bk_load:['Restore a backup','बैकअप रिस्टोर करें'],bk_ok:['Backup saved. Keep the file somewhere safe (Files, Drive or WhatsApp to yourself).','बैकअप सेव हो गया। फ़ाइल सुरक्षित रखें (Files, Drive या खुद को WhatsApp)।'],bk_bad:['That file isn\'t a backup from this app.','यह फ़ाइल इस ऐप का बैकअप नहीं है।'],bk_done:['Restored. Loading your plan…','रिस्टोर हो गया। आपका प्लान खुल रहा है…'],
h_work:['Make it work','ऐसे काम करेगा'],t1:['Hit your protein every single day, gym day or not.','प्रोटीन रोज़ पूरा करें, जिम जाएँ या नहीं।'],t2:['Added cardio that day, like a 20 min incline walk? Eat about 200 more.','उस दिन कार्डियो किया, जैसे 20 मिनट इनक्लाइन वॉक? लगभग 200 कैलोरी ज़्यादा खाएँ।'],t3:['Weigh yourself every morning and compare weekly averages.','रोज़ सुबह वज़न लें और हफ़्ते का औसत देखें।'],t4:['Scale not moving after 2 weeks? Eat 150 calories less.','2 हफ़्ते में वज़न नहीं बदला? 150 कैलोरी कम खाएँ।'],
st_h:['Post your plan to your Story','अपना प्लान स्टोरी पर डालें'],st_s:['Tag @jayant.gusain and I\'ll reshare the best ones.','@jayant.gusain टैग करें, सबसे अच्छे मैं रीशेयर करूँगा।'],
b_story:['Share to Instagram Story','इंस्टाग्राम स्टोरी पर शेयर करें'],b_share:['Send this plan to a friend','यह प्लान दोस्त को भेजें'],b_edit:['Change my answers','जवाब बदलें'],
h_ba:['June vs now','जून बनाम अब'],ba_c:['June: not training yet. Jul–Dec: 5-month natural cut on this exact method. Relaxed vs flexed, different lighting, so judge fairly.','जून: ट्रेनिंग शुरू नहीं की थी। जुलाई–दिसंबर: इसी तरीके से 5 महीने का नैचुरल कट। रिलैक्स्ड बनाम फ्लेक्स्ड, अलग रोशनी, तो सही से आँकें।'],h_proof:['Proof: my real days','सबूत: मेरे असली दिन'],pr1:['27 Nov','27 नवंबर'],pr1s:['protein in 2,096 kcal','प्रोटीन, 2,096 कैलोरी में'],pr2:['10 Dec, with 2 KitKats','10 दिसंबर, 2 KitKat के साथ'],pr2s:['protein in 2,098 kcal','प्रोटीन, 2,098 कैलोरी में'],
td_h:['Today\'s checklist','आज की चेकलिस्ट'],wk_h:['Your week','आपका हफ़्ता'],td_s:['Tick each meal when you eat it. Finish the list = 1 day on your streak.','हर खाना खाने के बाद टिक करें। पूरी लिस्ट = स्ट्रीक में 1 दिन।'],td_w:['Weighed myself this morning','आज सुबह वज़न लिया'],
td_done:['Day done ✅ Come back tomorrow to keep the streak alive.','आज का दिन पूरा ✅ कल फिर आएँ, स्ट्रीक बनी रहे।'],td_left:['left today','आज बाकी'],
st_0:['Start your streak today','आज से अपनी स्ट्रीक शुरू करें'],st_n:['-day streak','-दिन की स्ट्रीक'],st_sub:['Tap to tick today\'s meals','आज के खाने टिक करने के लिए टैप करें'],st_best:['Best','सबसे लंबी'],
ms:[{1:'First day done. The hardest one is behind you.',3:'3 days in a row. This is how habits start.',7:'1 full week! Save your weekly average below to see if the plan needs a change.',14:'2 weeks. Most people quit before this. You didn\'t.',21:'21 days. This is a habit now.',30:'30 days. Post your progress and tag @jayant.gusain, I want to see it.'},{1:'पहला दिन पूरा। सबसे मुश्किल वाला हो गया।',3:'लगातार 3 दिन। आदतें ऐसे ही बनती हैं।',7:'पूरा 1 हफ़्ता! नीचे हफ़्ते का औसत सेव करें और देखें प्लान बदलना है या नहीं।',14:'2 हफ़्ते। ज़्यादातर लोग इससे पहले छोड़ देते हैं। आपने नहीं छोड़ा।',21:'21 दिन। अब यह आदत बन गई।',30:'30 दिन। अपनी प्रोग्रेस पोस्ट करें और @jayant.gusain टैग करें, मुझे देखनी है।'}],
a2hs:['<b>Keep this one tap away:</b> in Instagram tap ⋯ → Open in browser, then Share → Add to Home Screen.','<b>इसे एक टैप दूर रखें:</b> इंस्टाग्राम में ⋯ → Open in browser, फिर Share → Add to Home Screen।'],
safe:['Pregnant, breastfeeding, diabetic, on medicine or under 18? Show this to your doctor first. If food or weight ever feels scary or out of control, skip the tracking and talk to someone you trust. Your answers stay on your phone; I only count anonymous visits, with no cookies.','गर्भवती, बच्चे को दूध पिलाती हैं, डायबिटीज़ है, दवा चल रही है या 18 से कम उम्र है? पहले डॉक्टर को दिखाएँ। अगर खाना या वज़न कभी डरावना या बेकाबू लगे, तो ट्रैकिंग छोड़ें और किसी भरोसेमंद से बात करें। आपके जवाब सिर्फ़ आपके फ़ोन में रहते हैं; मैं बस बिना कुकी के गुमनाम विज़िट गिनता हूँ।'],howsum:['How the numbers work (sources)','हिसाब कैसे बना (स्रोत)'],rule:['Protein first. Treats fit in whatever calories are left.','पहले प्रोटीन। मीठा बची हुई कैलोरी में आ जाता है।'],b_follow:['Follow for daily cut meals','रोज़ के कट मील्स के लिए फ़ॉलो करें'],b_dm:['Send me your plan on Instagram','अपना प्लान मुझे इंस्टाग्राम पर भेजें'],dm_s:['Your plan gets copied. In my DMs, just paste and send. I reply to every PLAN.','आपका प्लान कॉपी हो जाएगा। मेरे DM में बस पेस्ट करके भेजें। हर PLAN का जवाब देता हूँ।'],
cancel:['Cancel','रद्द करें'],done:['Done','हो गया'],sv:['Press and hold the picture → Save to Photos. Then open Instagram → Story → pick it, and tag @jayant.gusain.','फ़ोटो को दबाकर रखें → Save to Photos। फिर Instagram → Story खोलें, यह फ़ोटो चुनें और @jayant.gusain टैग करें।'],
 sv_how:['Tap the yellow button, then pick Instagram → Stories. Instagram not in the row? Swipe the apps row or tap More. Or tap Save Image and add it from Instagram. Tag @jayant.gusain 🦁','पीला बटन दबाएँ, फिर Instagram → Stories चुनें। Instagram नहीं दिख रहा? ऐप्स की लाइन स्वाइप करें या More दबाएँ। या Save Image दबाकर Instagram से डालें। @jayant.gusain टैग करें 🦁'],
 need_body:['Fill in your {x} to continue.','आगे बढ़ने के लिए {x} भरें।'],need_pick:['Tap one option to continue.','आगे बढ़ने के लिए एक ऑप्शन चुनें।'],
 sv_share:['Share to Instagram Story','Instagram स्टोरी पर शेयर'],sv_done:['Close','बंद करें'],
age:['Age','उम्र'],years:['years','साल'],height:['Height','लंबाई'],weight:['Weight','वज़न'],over:['Very overweight? Use the weight you want to reach in 6 months.','बहुत ज़्यादा वज़न है? 6 महीने में जो वज़न चाहिए वो डालें।'],
whey:['I have whey protein','मेरे पास व्हे प्रोटीन है'],wheys:['Makes protein much easier','इससे प्रोटीन पूरा करना आसान होता है'],
calories:['Calories','कैलोरी'],perweek:['Per week','हर हफ़्ते'],healthiest:['Healthiest','सबसे हेल्दी'],harder:['Harder','मुश्किल'],
ticks:[['Very slow','Slow','Balanced','Fast','Very fast'],['बहुत धीरे','धीरे','संतुलित','तेज़','बहुत तेज़']],
meals:[{Breakfast:'Breakfast',Lunch:'Lunch',Snack:'Snack',Dinner:'Dinner',Treat:'Treat slot, yes really'},{Breakfast:'नाश्ता',Lunch:'दोपहर का खाना',Snack:'स्नैक',Dinner:'रात का खाना',Treat:'मीठे की जगह, हाँ सच में'}],
diet:[{veg:'Veg',egg:'Veg + eggs',nv:'Non-veg'},{veg:'वेज',egg:'वेज + अंडे',nv:'नॉन-वेज'}],
goal:[{cut:'Pet kam karna hai',recomp:'Fat kam, muscle zyada',gain:'Body banani hai',bulk:'Bahut patla hoon'},{cut:'पेट कम करना है',recomp:'फैट कम, मसल ज़्यादा',gain:'बॉडी बनानी है',bulk:'बहुत पतला हूँ'}],
ghar:['Ghar ka khana','घर का खाना'],akela:['Akela mode','अकेले वाला मोड'],ck_ghar:['Mummy / ghar ka khana','मम्मी / घर का खाना'],ck_ghars:['Pick what is cooked at home','घर पर जो बनता है वो चुनें'],ck_akela:['Akela rehta hoon','अकेला रहता हूँ'],ck_akelas:['10-minute food, taste optional. My own bachelor diet','10 मिनट का खाना, स्वाद ज़रूरी नहीं। मेरी अपनी बैचलर डाइट'],ak_n:['Built from what I eat when I cook alone: oats blended with Amul HP curd, boiled chicken or paneer with rice, soya with eggs, whey. All weights are raw or dry. Veg? Paneer and soya replace chicken and eggs.','जब मैं अकेले बनाता हूँ तब जो खाता हूँ, उसी से बना: Amul HP दही में ओट्स, उबला चिकन या पनीर चावल के साथ, सोया और अंडे, व्हे। सारे वज़न कच्चे या सूखे। वेज? चिकन और अंडे की जगह पनीर और सोया।'],g_b:['Breakfast · pick 1','नाश्ता · 1 चुनें'],g_c:['Lunch or dinner · pick up to 2','दोपहर या रात · 2 तक चुनें'],g_n:['Nothing picked? You get a simple dal-roti day. Home dishes are estimates with 1 tsp oil or ghee each.','कुछ नहीं चुना? तो सादा दाल-रोटी वाला दिन मिलेगा। घर के खाने का हिसाब अंदाज़ा है, हर डिश में 1 चम्मच तेल या घी।'],
macro:[['Protein','Fat','Carbs'],['प्रोटीन','फैट','कार्ब्स']],gentle:['Gentle pace','धीमी रफ़्तार'],
swap:['Swap','बदलें'],swaps:['Same protein, pick what you like.','उतना ही प्रोटीन, जो पसंद हो चुनें।'],swapc:['Same calories, pick what you like.','उतनी ही कैलोरी, जो पसंद हो चुनें।'],orig:['Original','पहले वाला'],
food:[{},{curd:'अमूल हाई प्रोटीन दही',banana:'केला',dal:'मूंग दाल',roti:'रोटी, बिना घी',sabzi:'हरी सब्ज़ी, 1 चम्मच तेल',whey:'पानी में व्हे',milk:'टोंड दूध',soya:'सोया चंक्स',paneer:'अमूल हाई प्रोटीन पनीर',egg:'पूरा अंडा',white:'अंडे की सफ़ेदी',chicken:'चिकन ब्रेस्ट',pb:'पीनट बटर',kitkat:'KitKat',rice:'चावल, पका हुआ',poha:'पोहा',paratha:'आलू पराठा',chilla:'बेसन चीला',upma:'उपमा',rajma:'राजमा',chole:'छोले',sambhar:'सांभर',khichdi:'मूंग खिचड़ी',eggc:'अंडा करी',chickc:'चिकन करी',oats:'ओट्स',chickr:'उबला चिकन ब्रेस्ट',ricer:'चावल',almond:'बादाम',walnut:'अखरोट',honey:'शहद',oil:'सरसों का तेल'}]};
let L=S.lang=='hi'?1:0;const t=k=>T[k][L];
const Q=[
{k:'sex',q:['You are','आप हैं'],o:[['m',['Male','पुरुष']],['f',['Female','महिला']]]},
{k:'body',q:['Your body','आपकी बॉडी'],sub:['Tap − and + or type the number.','− और + दबाएँ या नंबर लिखें।']},
{k:'bfc',q:['Your belly right now','अभी आपका पेट'],sub:['No need to know body fat %. Pick what you see in the mirror.','बॉडी फैट % जानने की ज़रूरत नहीं। शीशे में जो दिखे वो चुनें।'],o:[['1',['Abs showing','एब्स दिखते हैं'],['You can see abs standing normally','सीधे खड़े होने पर एब्स दिखते हैं']],['2',['Little belly','थोड़ा पेट'],['Flat-ish, no abs','लगभग सपाट, एब्स नहीं']],['3',['Clear belly','साफ़ पेट निकला'],['Belly sticks out a little','पेट थोड़ा बाहर है']],['4',['Big belly','बड़ा पेट'],['Belly clearly over the belt','पेट बेल्ट के ऊपर निकला है']],['0',['Not sure','पता नहीं'],['We use your age and height instead','तब हम उम्र और लंबाई से हिसाब लगाएँगे']]]},
{k:'steps',q:['Your normal day','आपका आम दिन'],sub:['Outside the gym.','जिम के बाहर।'],o:[['0',['Mostly sitting','ज़्यादातर बैठे रहते हैं'],['Desk job or college, under 4k steps','डेस्क जॉब या कॉलेज, 4 हज़ार से कम कदम']],['1',['Some walking','थोड़ा चलना'],['About 4-7k steps','लगभग 4-7 हज़ार कदम']],['2',['On my feet a lot','दिन भर खड़े रहते हैं'],['Shop, teaching, 7-10k steps','दुकान, पढ़ाना, 7-10 हज़ार कदम']],['3',['Hard physical work','भारी मेहनत का काम'],['Labour, delivery, 10k+ steps','मज़दूरी, डिलीवरी, 10 हज़ार+ कदम']]]},
{k:'train',q:['Gym days a week','हफ़्ते में जिम के दिन'],o:[['0',['None yet','अभी नहीं']],['2',['1-2 days','1-2 दिन']],['3.5',['3-4 days','3-4 दिन']],['5',['5-6 days','5-6 दिन']]]},
{k:'goal',q:['What do you want?','आपको क्या चाहिए?'],o:[['cut',['Pet kam karna hai','पेट कम करना है'],['Lose belly fat','पेट की चर्बी घटानी है']],['recomp',['Fat kam, muscle zyada','फैट कम, मसल ज़्यादा'],['Lose fat and build muscle together','चर्बी घटाना और मसल बनाना साथ में']],['gain',['Body banani hai','बॉडी बनानी है'],['Build muscle, stay lean','मसल बनाना, पतला रहते हुए']],['bulk',['Bahut patla hoon','बहुत पतला हूँ'],['Gain weight the healthy way','हेल्दी तरीके से वज़न बढ़ाना']]]},
{k:'pace',q:['How fast?','कितनी तेज़ी से?'],sub:['Slide to choose. Green is healthiest.','खिसकाकर चुनें। हरा सबसे हेल्दी है।']},
{k:'diet',q:['What do you eat?','आप क्या खाते हैं?'],o:[['veg',['Veg','वेज']],['egg',['Veg + eggs','वेज + अंडे']],['nv',['Non-veg','नॉन-वेज']]]},
{k:'ghar',q:['Who makes your food?','आपका खाना कौन बनाता है?'],sub:['No separate diet food. Your plan is built from what you really eat.','अलग डाइट खाना नहीं। प्लान उसी से बनेगा जो आप सच में खाते हैं।']}];
const opt=(k,[v,a,b])=>`<button type="button" class="opt" data-k="${k}" data-v="${v}" aria-pressed="false"><span class="t"><b>${a[L]}</b>${b?`<small>${b[L]}</small>`:''}</span><span class="ck" aria-hidden="true"></span></button>`;
const fld=(id,l,u,a,b)=>`<div class="field"><label for="${id}">${t(l)}<small>${u.length>3?t(u):u}</small></label><div class="step"><button type="button" data-d="-1" data-f="${id}" aria-label="Less">−</button><input id="${id}" type="number" inputmode="decimal" min="${a}" max="${b}" placeholder="${L?'लिखें':'Type'}" data-start="${{age:25,cm:165,kg:65}[id]}"><button type="button" data-d="1" data-f="${id}" aria-label="More">+</button></div></div>`;
const gopt=(g,v)=>`<button type="button" class="opt" data-g="${g}" data-v="${v}" aria-pressed="false"><span class="t"><b>${fname(v)}</b><small>${F[v][1]} · ${F[v][3]} kcal · ${F[v][2]} g protein</small></span><span class="ck" aria-hidden="true"></span></button>`;
function build(){$('steps').innerHTML=Q.map((x,i)=>`<section class="scr" id="s-${i}"><h1>${x.q[L]}</h1>${x.sub?`<p class="sub">${x.sub[L]}</p>`:''}${coach(x.k)}${
 x.k=='body'?`<div class="num3">${fld('age','age','years',15,70)}${fld('cm','height','cm',135,210)}${fld('kg','weight','kg',35,160)}</div><p class="hint">${t('over')}</p>`:
 x.k=='ghar'?`<div class="list">${['ghar','akela'].map(v=>`<button type="button" class="opt" data-ck="${v}" aria-pressed="false"><span class="t"><b>${t('ck_'+v)}</b><small>${t('ck_'+v+'s')}</small></span><span class="ck" aria-hidden="true"></span></button>`).join('')}</div><div id="aksec"><p class="hint">${t('ak_n')}</p></div><div id="ghsec"><h3 class="gh">${t('g_b')}</h3><div class="list">${GB.map(v=>gopt('b',v)).join('')}</div><h3 class="gh">${t('g_c')}</h3><div class="list">${GC.map(v=>gopt('c',v)).join('')}</div><p class="hint">${t('g_n')}</p></div>`:
 x.k=='pace'?`<div class="card"><p class="pname" id="pname"></p><input id="pace" type="range" min="1" max="5" step="1" aria-label="Speed" aria-describedby="phint"><div class="ticks" aria-hidden="true">${T.ticks[L].map((s,j)=>`<span${j==2?' class="best"':''}>${s}</span>`).join('')}</div></div><div class="tiles"><div class="tile"><div class="k">${t('calories')}</div><div class="v" id="pk"></div></div><div class="tile"><div class="k">${t('perweek')}</div><div class="v" id="pw"></div></div></div><p class="hint" id="phint"></p>`:
 `<div class="list">${x.o.map(o=>opt(x.k,o)).join('')}</div>`+(x.k=='diet'?`<div class="sw"><span class="t"><b>${t('whey')}</b><small>${t('wheys')}</small></span><button type="button" class="tog" id="whey" role="switch" aria-checked="false" aria-label="${t('whey')}"></button></div>`:'')
}</section>`).join('');
 document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=t(e.dataset.t)});$('lang').textContent=L?'English':'हिंदी';document.documentElement.lang=L?'hi':'en'}
let cur=-1,done=false;try{done=localStorage.getItem('bs-done')=='1'}catch(e){}
let LOG=[];try{LOG=JSON.parse(localStorage.getItem('bs-log')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('bs-calc2',JSON.stringify(S));localStorage.setItem('bs-log',JSON.stringify(LOG))}catch(e){}};
const order=()=>Q.map((x,i)=>i).filter(i=>!(Q[i].k=='pace'&&S.goal=='recomp'));
const BODYF=['age','cm','kg'];
function ready(){const i=cur,k=Q[i]?.k;if(i<0||i>=Q.length)return true;if(Q[i].o&&!Q[i].o.some(o=>String(S[k])==o[0]))return false;if(k=='body'&&!BODYF.every(f=>+S[f]>0))return false;return true}
// The button is always there on questions: pale until the answer is complete, bright yellow when you can go on.
function ctaUpd(){const ok=ready();$('cta').hidden=cur>=Q.length;const n=$('next');n.classList.toggle('off',!ok);n.setAttribute('aria-disabled',String(!ok));if(ok){document.querySelectorAll('.need').forEach(e=>e.classList.remove('need'));const m=$('ctamsg');if(m)m.hidden=true}else{BODYF.forEach(f=>{const el=$(f);if(el&&+S[f]>0){const fl=el.closest('.field');if(fl)fl.classList.remove('need')}});const m=$('ctamsg');if(m&&!m.hidden&&Q[cur]?.k=='body')m.textContent=bodyMsg()}}
const bodyMsg=()=>t('need_body').replace('{x}',BODYF.filter(f=>!(+S[f]>0)).map(f=>t({age:'age',cm:'height',kg:'weight'}[f]).toLowerCase()).join(', '));
function nudge(){const k=Q[cur]?.k;let miss=[];if(k=='body'){miss=BODYF.filter(f=>!(+S[f]>0));miss.forEach(f=>{const el=$(f);if(!el)return;const fl=el.closest('.field');if(fl){fl.classList.remove('need');void fl.offsetWidth;fl.classList.add('need')}});const el=$(miss[0]);if(el)el.focus()}
 else{const sc=$('s-'+cur);if(sc){sc.querySelectorAll('.opt').forEach(o=>{o.classList.remove('need');void o.offsetWidth;o.classList.add('need')})}}
 const m=$('ctamsg');if(m){m.textContent=k=='body'?bodyMsg():t('need_pick');m.hidden=false}
 try{navigator.vibrate&&navigator.vibrate([10,40,10])}catch(x){}gc('cta-blocked/'+k)}
function show(i,dir){document.querySelectorAll('.scr').forEach(e=>e.classList.remove('on','back'));const el=$(i<0?'s-intro':i>=Q.length?'s-res':'s-'+i);if(dir<0)el.classList.add('back');el.classList.add('on');cur=i;
 const ord=order(),pos=ord.indexOf(i);$('back').hidden=i<0||i>=Q.length;{const ib=$('inst');if(ib)ib.classList.toggle('qhide',i>=0&&i<Q.length)}$('prog').style.width=i<0?'0':i>=Q.length?'100%':((pos+1)/(ord.length+1)*100)+'%';$('ct').textContent=i>=0&&i<Q.length?(pos+1)+' '+t('of')+' '+ord.length:'';
 const k=Q[i]?.k,auto=i>=0&&i<Q.length&&!['body','pace','diet','ghar'].includes(k);ctaUpd();{const m=$('ctamsg');if(m)m.hidden=true}$('next').textContent=t(i<0?'start':k=='ghar'?'see':'cont');$('fine').hidden=i>=0;
 sync();if(i>=Q.length)result();scrollTo(0,0);try{onShow(i)}catch(e){}}
function go(d){const ord=order();if(cur<0&&d>0)return show(ord[0],1);if(d>0&&cur>=0&&cur<Q.length){ctaUpd();if(!ready())return nudge()}if(cur>=Q.length&&d<0)return show(ord[ord.length-1],-1);const p=ord.indexOf(cur)+d;if(p<0)return show(-1,-1);if(p>=ord.length){if(!done)gc('plan-finished/'+(S.goal||'none')+'/'+(S.cook=='akela'?'akela':'ghar'));done=true;try{localStorage.setItem('bs-done','1')}catch(e){}return show(Q.length,1)}show(ord[p],d)}
const PM=[['','Very slow','Slow','Balanced','Fast','Very fast'],['','बहुत धीरे','धीरे','संतुलित','तेज़','बहुत तेज़']];
function sync(){try{if(typeof cur!='undefined')ctaUpd()}catch(e){}document.querySelectorAll('.opt').forEach(b=>b.setAttribute('aria-pressed',String(String(S[b.dataset.k])==b.dataset.v)));for(const id of ['age','cm','kg'])if(document.activeElement!==$(id))$(id).value=S[id];$('whey').setAttribute('aria-checked',String(S.whey=='y'));
 document.querySelectorAll('[data-ck]').forEach(b=>b.setAttribute('aria-pressed',String((S.cook||'ghar')==b.dataset.ck)));if($('aksec')){$('aksec').hidden=S.cook!='akela';$('ghsec').hidden=S.cook=='akela'}
 document.querySelectorAll('[data-g]').forEach(b=>{const v=b.dataset.v,on=b.dataset.g=='b'?S.gb==v:(S.gc||[]).includes(v);b.setAttribute('aria-pressed',String(on));b.hidden=(v=='eggc'&&S.diet=='veg')||(v=='chickc'&&S.diet!='nv')});
 const p=plan();window._p=p;$('pace').value=p.pace;
 $('pname').innerHTML=PM[L][p.pace]+(p.pace==3?`<span class="badge">${t('healthiest')}</span>`:p.pace>=4?`<span class="badge w">${t('harder')}</span>`:'');
 $('pk').textContent=r(p.kcal);$('pw').textContent=(S.goal=='cut'?'−':'+')+p.wk.toFixed(2)+' kg';
 const lo=S.goal=='cut'?[`Healthy range: ${(p.kg*.005).toFixed(1)}-${(p.kg*.01).toFixed(1)} kg a week.`,`हेल्दी रेंज: ${(p.kg*.005).toFixed(1)}-${(p.kg*.01).toFixed(1)} kg हर हफ़्ते।`][L]:[`Healthy range: about ${S.goal=='gain'?'0.1-0.4':'0.25-0.55'} kg a week.`,`हेल्दी रेंज: लगभग ${S.goal=='gain'?'0.1-0.4':'0.25-0.55'} kg हर हफ़्ते।`][L];
 const MC=[['','Easiest to stick to, slow results.','Easy on hunger, keeps all your muscle.','Best balance of speed and keeping muscle.',p.lean?'Lean people lose some muscle at this speed.':'Faster, but more hunger.',p.lean?'Too fast when already lean: you will lose muscle.':'The healthy limit. Hard to stick to.'],['','निभाना सबसे आसान, नतीजे धीरे।','भूख कम लगेगी, पूरी मसल बचेगी।','रफ़्तार और मसल बचाने का सबसे अच्छा संतुलन।',p.lean?'पतले लोगों की इस रफ़्तार पर थोड़ी मसल जाती है।':'तेज़, पर भूख ज़्यादा।',p.lean?'पहले से पतले हैं तो यह बहुत तेज़ है: मसल जाएगी।':'हेल्दी सीमा। निभाना मुश्किल।']];
 const MG=[['','Very little fat gain, slow muscle gain.','Lean gains, slow scale.','Best balance of muscle and little fat.','Faster gain, some extra fat.','Fast gain, more of it is fat.'],['','बहुत कम फैट, मसल धीरे बनेगी।','साफ़ मसल, वज़न धीरे बढ़ेगा।','मसल और कम फैट का सबसे अच्छा संतुलन।','तेज़, थोड़ा ज़्यादा फैट।','बहुत तेज़, ज़्यादा हिस्सा फैट।']];
 let ex='';if(p.teen&&S.goal=='cut')ex=[' Under 18 you are still growing, so the speed stops at Slow.',' 18 से कम उम्र में शरीर बढ़ रहा है, इसलिए रफ़्तार "धीरे" तक ही है।'][L];if((S.goal=='bulk'&&p.bfc>=3)||(S.goal=='gain'&&p.bfc==4))ex=[' With a belly, "Fat kam, muscle zyada" will change your look faster.',' पेट निकला है तो "फैट कम, मसल ज़्यादा" से बॉडी जल्दी बदलेगी।'][L];
 $('phint').textContent=lo+' '+(S.goal=='cut'?MC:MG)[L][p.pace]+ex;save()}
// food swaps
const PROT=()=>['curd','soya','paneer','dal'].concat(S.whey=='y'?['whey']:[],S.diet!='veg'?['egg','white']:[],S.diet=='nv'?['chicken']:[]);
const CARB=['roti','rice','ricer','oats'];
const fname=k=>T.food[L][k]||F[k][0];
const unit=(k,q)=>k=='soya'?`${q*25} g`:k=='chickr'?`${q*100} g raw`:k=='ricer'?`${q*50} g raw`:k=='oats'?`${q*40} g dry`:k=='paneer'?`${q*50} g`:k=='chicken'?`${q*50} g`:k=='white'||k=='egg'?'large':F[k][1];
const label=(k,q)=>['soya','paneer','chicken','chickr','ricer','oats'].includes(k)?fname(k):(q>1?q+' × ':'')+fname(k);
function swapped(p){const M={};for(const [m,l] of Object.entries(p.M))M[m]=l.map(([k,q])=>{const s=(S.sw||{})[m+'|'+k];return s?[s[0],s[1],k,q]:[k,q,k,q]});return M}
function alts(k,q){const pr=F[k][2]*q,kc=F[k][3]*q;if(CARB.includes(k))return CARB.map(a=>[a,Math.max(1,Math.round(kc/F[a][3]))]);if(PROT().includes(k)||['curd','soya','paneer','dal','whey','egg','white','chicken','chickr'].includes(k))return PROT().map(a=>[a,Math.max(1,Math.round(pr/F[a][2]))]);return[]}
let SH=null;
function openSheet(m,ok,oq){const cur=(S.sw||{})[m+'|'+ok]||[ok,oq];const A=alts(ok,oq);if(!A.length)return;SH=[m,ok];
 $('shh').textContent=t('swap')+': '+label(cur[0],cur[1]);$('shs').textContent=CARB.includes(ok)?t('swapc'):t('swaps');
 $('shl').innerHTML=A.map(([a,q])=>`<button type="button" class="opt" data-sw="${a}" data-q="${q}" aria-pressed="${a==cur[0]}"><span class="t"><b>${label(a,q)}${a==ok?` · ${t('orig')}`:''}</b><small>${unit(a,q)} · ${Math.round(F[a][2]*q)} g protein · ${r(F[a][3]*q)} kcal</small></span><span class="ck" aria-hidden="true"></span></button>`).join('');
 $('sheet').hidden=false;$('shl').querySelector('button')?.focus()}
function closeSheet(){$('sheet').hidden=true;SH=null}
// weekly check-in
// Smart target: after 2+ weeks of food + weight logs, work out the person's REAL daily burn
// (average eaten + weight change × 7,700 kcal/kg), like MacroFactor's adaptive expenditure.
function realBurn(p){if(typeof planEaten!='function'||typeof logEaten!='function')return null;const days=[],wts=[];
 // skip the first week after starting: early water loss would make the burn look too high
 const st=S.start&&S.start.d?new Date(S.start.d+'T00:00'):null;if(st)st.setDate(st.getDate()+7);
 for(let i=1;i<=21;i++){const dd=dayOff(i);if(st&&dd<st)break;const k=dkey(dd),e=DAYS[k];if(!e)continue;const K=e.kc!=null?+e.kc:planEaten(p,e)[1]+logEaten(e)[1];
  if(K>=p.kcal*.6&&K<=p.kcal*2)days.push(K);if(+e.kg>0)wts.push([-i,+e.kg])}
 if(days.length<10||wts.length<6||(wts[0][0]-wts[wts.length-1][0])<10)return null;
 const n=wts.length,mx=wts.reduce((a,x)=>a+x[0],0)/n,my=wts.reduce((a,x)=>a+x[1],0)/n;
 const slope=wts.reduce((a,x)=>a+(x[0]-mx)*(x[1]-my),0)/wts.reduce((a,x)=>a+(x[0]-mx)**2,0);
 const eat=days.reduce((a,x)=>a+x,0)/days.length,est=Math.round((eat-slope*7700)/10)*10;
 if(!(est>=1200&&est<=5000))return null;return{est,eat:Math.round(eat),n:days.length,wk:slope*7}}
function renderBurn(p){const el=$('rburn');if(!el)return;const b=realBurn(p);
 if(!b){el.innerHTML=`<div class="burn"><b>${['Your real burn','आपकी असली बर्न'][L]}</b><p class="hint" style="margin:4px 0 0">${['Log your food and weight for 2 weeks (10+ full days, after your first week). Then the app works out how much YOU really burn and fixes your target. Paid apps charge for this.','2 हफ़्ते खाना और वज़न लिखें (पहले हफ़्ते के बाद 10+ पूरे दिन)। फिर ऐप बताएगा आप असल में कितना बर्न करते हैं और टारगेट ठीक करेगा। पेड ऐप इसके पैसे लेते हैं।'][L]}</p></div>`;return}
 const cut=S.goal=='cut'||S.goal=='recomp',gain=S.goal=='gain'||S.goal=='bulk',dly=p.wk*7700/7;
 const want=Math.round((cut?b.est-dly:gain?b.est+dly:b.est)/50)*50;let dl=Math.max(-300,Math.min(300,want-p.kcal));if(Math.abs(dl)<100)dl=0;
 const done=S.burnAt&&(Date.now()-S.burnAt)<12*864e5;
 el.innerHTML=`<div class="burn"><b>${['Your real burn','आपकी असली बर्न'][L]}: ${r(b.est)} kcal/${['day','दिन'][L]}</b><p class="hint" style="margin:4px 0 0">${[`From your last ${b.n} logged days: you ate ${r(b.eat)} a day and your weight moved ${b.wk>0?'+':''}${b.wk.toFixed(2)} kg a week. The formula guessed ${r(p.m)}.`,`पिछले ${b.n} दिनों से: आपने रोज़ ${r(b.eat)} खाया और वज़न हर हफ़्ते ${b.wk>0?'+':''}${b.wk.toFixed(2)} kg बदला। फ़ॉर्मूले का अंदाज़ा ${r(p.m)} था।`][L]} ${dl&&!done?'':done?['Plan updated.','प्लान अपडेट हो गया।'][L]:['Your target already fits. Change nothing.','आपका टारगेट सही है। कुछ मत बदलिए।'][L]}</p>${dl&&!done?`<button class="btn" id="burnapply" type="button">${(dl>0?['Update my plan: +','प्लान अपडेट करें: +']:['Update my plan: −','प्लान अपडेट करें: −'])[L]}${Math.abs(dl)} kcal</button>`:''}<p class="fine">${['Only as good as your logging: log everything you eat, even chai.','जितना सही लिखेंगे उतना सही: सब कुछ लिखें, चाय भी।'][L]}</p></div>`;
 if(dl&&!done)$('burnapply').dataset.dl=dl}
document.addEventListener('click',e=>{if(e.target.id!='burnapply')return;S.adj=(+S.adj||0)+(+e.target.dataset.dl);S.burnAt=Date.now();save();gc('burn-apply');result()});
function verdict(p){const cutting=S.goal=='cut'||S.goal=='recomp';const el=$('verdict');try{renderBurn(p)}catch(x){console.error(x)}
 $('log').innerHTML=LOG.length?`<div class="list" style="margin-top:12px">${LOG.slice(-6).map((e,i,a)=>{const j=LOG.length-a.length+i,pr=LOG[j-1];const d=pr?(e.w-pr.w):0;return`<div class="it"><span class="t">${e.d}</span><span class="p">${e.w} kg${pr?` <small class="dl">${d>0?'+':''}${d.toFixed(2)}</small>`:''}</span></div>`}).join('')}</div>`:'';
 if(LOG.length<2){el.innerHTML=LOG.length?`<p class="hint">${['Saved. Come back next week to compare.','सेव हो गया। अगले हफ़्ते तुलना के लिए वापस आएँ।'][L]}</p>`:'';return}
 const rate=(a,b)=>{const days=Math.max(5,(new Date(b.d)-new Date(a.d))/864e5);return(a.w-b.w)/(days/7)};
 const n=LOG.length,r1=rate(LOG[n-2],LOG[n-1]),r0=n>=3?rate(LOG[n-3],LOG[n-2]):null,tg=p.wk;
 let msg,dl=0;
 if(cutting){const slow=x=>x<tg*.5;
  if(r1>Math.max(p.kg*.01,tg*1.6)){msg=[`Losing ${r1.toFixed(2)} kg a week, faster than planned. Eat a little more to keep your muscle.`,`हर हफ़्ते ${r1.toFixed(2)} kg घट रहा है, प्लान से तेज़। मसल बचाने के लिए थोड़ा ज़्यादा खाएँ।`][L];dl=100}
  else if(slow(r1)&&r0!==null&&slow(r0)){msg=[`2 weeks slower than planned (${r1.toFixed(2)} kg last week). Time to eat 150 less.`,`2 हफ़्ते से प्लान से धीमा (पिछले हफ़्ते ${r1.toFixed(2)} kg)। अब 150 कैलोरी कम खाएँ।`][L];dl=-150}
  else if(slow(r1))msg=[`Slower this week (${r1.toFixed(2)} kg). One slow week is often just water. Keep going and check again next week.`,`इस हफ़्ते धीमा (${r1.toFixed(2)} kg)। एक धीमा हफ़्ता अक्सर पानी होता है। लगे रहें, अगले हफ़्ते फिर देखें।`][L];
  else msg=[`On track: ${r1.toFixed(2)} kg down last week. Change nothing.`,`सही रास्ते पर: पिछले हफ़्ते ${r1.toFixed(2)} kg कम। कुछ मत बदलिए।`][L]}
 else{const g1=-r1,g0=r0===null?null:-r0;
  if(g1>tg*2){msg=[`Gaining ${g1.toFixed(2)} kg a week, too fast, mostly fat. Eat 100 less.`,`हर हफ़्ते ${g1.toFixed(2)} kg बढ़ रहा है, बहुत तेज़, ज़्यादातर फैट। 100 कैलोरी कम खाएँ।`][L];dl=-100}
  else if(g1<tg*.5&&g0!==null&&g0<tg*.5){msg=[`2 weeks slower than planned. Time to eat 150 more.`,`2 हफ़्ते से प्लान से धीमा। अब 150 कैलोरी ज़्यादा खाएँ।`][L];dl=150}
  else if(g1<tg*.5)msg=[`Slower this week. Keep going and check again next week.`,`इस हफ़्ते धीमा। लगे रहें, अगले हफ़्ते फिर देखें।`][L];
  else msg=[`On track: ${g1.toFixed(2)} kg up last week. Change nothing.`,`सही रास्ते पर: पिछले हफ़्ते ${g1.toFixed(2)} kg बढ़ा। कुछ मत बदलिए।`][L]}
 const applied=S.adjAt==n;
 el.innerHTML=`<p class="vd${dl?' w':''}"></p>`+(dl&&!applied?`<button class="btn" id="apply" type="button">${(dl>0?['Update my plan: +','प्लान अपडेट करें: +']:['Update my plan: −','प्लान अपडेट करें: −'])[L]}${Math.abs(dl)} kcal</button>`:'');
 el.querySelector('.vd').textContent=msg+(applied?[' Plan updated.',' प्लान अपडेट हो गया।'][L]:'');if(dl&&!applied)$('apply').dataset.dl=dl}
let RV=false;function result(){const p=plan();window._p=p;$('rcoach').innerHTML=`<img src="${FACE}" alt="Jayant"><p>${CO[RET?'ret':'res'][L]}</p>`;
 if(!RV){RV=true;const sr=$('s-res');sr.classList.remove('rv');void sr.offsetWidth;sr.classList.add('rv')}
 if(!S.start||S.start.goal!=S.goal){S.start={kg:+S.kg,d:new Date().toISOString().slice(0,10),goal:S.goal};save()}try{setTimeout(()=>renderToday(window._p),0)}catch(e){}const cutting=S.goal=='cut'||S.goal=='recomp';
 $('chips').innerHTML=[p.kg+' kg',T.goal[L][S.goal],S.goal=='recomp'?t('gentle'):PM[L][p.pace],T.diet[L][S.diet]].concat(p.ghar?[t('ghar')]:p.akela?[t('akela')]:[]).map(x=>`<span>${x}</span>`).join('');
 {const el=$('kcal'),to=p.kcal,rm=matchMedia('(prefers-reduced-motion: reduce)').matches,t0=performance.now();if(rm)el.textContent=r(to);else{const f=tt=>{const k=Math.min(1,(tt-t0)/900),e=1-(1-k)**3;el.textContent=r(Math.round(to*e/10)*10);if(k<1)requestAnimationFrame(f);else el.textContent=r(to)};requestAnimationFrame(f)}}
 {const sg=cutting?-1:1,pts=[0,4,8,12].map(w=>+(p.kg+sg*p.wk*w).toFixed(1)),mx=Math.max(...pts),mn=Math.min(...pts);
  $('proj').innerHTML=pts.map((v,i)=>`<div><b>${v} kg</b><i style="height:${35+(v-mn)/Math.max(.1,mx-mn)*60}%"></i><span>${i?(L?'हफ़्ता ':'Week ')+i*4:(L?'आज':'Today')}</span></div>`).join('');
  $('projn').textContent=(()=>{const x=(p.wk*12).toFixed(1),ng=!(+S.train);
   if(S.goal=='recomp')return ng?[`About ${x} kg down in 12 weeks. Muscle only grows if you lift, so start 3 days a week. Not ready to lift? Pick "Pet kam karna hai" instead.`,`12 हफ़्ते में लगभग ${x} kg कम। मसल तभी बढ़ेगी जब आप वज़न उठाएँगे, तो हफ़्ते में 3 दिन जिम शुरू करें। अभी जिम नहीं? तो "पेट कम करना है" चुनें।`][L]
    :[`About ${x} kg down in 12 weeks. The scale moves slowly on purpose: fat comes off while muscle builds. Your waist shrinks and your lifts go up, so track those, not just weight.`,`12 हफ़्ते में लगभग ${x} kg कम। वज़न जानबूझकर धीरे घटता है: फैट घटता है और मसल बनती है। कमर पतली होगी और वज़न उठाने की ताकत बढ़ेगी, तो सिर्फ़ वज़न नहीं, ये भी देखें।`][L];
   if(S.goal=='cut')return ng?[`About ${x} kg down in 12 weeks if you stick to it. Add 2-3 days of strength training so you lose fat, not muscle.`,`लगे रहे तो 12 हफ़्ते में लगभग ${x} kg कम। हफ़्ते में 2-3 दिन वज़न वाली ट्रेनिंग जोड़ें ताकि फैट घटे, मसल नहीं।`][L]
    :[`About ${x} kg down in 12 weeks if you stick to it, mostly fat because your protein is high.`,`लगे रहे तो 12 हफ़्ते में लगभग ${x} kg कम, ज़्यादातर फैट क्योंकि प्रोटीन ज़्यादा है।`][L];
   if(ng)return[`About ${x} kg gained in 12 weeks. Muscle only grows if you lift 3+ days a week; without the gym most of this is fat.`,`12 हफ़्ते में लगभग ${x} kg बढ़ेगा। मसल तभी बढ़ेगी जब हफ़्ते में 3+ दिन वज़न उठाएँ; जिम के बिना यह ज़्यादातर फैट होगा।`][L];
   return S.goal=='bulk'?[`About ${x} kg gained in 12 weeks. Train hard 3+ days a week and a good part of it will be muscle.`,`12 हफ़्ते में लगभग ${x} kg बढ़ेगा। हफ़्ते में 3+ दिन मेहनत से ट्रेन करें तो इसका अच्छा हिस्सा मसल होगा।`][L]
    :[`About ${x} kg gained in 12 weeks, mostly muscle if you train hard.`,`12 हफ़्ते में लगभग ${x} kg बढ़ेगा, मेहनत से ट्रेन करें तो ज़्यादातर मसल।`][L]})();}
 drawStory(p,cutting);
 $('burn').textContent=[`You burn about ${r(p.m)} a day (${r(p.bmr)} even lying in bed all day, the rest from moving and gym).`,`आप रोज़ लगभग ${r(p.m)} कैलोरी जलाते हैं (${r(p.bmr)} दिन भर लेटे रहने पर भी, बाकी चलने-फिरने और जिम में)।`][L]+(+S.adj?[` Includes ${S.adj>0?'+':''}${S.adj} from your check-ins.`,` इसमें चेक-इन से ${S.adj>0?'+':''}${S.adj} शामिल है।`][L]:'');
 $('arc').style.transition=matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)';$('arc').style.strokeDashoffset=314.16;requestAnimationFrame(()=>requestAnimationFrame(()=>{$('arc').style.strokeDashoffset=314.16*(1-Math.min(1,p.kcal/Math.max(p.kcal,p.m)))}));
 {const el=$('pro'),to=p.pro;if(matchMedia('(prefers-reduced-motion: reduce)').matches)el.textContent=to+' g';else{const t0=performance.now(),f=tt=>{const k=Math.min(1,(tt-t0)/900),e=1-(1-k)**3;el.textContent=Math.round(to*e)+' g';if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}}$('proR').textContent=(L?'रेंज ':'Range ')+p.proLo+'-'+p.proHi+' g';$('wk').textContent=(cutting?'−':'+')+p.wk.toFixed(2)+' kg';
 const fat=Math.round(Math.max(p.kcal*.2/9,Math.min(p.kg*.9,p.kcal*.3/9))),carb=Math.max(0,Math.round((p.kcal-p.pro*4-fat*9)/4));
 const M=[[0,p.pro,p.pro*4,'var(--y)'],[1,fat,fat*9,'var(--o)'],[2,carb,carb*4,'var(--bl)']];
 $('mbar').innerHTML=M.map(m=>`<i style="width:${m[2]/p.kcal*100}%;background:${m[3]}"></i>`).join('');
 $('leg').innerHTML=M.map(m=>`<div><span><i class="d" style="background:${m[3]}"></i>${T.macro[L][m[0]]}</span><b>${m[1]} g</b></div>`).join('');
 renderMeals(p);if(!$('cw').value||document.activeElement!==$('cw'))$('cw').value=LOG.length?LOG[LOG.length-1].w:p.kg;verdict(p)}
function renderMeals(p){const SM=swapped(p);let P=0,K=0;
 $('meals').innerHTML=Object.entries(SM).map(([m,l])=>`<div class="meal${m=='Treat'?' treat':''}"><h3>${T.meals[L][m]}</h3><div class="list">${l.map(([k,q,ok,oq])=>{const f=F[k];P+=f[2]*q;K+=f[3]*q;const can=alts(ok,oq).length>1;const sw=k!=ok;return`<${can?'button type="button"':'div'} class="it${can?' tap':''}" ${can?`data-m="${m}" data-ok="${ok}" data-oq="${oq}"`:''}>${ficon(k)}<span class="t">${label(k,q)}${sw?' <span class="sw1">↺</span>':''}<small>${k=='soya'?unit(k,q)+' dry, Nutrela':unit(k,q)} · ${r(f[3]*q)} kcal</small></span><span class="p">${Math.round(f[2]*q)} g</span>${can?'<span class="chev" aria-hidden="true">›</span>':''}</${can?'button':'div'}>`}).join('')}</div></div>`).join('');
 $('tot').innerHTML=`<span>${Math.round(P)} g protein</span><span>${r(K)} kcal</span>`;window._pk=[P,K,SM];
 const d=K-p.kcal,n=$('note');n.className='note';
 if(d>120){n.classList.add('w');n.textContent=[`This day is ${r(d)} kcal over. Drop the peanut butter or a roti, or swap paneer for soya.`,`यह दिन ${r(d)} कैलोरी ज़्यादा है। पीनट बटर या एक रोटी हटाएँ, या पनीर की जगह सोया लें।`][L]}
 else if(P<p.pro-5){n.classList.add('w');n.textContent=[`${Math.round(p.pro-P)} g short of protein. Add whey or more soya.`,`प्रोटीन ${Math.round(p.pro-P)} g कम है। व्हे या और सोया जोड़ें।`][L]}
 else n.textContent=p.akela?['Matches your target. Same 10-minute day daily; bored of a food? Tap it to swap.','आपके टारगेट से मेल खाता है। रोज़ यही 10 मिनट वाला दिन; किसी खाने से बोर? टैप करके बदलें।'][L]:['Matches your target. Repeat it daily and change only the sabzi.','आपके टारगेट से मेल खाता है। रोज़ यही खाएँ, बस सब्ज़ी बदलते रहें।'][L]
 if(p.gskip&&!n.classList.contains('w'))n.textContent+=' '+[`${fname(S.gb)} did not fit after your protein today. Have it on a cardio day, when you eat about 200 more.`,`प्रोटीन के बाद आज ${fname(S.gb)} की जगह नहीं बची। कार्डियो वाले दिन खाएँ, जब लगभग 200 कैलोरी ज़्यादा खाते हैं।`][L]}
document.addEventListener('click',e=>{
 const sw=e.target.closest('[data-sw]');if(sw&&SH){const [m,ok]=SH;S.sw=S.sw||{};if(sw.dataset.sw==ok)delete S.sw[m+'|'+ok];else S.sw[m+'|'+ok]=[sw.dataset.sw,+sw.dataset.q];save();closeSheet();renderMeals(window._p);return}
 const it=e.target.closest('.it.tap');if(it){openSheet(it.dataset.m,it.dataset.ok,+it.dataset.oq);return}
 const ck=e.target.closest('[data-ck]');if(ck){try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}S.cook=ck.dataset.ck;S.sw={};sync();return}
 const g=e.target.closest('[data-g]');if(g){try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}const v=g.dataset.v;if(g.dataset.g=='b')S.gb=S.gb==v?'':v;else{let a=(Array.isArray(S.gc)?S.gc:[]).filter(x=>x!=v);if(a.length==(S.gc||[]).length){a.push(v);if(a.length>2)a.shift()}S.gc=a}S.sw={};sync();return}
 const b=e.target.closest('.opt');if(b&&b.dataset.k){try{navigator.vibrate&&navigator.vibrate(8)}catch(x){}S[b.dataset.k]=b.dataset.v;if(b.dataset.k=='goal'){S.adj=0;S.adjAt=0}if(b.dataset.k=='diet')S.sw={};sync();if(b.dataset.k!='diet')setTimeout(()=>go(1),220);return}
 const s=e.target.closest('[data-d]');if(s){const id=s.dataset.f,el=$(id),st=id=='kg'?.5:id=='cw'?.1:1;const base=id=='cw'?(+el.value||+S.kg):(+S[id]||(el.dataset.start?+el.dataset.start-st*s.dataset.d:0)||+el.min);const v=+Math.min(+el.max,Math.max(+el.min,base+st*s.dataset.d)).toFixed(1);el.value=v;if(id!='cw'){S[id]=v;sync()}return}
 if(e.target.id=='apply'){S.adj=(+S.adj||0)+(+e.target.dataset.dl);S.adjAt=LOG.length;save();result();return}
 if(e.target.id=='sheet')closeSheet()});
document.addEventListener('input',e=>{const id=e.target.id;if(['age','cm','kg'].includes(id)){const v=parseFloat(e.target.value);if(v>=+e.target.min&&v<=+e.target.max){S[id]=v;sync()}}if(id=='pace'){S.pace=+e.target.value;sync()}});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('sheet').hidden)closeSheet()});
$('steps').addEventListener('click',e=>{if(e.target.id=='whey'){S.whey=S.whey=='y'?'n':'y';S.sw={};sync()}});
$('shx').addEventListener('click',closeSheet);
Object.assign(T,{tip_h:['AAJ KA GYAAN','आज का ज्ञान'],
more_h:['Also for you','आपके लिए और'],wt_h:['Today\'s weight','आज का वज़न'],wt_s:['Morning, after toilet, before food','सुबह, टॉयलेट के बाद, खाने से पहले'],wt_last:['Last','पिछला'],wt_b:['Save','सेव'],
tr_avg:['7-day average','7 दिन का औसत'],tr_vs:['vs last week','पिछले हफ़्ते से'],tr_one:['Daily weight jumps up and down with water. Only this average matters.','रोज़ का वज़न पानी से ऊपर-नीचे होता है। बस यह औसत मायने रखता है।'],tr_need:['Log a few mornings to see your real trend.','असली ट्रेंड देखने के लिए कुछ सुबह वज़न डालें।'],
hello:[['Welcome back 💪','Wapas aa gaya, badhiya 💪','Aaj ka din bhi apna 💪'],['वापस आ गए, बढ़िया 💪','आज का दिन भी अपना 💪','फिर से स्वागत है 💪']],
tips:[[
'Protein first. Put the dal, paneer, chicken or eggs on the plate before the roti and rice.',
'One day\'s weight means nothing. Salt, water and a late dinner can add 0.5 to 1 kg overnight. Watch the 7-day average.',
'1 tsp oil is about 40 kcal. Pour tadka oil with a spoon, not straight from the bottle.',
'Don\'t ban sweets, fit them in. I had 4 KitKats on 14 Dec and still hit 164 g protein. Track it.',
'Dal is good, but it isn\'t a protein hero: about 7 g in a bowl. Add curd, paneer, soya or eggs.',
'Count your rotis like you count reps. One plain roti is roughly 100 to 120 kcal, more with ghee.',
'Lift heavy on a cut. Training is the signal that tells your body to keep its muscle.',
'Need more burn? Add 2,000 steps a day before you add any cardio.',
'Sleep 7+ hours. Short sleep makes you hungrier the next day.',
'Weekends kill most cuts. Plan your treat meal, don\'t freestyle two full days.',
'Weight stuck? Check 2 weeks of averages before you cut calories. One slow week is often water.',
'Whey is just milk protein in a box. Useful, not required. The plan works without it.',
'Take a photo every 2 weeks: same light, same time, same pose. The mirror lies, photos don\'t.',
'Eat the same breakfast most days. Fewer decisions means fewer mistakes.'],[
'प्रोटीन पहले। रोटी-चावल से पहले दाल, पनीर, चिकन या अंडे प्लेट में रखें।',
'एक दिन का वज़न कुछ नहीं बताता। नमक, पानी और देर का डिनर रातों-रात 0.5 से 1 kg बढ़ा सकते हैं। 7 दिन का औसत देखें।',
'1 छोटा चम्मच तेल ≈ 40 कैलोरी। तड़के का तेल चम्मच से डालें, बोतल से नहीं।',
'मीठा बंद मत करो, फिट करो। मैंने 14 दिसंबर को 4 KitKat खाए और फिर भी 164 g प्रोटीन पूरा किया। ट्रैक करो।',
'दाल अच्छी है, पर प्रोटीन हीरो नहीं: एक कटोरी में लगभग 7 g। साथ में दही, पनीर, सोया या अंडे डालें।',
'रोटी ऐसे गिनो जैसे रेप्स गिनते हो। एक सादी रोटी लगभग 100-120 कैलोरी, घी के साथ ज़्यादा।',
'कट में भी भारी वज़न उठाओ। ट्रेनिंग ही बॉडी को मसल बचाने का सिग्नल देती है।',
'और कैलोरी जलानी है? कार्डियो से पहले रोज़ 2,000 कदम ज़्यादा चलो।',
'7+ घंटे सोओ। कम नींद से अगले दिन भूख ज़्यादा लगती है।',
'ज़्यादातर कट वीकेंड पर टूटते हैं। ट्रीट मील प्लान करो, पूरे दो दिन फ्रीस्टाइल नहीं।',
'वज़न अटका है? कैलोरी कम करने से पहले 2 हफ़्ते का औसत देखो। एक धीमा हफ़्ता अक्सर पानी होता है।',
'व्हे बस डिब्बे में दूध का प्रोटीन है। काम का है, ज़रूरी नहीं। प्लान इसके बिना भी चलता है।',
'हर 2 हफ़्ते फोटो लो: वही रोशनी, वही समय, वही पोज़। शीशा झूठ बोलता है, फोटो नहीं।',
'ज़्यादातर दिन एक जैसा नाश्ता करो। कम फैसले, कम गलतियाँ।']]});
Object.assign(T,{in_top:['⬇ App','⬇ ऐप'],in_h:['Get it as an app','इसे ऐप की तरह रखें'],in_s:['One tap from your home screen. Free, no store.','होम स्क्रीन से एक टैप। फ्री, कोई स्टोर नहीं।'],in_b:['Install','इंस्टॉल'],
in_t:['Add Khuraak to your home screen','Khuraak को होम स्क्रीन पर जोड़ें'],in_x:['Close','बंद करें'],in_ok:['Installed. Open it from your home screen 💪','इंस्टॉल हो गया। होम स्क्रीन से खोलें 💪'],
in_igi:[['Instagram can\'t save apps. Open it in Safari, it takes 2 taps:','Tap <b>•••</b> at the top right (the arrow points to it).','Tap <b>Open in external browser</b>. Your plan comes with you and the next steps open by themselves.'],['इंस्टाग्राम ऐप सेव नहीं कर सकता। इसे Safari में खोलें, 2 टैप लगेंगे:','ऊपर दाईं ओर <b>•••</b> दबाएँ (तीर वहीं है)।','<b>Open in external browser</b> दबाएँ। आपका प्लान साथ आएगा और अगले स्टेप अपने-आप खुलेंगे।']],
in_iga:[['Open it in Chrome to install, 2 taps:','Tap <b>⋮</b> at the top right (the arrow points to it).','Tap <b>Open in Chrome</b>. Your plan comes with you.'],['इंस्टॉल के लिए Chrome में खोलें, 2 टैप:','ऊपर दाईं ओर <b>⋮</b> दबाएँ (तीर वहीं है)।','<b>Open in Chrome</b> दबाएँ। आपका प्लान साथ आएगा।']],
in_ios:[['3 taps, 10 seconds:','Tap <b>Share</b> <svg class="ish-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> at the bottom of the screen (the arrow points to it).','Scroll down a little and tap <b>Add to Home Screen</b>.','Tap <b>Add</b>. The app is on your home screen.'],['3 टैप, 10 सेकंड:','नीचे <b>Share</b> <svg class="ish-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> दबाएँ (तीर वहीं है)।','थोड़ा नीचे स्क्रॉल करें, <b>Add to Home Screen</b> दबाएँ।','<b>Add</b> दबाएँ। ऐप होम स्क्रीन पर है।']],
in_ios26:[['4 taps, 10 seconds:','Tap <b>•••</b> at the bottom right, next to the address bar (the arrow points to it).','Tap <b>Share</b> <svg class="ish-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>.','Scroll down a little and tap <b>Add to Home Screen</b>.','Keep <b>Open as Web App</b> on and tap <b>Add</b>.'],['4 टैप, 10 सेकंड:','नीचे दाईं ओर, एड्रेस बार के पास <b>•••</b> दबाएँ (तीर वहीं है)।','<b>Share</b> <svg class="ish-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> दबाएँ।','थोड़ा नीचे स्क्रॉल करें, <b>Add to Home Screen</b> दबाएँ।','<b>Open as Web App</b> चालू रखें और <b>Add</b> दबाएँ।']],
in_iost:[['3 taps, 10 seconds:','Tap <b>Share</b> <svg class="ish-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> at the top right (the arrow points to it).','Tap <b>Add to Home Screen</b>.','Tap <b>Add</b>. The app is on your home screen.'],['3 टैप, 10 सेकंड:','ऊपर दाईं ओर <b>Share</b> <svg class="ish-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg> दबाएँ (तीर वहीं है)।','<b>Add to Home Screen</b> दबाएँ।','<b>Add</b> दबाएँ। ऐप होम स्क्रीन पर है।']],
in_and:[['Takes 10 seconds:','Tap the browser menu <b>⋮</b> at the top right (the arrow points to it).','Tap <b>Install app</b> or <b>Add to Home screen</b>.','Tap <b>Install</b>. Done.'],['10 सेकंड लगेंगे:','ऊपर दाईं ओर ब्राउज़र मेन्यू <b>⋮</b> दबाएँ (तीर वहीं है)।','<b>Install app</b> या <b>Add to Home screen</b> दबाएँ।','<b>Install</b> दबाएँ। हो गया।']],
in_go:['Install the app','ऐप इंस्टॉल करें'],in_one:['One tap and it\'s on your home screen. Free, no store, no sign-up.','एक टैप और यह होम स्क्रीन पर। फ्री, कोई स्टोर नहीं, कोई साइन-अप नहीं।'],in_wait:['Getting it ready…','तैयार हो रहा है…'],in_open:['Opening Chrome…','Chrome खुल रहा है…'],
in_copy:['Copy link','लिंक कॉपी करें'],in_copied:['Link copied. Open Safari or Chrome and paste it in the address bar.','लिंक कॉपी हो गया। Safari या Chrome में पेस्ट करें।']});
// Install as app: Android gets the real install prompt; iPhone and Instagram get short steps
const INST={ev:null,ua:navigator.userAgent||'',
 app(){try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}},
 ig(){return /Instagram|FBAN|FBAV|FB_IAB/.test(this.ua)},ios(){return /iPhone|iPad|iPod/.test(this.ua)||(/Macintosh/.test(this.ua)&&navigator.maxTouchPoints>1)},
 pad(){return /iPad/.test(this.ua)||(/Macintosh/.test(this.ua)&&navigator.maxTouchPoints>1)},and(){return /Android/.test(this.ua)},
 site(){return /(^|\.)github\.io$|^localhost$/.test(location.hostname)},
 show(){return this.site()&&!this.app()},
 top(){const b=$('inst');b.hidden=!this.show();b.textContent=t('in_top')},
 // The user's saved answers ride along in the link, so nothing is lost when they hop from Instagram to Chrome/Safari
 // (each browser keeps its own storage). keep.js reads it back on the other side, only into an empty app.
 pack(){try{const d={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('bs-'))d[k]=localStorage.getItem(k)}
  if(!d['bs-calc2'])return'';const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  let v=enc(d);if(v.length>12000){const c={};['bs-v','bs-calc2','bs-done','bs-days','bs-log','bs-best','bs-frz'].forEach(k=>{if(d[k]!=null)c[k]=d[k]});v=enc(c)}return v.length>12000?'':v}catch(e){return''}},
 link(i=1){const v=this.pack();return'https://jayantgusain.github.io/'+(i?'?inst=1':'')+(v?'#jg='+v:'')},
 arrow(pos){let a=$('iarr');if(!a){a=document.createElement('div');a.id='iarr';a.setAttribute('aria-hidden','true');a.innerHTML='<svg viewBox="0 0 48 64"><path d="M24 60V8M8 24 24 6l16 18" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';document.body.appendChild(a)}
  a.className='iarr '+pos;a.hidden=!pos},
 close(){$('ish').hidden=true;$('ish').classList.remove('top');this.arrow('');clearTimeout(this._w);if(/jg=/.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}},
 sheet(steps,o={}){$('ishh').textContent=t('in_t');
  $('ishb').innerHTML=`<div class="ihero"><img src="icon6-180.png" alt=""><p class="hint" style="margin:0">${steps[0]}</p></div><ol class="isteps">${steps.slice(1).map(x=>`<li><span>${x}</span></li>`).join('')}</ol>`+(o.copy?`<button class="btn alt" id="icopy" type="button">${t('in_copy')}</button><p class="fine" id="icmsg"></p>`:'');
  $('ishx').textContent=t('in_x');$('ish').classList.toggle('top',!!o.top);$('ish').hidden=false;this.arrow(o.arrow||'')},
 // Android: one big button that calls the browser's own install prompt; waits a few seconds for it to become available
 one(){$('ishh').textContent=t('in_h');const ready=!!this.ev;
  $('ishb').innerHTML=`<div class="ihero"><img src="icon6-180.png" alt=""><p class="hint" style="margin:0">${t('in_one')}</p></div><button class="btn" id="ione" type="button"${ready?'':' disabled aria-disabled="true"'}>${t(ready?'in_go':'in_wait')}</button>`;
  $('ishx').textContent=t('in_x');$('ish').classList.remove('top');$('ish').hidden=false;this.arrow('');
  clearTimeout(this._w);if(!ready)this._w=setTimeout(()=>{if(!this.ev&&!$('ish').hidden&&$('ione'))this.sheet(T.in_and[L],{arrow:'tr'})},4000)},
 async prompt(){const e=this.ev;if(!e)return false;this.ev=null;this.close();try{e.prompt();const c=await e.userChoice;gc('install-'+(c&&c.outcome||'unknown'))}catch(x){}return true},
 guide(){if(this.ios()){const crios=/CriOS|FxiOS|EdgiOS/.test(this.ua),v=+((this.ua.match(/Version\/(\d+)/)||[])[1]||0);
   // Point the address at the data link, so an icon added from here opens with the plan already in it
   try{history.replaceState(null,'',this.link(0).replace('https://jayantgusain.github.io',''))}catch(e){}
   if(crios||this.pad())return this.sheet(T.in_iost[L],{arrow:'tr'});
   return v>=26?this.sheet(T.in_ios26[L],{arrow:'br',top:true}):this.sheet(T.in_ios[L],{arrow:'b',top:true})}
  if(this.ev)return this.one();if(this.and())return this.one();return this.sheet(T.in_and[L],{arrow:'tr'})},
 async go(){gc('install-tap');if(this.app())return;
  if(!this.ig()){if(this.ev)return this.prompt();return this.guide()}
  if(this.and()){// Instagram/Facebook on Android: jump straight to Chrome, which opens the install button by itself
   gc('install-tochrome');const l=this.link(),u=l.replace('https://','').replace('#jg=','&jg=');
   $('ishh').textContent=t('in_open');$('ishb').innerHTML='';$('ishx').textContent=t('in_x');$('ish').hidden=false;
   location.href=`intent://${u}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(l)};end`;
   clearTimeout(this._w);this._w=setTimeout(()=>{if(document.visibilityState=='visible')this.sheet(T.in_iga[L],{arrow:'tr',copy:true})},1600);return}
  // Instagram on iPhone: Apple lets no page leave Instagram by itself, so point at the ••• button
  try{history.replaceState(null,'',this.link().replace('https://jayantgusain.github.io',''))}catch(e){}
  this.sheet(T.in_igi[L],{arrow:'tr',copy:true})},
 auto(){// Arrived from Instagram with ?inst=1: open the next step straight away
  let q;try{q=new URLSearchParams(location.search)}catch(e){return}if(q.get('inst')!='1')return;
  try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}
  if(this.app()||this.ig()||!this.site())return;setTimeout(()=>{gc('install-arrived');this.guide()},600)}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST.ev=e;const b=$('ione');if(b&&!$('ish').hidden){b.disabled=false;b.removeAttribute('aria-disabled');b.textContent=t('in_go');clearTimeout(INST._w)}});
addEventListener('appinstalled',()=>{gc('install-done');$('inst').hidden=true;INST.close()});
$('inst').addEventListener('click',()=>INST.go());
document.addEventListener('click',e=>{if(e.target.closest('.instgo'))INST.go();if(e.target.id=='ione')INST.prompt();
 if(e.target.id=='icopy'){const u=INST.link();(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>$('icmsg').textContent=t('in_copied')).catch(()=>$('icmsg').textContent=u)}});
$('ishx').addEventListener('click',()=>INST.close());$('ish').addEventListener('click',e=>{if(e.target.id=='ish')INST.close()});
INST.auto();
const RET=done;let HELLO=Math.floor(Math.random()*3);
function wtrend(){const pts=[];for(let i=13;i>=0;i--){const x=DAYS[dkey(dayOff(i))];pts.push(x&&+x.kg>0?+x.kg:null)}
 const avg=a=>{const v=a.filter(x=>x!=null);return v.length?v.reduce((s,x)=>s+x,0)/v.length:null};const n7=pts.slice(7).filter(x=>x!=null).length;
 return{pts,a7:avg(pts.slice(7)),a0:avg(pts.slice(0,7)),n7,n:pts.filter(x=>x!=null).length}}
function trendHTML(){const w=wtrend();if(!w.n)return'';if(w.n<3||w.n7<1)return`<div class="trend"><small>${t('tr_need')}</small></div>`;
 const v=w.pts.filter(x=>x!=null),lo=Math.min(...v)-.3,hi=Math.max(...v)+.3,X=i=>4+i*(292/13),Y=k=>6+(hi-k)/(hi-lo)*58;
 const dots=w.pts.map((k,i)=>k==null?'':`<circle cx="${X(i).toFixed(1)}" cy="${Y(k).toFixed(1)}" r="3.5" fill="var(--y)"/>`).join('');
 const line=w.pts.map((k,i)=>k==null?null:`${X(i).toFixed(1)},${Y(k).toFixed(1)}`).filter(Boolean).join(' ');
 const ay=Y(w.a7).toFixed(1),d=w.a0!=null&&w.pts.slice(0,7).filter(x=>x!=null).length>=2?w.a7-w.a0:null;
 return`<div class="trend"><span class="n">${t('tr_avg')}: ${w.a7.toFixed(1)} kg</span>${d!=null?` <small>(${d>0?'+':d<0?'−':''}${Math.abs(d).toFixed(1)} kg ${t('tr_vs')})</small>`:''}<svg viewBox="0 0 300 70" aria-hidden="true"><line x1="0" x2="300" y1="${ay}" y2="${ay}" stroke="var(--sub)" stroke-dasharray="4 4" stroke-width="1"/><polyline points="${line}" fill="none" stroke="var(--y)" stroke-width="2" opacity=".55"/>${dots}</svg><small>${t('tr_one')}</small></div>`}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const em=['🔥','💪','✅','⭐','🎉'];for(let i=0;i<26;i++){const e=document.createElement('span');e.className='cf';e.textContent=em[i%em.length];const a=Math.random()*Math.PI*2,d=120+Math.random()*160;e.style.setProperty('--x',Math.cos(a)*d+'px');e.style.setProperty('--y2',(Math.sin(a)*d-80)+'px');e.style.setProperty('--r',(Math.random()*360-180)+'deg');e.style.animationDelay=(Math.random()*.12)+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),1600)}}
// Daily checklist + streak: all on the phone, no sign-up
let DAYS={};try{DAYS=JSON.parse(localStorage.getItem('bs-days')||'{}')}catch(e){}
const dkey=dt=>`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
const dayOff=n=>{const d=new Date();d.setDate(d.getDate()-n);return d};
let MEALS=[];const full=k=>{const e=DAYS[k];return !!e&&MEALS.length>0&&MEALS.every(m=>e.m.includes(m))};
let FRZ=[];try{FRZ=JSON.parse(localStorage.getItem('bs-frz')||'[]')}catch(e){}
// A frozen day (streak freeze, max 1 a week) keeps the streak alive but does not add to it
function streak(){let n=0;for(let i=full(dkey(dayOff(0)))?0:1;i<400;i++){const kk=dkey(dayOff(i));if(full(kk))n++;else if(i>0&&FRZ.includes(kk))continue;else break}return n}

function renderGoal(p){const el=$('goal');if(!el||!S.start)return;const cut=S.goal=='cut'||S.goal=='recomp',sg=cut?-1:1,st=+S.start.kg,tg=+(st+sg*p.wk*12).toFixed(1);
 let cur=null;for(let i=0;i<60&&cur==null;i++){const x=DAYS[dkey(dayOff(i))];if(x&&+x.kg>0)cur=+x.kg}if(cur==null&&LOG.length)cur=+LOG[LOG.length-1].w;
 const tot=Math.abs(tg-st),done=cur==null?0:sg*(cur-st),pc=tot>0?Math.max(0,Math.min(1,done/tot)):0;
 const msg=cur==null?t('g_none'):done<0?t('g_back').replace('#',Math.abs(done).toFixed(1)):t('g_done').replace('#',Math.max(0,done).toFixed(1)).replace('$',tot.toFixed(1)).replace('%',Math.round(pc*100));
 el.innerHTML=`<div class="goal"><div class="gh"><span>${t('g_h')}</span><small>${st.toFixed(1)} → ${tg.toFixed(1)} kg</small></div><div class="gb" role="progressbar" aria-label="Goal progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc*100)}"><i style="width:0"></i></div><p>${msg}</p></div>`;
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const i=el.querySelector('.gb i');if(i)i.style.width=Math.max(pc>0?4:0,pc*100)+'%'}))}
const BADGES=[[3,'🔥'],[7,'⭐'],[14,'💪'],[21,'🏆'],[30,'👑']];
Object.assign(T,{g_h:['12-week goal','12 हफ़्ते का गोल'],g_none:['Save your morning weight below to start filling this bar.','यह बार भरना शुरू करने के लिए नीचे सुबह का वज़न सेव करें।'],g_done:['# of $ kg done (%%). Keep going.','$ में से # kg हो गया (%%)। लगे रहो।'],g_back:['# kg the other way right now. Water swings are normal; watch the 7-day average.','अभी # kg उल्टी तरफ़। पानी से ऊपर-नीचे होना नॉर्मल है; 7 दिन का औसत देखें।'],bd_d:['days','दिन']});
// Highlights (like the iPhone Health app): three plain sentences about the last 7 days, at the top of Progress
Object.assign(T,{hl_h:['Highlights','हाइलाइट्स'],hl_none:['Log your food for 2 days and your highlights show up here.','2 दिन खाना लिखें, फिर आपकी हाइलाइट्स यहाँ दिखेंगी।'],
 hl_p:['You hit your protein on # of the $ days you logged this week.','इस हफ़्ते जिन $ दिन खाना लिखा, उनमें से # दिन प्रोटीन पूरा हुआ।'],
 hl_k0:['You averaged # kcal a day. Right on target.','रोज़ औसत # kcal। बिल्कुल टारगेट पर।'],hl_ku:['You averaged # kcal a day, $ under your target.','रोज़ औसत # kcal, टारगेट से $ कम।'],hl_ko:['You averaged # kcal a day, $ over your target.','रोज़ औसत # kcal, टारगेट से $ ज़्यादा।'],
 hl_w:['Your 7-day average weight is # kg, $ from last week.','आपका 7 दिन का औसत वज़न # kg, पिछले हफ़्ते से $।'],hl_w1:['Your 7-day average weight is # kg. Keep weighing in to see the change.','आपका 7 दिन का औसत वज़न # kg। बदलाव देखने के लिए वज़न लिखते रहें।'],hl_wn:['Weigh yourself in the morning 3 times this week to see your weight trend.','वज़न का ट्रेंड देखने के लिए इस हफ़्ते 3 बार सुबह वज़न करें।'],
 hl_dn:['down','कम'],hl_up:['up','ज़्यादा'],hl_same:['the same as','बराबर'],hl_more:['Body, lifts, photos and more','बॉडी, लिफ़्ट, फ़ोटो और बाकी'],hl_more2:['Streaks and weekly report','स्ट्रीक और हफ़्ते की रिपोर्ट'],hl_bk:['Backup','बैकअप']});
function highlightsHTML(p){if(typeof dayTot!='function')return'';let n=0,hit=0,sK=0;
 for(let i=0;i<7;i++){const e=DAYS[dkey(dayOff(i))];if(!e||!((e.f||[]).length||(e.m||[]).length))continue;if(i==0&&!full(dkey(dayOff(0))))continue;const d=dayTot(p,e);n++;sK+=d.K;if(d.P>=p.pro*.9)hit++}
 const li=[];const w=wtrend();
 if(n>=2){li.push(['🥚',t('hl_p').replace('#',hit).replace('$',n)]);const av=sK/n,df=av-p.kcal;li.push(['🔥',(Math.abs(df)<=100?t('hl_k0'):t(df<0?'hl_ku':'hl_ko')).replace('#',r(av)).replace('$',r(Math.abs(df)))])}
 else li.push(['🍽️',t('hl_none')]);
 if(w.n7>=3){if(w.a0!=null){const d=w.a7-w.a0;li.push(['⚖️',t('hl_w').replace('#',w.a7.toFixed(1)).replace('$',Math.abs(d)<.05?t('hl_same'):`${Math.abs(d).toFixed(1)} kg ${t(d<0?'hl_dn':'hl_up')}`)])}else li.push(['⚖️',t('hl_w1').replace('#',w.a7.toFixed(1))])}
 else li.push(['⚖️',t('hl_wn')]);
 return`<h2 class="hlh">${t('hl_h')}</h2><div class="hl">${li.map(([e,x])=>`<p><span aria-hidden="true">${e}</span><span>${x}</span></p>`).join('')}</div>`}
function renderToday(p){renderGoal(p);MEALS=Object.keys(p.M).filter(m=>m!='Treat');const k=dkey(new Date()),e=DAYS[k]||{m:[],w:false},left=MEALS.filter(m=>!e.m.includes(m)).length,n=streak();
 const best=Math.max(n,+(localStorage.getItem('bs-best')||0));try{localStorage.setItem('bs-best',best)}catch(x){}
 const wd=L?['र','सो','मं','बु','गु','शु','श']:['S','M','T','W','T','F','S'];
 const dots=[6,5,4,3,2,1,0].map(i=>{const d=dayOff(i),kk=dkey(d),x=DAYS[kk],c=full(kk)?'f':FRZ.includes(kk)?'z':x&&((x.m||[]).length||x.w||(x.f||[]).length)?'h':'';return`<div class="${i?'':'now'}"><i class="${c}">${c=='f'?'✓':c=='z'?'❄️':''}</i>${wd[d.getDay()]}</div>`}).join('');
 const tipI=Math.floor(new Date(dkey(new Date())).getTime()/864e5)%T.tips[0].length;
 const msg=left?'':(T.ms[L][n]||t('td_done'));
 // Week dots (streak card sits right above). Weight now lives in the "Your body" tiles.
 // Week dots + streak now sit inside the food card (renderFood reads these)
 window._wk={dots,n,best,msg};$('today').innerHTML='';
 // Bottom: the nice-to-haves, out of the way of daily logging
 const mo=$('more');if(mo)mo.innerHTML=`<h2 class="moreh">${t('more_h')}</h2><div class="tip"><span class="e">💡</span><span><b>${t('tip_h')}</b>${T.tips[L][tipI]}</span></div>${INST.show()?`<div class="icard"><img src="icon6-180.png" alt=""><span class="t"><b>${t('in_h')}</b>${t('in_s')}</span><button type="button" class="instgo">${t('in_b')}</button></div>`:''}<div class="mlinks">${typeof partyBtn=='function'?partyBtn():''}${typeof eatBtn=='function'?eatBtn():''}</div>`;
 $('trend').innerHTML=trendHTML();{const h=$('hl');if(h)h.innerHTML=highlightsHTML(p)}$('badges').innerHTML=`<div class="badges">${BADGES.map(([d,e])=>`<span class="${best>=d?'on':''}"><b>${e}</b>${d} ${t('bd_d')}</span>`).join('')}</div>`;
 {const w=wtrend();if(w.n7>=3&&document.activeElement!==$('cw'))$('cw').value=w.a7.toFixed(1)}
 const sk=$('streak');sk.hidden=true;sk.innerHTML=n?`<span class="f">🔥</span><span>${n}${t('st_n')}<small>${t('st_sub')} · ${t('st_best')} ${best}</small></span>`:`<span class="f">🔥</span><span>${t('st_0')}<small>${t('st_sub')}</small></span>`;try{renderGame(p,n,best)}catch(e){console.error(e)}try{renderFood(p)}catch(e){console.error(e)}try{renderDost()}catch(e){console.error(e)}try{renderHub()}catch(e){console.error(e)}try{renderKeep()}catch(e){console.error(e)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-td]');if(!b)return;const k=dkey(new Date()),x=DAYS[k]||(DAYS[k]={m:[],w:false}),m=b.dataset.td,was=full(k);
 if(m=='__w')x.w=!x.w;else x.m=x.m.includes(m)?x.m.filter(y=>y!=m):x.m.concat(m);try{localStorage.setItem('bs-days',JSON.stringify(DAYS))}catch(z){}
 try{navigator.vibrate&&navigator.vibrate(full(k)&&!was?[20,40,20]:8)}catch(z){}if(full(k)&&!was){confetti();gc('day-complete');const sn=streak();if([3,7,14,30].includes(sn))gc('streak-'+sn)}renderToday(window._p);});
function saveTW(){const el=$('tw');if(!el)return;const v=parseFloat(el.value);if(!(v>=35&&v<=200)){el.focus();return}const k=dkey(new Date()),x=DAYS[k]||(DAYS[k]={m:[],w:false});x.kg=+v.toFixed(1);x.w=true;try{localStorage.setItem('bs-days',JSON.stringify(DAYS))}catch(z){}try{navigator.vibrate&&navigator.vibrate(8)}catch(z){}el.blur();gc('weight-log');if(typeof bClose=='function')bClose();toast(L?'सेव ✓':'Saved ✓');renderToday(window._p)}
document.addEventListener('click',e=>{if(e.target.id=='twb')saveTW()});
document.addEventListener('keydown',e=>{if(e.target.id=='tw'&&e.key=='Enter')saveTW()});
$('streak').addEventListener('click',e=>{e.preventDefault();$('pmeals')?.scrollIntoView({behavior:'smooth',block:'start'})});
// DM button: copy a short plan summary first, so they only paste it in my DMs (no phone number anywhere)
$('dm').addEventListener('click',()=>{gc('dm-tap');try{const p=window._p||plan();const tx=`PLAN: ${S.sex=='f'?'F':'M'}, ${S.age} yrs, ${S.cm} cm, ${S.kg} kg · ${T.goal[0][S.goal]||''} · ${r(p.kcal)} kcal, ${p.pro} g protein · ${T.diet[0][S.diet]||''}`;navigator.clipboard&&navigator.clipboard.writeText(tx).catch(()=>{})}catch(e){}});
$('save').addEventListener('click',()=>{const w=parseFloat($('cw').value);if(!(w>=35&&w<=200))return;const dt=new Date(),d=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;const last=LOG[LOG.length-1];if(last&&last.d==d)last.w=w;else LOG.push({d,w});save();verdict(window._p)});
$('lang').addEventListener('click',()=>{L=L?0:1;S.lang=L?'hi':'en';save();build();show(cur,1);INST.top()});
$('next').addEventListener('click',()=>go(1));$('back').addEventListener('click',()=>go(-1));
$('edit').addEventListener('click',()=>show(order()[0],-1));
$('share').addEventListener('click',async()=>{gc('share-plan');const p=window._p,[P,K,SM]=window._pk;let tx=(L?`मेरा जयंत गुसाईं प्लान: ${r(p.kcal)} कैलोरी, ${p.pro} g प्रोटीन रोज़\n`:`My Jayant Gusain plan: ${r(p.kcal)} kcal, ${p.pro} g protein a day\n`);for(const [m,l] of Object.entries(SM))tx+=`\n${T.meals[L][m]}: `+l.map(([k,q])=>label(k,q)+(['soya','paneer','chicken','chickr','ricer','oats'].includes(k)?' '+unit(k,q):'')).join(', ');tx+=(L?`\n\nअपना फ्री बनाएँ: `:`\n\nMake yours free: `)+(/^https?:/.test(location.href)&&!/claude\.ai|claudeusercontent/.test(location.host)?location.origin+location.pathname:'https://jayantgusain.github.io/')+`\n@jayant.gusain`;
 try{if(navigator.share){await navigator.share({title:'My Khuraak plan',text:tx});return}}catch(e){if(e.name=='AbortError')return}
 try{await navigator.clipboard.writeText(tx);$('share').textContent=L?'कॉपी हो गया। WhatsApp में पेस्ट करें':'Copied. Paste it in WhatsApp'}catch(e){$('share').textContent=L?'शेयर करने के लिए स्क्रीनशॉट लें':'Screenshot this page to share'}});
function drawStory(p,cutting){const c=$('cv'),x=c.getContext('2d'),W=1080,ff='-apple-system,BlinkMacSystemFont,Inter,"Noto Sans Devanagari",system-ui,sans-serif';
 x.fillStyle='#000';x.fillRect(0,0,W,1920);const gl=x.createRadialGradient(540,1240,60,540,1240,1000);gl.addColorStop(0,'rgba(255,190,20,.22)');gl.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gl;x.fillRect(0,0,W,1920);
 x.textAlign='left';x.fillStyle='#fff';x.font=`900 104px ${ff}`;x.fillText(L?'मेरी डाइट':'My diet is',80,470);x.fillStyle='#ffd60a';x.fillText(L?'तैयार है 🔥':'sorted 🔥',80,600);
 x.fillStyle='#98989d';x.font=`600 40px ${ff}`;x.fillText(L?'30 सेकंड में, बिल्कुल फ्री':'Made in 30 seconds, free',80,690);
 x.textAlign='left';x.fillStyle='#ffd60a';x.font=`800 64px ${ff}`;x.fillText(L?'मेरा प्लान':'MY PLAN',80,900);
 x.fillStyle='#98989d';x.font=`600 36px ${ff}`;x.fillText(`${p.kg} kg · ${T.goal[L][S.goal]}`,80,960);
 const cx=290,cy=1240,R=190;x.lineWidth=46;x.lineCap='round';x.strokeStyle='#2c2c2e';x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();
 x.strokeStyle='#ffd60a';x.beginPath();x.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+2*Math.PI*Math.min(1,p.kcal/Math.max(p.kcal,p.m)));x.stroke();
 x.fillStyle='#fff';x.textAlign='center';x.font=`800 88px ${ff}`;x.fillText(r(p.kcal),cx,cy+20);x.font=`600 32px ${ff}`;x.fillStyle='#98989d';x.fillText(t('kday'),cx,cy+70);
 x.textAlign='left';const row=(k,v,y)=>{x.fillStyle='#98989d';x.font=`600 34px ${ff}`;x.fillText(k,580,y);x.fillStyle='#fff';x.font=`800 72px ${ff}`;x.fillText(v,580,y+76)};
 row(T.macro[L][0],p.pro+' g',1110);row(cutting?(L?'फैट लॉस':'Fat loss'):(L?'बढ़त':'Gain'),(cutting?'−':'+')+p.wk.toFixed(2)+' kg/wk',1290);
 x.fillStyle='#1c1c1e';x.beginPath();x.roundRect(80,1540,920,170,40);x.fill();x.fillStyle='#fff';x.font=`700 40px ${ff}`;x.fillText(L?'अपना फ्री बनाएँ':'Make yours free',130,1612);x.fillStyle='#ffd60a';x.font=`800 48px ${ff}`;x.fillText('@jayant.gusain',130,1672);
 x.fillStyle='#98989d';x.font=`600 30px ${ff}`;x.fillText(L?'Khuraak ऐप, फ्री: jayantgusain.github.io':'Khuraak app, free: jayantgusain.github.io',80,1790)}
// Card share: always preview first, then share the picture alone (an image-only share is what lets iOS offer Instagram → Stories with a thumbnail).
let SVF=null;
async function cardShare(c,name,ev){gc(ev);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));if(!b)return;const f=new File([b],name+'.jpg',{type:'image/jpeg'});SVF=f;
 const v=$('sv'),img=v.querySelector('img');if(img.dataset.u)URL.revokeObjectURL(img.dataset.u);img.dataset.u=img.src=URL.createObjectURL(b);
 let can=false;try{can=!!(navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){}
 $('svshare').hidden=!can;$('svshare').textContent=t('sv_share');$('svh').textContent=t(can?'sv_how':'sv');$('svdone').textContent=t('sv_done');v.hidden=false;if(can)$('svshare').focus()}
$('svshare').addEventListener('click',async()=>{if(!SVF)return;gc('card-share-tap');try{await navigator.share({files:[SVF]});gc('card-shared')}catch(e){if(e&&e.name!='AbortError'){$('svshare').hidden=true;$('svh').textContent=t('sv')}}});
$('story').addEventListener('click',()=>cardShare($('cv'),'jayant-gusain-my-plan','story-card'));
$('sv').addEventListener('click',e=>{if(e.target.id=='sv'||e.target.closest('.x'))$('sv').hidden=true});document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('sv').hidden)$('sv').hidden=true});
// Swipe left = next, swipe right = back (questions only)
{let sx=0,sy=0,ok=false;document.addEventListener('touchstart',e=>{const t0=e.touches[0];ok=cur>=0&&cur<Q.length&&!e.target.closest('input,textarea,select,.sheet');sx=t0.clientX;sy=t0.clientY},{passive:true});
 document.addEventListener('touchend',e=>{if(!ok)return;const t1=e.changedTouches[0],dx=t1.clientX-sx,dy=t1.clientY-sy;if(Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*.6)return;
  if(dx<0&&!$('cta').hidden&&ready()){try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}go(1)}else if(dx>0){try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}go(-1)}},{passive:true})}
// Anonymous visit + event counts (GoatCounter: no cookies, no personal data). Only on the real site.
const gc=p=>{try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:p,title:p,event:true})}catch(e){}};
// Real-phone error reports: only the file, line and error type (never anything the user typed), max 5 per visit, so bugs we can't reproduce in tests still show up on the dashboard.
const ERRQ=[];let ERRN=0;const errRep=p=>{if(++ERRN>5)return;p=p.replace(/\s+/g,' ').slice(0,90);if(window.goatcounter&&window.goatcounter.count)gc(p);else ERRQ.push(p)};
window.addEventListener('error',e=>{if(!e||!e.message||/^Script error/.test(e.message)||e.target&&e.target!==window)return;errRep('err/'+String(e.filename||'').split('/').pop().split('?')[0]+':'+(e.lineno||0)+' '+String(e.message).slice(0,60))});
window.addEventListener('unhandledrejection',e=>{const r=e&&e.reason;errRep('err/promise '+String(r&&(r.name||r.message)||r).slice(0,50))});
if(/(^|\.)github\.io$/.test(location.hostname)){const g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.dataset.goatcounter='https://jayantgusain.goatcounter.com/count';g.onload=()=>setTimeout(()=>{ERRQ.splice(0).forEach(gc);if(RET)gc('return-visit');if(INST.app())gc('opened-as-app')},300);document.head.appendChild(g)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="instagram.com/jayant.gusain"]');if(a)gc('follow-tap')});
// Backup / restore: the data lives only in this browser, so give people a way to carry it
const BK=['bs-calc2','bs-days','bs-log','bs-best','bs-done','bs-prod','bs-ch','bs-chs','bs-name'];
$('bksave').addEventListener('click',async()=>{gc('backup-save');const data={};for(const k of BK){const v=localStorage.getItem(k);if(v!=null)data[k]=v}
 const txt=JSON.stringify({app:'jayant-diet',v:1,at:new Date().toISOString(),data});const name=`diet-plan-backup-${dkey(new Date())}.json`;
 const f=new File([txt],name,{type:'application/json'});
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});$('bkmsg').textContent=t('bk_ok');return}}catch(e){if(e.name=='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);$('bkmsg').textContent=t('bk_ok')});
$('bkload').addEventListener('click',()=>$('bkfile').click());
$('bkfile').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;
 try{const j=JSON.parse(await f.text());if(j.app!='jayant-diet'||!j.data||typeof j.data!='object')throw 0;
  for(const k of BK){if(typeof j.data[k]=='string')localStorage.setItem(k,j.data[k])}
  gc('backup-restore');$('bkmsg').textContent=t('bk_done');setTimeout(()=>location.reload(),600)}catch(x){$('bkmsg').textContent=t('bk_bad')}e.target.value=''});
// Ask the browser not to auto-clear this data, and make the page work offline (only on the real site)
try{localStorage.setItem('bs-v','1')}catch(e){}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
if('serviceWorker' in navigator&&/(^|\.)github\.io$|^localhost$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
