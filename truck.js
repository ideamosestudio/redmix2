import * as T from './a/three.module.min.js'
import {titles} from './titles.js?v=5'
import {plant} from './plant.js?v=4'
const F=1200, X=480,Y=480,H=124
// Reconstruct the visible cab, chassis, mixer and running gear from the reference camera.
function mixer(map){
 const model=new T.Group(),g=new T.BufferGeometry(),coords=[],indices=[],gloss=[]
 function point(u,v,d,k=0){
  coords.push((u-X)*d/F,H+(Y-v)*d/F,-d)
  gloss.push(k);return gloss.length-1
 }
 function face(outline,d,k=0){
  const ids=outline.map(([u,v,z])=>point(u,v,z??(typeof d==='function'?d(u,v):d),k))
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(outline.map(([x,y])=>new T.Vector2(x,y)),[]))indices.push(ids[a],ids[b],ids[c])
 }
 function grid(n,m,fn,k=0){
  const o=gloss.length
  for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
   const p=point(...fn(i/n,j/m),k)
   if(j&&i)indices.push(p-n-2,p-1,p,p-n-2,p,p-n-1)
  }
 }
 function oval(x,y,w,h,d,bulge,k=0,slope=0){
  grid(56,12,(u,v)=>{const a=u*2*Math.PI,b=v*Math.PI/2,r=Math.sin(b)
   return [x+w*r*Math.cos(a),y+h*r*Math.sin(a),d-bulge*Math.cos(b)+slope*r*Math.cos(a)]},k)
 }
 const side=x=>1000+(x-360)*.83,front=x=>990+(360-x)*.47
 // Underframe, mudguards, steel steps, ladders.
 face([[45,420],[170,321],[528,344],[893,356],[923,472],[928,555],[887,556],[803,562],[519,555],[350,564],[96,548],[49,531]],x=>x<360?front(x)+75:side(x)+121)
 face([[377,363],[508,336],[613,379],[756,397],[903,406],[919,476],[902,514],[684,523],[596,530],[417,490]],x=>side(x)+32)
 face([[570,389],[666,398],[675,426],[690,435],[688,520],[599,530]],x=>side(x)-7,.18)
 face([[687,443],[746,446],[745,473],[687,470]],side)
 face([[369,402],[465,415],[451,532],[358,533]],x=>side(x)-35,.18)
 face([[792,357],[913,371],[920,551],[903,552],[897,474],[858,449],[838,471],[829,485],[782,428],[744,442],[637,410]],x=>side(x)+10)
 face([[916,517],[968,518],[968,533],[913,535]],1550)
 for(const [x,y,d] of [[154,542,1215],[582,523,1375],[761,529,1450],[864,524,1550]])oval(x,y,64,69,d,25)
 function wheel(x,y,r,w,d,skew){
  // Tread swept between inner and outer rims, then rubber sidewall, rim and hub.
  grid(72,4,(u,v)=>{const t=u*Math.PI*2;return [x+w*Math.cos(t)-(1-v)*skew,y+r*Math.sin(t)-(1-v)*3,d+70*(1-v)+w*1.27*Math.cos(t)]})
  oval(x,y,w,r,d,9,.025,w*1.27)
  oval(x+2,y,w*.63,r*.606,d-8,8,.13,w*.79)
  oval(x+5,y,w*.31,r*.309,d-16,8,.12,w*.39)
 }
 wheel(882,524,74,32,1460,21);wheel(793,523,81,40,1368,27);wheel(506,520,102,66,1040,36)
 // Drum along a tilted axis with stepped rings, hopper and chute.
 face([[742,154],[874,125],[893,135],[899,318],[836,387],[777,387]],1540)
 const profile=[[478,220,80,1390,20],[552,239,126,1360,100],[609,238,138,1330,149],[667,235,141,1340,165],[720,239,143,1360,166],[767,243,139,1390,159],[811,243,127,1430,140],[848,234,108,1470,110],[877,231,86,1500,82],[903,225,54,1560,52]]
 for(let i=1;i<profile.length;i++){
  grid(4,40,(u,v)=>{
   const [x,y,r,d,dr]=profile[i].map((a,k)=>a*u+(1-u)*profile[i-1][k]),b=(v-.5)*Math.PI
   return [x,y+r*Math.sin(b),d-dr*Math.cos(b)]
  },.32)
 }
 face([[824,384],[870,307],[881,306],[849,391]],1470)
 for(const x of [903,923,944])face([[x,156],[x+4,155],[x+23,493],[x+19,493]],x+547,.18)
 for(let j=0;j<11;j++){const y=173+31*j,x=901+j*1.9;face([[x,y],[x+41,y-3],[x+41,y+1],[x,y+5]],1490,.1)}
 face([[895,251],[971,253],[978,269],[903,277]],1520)
 for(const x of [934,969])face([[x,174],[x+3,174],[x+8,257],[x+5,257]],1510)
 face([[935,174],[972,171],[972,174],[935,178]],1510)
 face([[889,157],[914,149],[934,148],[949,154],[949,158],[933,152],[909,154],[889,164]],1510)
 face([[471,130],[539,168],[535,366],[572,418],[447,341]],1250)
 oval(513,135,65,65,1190,69,.24)
 face([[481,77],[540,70],[557,79],[549,188],[534,204],[484,209]],1195)
 face([[459,334],[528,343],[556,383],[562,422],[514,404],[469,431]],1085)
 face([[542,277],[557,268],[582,273],[593,338],[575,353],[550,346]],1140,.12)
 face([[576,367],[664,382],[797,390],[897,402],[898,417],[615,395],[589,393]],x=>side(x)+5,.24)
 // Three intersecting faces of the cabin and sloped windshield.
 face([[330,64],[358,64],[460,86],[480,101],[489,133],[506,341],[511,369],[463,381],[423,395],[362,390],[325,342]],(x,y)=>side(x)+Math.max(0,155-y)*.35,.25)
 face([[358,97],[368,89],[435,96],[450,104],[461,135],[467,213],[460,225],[358,238]],x=>side(x)-5,.9)
 face([[361,236],[470,224],[483,231],[490,329],[438,366],[369,377]],x=>side(x)-5,.25)
 face([[54,148],[77,101],[110,91],[319,56],[353,60],[359,88],[356,239],[366,374],[290,394],[42,399],[38,349]],(x,y)=>front(x)+Math.max(0,277-y)*.24,.26)
 face([[57,252],[73,169],[92,132],[336,91],[350,101],[345,215],[338,222],[60,258]],(x,y)=>front(x)+(277-y)*.24-4,.97)
 face([[62,135],[74,102],[94,93],[272,57],[314,51],[341,53],[357,59],[357,97],[323,89],[83,131]],x=>front(x)+32,.1)
 face([[185,72],[208,10],[210,10],[188,73]],1160)
 face([[34,396],[37,351],[49,336],[48,279],[354,241],[366,377],[350,399]],x=>front(x)-4,.18)
 face([[64,324],[312,297],[313,327],[284,383],[69,399]],x=>front(x)-10,.05)
 face([[29,427],[42,416],[349,393],[380,406],[389,511],[322,514],[321,536],[53,550],[39,532]],x=>front(x)-55,.12)
 face([[388,415],[460,421],[451,440],[388,432]],x=>side(x)-48,.12)
 face([[422,407],[432,373],[457,343],[472,334],[498,334],[531,349],[535,369],[508,368],[475,385],[450,433],[422,432]],x=>side(x)-59,.1)
 for(const x of [49,411]){
  const d=x<90?1180:922
  face([[x-7,90+(x<90?58:0)],[x+5,89+(x<90?58:0)],[x+14,216],[x+11,229],[x+5,222]],d)
 }
 face([[367,81],[408,73],[418,76],[423,103],[417,102],[412,81],[368,87]],940)
 for(const y of [99,158])face([[402,y],[441,y-2],[451,y+7],[453,y+52],[447,y+57],[408,y+56],[404,y+49]],917,.29)
 face([[39,193],[51,148],[68,142],[80,143],[70,187],[53,195]],1190)
 g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('shine',new T.Float32BufferAttribute(gloss,1));g.setIndex(indices);g.computeVertexNormals()
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{photo:{value:map},angle:{value:0}},
 vertexShader:`attribute float shine;varying vec3 local;varying float spec;
 void main(){spec=shine;local=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D photo;uniform float angle;varying vec3 local;varying float spec;
 void main(){
 vec2 pixel=vec2(1112.,625.)+vec2(local.x,124.-local.y)*1200./(-local.z);
 vec3 base=texture2D(photo,vec2(pixel.x/1672.,1.-pixel.y/941.)).rgb;
 float streak=exp(-pow(abs((pixel.x-.32*pixel.y-793.-angle*260.)/80.),2.));
 vec3 tone=vec3(1.,.79,.58)*streak*spec*spec*.16;
 gl_FragColor=vec4(base*(1.+angle*spec*.16)+tone,1.);
 #include <colorspace_fragment>
 }`})
 const body=new T.Mesh(g,material)
 model.add(body)
 return {model,material}
}

