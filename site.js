const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),header=$('header'),toggle=$('.hamb'),drop=$('.drop button')
function menu(open){header.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open);$('main').inert=$('footer').inert=open;drop.setAttribute('aria-expanded',false)}
toggle.onclick=()=>menu(!header.classList.contains('open'))
drop.onclick=()=>drop.setAttribute('aria-expanded',drop.getAttribute('aria-expanded')!=='true')
for(const a of all('nav a')){
 if(a.pathname===location.pathname&&!a.hash)a.setAttribute('aria-current','page')
 a.onclick=()=>menu(false)
}
if(location.pathname.includes('/servicios/'))drop.classList.add('current')
document.addEventListener('click',e=>{if(!e.target.closest('.drop'))drop.setAttribute('aria-expanded',false)})
header.addEventListener('focusout',e=>{if(!e.relatedTarget?.closest('.drop'))drop.setAttribute('aria-expanded',false)})
addEventListener('keydown',e=>{if(e.key==='Escape'){if(header.classList.contains('open')){menu(false);toggle.focus()}else if(drop.getAttribute('aria-expanded')==='true'){drop.setAttribute('aria-expanded',false);drop.focus()}}})
addEventListener('resize',()=>{if(innerWidth>920&&header.classList.contains('open'))menu(false)})
const scrollnav=()=>header.classList.toggle('solid',scrollY>45)
scrollnav();addEventListener('scroll',scrollnav,{passive:true})
$('.top').onclick=()=>scrollTo(0,0)
if(!reduced.matches&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(items=>items.forEach(i=>{if(i.isIntersecting){i.target.classList.remove('await');io.unobserve(i.target)}}),{rootMargin:'0px 0px 40px'})
 for(const el of all('[data-fx]'))if(el.getBoundingClientRect().top>innerHeight){el.classList.add('await');io.observe(el)}
}
if($('.hero')){
 const hero=$('.hero'),slides=all('.slide')
 let index=0
 function show(step){
 index=(index+step+3)%3
 slides.forEach((s,i)=>{s.inert=i!==index;s.classList.toggle('active',i===index)})
 $('.num').textContent='0'+(index+1)
 $('.line').style.setProperty('--progress',(index+1)*100/3+'%')
 }
 $('.next').onclick=()=>show(1);$('.prev').onclick=()=>show(-1)
 let touch
 hero.ontouchstart=e=>touch=e.touches[0]
 hero.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-touch.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(t.clientY-touch.clientY)*1.5)show(dx<0?1:-1)}
 hero.onpointermove=e=>{if(!reduced.matches&&e.pointerType==='mouse'){
 hero.style.setProperty('--px',(.5-e.clientX/innerWidth)*1.5+'%');hero.style.setProperty('--py',(.5-e.clientY/innerHeight)*1.4+'%')}}
 const dialog=$('dialog')
 let engine
 $('.view').onclick=async()=>{
 dialog.showModal()
 try{engine??=(await import('./truck.js')).init($('#stage'));if(dialog.open)engine.start()}
 catch(err){console.error(err);$('#stage').innerHTML='<img src="a/mixer.webp" style="max-height:100%;height:100%" alt="Mixer Redmix"><p>La vista 3D necesita WebGL. Probá en otro navegador.</p>';$('.tools').hidden=true;$('.tools').style.display='none'}
 }
 $('.close').onclick=()=>dialog.close()
 dialog.onclose=()=>engine?.stop()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
}
const volume=$('#volume')
if(volume){
 function calculate(){
 const f=new FormData(volume),v=Number(f.get('l'))*Number(f.get('w'))*Number(f.get('t'))/100
 const ok=all('.dims input').every(x=>x.validity.valid)&&v>=.001
 $('output').value=ok?v.toLocaleString('es-AR',{minimumFractionDigits:2,maximumFractionDigits:3})+' m³':'—'
 return ok?+v.toFixed(3):0
 }
 volume.oninput=calculate;calculate()
 volume.onsubmit=e=>{e.preventDefault();const v=calculate();if(v)location.href=new URL('contacto/?vol='+v,document.baseURI);else $('output').value='Menos de 0,001 m³'}
}
const form=$('#quote')
if(form){
 const q=new URLSearchParams(location.search),f=form.elements
 if(['0','1','2','3'].includes(q.get('servicio')))f.servicio.selectedIndex=Number(q.get('servicio'))
 if(q.has('tipo')&&[...f.tipo.options].some(o=>o.value===q.get('tipo')))f.tipo.value=q.get('tipo')
 if(+q.get('vol')>0&&Number.isFinite(+q.get('vol')))f.vol.value=+q.get('vol')
 function message(){
 $('#tipo').hidden=f.servicio.selectedIndex!==0
 const msg=['Hola Redmix'+(f.nombre.value.trim()?', soy '+f.nombre.value.trim():'')+'. Quisiera un presupuesto.',f.servicio.value, f.zona.value.trim()&&'Obra en '+f.zona.value.trim(),f.vol.value&&'Volumen estimado: '+f.vol.value.replace('.',',')+' m³',!$('#tipo').hidden&&f.tipo.value,f.detalles.value.trim()].filter(Boolean).join('\n')
 $('#mail').href='mailto:info@redmix.com.ar?subject=Consulta%20de%20obra&body='+encodeURIComponent(msg)
 return encodeURIComponent(msg)
 }
 form.oninput=()=>{f.nombre.setCustomValidity('');f.zona.setCustomValidity('');message()};form.onchange=message;message()
 form.onsubmit=e=>{e.preventDefault();for(const field of [f.nombre,f.zona])if(!field.value.trim()){field.setCustomValidity('Completá este dato.');field.reportValidity();return}
 location.href='https://wa.me/5491138245680?text='+message()}
}
