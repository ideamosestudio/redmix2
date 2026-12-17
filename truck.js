import * as T from './a/three.module.min.js'
import {RoundedBoxGeometry} from './a/rounded.js'
export function init(stage){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})
 const canvas=renderer.domElement,scene=new T.Scene(),camera=new T.PerspectiveCamera(29,1,.1,110)
 const PI=Math.PI,half=PI/2
 const truck=new T.Group()
 scene.add(truck)
 const mat=(color,metalness=.15,roughness=.39)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const white=mat(0xf1efeb),red=mat(0xe61912,.3,.27),chrome=mat(0xa6a8aa,.64,.31),iron=mat(0x34373d,.48),rubber=mat(0x141516,0,.8),trim=mat(0x202227),glass=mat(0x18212e,.64,.12),light=mat(0xffe8c2),amber=mat(0xff7011),dark=mat(0x08090b)
 light.emissive.set(0xffc584);amber.emissive.set(0xcd3000)
 const add=(p,m,g,x,y,z)=>{const mesh=new T.Mesh(g,m);p.add(mesh);mesh.position.set(x,y,z);return mesh}
 const box=(p,m,x,y,z,a,b,c,r=0)=>add(p,m,r?new RoundedBoxGeometry(a,b,c,2,r):new T.BoxGeometry(a,b,c),x,y,z)
 const cyl=(p,m,x,y,z,r,h,axis='z',n=36)=>{const o=add(p,m,new T.CylinderGeometry(r,r,h,n),x,y,z);o.rotation[axis==='z'?'x':'z']=axis==='y'?0:half;return o}
 const rod=(p,m,r,a,b)=>{const v=new T.Vector3(...a),w=new T.Vector3(...b),mid=v.clone().lerp(w,.5)
 const o=cyl(p,m,...mid.toArray(),r,v.distanceTo(w),'y',10);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize());return o}
 const ring=(p,m,x,y,z,r,t)=>add(p,m,new T.TorusGeometry(r,t,10,48),x,y,z)
 const B=(m,...args)=>box(truck,m,...args),C=(m,...args)=>cyl(truck,m,...args)
 // Paired chassis rails and three axles
 for(const s of [-1,1]){
 B(iron,0,.88,s*.54,8.32,.32,.18,.025);B(red,1.4,1.17,s*.59,5.55,.24,.18)
 B(iron,-.41,.72,.86*s,1.88,.75,.54,.08);B(chrome,-.51,.72,1.142*s,1.45,.67,.035)
 for(const x of [-1.05,.05])B(trim,x,.72,1.17*s,.07,.69,.035)
 for(let i=0;i<4;i++)B(iron,.57+i*.29,.7,1.03*s,.23,.54,.16,.03)
 B(white,1.01,1.05,s*1.16,1.25,.115,.08)
 for(let i=0;i<3;i++)B(red,.54+i*.45,1.05,s*1.205,.18,.114,.018)
 B(iron,2.89,1.29,s*.96,2.78,.105,.57,.045)
 }
 for(const x of [-3.02,2.15,3.51]){
 C(trim,x,.59,0,.16,2.25)
 for(const s of [-1,1]){
 for(const z of (x<0?[1]:[.69,1.055])){
 let w=x<0?.43:.33
 C(rubber,x,.598,s*z,.57,w,'z',56)
 for(const f of [-1,1])ring(truck,rubber,x,.598,s*z+w*.36*f,.504,.086)
 for(let j=0;j<44;j++){
 const a=PI*j/22
 B(trim,x+Math.cos(a)*.574,.598+Math.sin(a)*.574,z*s,.036,.055,w*.85).rotation.z=a
 }
 }
 const z=1.22*s
 ring(truck,rubber,x,.598,z,.46,.038)
 C(chrome,x,.598,z,.354,.056);ring(truck,chrome,x,.598,1.255*s,.335,.018)
 C(iron,x,.598,1.26*s,.22,.046);C(chrome,x,.598,1.293*s,.15,.087)
 for(let j=0;j<10;j++){
 let a=j*PI/5;C(dark,x+Math.sin(a)*.276,.598+Math.cos(a)*.276,1.252*s,.038,.012,'z',10)
 C(chrome,x+Math.sin(a)*.186,.598+Math.cos(a)*.186,1.295*s,.02,.04,'z',6)
 }
 }}
 // Cabin, grille, windshield and lights
 B(white,-3.21,1.735,0,2.26,1.03,2.44,.135)
 B(white,-3.12,2.704,0,2.065,1.27,2.42,.15)
 B(white,-3.11,3.315,0,2.12,.15,2.45,.075)
 B(glass,-4.172,2.724,0,.145,1.04,2.25,.07).rotation.z=-.098
 B(trim,-4.196,3.275,0,.244,.153,2.39,.056).rotation.z=-.13
 for(let j=-1;j<=1;j++)B(amber,-4.323,3.295,j*.82,.025,.04,.12)
 for(let z of [-.68,.28]){
 rod(truck,trim,.018,[-4.31,2.188,z+.22],[-4.296,2.358,z-.18])
 B(trim,-4.303,2.361,z,.035,.043,.78).rotation.x=.06
 }
 B(trim,-4.34,1.553,0,.15,.706,1.99,.073)
 for(let j=0;j<4;j++)B(iron,-4.427,1.302+j*.163,0,.052,.076,1.88-j*.048,.02)
 ring(truck,chrome,-4.477,1.59,0,.217,.024).rotation.y=half
 for(let i=0;i<3;i++)rod(truck,chrome,.021,[-4.49,1.59,0],[-4.49,1.59+.21*Math.cos(i*2*PI/3),.21*Math.sin(i*2*PI/3)])
 B(iron,-4.22,.87,0,.59,.572,2.5,.091);B(dark,-4.516,.884,0,.033,.29,1.23)
 for(const y of [.8,.9,1])B(iron,-4.542,y,0,.02,.03,1.21)
 B(trim,-4.255,.5,0,.38,.135,2.21,.02)
 function decal(p,x,y,z,w,h,s){
 let c=document.createElement('canvas');c.width=1024;c.height=256
 let g=c.getContext('2d');g.fillStyle='#de170e'
 for(let j=-2;j<=2;j++){let h=224-41*Math.abs(j);g.fillRect(108+j*43,128-h/2,38,h)}
 g.fillStyle='#101010';g.font='1000 172px Arial,sans-serif';g.fillText('REDMIX',251,193,765)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 let mark=add(p,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),new T.PlaneGeometry(w,h),x,y,z);if(s<0)mark.rotation.y=PI
 }
 for(const s of [-1,1]){
 B(trim,-3.25,2.702,1.211*s,1.48,1.027,.065,.032)
 B(glass,-3.27,2.708,1.25*s,1.363,.908,.033,.016)
 B(trim,-3.69,2.704,1.277*s,.046,.94,.045)
 B(iron,-2.53,1.968,1.226*s,.23,.075,.062,.025)
 decal(truck,-3.31,1.841,1.225*s,1.08,.288,s)
 for(const y of [2.29,3.19])rod(truck,trim,.032,[-3.93,y,1.2*s],[-4.08,y,1.54*s])
 rod(truck,trim,.034,[-4.08,2.29,1.54*s],[-4.08,3.19,1.54*s])
 B(trim,-4.08,2.848,1.522*s,.165,.486,.282,.063);B(trim,-4.08,2.458,1.522*s,.165,.217,.282,.05)
 B(dark,-4.504,.902,.957*s,.06,.363,.456,.028)
 B(light,-4.54,.89,.957*s,.035,.17,.36,.014);B(amber,-4.54,1.015,.957*s,.035,.042,.36)
 B(iron,-3.985,.843,1.115*s,.485,.72,.21)
 for(let y of [.515,.742,.983])B(chrome,-3.946,y,1.17*s,.434,.05,.254)
 for(let j=-3;j<=3;j++){
 const a=j*.354
 B(iron,-3.02+.739*Math.sin(a),.598+.739*Math.cos(a),s*1.03,.311,.105,.51,.025).rotation.z=-a
 }
 B(amber,-3.54,1.163,s*1.293,.147,.066,.027)
 B(trim,-2.3,.808,1.06*s,.074,.98,.445)
 B(iron,-1.45,1.88,.58*s,.19,1.25,.2)
 }
 // Tank and mixing drum on inclined bearings
 C(red,-1.536,2.82,0,.438,2.18)
 for(const s of [-1,1]){
 C(red,-1.536,2.82,s*1.116,.415,.108);ring(truck,chrome,-1.536,2.82,s*.74,.439,.024)
 C(iron,-1.555,1.83,s*.9,.15,.95,'y')
 }
 const bearing=new T.Group();truck.add(bearing);bearing.position.set(1.306,2.67,0);bearing.rotation.z=.155
 const drum=new T.Group();bearing.add(drum)
 const profile=[[-2.44,.287],[-2.25,.704],[-1.86,1.072],[-1.49,1.226],[-1.285,1.25],[.58,1.25],[.85,1.226],[1.39,1],[2.417,.523],[2.617,.50]]
 for(let i=1;i<profile.length;i++){
 const [a,r]=profile[i-1],[b,R]=profile[i]
 const wall=add(drum,i>=9||i<2?red:white,new T.CylinderGeometry(R,r,b-a,64,1,true),(b+a)/2,0,0)
 wall.rotation.z=-half
 if(i===3||i===7||i===9)ring(drum,i===7?chrome:red,b,0,0,R,.035).rotation.y=half
 }
 for(const s of [-1,1]){
 decal(drum,-.353,0,1.253*s,1.53,.405,s)
 for(let j=0;j<2;j++){
 let points=[],idx=[]
 for(let k=0;k<=72;k++){
 const a=k*PI/36,dx=.215*Math.sin(a)+j*.37
 for(const x of [.9,1.155]){
 const xx=x+dx,rad=(xx<.85?1.245:1.235-(xx-.85)*.421)
 points.push(xx,Math.cos(a)*rad,Math.sin(a)*rad)
 }
 let n=k*2;if(n)idx.push(n-2,n-1,n,n,n-1,n+1)
 }
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(points,3));geo.setIndex(idx);geo.computeVertexNormals()
 if(s===1){const band=red.clone();band.side=T.DoubleSide;add(drum,band,geo,0,0,0)}
 }
 for(let x of [2.94,3.72])rod(truck,red,.096,[x,1.28,.59*s],[3.28,2.48,.61*s])
 B(iron,4.08,.65,.985*s,.12,.7,.46)
 B(red,4.148,.958,.984*s,.04,.14,.36)
 }
 C(trim,3.91,3.072,0,.483,.06,'x')
 add(truck,red,new T.CylinderGeometry(.573,.245,.647,10),4.015,3.461,0)
 B(red,4.03,2.428,0,.938,.15,1.767)
 for(const z of [.71,1.13]){
 rod(truck,red,.035,[4.34,.57,z],[4.34,3.43,z])
 rod(truck,red,.035,[4.34,3.43,z],[3.79,3.43,z])
 rod(truck,red,.032,[3.79,3.43,z],[3.79,2.45,z])
 }
 for(let y=.65;y<3.32;y+=.26)C(chrome,4.34,y,.918,.028,.42)
 B(chrome,4.3,2.01,-.43,1.52,.164,.514,.05).rotation.z=-.48
 const shadow=document.createElement('canvas');shadow.width=shadow.height=256
 const ctx=shadow.getContext('2d'),gd=ctx.createRadialGradient(128,128,0,128,128,128)
 gd.addColorStop(0,'#000e');gd.addColorStop(.58,'#000a');gd.addColorStop(1,'#0000');ctx.fillStyle=gd;ctx.fillRect(0,0,256,256)
 add(truck,new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}),new T.PlaneGeometry(13,5.6),0,-.03,0).rotation.x=-half
 scene.add(new T.HemisphereLight(0xf0f6ff,0xc3a899,1.55))
 for(const [x,y,z,k,c] of [[-4,7,3,2.4,0xfff3e6],[4,4,-4,3.7,0xffd4b3],[3,2,6,1,0xb2d2ff]]){
 const l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)
 }
 // Bundle repeated static geometry into one draw call per shape and finish.
 const batches=new Map()
 for(const o of [...truck.children]){
  if(!o.isMesh||o.material.transparent)continue
  const id=o.material.uuid+o.geometry.type+JSON.stringify(o.geometry.parameters)
  if(!batches.has(id))batches.set(id,[])
  batches.get(id).push(o)
 }
 for(const group of batches.values()){
  if(group.length<2)continue
  const batch=new T.InstancedMesh(group[0].geometry,group[0].material,group.length)
  group.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix);truck.remove(o);if(i)o.geometry.dispose()})
  truck.add(batch)
 }
 stage.replaceChildren(canvas);canvas.tabIndex=0;canvas.setAttribute('aria-label','Girá el mixer con las flechas o arrastrando.')
 const pause=document.querySelector('#rot'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let theta=-.68,phi=.18,yaw=theta,pitch=phi,grab,run=!reduce.matches,frame,active=false,last=0
 function size(){
 if(!active)return
 const w=stage.clientWidth,h=stage.clientHeight
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));renderer.setSize(w,h,false)
 camera.aspect=w/h;camera.updateProjectionMatrix();draw()
 }
 function draw(){
 let d=Math.max(12.55+Math.abs(Math.sin(yaw))*1.2,21.75/camera.aspect,9+14*Math.sin(pitch))
 camera.position.set(d*Math.sin(yaw)*Math.cos(pitch),1.74+d*Math.sin(pitch),d*Math.cos(yaw)*Math.cos(pitch))
 camera.lookAt(0,1.74,0);renderer.render(scene,camera)
 }
 function tick(time){
 if(!active)return
 let dt=Math.min(.06,(time-last)/1000);last=time
 let k=reduce.matches?1:1-Math.exp(-dt*11)
 yaw+=(theta-yaw)*k;pitch+=(phi-pitch)*k
 if(run)drum.rotation.x+=dt*.31
 draw()
 frame=(run||Math.abs(yaw-theta)+Math.abs(pitch-phi)>.0001)?requestAnimationFrame(tick):0
 }
 function refresh(){if(active&&!frame)frame=requestAnimationFrame(tick)}
 function update(){phi=Math.min(.92,Math.max(.02,phi));refresh()}
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);grab=[e.clientX,e.clientY,theta,phi]}
 canvas.onpointermove=e=>{
 if(grab){theta=grab[2]-(e.clientX-grab[0])*6/stage.clientWidth;phi=grab[3]+(e.clientY-grab[1])*.005;update()}
 else if(e.pointerType==='mouse'&&!reduce.matches&&Math.abs(theta+.68)<.35){theta=-.68+(.5-e.offsetX/stage.clientWidth)*.55;update()}
 }
 canvas.onlostpointercapture=()=>grab=null
 canvas.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();theta+=(e.key==='ArrowLeft'?.18:e.key==='ArrowRight'?-.18:0);phi+=(e.key==='ArrowUp'?.1:e.key==='ArrowDown'?-.1:0);update()}
 function label(){pause.textContent=run?'Pausar tambor':'Girar tambor'}
 pause.onclick=()=>{run=!run;label();refresh()};label()
 document.querySelector('#reset').onclick=()=>{theta=-.68;phi=.18;drum.rotation.x=0;refresh()}
 new ResizeObserver(size).observe(stage)
 return {start(){active=true;size();refresh()},stop(){active=false;cancelAnimationFrame(frame);frame=0}}
}
