'use strict';
// Dost challenge: 7 days on the plan with a friend. No accounts, no server: the link carries the sender's first name,
// each phone counts its own full days, and people share their score back. Every share carries @jayant.gusain.
const DT={
 d_h:['Dost challenge 🤝','दोस्त चैलेंज 🤝'],
 d_s:['7 days on the plan with a friend. Whoever ticks more full days wins. Loser buys the protein shake.','दोस्त के साथ 7 दिन प्लान पर। जो ज़्यादा पूरे दिन टिक करे, वो जीता। हारने वाला प्रोटीन शेक पिलाएगा।'],
 d_name:['Your first name (so your dost knows it’s you)','आपका नाम (ताकि दोस्त को पता चले)'],
 d_send:['Challenge a friend','दोस्त को चैलेंज करो'],
 d_copied:['Link copied. Paste it in your chat.','लिंक कॉपी हो गया। चैट में पेस्ट करें।'],
 d_vs:['You vs','आप बनाम'],d_day:['Day','दिन'],d_of:['of 7','/ 7'],d_you:['Your full days','आपके पूरे दिन'],
 d_score:['Send my score','अपना स्कोर भेजो'],d_more:['Challenge someone else','किसी और को चैलेंज करो'],
 d_win:['7 days done! Send your final score and see who buys the shake 🥤','7 दिन पूरे! फ़ाइनल स्कोर भेजो, देखो शेक कौन पिलाएगा 🥤'],
 d_ban:['challenged you: 7 days on Khuraak, Jayant’s diet plan. Make your plan in 30 seconds to accept.','ने आपको चैलेंज किया है: Khuraak (जयंत का डाइट प्लान) पर 7 दिन। 30 सेकंड में प्लान बनाओ और चैलेंज लो।'],
 d_friend:['your dost','आपका दोस्त'],d_sent:['Challenge sent','चैलेंज भेजा'],
 d_msg:['I challenge you: 7 days on this free desi diet plan. Whoever ticks more full days wins, loser buys the protein shake 💪','मेरा चैलेंज: इस फ्री देसी डाइट प्लान पर 7 दिन। जो ज़्यादा पूरे दिन टिक करे वो जीता, हारने वाला प्रोटीन शेक पिलाएगा 💪'],
 d_smsg:['Dost challenge, day','दोस्त चैलेंज, दिन'],d_sdays:['full days so far. Your turn','पूरे दिन अब तक। तुम्हारी बारी']};
const dt=k=>DT[k][L];
const cleanName=s=>String(s||'').normalize('NFC').replace(/[^\p{L}\p{M} .'-]/gu,'').replace(/\s+/g,' ').trim().slice(0,20);
const DS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// Incoming link: ?ch=Name
(function(){try{const u=new URL(location.href),n=cleanName(u.searchParams.get('ch'));if(!u.searchParams.has('ch'))return;
 u.searchParams.delete('ch');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash);if(!n)return;
 const cur=DS.get('bs-ch',null);if(!cur||cur.from!==n)DS.set('bs-ch',{from:n,start:dkey(new Date())});gc('ch-open')}catch(e){}})();
function chBanner(){const el=$('chban');if(!el)return;const c=DS.get('bs-ch',null);if(!c||done){el.hidden=true;return}
 el.hidden=false;el.innerHTML=`<span class="e">🤝</span><span><b>${esc(c.from)}</b> ${dt('d_ban')}</span>`}
const daysIn=start=>{const s=new Date(start+'T00:00:00'),now=new Date(dkey(new Date())+'T00:00:00');return Math.floor((now-s)/864e5)+1};
const fullIn=start=>{let n=0;const s=new Date(start+'T00:00:00');for(let i=0;i<7;i++){const d=new Date(s);d.setDate(s.getDate()+i);if(full(dkey(d)))n++}return n};
function dostShare(text,ev){const url=location.origin&&/^https?:/.test(location.href)&&!/claude/.test(location.host)?location.origin+'/':'https://jayantgusain.github.io/';gc(ev);
 const me=cleanName(DS.get('bs-name',''));const link=ev=='ch-send'&&me?url+'?ch='+encodeURIComponent(me):url;const full=`${text}\n${link}\n@jayant.gusain`;
 if(navigator.share){navigator.share({text:full}).catch(()=>{});return}
 try{navigator.clipboard.writeText(full).then(()=>toast(dt('d_copied')),()=>toast(link))}catch(e){toast(link)}}
function renderDost(){const el=$('dost');if(!el||!done)return;const c=DS.get('bs-ch',null),me=DS.get('bs-chs',null);if(!c&&!me&&!(window._dIn>=2&&Object.keys(DAYS).some(k=>full(k)))){el.innerHTML='';return}if(c&&!c.acc){c.acc=1;DS.set('bs-ch',c);gc('ch-accept')}
 // an active challenge, received or sent, within 9 days
 const act=c&&daysIn(c.start)<=9?{who:c.from,start:c.start}:me&&daysIn(me.start)<=9?{who:dt('d_friend'),start:me.start}:null;
 let body='';
 if(act){const d=Math.min(7,daysIn(act.start)),n=fullIn(act.start),fin=daysIn(act.start)>7||(d==7&&full(dkey(new Date())));
  body=`<p class="dvs">${dt('d_vs')} <b>${esc(act.who)}</b> · ${dt('d_day')} ${d} ${dt('d_of')}</p>
  <div class="ddots">${[0,1,2,3,4,5,6].map(i=>{const s=new Date(act.start+'T00:00:00');s.setDate(s.getDate()+i);const k=dkey(s);return`<i class="${full(k)?'f':i<d-1?'x':i==d-1?'now':''}">${full(k)?'✓':i+1}</i>`}).join('')}</div>
  <p class="hint">${dt('d_you')}: <b>${n}</b></p>${fin?`<p class="win">${dt('d_win')}</p>`:''}
  <div class="fbtns"><button type="button" class="btn" id="dscore">${dt('d_score')}</button><button type="button" class="btn alt" id="dnew">${dt('d_more')}</button></div>`}
 else body=`<p class="hint" style="margin-top:0">${dt('d_s')}</p><label class="ff">${dt('d_name')}<input id="dname" maxlength="20" autocomplete="given-name" value="${esc(DS.get('bs-name',''))}"></label><button type="button" class="btn" id="dsend" style="margin-top:10px">${dt('d_send')}</button>`;
 el.innerHTML=`<div class="fcard dcard"><h2>${dt('d_h')}</h2>${body}</div>`}
document.addEventListener('click',e=>{const t=e.target;
 if(t.id=='dsend'||t.id=='dnew'){const ni=$('dname');if(ni)DS.set('bs-name',cleanName(ni.value));if(!DS.get('bs-chs',null)||t.id=='dnew')DS.set('bs-chs',{start:dkey(new Date())});dostShare(dt('d_msg'),'ch-send');renderDost();return}
 if(t.id=='dscore'){const c=DS.get('bs-ch',null),m=DS.get('bs-chs',null),a=c&&daysIn(c.start)<=9?c:m;if(!a)return;dostShare(`${dt('d_smsg')} ${Math.min(7,daysIn(a.start))}/7: ${fullIn(a.start)} ${dt('d_sdays')} 😤`,'ch-score')}});
document.addEventListener('input',e=>{if(e.target.id=='dname')DS.set('bs-name',cleanName(e.target.value))});
chBanner();
