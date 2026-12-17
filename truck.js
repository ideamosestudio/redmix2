import * as T from './a/three.module.min.js'

function foundation(texture){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,4,-4,.1,120)
 camera.position.set(0,0,22)
 const group=new T.Group();scene.add(group)
 const fill=new T.HemisphereLight(0xf5f6ff,0x847f78,2.3)
 scene.add(fill)
 for(const [x,y,z,color,power] of [[-4,7,1,0xffecd3,2.4],[1,2,-3,0xffd9c4,1.7],[3,1,4,0xd7e2ff,1]]){
 const key=new T.DirectionalLight(color,power);key.position.set(x,y,z);scene.add(key)
 }
 const concrete=new T.MeshStandardMaterial({map:texture,color:0xe0e3e8,bumpMap:texture,bumpScale:1.55,roughness:.8})
 const edge=concrete.clone();edge.color.set(0xb3b8bd)
 const slab=()=>{const m=new T.Mesh(new T.BoxGeometry(6,.76,4.8,48,9.28),[edge,edge,concrete,edge,edge,edge]);group.add(m);return m}
 const upper=slab(),lower=slab()
 const steel=new T.MeshStandardMaterial({color:0x6b6d6f,roughness:.4,metalness:.52})
 const cable=new T.CylinderGeometry(.054,.054,1,12)
 const bars=[]
 for(let j=0;j<2;j++){
 const n=j?15:12
 const rods=new T.InstancedMesh(cable,steel,n),piece=new T.Object3D()
 const rings=new T.InstancedMesh(new T.TorusGeometry(.053,.013,4,10),steel,n*31)
 for(let i=0;i<n;i++){
 const offset=(i-(n-1)/2)*.385
 piece.position.set(j?offset:0,0,j?0:offset)
 piece.scale.y=j?4.55:5.75
 piece.rotation.set(j?PI/2:0,0,j?0:PI/2)
 piece.updateMatrix();rods.setMatrixAt(i,piece.matrix)
 const rib=new T.Object3D()
 for(let k=0;k<31;k++){
 const d=(k-15)*(j?.144:.182)
 rib.position.set(j?offset:d,0,j?d:offset)
 rib.rotation.y=j?0:PI/2;rib.rotation.x=.22
 rib.updateMatrix();rings.setMatrixAt(i*31+k,rib.matrix)
 }}
 const row=new T.Group();row.add(rods,rings);bars.push(row);group.add(row)
 }
 const chips=new T.InstancedMesh(new T.DodecahedronGeometry(1),edge,430)
 const o=new T.Object3D(),seeds=[]
 for(let i=0;i<430;i++)seeds.push([Math.random()-.5,Math.random()-.5,Math.random()-.5,.024+Math.random()**3*.14])
 group.add(chips)
 return (renderer,p,aspect,mobile,t)=>{
 const spread=smooth(.01,.39,p)*(1-smooth(.58,.88,p)),dy=.379+1.67*spread
 upper.position.y=dy;lower.position.y=-dy;bars[0].position.y=-(.06+.32*spread);bars[1].position.y=.06+.32*spread
 group.rotation.set(.34+.22*p+.09*spread,-.27-p*1.78+Math.sin(t*.45)*.1,.055*Math.sin(p*PI),'XYZ')
 const size=mobile?5.1:Math.max(5.28,8.85/aspect)
 camera.top=size;camera.bottom=-size;camera.left=-size*aspect;camera.right=-camera.left;camera.updateProjectionMatrix()
 group.position.set(mobile?0:size*aspect*.407,mobile?.04:0,0)
 seeds.forEach(([x,y,z,r],i)=>{
 o.position.set(x*(5.6+3.55*spread),y*(.72+3.8*spread),z*(4.5+2*spread))
 o.scale.setScalar(r*spread*(.65+Math.abs(x)));o.rotation.set(x*7+t*.2,y*10+p*6,z*8+p*3);o.updateMatrix();chips.setMatrixAt(i,o.matrix)
 })
 chips.instanceMatrix.needsUpdate=true;renderer.render(scene,camera)
 }
}
const PI=Math.PI,clamp=v=>Math.min(1,Math.max(0,v))
const smooth=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
export async function init(){
 const section=document.querySelector('.sectionSlab'),deck=section.querySelector('.deck'),panel=section.querySelector('.cutaway'),el=section.querySelector('.structure')
 const cement=await new T.TextureLoader().loadAsync("a/concrete.webp")
 cement.colorSpace=T.SRGBColorSpace
 const detail=new T.WebGLRenderer({alpha:true,antialias:true}),slab=foundation(cement)
 el.append(detail.domElement)
 section.hidden=false
 let progress=0,t=0,raf=0,last=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function resize(){
 detail.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2450000/(el.clientWidth*el.clientHeight))))
 detail.setSize(el.clientWidth,el.clientHeight,false);request()
 }
 function frame(now){
 raf=0
 const rect=section.getBoundingClientRect()
 if(document.hidden||rect.top>innerHeight||rect.bottom<0)return
 const dt=Math.min(.09,(now-last)/1000);last=now
 const mobile=innerWidth<=740,playing=!document.querySelector('.drive').classList.contains('paused')
 if(playing)t+=dt
 let settling
 const target=clamp(-rect.top/(rect.height-deck.offsetHeight))
 progress+=(target-progress)*(reduced.matches?1:1-Math.exp(-dt*10))
 settling=Math.abs(progress-target)>.0002
 const idx=progress<.22?0:progress<.72?1:2
 if(panel.dataset.step!=idx){panel.dataset.step=idx;panel.querySelectorAll('.chapter').forEach((el,i)=>{el.inert=i!==idx;el.classList.toggle('show',i===idx)})}
 panel.style.setProperty('--amount',progress*100+'%')
 slab(detail,progress,el.clientWidth/el.clientHeight,mobile,t)
 if(playing||settling)request()
 }
 function request(){if(!raf)raf=requestAnimationFrame(frame)}
 addEventListener('scroll',request,{passive:true});addEventListener('resize',resize)
 document.addEventListener('visibilitychange',request)
 resize()
 if(['#calculadora','#servicios','#losa'].includes(location.hash))document.querySelector(location.hash).scrollIntoView({behavior:'instant'})
}
