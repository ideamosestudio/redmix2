export async function start(){
 const root=document.querySelector('.drive'),get=s=>root.querySelector(s)
 const play=get('#play'),sky=get('.plantPhoto'),box=get('.typeStage'),rig=get('.vehicle'),lights=get('.beams'),canvas=get('.dust'),ctx=canvas.getContext('2d')
 const words=[...box.children],rims=[...root.querySelectorAll('.rim')]
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=reduced.matches,t=paused?3:0,w,h,raf=0,last=0,dx=0,dy=0,pan=0,tilt=0,scroll=0
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 const dust=Array.from({length:112},()=>[Math.random(),Math.random(),Math.random()])
 function size(){
 w=root.offsetWidth;h=root.offsetHeight;canvas.width=w;canvas.height=h
 ctx.font='200px Anton'
 const m=ctx.measureText('H')
 for(const [i,word] of words.entries()){
 const s=parseFloat(getComputedStyle(word).fontSize)/200
 const sy=box.clientHeight/(s*m.actualBoundingBoxAscent)
 const sx=box.clientWidth/word.offsetWidth*(i===2?.79:1)
 word.style.left=i===2?'10.5%':'0'
 word.style.transform='scale('+sx+','+sy+')'
 const baseline=word.offsetHeight/2+s*(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2
 word.style.top=sy*(s*m.actualBoundingBoxAscent-baseline)+'px'
 }
 request()
 }
 function request(){if(!raf)raf=requestAnimationFrame(frame)}
 function frame(now){
 raf=0
 const dt=Math.min(.08,(now-last)/1000);last=now
 if(document.hidden||root.getBoundingClientRect().bottom<=0)return
 if(!paused)t+=dt
 const k=1-Math.exp(-5*dt)
 pan+=(dx-pan)*k;tilt+=(dy-tilt)*k
 scroll+=(Math.max(0,scrollY/h)-scroll)*k
 const intro=1-ease(t/2.7),travel=intro*.53+.019*Math.sin(t*.87)-.5*ease((scroll-.42)/.58)
 const scale=1-.29*intro+.022*Math.cos(t*.87)+scroll*.04
 const offset=travel*rig.offsetWidth
 rig.style.transform='translate3d('+(offset+pan*w*.013)+'px,'+(-intro*h*.046+tilt*h*.013+Math.sin(t*3.4)*1.4)+'px,0) scale('+scale+')'
 for(const rim of rims)rim.setAttribute('transform','rotate('+(travel*573)+')')
 lights.style.opacity=.36+.2*Math.sin(2.1*t)+.23*intro
 sky.style.transform='translate3d('+((-pan*.011+.007*Math.sin(t*.49))*w)+'px,'+(-tilt*h*.012)+'px,0) scale('+(1+.039*intro+scroll*.14+.017*Math.cos(t*.49))+')'
 const beat=t/5.4,shift=ease(((beat%1)-.792)/.208)
 for(const [i,word] of words.entries()){
 const j=(i-Math.floor(beat)%3+3)%3
 const y=j-shift
 word.style.opacity=j===2?0:1-ease(Math.abs(y)*1.6)
 word.style.translate=(pan*w*.006+Math.sin(t*.98)*w*.005)+'px '+(box.offsetHeight*(y*.85+.36*(1-ease(t/1.2)))-scroll*h*.22)+'px'
 }
 ctx.clearRect(0,0,w,h)
 const base=rig.offsetTop+rig.offsetHeight*.85
 const x0=rig.offsetLeft+rig.offsetWidth*(w<=740||w<=h?1.25:.75)+offset
 for(const [a,b,c] of dust){
 const f=(a+t*(.095+c*.09))%1
 const x=x0+(b-.5+f)*rig.offsetWidth*.4,y=base+(c*.1-f*f*.22)*rig.offsetHeight
 const r=c<.28?(.04+f*.13)*rig.offsetHeight:1.6*c
 const gr=ctx.createRadialGradient(x,y,0,x,y,r)
 gr.addColorStop(0,'rgba(255,203,147,'+Math.sin(Math.PI*f)*(c<.28?.105:.64)+')')
 gr.addColorStop(1,'#ffc38b00');ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 if(!paused)request()
 }
 function sync(){
 root.classList.toggle('paused',paused);play.setAttribute('aria-label',paused?'Reanudar animación':'Pausar animación')
 play.innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M8 5L18 12L8 19Z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6V18M15 6V18"/></svg>'
 request()
 }
 play.onclick=()=>{paused=!paused;if(paused&&t<2.7)t=2.7;sync()}
 root.onpointermove=e=>{if(!paused&&e.pointerType==='mouse'){dx=2*e.clientX/w-1;dy=2*e.clientY/h-1}}
 root.onpointerleave=()=>{dx=dy=0}
 document.addEventListener('visibilitychange',request);addEventListener('scroll',()=>{if(!paused)request()},{passive:true})
 addEventListener('resize',size)
 await document.fonts.load('200px Anton','HORMIGÓN')
 size();play.hidden=false;sync();root.classList.add('running')
}
