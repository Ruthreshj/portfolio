const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// giant name fills the content width
const big=$('#bigname'),bs=big.firstElementChild;
const fit=()=>{big.style.fontSize='100px';big.style.fontSize=100*big.clientWidth/bs.offsetWidth+'px'};
fit();document.fonts?.ready.then(fit);addEventListener('resize',fit);
// mobile menu
const nav=$('#nav'),mb=$('.menu-btn');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>menu(!nav.classList.contains('open'));
$$('#menu a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);mb.focus()}});
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
$$('.rv').forEach(e=>io.observe(e));
// statement words + process rail follow the scroll
const st=$('#statement');st.innerHTML=st.textContent.split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
const ws=$$('.w',st),steps=$('#steps'),fill=$('#fill'),cl=v=>Math.min(1,Math.max(0,v));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function onScroll(){const r=st.getBoundingClientRect(),p=calm?1:cl((innerHeight*.85-r.top)/(r.height+innerHeight*.3));
 ws.forEach((w,i)=>w.classList.toggle('on',i<p*ws.length));
 const s=steps.getBoundingClientRect();fill.style.transform=`scaleY(${cl((innerHeight*.6-s.top)/s.height)})`}
let t;addEventListener('scroll',()=>{if(!t)t=requestAnimationFrame(()=>{t=0;onScroll()})},{passive:true});addEventListener('resize',onScroll);onScroll();
// project filter
const filter=f=>{$$('.filters button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));$$('.prod').forEach(p=>p.hidden=f!=='all'&&p.dataset.k!==f)};
$$('.filters button').forEach(b=>b.onclick=()=>filter(b.dataset.f));
// a work card opens its row in the list
const openRow=h=>{const d=h.startsWith('#p-')&&$(h);if(d){filter('all');d.open=true;d.scrollIntoView({block:'center'})}};
$$('.card').forEach(a=>a.onclick=e=>{e.preventDefault();history.pushState(null,'',a.hash);openRow(a.hash);$(a.hash+' summary').focus({preventScroll:true})});
openRow(location.hash);
// contact form -> email draft
$('#form').onsubmit=e=>{e.preventDefault();let bad;
 const set=(i,msg)=>{$('#'+i.id+'e').textContent=msg;i.setAttribute('aria-invalid',!!msg);if(msg)bad??=i};
 const [n,m,g]=['#n','#m','#g'].map(s=>$(s));
 set(n,n.value.trim()?'':'Enter your name.');set(m,m.value.trim()&&m.validity.valid?'':'Enter an email address like name@example.com.');set(g,g.value.trim()?'':'Write a short message.');
 if(bad)return bad.focus();
 location.href=`mailto:ruthreshj017@gmail.com?subject=${encodeURIComponent('Hello from '+n.value.trim())}&body=${encodeURIComponent(g.value.trim()+'\n\n'+n.value.trim()+'\n'+m.value.trim())}`};
