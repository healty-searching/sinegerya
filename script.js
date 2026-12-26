(()=>{const $=(s,c=document)=>[...c.querySelectorAll(s)];
const bg=document.querySelector('.burger'),hd=bg&&bg.closest('header');
if(bg){bg.onclick=()=>{const o=hd.classList.toggle('open');bg.setAttribute('aria-expanded',o)};$('nav a',hd).forEach(a=>a.onclick=()=>hd.classList.remove('open'))}
const lb=document.getElementById('lb');$('img.z').forEach(i=>i.onclick=()=>{lb.querySelector('img').src=i.src;lb.querySelector('img').alt=i.alt;lb.showModal()});lb.onclick=()=>lb.close();
$('[data-tabs]').forEach(t=>{const b=$('[role=tab]',t),p=$('[role=tabpanel]',t);b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,j)=>{y.setAttribute('aria-selected',i==j);p[j].hidden=i!=j})})});
$('[data-s]').forEach(a=>a.onclick=()=>{const s=a.closest('section').querySelector('.g-strip');s.scrollBy({left:a.dataset.s*s.clientWidth*.7,behavior:'smooth'})});
$('form[data-wa]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);window.open(f.dataset.wa+'?text='+encodeURIComponent(`Здравствуйте! Меня зовут ${d.get('n')}. Автомобиль: ${d.get('a')||'—'}. ${d.get('t')}`),'_blank')});
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{rootMargin:'0px 0px -5% 0px'});$('[data-r]').forEach(e=>{e.classList.add('r');o.observe(e)})}})();