function foundation(texture){
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,4,-4,.1,120)
 camera.position.set(0,0,22)
 const group=new T.Group();scene.add(group)
 const fill=new T.HemisphereLight(0xf5f6ff,0x625b55,1.75)
 scene.add(fill)
 for(const [x,y,z,color,power] of [[-4,7,1,0xffecd3,2.4],[1,2,-3,0xffd9c4,1.7],[3,1,4,0xd7e2ff,1]]){
 const key=new T.DirectionalLight(color,power);key.position.set(x,y,z);scene.add(key)
 }
 const concrete=new T.MeshStandardMaterial({map:texture,color:0xe0e3e8,bumpMap:texture,bumpScale:1.55,roughness:.8})
 const edge=concrete.clone();edge.color.set(0xb3b8bd)
 const slab=()=>{const m=new T.Mesh(new T.BoxGeometry(6,.76,4.8,48,8,36),[edge,edge,concrete,edge,edge,edge]);group.add(m);return m}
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
 const spread=Math.sin(PI*smooth(.06,.88,p))**1.2,dy=.379+1.74*spread
 upper.position.y=dy;lower.position.y=-dy;bars[0].position.y=-(.06+.32*spread);bars[1].position.y=.06+.32*spread
 group.rotation.set(.27+.27*p,-.27-p*1.78+Math.sin(t*.45)*.1,.055*Math.sin(p*PI),'XYZ')
 const size=mobile?5.1:Math.max(4.95,8.85/aspect)
 camera.top=size;camera.bottom=-size;camera.left=-size*aspect;camera.right=-camera.left;camera.updateProjectionMatrix()
 group.position.set(mobile?0:size*aspect*.407,mobile?.04:0,0)
 seeds.forEach(([x,y,z,r],i)=>{
 o.position.set(x*(5.6+3.55*spread),y*(.72+4*spread),z*(4.5+2*spread))
 o.scale.setScalar(r*spread);o.rotation.set(x*7+t*.2,y*10+p*6,z*8+p*3);o.updateMatrix();chips.setMatrixAt(i,o.matrix)
 })
 chips.instanceMatrix.needsUpdate=true;renderer.render(scene,camera)
 }
}
const PI=Math.PI,clamp=v=>Math.min(1,Math.max(0,v))
const smooth=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
export async function init(cover,hero){
 const $=s=>document.querySelector(s),track=$('.journey'),panel=$('.cutaway'),control=$('#angle'),play=$('#play')
 const loader=new T.TextureLoader()
 const [map,ground,concrete]=await Promise.all(['mixer','gravel','concrete'].map(file=>loader.loadAsync(new URL('a/'+file+'.webp',document.baseURI).href)))
 for(const tex of [map,ground,concrete])tex.colorSpace=T.SRGBColorSpace
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 const canvas=renderer.domElement
 canvas.setAttribute('aria-hidden','true')
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(90,1,1,19000)
 const atmosphere=plant(scene,ground),slab=foundation(concrete),{model,material}=mixer(map)
 scene.add(model)
 const typography=await titles(scene)
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'#000');grad.addColorStop(.57,'#000e');grad.addColorStop(1,'#0000')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const shade=new T.CanvasTexture(c)
 function shadow(x,z,w,d,angle){
 const o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}))
 o.rotation.set(-PI/2,angle,0,'YXZ');o.position.set(x,1,z);model.add(o)
 }
 shadow(95,-1260,1420,520,.61);shadow(-220,-1070,840,415,.6)
 for(const [x,z] of [[23,-1040],[356,-1368],[489,-1460],[-320,-1215]])shadow(x,z,220,230,.8)
 const flare=new T.CanvasTexture(c);ctx.clearRect(0,0,128,128)
 const glow=ctx.createRadialGradient(64,64,0,64,64,64);glow.addColorStop(0,'#ffffed');glow.addColorStop(.08,'#ffbb56bf');glow.addColorStop(.4,'#ff902336');glow.addColorStop(1,'#fd651100')
 ctx.fillStyle=glow;ctx.fillRect(0,0,128,128)
 const shadeC=c.cloneNode();const sc=shadeC.getContext('2d');sc.fillStyle=grad;sc.fillRect(0,0,128,128);shade.image=shadeC;shade.needsUpdate=true
 const lamps=[]
 for(const [x,y,d] of [[325,466,942],[51,472,1073]]){
 const light=new T.Sprite(new T.SpriteMaterial({map:flare,blending:T.AdditiveBlending,depthWrite:false,transparent:true}))
 light.position.set((x-X)*d/F,H+(Y-y)*d/F,-d+7);light.scale.setScalar(172);model.add(light);lamps.push(light)
 }
 $('.explore').onclick=()=>scrollTo({top:scrollY+track.getBoundingClientRect().top+(track.offsetHeight-hero.offsetHeight)*.54,behavior:'smooth'})
 cover.prepend(canvas)
 let active=true,frame=0,time=0,last=0,ptr=0,tilt=0,pan=0,up=0,manual=false,inside=false,progress=0,target=0
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let elapsed=0,moving=!reduce.matches,mobile=false,width,height,flow=-1
 function size(){
 mobile=innerWidth<=740
 width=cover.clientWidth;height=cover.clientHeight*(mobile?.56:1)
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,1750/width))
 renderer.setSize(width,height,false)
 }
 function sync(){
 const rect=track.getBoundingClientRect(),range=rect.height-hero.offsetHeight
 target=range>0?clamp(-rect.top/range):0
 active=rect.bottom>0&&rect.top<innerHeight&&!document.hidden&&cover.classList.contains('active')
 if(active)request()
 }
 function request(){if(!frame&&active)frame=requestAnimationFrame(draw)}
 function animateButton(){
 play.setAttribute('aria-label',moving?'Pausar movimiento':'Reproducir movimiento')
 play.innerHTML=moving?'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>':'<svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 6L17 12L8 18Z"/></svg>'
 }
 function user(x,y){if(!moving||manual)return;ptr=x;tilt=y;inside=true;request()}
 hero.addEventListener('pointermove',e=>{if(!e.target.closest('.cam')&&e.pointerType==='mouse')user(2*e.clientX/innerWidth-1,(e.clientY-hero.getBoundingClientRect().top)/height-.5)})
 hero.addEventListener('pointerleave',()=>{inside=false;tilt=0})
 control.oninput=()=>{time=Math.max(time,3);ptr=+control.value/100;manual=true;moving=false;animateButton();request()}
 play.onclick=()=>{time=Math.max(time,3);moving=!moving;manual=false;inside=false;tilt=0;animateButton();request()}
 function draw(now){
 frame=0;if(!active)return
 const dt=Math.min(.05,(now-last)/1000);last=now
 if(moving){time+=dt;if(progress<.015)elapsed+=Math.min(.2,(now-(draw.previous||now))/1000)}
 draw.previous=now
 const mix=1-Math.exp(-dt*6.2)
 const wanted=manual?ptr:!moving?pan:inside?ptr*.89+.11*Math.sin(time*1.2):.72*Math.sin(time*.85-1.15)
 pan+=(wanted-pan)*mix;up+=(tilt-up)*mix
 progress+=(target-progress)*(reduce.matches?1:1-Math.exp(-dt*16))
 if(!manual)control.value=Math.round(pan*100)
 const p=progress,step=smooth(.02,.36,p),dark=smooth(.195,.255,p),detail=smooth(.36,.425,p)
 const inSlab=p>=.36
 const on=p>.36
 if(flow!==on){flow=on;hero.classList.toggle('inside',on);panel.inert=!on;cover.querySelector('.copy').inert=on}
 hero.style.setProperty('--copy',1-smooth(.035,.215,p))
 hero.style.setProperty('--detail',detail)
 hero.querySelector('.wipe').style.visibility=p>.241&&p<.479?'visible':'hidden';hero.style.setProperty('--wipe',((1-smooth(.241,.479,p))*256-128)+'%')
 hero.style.setProperty('--fade',1)
 hero.style.setProperty('--zoom',step)
 hero.style.setProperty('--controls',1-dark)
 $('.rail').inert=p>.215
 if(!inSlab){
 const travel=pan*116+step*145,dy=up*76+step*91
 const arrival=reduce.matches?0:Math.exp(-time*1.85)
 model.position.set(arrival*245,moving?.65*Math.sin(time*5):0,-arrival*290)
 const scale=mobile?Math.min(width/1015,height/880):Math.min(width/1645,height/1100)
 const z=step*214+(moving?Math.sin(time*.62)*26:0)
 const px=width*(mobile?.495:.679)-step*width*.177,py=height*(mobile?.716:.733)
 const fx=F*scale
 camera.position.set(travel,H+dy,-z)
 camera.setViewOffset(fx*2,fx*2,fx-px-scale*travel*.89,fx-py+scale*dy*.92,width,height)
 material.uniforms.angle.value=pan+step
 lamps.forEach(l=>l.material.opacity=.42+.26*Math.sin(time*1.7))
 typography(camera,width,height,mobile,moving?elapsed:Math.floor(elapsed/4.1)*4.1+1,p,pan,reduce.matches)
 atmosphere(time);renderer.render(scene,camera)
 }else{
 const q=clamp((p-.36)/.64)
 slab(renderer,q,width/height,mobile,time)
 const index=q<.23?0:q<.73?1:2
 if(panel.dataset.step!==String(index)){
 panel.dataset.step=index
 panel.querySelectorAll('.chapter').forEach((o,i)=>{o.classList.toggle('show',i===index);o.inert=i!==index})
 }
 panel.style.setProperty('--amount',q*100+'%')
 }
 if(moving||Math.abs(target-progress)>.0001||Math.abs(pan-wanted)>.0001)request()
 }
 size();animateButton();draw(performance.now())
 cover.classList.add('live');track.classList.add('ready');$('.cam').hidden=false
 if(location.hash==='#calculadora'||location.hash==='#servicios')$(location.hash).scrollIntoView({behavior:'instant'})
 sync()
 new MutationObserver(sync).observe(cover,{attributes:true,attributeFilter:['class']})
 new ResizeObserver(()=>{size();sync()}).observe(hero)
 addEventListener('scroll',sync,{passive:true});document.addEventListener('visibilitychange',sync)
 canvas.addEventListener('webglcontextlost',()=>{cover.classList.remove('live');track.classList.remove('ready');hero.classList.remove('inside');cover.querySelector('.copy').inert=false;active=false})
}
