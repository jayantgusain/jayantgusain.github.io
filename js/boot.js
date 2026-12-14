'use strict';
// Start the app (runs last)
INST.top();try{if(done&&order().some(i=>{const q=Q[i];return(q.o&&!q.o.some(o=>String(S[q.k])==o[0]))||(q.k=='body'&&!['age','cm','kg'].every(f=>+S[f]>0))}))done=false;build();show(done?Q.length:-1,1)}catch(err){console.error(err);
 const d=document.createElement('div');d.className='card';d.style.cssText='margin:20px;text-align:center';
 d.innerHTML='<b>Something went wrong.</b><p class="hint">Your streak and weights are safe. Tap below to restart the plan questions.</p><button class="btn" type="button">Start fresh</button>';
 d.querySelector('button').onclick=()=>{try{localStorage.removeItem('bs-calc2');localStorage.removeItem('bs-done')}catch(e){}location.reload()};document.body.prepend(d)}
