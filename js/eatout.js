'use strict';
// Eating out: smart orders at dhabas/restaurants (numbers from the food database) + McDonald's India items
// as published on mcdonaldsindia.com (Dec 2026). Chains in India print calories on menus, so "Add your own" covers the rest.
Object.assign(FD,{
 mcchicken:['McChicken','मैकचिकन','1 burger · McDonald’s India','1 बर्गर · मैकडॉनल्ड्स इंडिया',15,431,'out','mcdonalds mcd burger chicken'],
 mcveggie:['McVeggie','मैकवेजी','1 burger · McDonald’s India','1 बर्गर · मैकडॉनल्ड्स इंडिया',9,426,'out','mcdonalds mcd burger veg'],
 maharaja:['Chicken Maharaja Mac','चिकन महाराजा मैक','1 burger · McDonald’s India','1 बर्गर · मैकडॉनल्ड्स इंडिया',32,545,'out','mcdonalds mcd burger chicken'],
 filet:['Filet-O-Fish','फ़िले-ओ-फ़िश','1 burger · McDonald’s India','1 बर्गर · मैकडॉनल्ड्स इंडिया',15,388,'out','mcdonalds mcd burger fish'],
 fries:['French fries, regular','फ्रेंच फ्राइज़, रेगुलर','regular · McDonald’s India','रेगुलर · मैकडॉनल्ड्स इंडिया',5,343,'out','mcdonalds mcd fries chips'],
 mcpuff:['Veg Pizza McPuff','वेज पिज़्ज़ा मैकपफ़','1 · McDonald’s India','1 · मैकडॉनल्ड्स इंडिया',4,226,'out','mcdonalds mcd puff']});
FCAT.push(['out',['Eating out','बाहर का खाना']]);
const OT={btn:['🍽️ Eating out today?','🍽️ आज बाहर खाना है?'],h:['Eating out','बाहर का खाना'],
 s:['Restaurant food is fine on a cut. Order protein first, then pick your carbs. Tap + to add what you ate.','कट में भी बाहर खा सकते हैं। पहले प्रोटीन ऑर्डर करो, फिर कार्ब चुनो। जो खाया उस पर + दबाओ।'],
 best:['Best orders at a dhaba / restaurant','ढाबा / रेस्टोरेंट में बेस्ट ऑर्डर'],easy:['Go easy (enjoy, just count it)','थोड़ा संभलकर (एन्जॉय करो, बस गिनो)'],
 note:['These numbers are home-style recipes. Restaurants usually use more oil and butter, so treat them as the minimum.','ये घर जैसी रेसिपी के नंबर हैं। रेस्टोरेंट में तेल-मक्खन ज़्यादा होता है, तो इन्हें कम से कम मानो।'],
 mcd:['McDonald’s India','मैकडॉनल्ड्स इंडिया'],mcdn:['From McDonald’s India’s website (Dec 2026). Menus change, so check the calories printed on the menu board.','मैकडॉनल्ड्स इंडिया की वेबसाइट से (दिसंबर 2026)। मेन्यू बदलता है, बोर्ड पर लिखी कैलोरी देखें।'],
 chain:['Other chains (Domino’s, KFC, Haldiram’s…)','बाकी चेन (डोमिनोज़, KFC, हल्दीराम…)'],
 chains:['Big chains in India must show calories on the menu or app. Use “Add your own” with that number and the protein if listed.','भारत में बड़ी चेन को मेन्यू या ऐप पर कैलोरी दिखानी होती है। वही नंबर “खुद जोड़ें” में डालो, प्रोटीन लिखा हो तो वो भी।'],
 rules:[['Starter: tandoori chicken, chicken or paneer tikka, fish tikka. Skip the cream-heavy malai versions.','स्टार्टर: तंदूरी चिकन, चिकन या पनीर टिक्का, फ़िश टिक्का। मलाई वाले क्रीमी वर्ज़न छोड़ो।'],
  ['Main: dal, a dry sabzi or a non-cream curry with 2 plain roti instead of naan or paratha.','मेन: दाल, सूखी सब्ज़ी या बिना क्रीम की करी, नान/पराठे की जगह 2 सादी रोटी।'],
  ['Ask for “kam tel, no butter on top”. It’s a normal request.','“कम तेल, ऊपर मक्खन नहीं” बोलो। ये आम बात है।'],
  ['Salad, raita or chaas on the side. Mithai only if you really want it.','साइड में सलाद, रायता या छाछ। मीठा सिर्फ़ अगर सच में मन हो।']]};
const ot=k=>OT[k][L];
function eatBtn(){return`<button type="button" class="ybtn" id="eopen">${ot('btn')}</button>`}
function openEat(){$('fsh').textContent=ot('h');$('fq').hidden=$('fcats').hidden=true;$('fl').hidden=true;$('fform').hidden=false;$('fx').textContent=ft('f_done');
 const best=['tikka','fish','toor','roti','dahi','palak','chaas'],easy=['bchicken','shahi','makhani','biryani','ptparatha','samosa','lassi'],mcd=['maharaja','mcchicken','filet','mcveggie','fries','mcpuff'];
 $('fform').innerHTML=`<p class="hint" style="margin:0">${ot('s')}</p><ul class="ytips">${OT.rules.map(x=>`<li>${x[L]}</li>`).join('')}</ul>
 <p class="fsec">${ot('best')}</p><div class="list">${best.map(fRow).join('')}</div>
 <p class="fsec">${ot('easy')}</p><div class="list">${easy.map(fRow).join('')}</div><p class="hint">${ot('note')}</p>
 <p class="fsec">${ot('mcd')}</p><div class="list">${mcd.map(fRow).join('')}</div><p class="hint">${ot('mcdn')}</p>
 <p class="fsec">${ot('chain')}</p><p class="hint">${ot('chains')}</p><div class="list"><button type="button" class="opt fo own" data-fown="1"><span class="t"><b>${ft('f_own')}</b></span><span class="fplus" aria-hidden="true">✎</span></button></div>`;
 $('fsheet').hidden=false;gc('eatout-open')}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#eopen'))openEat()});
