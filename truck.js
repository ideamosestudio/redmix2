import * as T from './a/three.module.min.js'
import {fleet,batch} from './fleet.js?v=6'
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
function texture(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h
 paint(c.getContext('2d'))
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;return map
}
const V=T.Vector3
export async function init(){
 const $=q=>document.querySelector(q),drive=$('.drive'),road=$('.road'),section=$('.sectionSlab'),deck=$('.deck'),panel=$('.cutaway'),play=$('#play')
 const loader=new T.TextureLoader()
 const [ground,cement]=await Promise.all(['gravel','concrete'].map(n=>loader.loadAsync('a/'+n+'.webp')))
 await document.fonts.load('bold 120px Archivo','Hormigón')
 ground.colorSpace=cement.colorSpace=T.SRGBColorSpace
 ground.wrapS=ground.wrapT=T.RepeatWrapping;ground.repeat.set(48,24);ground.anisotropy=4
 const renderer=()=>new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})
 const view=renderer(),detail=renderer(),slab=foundation(cement)
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(32,1,.1,180)
 scene.add(camera)
 const studio=texture(1024,512,c=>{
 c.fillStyle='#151721';c.fillRect(0,0,1024,512)
 c.fillStyle='#606775';c.fillRect(0,90,1024,125)
 for(const [x,y,w,h,color] of [[0,118,340,62,'white'],[410,126,150,66,'white'],[620,80,300,75,'white'],[30,230,270,12,'#ff1707'],[570,236,315,8,'#ff200a'],[370,180,12,100,'white'],[960,150,22,111,'white']]){
 c.fillStyle=color;c.fillRect(x,y,w,h)
 }})
 studio.mapping=T.EquirectangularReflectionMapping;scene.environment=studio;scene.environmentIntensity=1.52
 scene.fog=new T.FogExp2(0x100f14,.009)
 scene.background=new T.Color(0x101116)
 const {rig,drum,wheels}=fleet(scene)
 function lamp(x,y,z,color,power){const o=new T.DirectionalLight(color,power);scene.add(o);o.position.set(x,y,z);return o}
 lamp(-5,8,4,0xe4ecff,1.06);lamp(2,3,-5,0xff3623,4.5)
 lamp(-4,3,-4,0xffffff,1.56)
 const sun=lamp(-4,8,4,0xf7f8ff,1.45)
 sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.1,far:26})
 sun.shadow.normalBias=.021;sun.shadow.bias=-.00045
 view.shadowMap.enabled=true;view.shadowMap.type=T.PCFShadowMap
 rig.traverse(o=>{if(o.isMesh){o.castShadow=!o.material.transparent;o.receiveShadow=true}})
 const light=new T.PointLight(0xff1b07,27,12);scene.add(light)
 function plane(w,h,x,y,z,mat,parent=scene){
 const o=new T.Mesh(new T.PlaneGeometry(w,h),mat);parent.add(o);o.position.set(x,y,z);return o}
 const floor=plane(160,80,0,-.011,0,new T.MeshStandardMaterial({map:ground,color:0x15151a,roughness:.6,envMapIntensity:.044,bumpMap:ground,bumpScale:.96}))
 floor.rotation.x=-PI/2;floor.receiveShadow=true
 const soft=texture(256,256,c=>{const g=c.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,'white');g.addColorStop(.48,'#ffffffbb');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,256,256)})
 function pool(x,z,w,h,color,opacity,parent=rig){
 const o=plane(w,h,x,0,z,new T.MeshBasicMaterial({map:soft,transparent:true,depthWrite:false,color,opacity}),parent);o.rotation.x=-PI/2;return o}
 pool(0,0,13,5,0,1);pool(0,0,11,3.9,0,1)
 for(const w of wheels)pool(w.position.x,w.position.z,1.6,1.12,0,1)
 for(const z of [-.97,.97]){
 pool(-6.82,z,6,1.74,0xd1e0ff,.12)
 const o=new T.Sprite(new T.SpriteMaterial({map:soft,opacity:.44,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xc4e4ff}))
 rig.add(o);o.scale.set(1.8,.42,1);o.position.set(-4.456,.812,z)
 }
 const wall=texture(512,512,c=>{
 const g=c.createLinearGradient(0,0,0,512)
 for(const [a,col] of [[0,'#070709'],[.63,'#131419'],[.83,'#551916'],[.93,'#e32914'],[1,'#190a0b']])g.addColorStop(a,col)
 c.fillStyle=g;c.fillRect(0,0,512,512)
 })
 const wallMat=new T.MeshBasicMaterial({map:wall,fog:false,side:T.DoubleSide})
 // Distant skyline, service lights and bridge cables.
 const skyline=texture(4096,512,c=>{
 let seed=23;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<305;i++){
 const x=rand()*4096,y=130+rand()*309,w=12+rand()*48
 c.fillStyle=rand()>.56?'#291923':'#170f19';c.fillRect(x,y,w,512)
 c.fillRect(x+w*.25,y-8,w*.46,10)
 if(rand()>.64){c.fillRect(x+w*.5,y-33,1,37);c.fillStyle='#ff4133';c.fillRect(x+w*.5,y-35,3,3)}
 for(let j=4;j<w-3;j+=6)for(let k=y+7;k<512;k+=11)if(rand()>.74){
 c.fillStyle=rand()<.4?'#ffeccc92':'#ff9a6455';c.fillRect(x+j,k,3,3)
 }
 }
 })
 const city=new T.Mesh(new T.CylinderGeometry(29,29,5,128,1,true),new T.MeshBasicMaterial({map:skyline,side:T.BackSide,transparent:true,opacity:.74,depthWrite:false}))
 city.renderOrder=-8;city.position.y=2.48;scene.add(city)
 const ring=new T.Mesh(new T.CylinderGeometry(32,32,26,96,1,true),wallMat);scene.add(ring);ring.position.y=13
 const colors={},run=new T.Group();scene.add(run)
 function line(x,y,z,w,h,d,color){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),colors[color]??=new T.MeshBasicMaterial({color}));run.add(o);o.position.set(x,y,z);return o}
 for(let i=-9;i<10;i++){
 const x=i*6
 line(x,.002,2.32,3.4,.004,.073,0x38373a)
 line(x,.002,-2.36,3.4,.004,.073,0x454445)
 line(x,4,-11,.33,18,.45,0x251c22).rotation.z=-.37
 line(x-.2,4,-10.99,.04,18,.45,0x30252b).rotation.z=-.37
 line(x,.56,-6.13,6,1.12,.29,0x100f13)
 line(x,.12,-5.87,6,.24,.24,0x101015)
 line(x,1.11,-6,6,.03,.2,0x75211a)
 line(x,.57,-6.47,.092,1.14,.083,0x171216)
 line(x,.96,-5.947,2.4,.027,.027,0xffeee2)
 line(x,.68,-5.94,5.98,.067,.06,0xff2715)
 line(x,.41,-5.94,5.98,.019,.06,0xff5731)
 line(x,1.14,-6.48,5.97,.07,.07,0xfa3520)
 line(x,.53,-5.92,.11,1.06,.1,0x141216)
 }
 // Lettering travels in camera space, beyond the chassis and in front of the gantry.
 for(const group of [run,rig,...wheels,drum])batch(group)
 const words=['Hormigón','Bombeo','Redmix'].map(word=>{
 let width
 const map=texture(3072,640,c=>{
 c.font='bold 550px Archivo';c.letterSpacing='-31px'
 const text=c.measureText(word).width;width=text+180
 c.fillStyle='#f6f5ef';c.fillText(word,60,492)
 c.fillStyle='#f0291b';c.beginPath();c.arc(text+129,446,49,0,2*PI);c.fill()
 })
 map.repeat.x=width/3072
 const o=plane(1,1,0,0,-18.5,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,fog:false}),camera);o.userData.r=width/640;o.renderOrder=-5;return o
 })
 road.prepend(view.domElement);$('.structure').append(detail.domElement)
 let w,h,mobile,last=0,t=0,ptr=0,pan=0,py=0,up=0,raf=0,progress=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let playing=!reduced.matches;if(!playing)t=2.25
 function resize(){
 w=road.clientWidth;h=road.clientHeight;mobile=w<=740
 for(const [r,el] of [[view,road],[detail,$('.structure')]]){
 r.setPixelRatio(Math.min(devicePixelRatio,1.65,Math.sqrt(2450000/(el.clientWidth*el.clientHeight))))
 r.setSize(el.clientWidth,el.clientHeight,false)
 }
 camera.fov=mobile?61:32;camera.aspect=w/h;camera.updateProjectionMatrix();request()
 }
 function frame(now){
 raf=0;if(document.hidden)return
 const dt=Math.min(.25,(now-last)/1000);last=now
 const box=drive.getBoundingClientRect(),rect=section.getBoundingClientRect()
 const visible=box.bottom>0,below=rect.top<innerHeight&&rect.bottom>0
 if(playing&&(visible||below))t+=dt
 const k=1-Math.exp(-dt*5.2)
 pan+=(ptr-pan)*k;up+=(py-up)*k
 if(visible){
 const travel=(1-smooth(-.5,2.1,t))**2
 const phase=t*.53
 const angle=.61+.39*Math.sin(phase+.46)+pan*.34
 const pitch=.106+.06*Math.sin(phase-.62)+up*.078
 const fit=mobile?Math.max(10.4/camera.aspect,10.6):Math.max(11.6/camera.aspect,9.28)
 const distance=fit/(2*Math.tan(camera.fov*PI/360))*(1-.06*Math.cos(phase))
 const target=new V(0,1.84,0)
 camera.position.set(-distance*Math.sin(angle),1.84+distance*Math.sin(pitch),distance*Math.cos(angle))
 camera.lookAt(target)
 camera.setViewOffset(w,h,0,-h*(mobile?-.018:.057),w,h)
 rig.position.x=travel*10-(reduced.matches?0:5*smooth(0,.86,-box.top/h))+(mobile?.12:.56)+(mobile?.11:.39)*Math.cos(phase)
 const speed=4.2*t+10-rig.position.x
 for(const wheel of wheels)wheel.rotation.z=speed/.585
 drum.rotation.x=.37*t
 run.position.x=speed%6;ground.offset.x=-speed/3.33333
 light.position.set(4*Math.cos(t*1.36),3,-2.6)
 const world=37*Math.tan(camera.fov*PI/360),clock=t/4.8,beat=Math.floor(clock),part=clock-beat
 words.forEach((o,i)=>{
 const index=(i-beat%3+3)%3
 const change=smooth(.76,1,part)
 const shift=index-change
 o.visible=Math.abs(shift)<1
 const width=Math.min(world*camera.aspect*(mobile?.94:.89),world*.43*o.userData.r)
 o.scale.set(width,width/o.userData.r,1)
 o.position.x=world*camera.aspect*(shift*.78-(mobile?.01:.028)*Math.sin(part*PI*2)-pan*.024)
 o.position.y=world*((mobile?.12:.242)-.055*shift)
 o.material.opacity=1-smooth(.16,.81,Math.abs(shift))
 })
 view.shadowMap.autoUpdate=false
 view.shadowMap.needsUpdate=travel>0||!sun.shadow.map||sun.userData.last!==0
 sun.userData.last=travel
 view.render(scene,camera)
 }
 let settling=false
 if(below){
 const target=clamp(-rect.top/(rect.height-deck.offsetHeight))
 progress+=(target-progress)*(reduced.matches?1:1-Math.exp(-dt*10))
 settling=Math.abs(progress-target)>.0002
 const idx=progress<.22?0:progress<.72?1:2
 if(panel.dataset.step!=idx){panel.dataset.step=idx;panel.querySelectorAll('.chapter').forEach((el,i)=>{el.inert=i!==idx;el.classList.toggle('show',i===idx)})}
 panel.style.setProperty('--amount',progress*100+'%')
 slab(detail,progress,detail.domElement.clientWidth/detail.domElement.clientHeight,mobile,t)
 }
 if((playing&&(visible||below))||settling)request()
 }
 function request(){if(!raf)raf=requestAnimationFrame(frame)}
 function sync(){play.innerHTML=playing?'<svg viewBox="0 0 24 24"><path d="M9 6V18M15 6V18"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 6L18 12L8 18Z"/></svg>' ;play.setAttribute('aria-label',playing?'Pausar animación':'Reproducir animación');request()}
 play.onclick=()=>{playing=!playing;if(!playing)t=Math.max(t,2.1);sync()}
 drive.onpointermove=e=>{if(playing&&e.pointerType==='mouse'){ptr=e.clientX/w*2-1;py=e.clientY/h*2-1}}
 drive.onpointerleave=()=>{ptr=py=0}
 section.hidden=false;resize();cancelAnimationFrame(raf);frame(performance.now());drive.classList.add('running')
 play.hidden=false;sync()
 addEventListener('resize',resize);addEventListener('scroll',request,{passive:true});document.addEventListener('visibilitychange',request)
}
