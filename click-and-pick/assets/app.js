
window.dataLayer=window.dataLayer||[];
const BACKEND='https://amms-backend-amms6.vercel.app';
function track(ev,props){const p=Object.assign({event:ev,page:location.pathname,site:document.body.dataset.site,ts:Date.now()},props||{});
 window.dataLayer.push(p);
 try{fetch(BACKEND+'/api/events',{method:'POST',headers:{'content-type':'application/json'},keepalive:true,
  body:JSON.stringify({events:[{name:ev,page:location.pathname,site:document.body.dataset.site,utm:Object.fromEntries([...new URLSearchParams(location.search)].filter(([k])=>k.startsWith('utm_')))}]})}).catch(()=>{})}catch(e){}}
track('page_view');
document.querySelectorAll('[data-track]').forEach(el=>el.addEventListener('click',()=>track(el.dataset.track,{label:(el.textContent||'').trim().slice(0,60)})));
const burger=document.querySelector('.burger'),nav=document.querySelector('.nav nav');
if(burger)burger.addEventListener('click',()=>{nav.classList.toggle('open');burger.setAttribute('aria-expanded',nav.classList.contains('open'))});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const form=document.getElementById('lead-form');
if(form)form.addEventListener('submit',async e=>{e.preventDefault();
 const out=document.getElementById('lead-out'),btn=form.querySelector('button[type=submit]');
 const f=new FormData(form),payload=Object.fromEntries(f);
 payload.consent=!!f.get('consent');payload.page=location.href;payload.source=document.body.dataset.site;
 payload.utm=Object.fromEntries([...new URLSearchParams(location.search)].filter(([k])=>k.startsWith('utm_')));
 btn.disabled=true;out.textContent='Sending…';
 try{const r=await fetch(BACKEND+'/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
  const j=await r.json().catch(()=>({}));
  if(r.ok&&j.ok!==false){out.textContent='Received — your reference is '+(j.id||'confirmed')+'. We reply by email, usually within one business day.';form.reset();track('lead_submit',{service:payload.service});}
  else{out.textContent='Please check the highlighted fields and try again.';track('lead_error');}
 }catch(err){out.innerHTML='Network hiccup — please email us instead: <a href="mailto:genz-solutions@mailfence.com" style="text-decoration:underline">genz-solutions@mailfence.com</a>';}
 btn.disabled=false;});
