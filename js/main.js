(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const WHATSAPP='525537355002',CORREO='hola@encortostudio.com';

// Header sticky + menú móvil
const top=$('#top'),nav=$('#nav'),burger=$('#burger');
const onScroll=()=>top.classList.toggle('is-stuck',scrollY>30);
addEventListener('scroll',onScroll,{passive:true});onScroll();
const setMenu=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');document.body.style.overflow=o?'hidden':''};
burger.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

// Reveal al hacer scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach((el,i)=>{el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)});

// Contadores
const fmt=n=>n.toLocaleString('es-MX');
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;co.unobserve(e.target);
  const el=e.target,to=+el.dataset.count,plus=el.dataset.plus?'+':'',t0=performance.now(),d=1400;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const tick=t=>{const p=Math.min((t-t0)/d,1),v=Math.round(to*(1-Math.pow(1-p,4)));el.textContent=fmt(v)+(p<1?'':plus);if(p<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));

// Comparador antes/después
const cmp=$('#compare');
cmp.querySelector('input').addEventListener('input',e=>cmp.style.setProperty('--cut',e.target.value+'%'));

// Filtros de galería
$$('.filters button').forEach(b=>b.addEventListener('click',()=>{
  $$('.filters button').forEach(x=>x.classList.toggle('is-on',x===b));
  const f=b.dataset.f;$$('.tile').forEach(t=>t.classList.toggle('is-off',f!=='all'&&t.dataset.c!==f));
}));

// Lightbox
const lb=$('#lb');let last=null;
$$('[data-lb]').forEach(el=>el.addEventListener('click',()=>{
  last=el;$('#lbimg').src=el.dataset.lb;$('#lbimg').alt=el.dataset.cap||'';$('#lbcap').textContent=el.dataset.cap||'';lb.showModal();
}));
$('#lbx').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('close',()=>last&&last.focus());

// Mensaje de contacto
const mensaje=()=>{
  const sv=$$('.picks :checked').map(c=>c.value),nombre=$('#negocio').value.trim();
  let m='Hola, En Corto Studio.';
  if(nombre)m+=` Les escribo de ${nombre}.`;
  m+=sv.length?'\n\nMe interesa:\n'+sv.map(s=>'- '+s[0].toUpperCase()+s.slice(1)).join('\n'):' Quiero información sobre sus servicios de marketing.';
  $('#mensaje').textContent=m;
  $('#wa').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
  $('#mail').href=`mailto:${CORREO}?subject=${encodeURIComponent('Información de marketing')}&body=${encodeURIComponent(m)}`;
};
$('.picks').addEventListener('change',mensaje);$('#negocio').addEventListener('input',mensaje);mensaje();
})();
