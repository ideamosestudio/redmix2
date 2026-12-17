import * as T from './a/three.module.min.js'
import {RoundedBoxGeometry as Round} from './a/rounded.js'
const pi=Math.PI
export function fleet(scene){
 const rig=new T.Group(),wheels=[],drum=new T.Group()
 scene.add(rig);rig.add(drum)
 const paint=(color,metalness=.28,roughness=.34)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const white=paint(0xf5f5f3),red=paint(0xe4140a),dark=paint(0x242329),rubber=paint(0x131316,.06,.68),trim=paint(0x08090b,.15),silver=paint(0xb4bcc0,.78,.23),steel=paint(0x626468,.72,.33),glass=paint(0x1c2737,.77,.13)
 const flat=color=>new T.MeshBasicMaterial({color}),led=flat(0xffffff),amber=flat(0xff7318),tail=flat(0xff1111)
 function mesh(g,m,x,y,z,parent=rig){const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
 function box(m,x,y,z,a,b,c,r=0,parent){return mesh(r?new Round(a,b,c,2,r):new T.BoxGeometry(a,b,c),m,x,y,z,parent)}
 function cyl(m,x,y,z,r,h,axis='z',parent,n=40,r2=r){
 const o=mesh(new T.CylinderGeometry(r,r2,h,n),m,x,y,z,parent)
 if(axis==='z')o.rotation.x=pi/2
 if(axis==='x')o.rotation.z=-pi/2
 return o}
 function pipe(m,r,...ps){for(let i=1;i<ps.length;i++){
 const a=new T.Vector3(...ps[i-1]),b=new T.Vector3(...ps[i]),p=a.clone().lerp(b,.5)
 cyl(m,...p,r,a.distanceTo(b),'y',rig,10).quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())
 }}
 function draw(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 function brand(c,x,y,s){
 c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#18191c';c.font='bold 124px Archivo';c.fillText('REDMIX',129,105)
 c.fillStyle='#e51b12';for(let j=0;j<7;j++){let h=70-Math.abs(j-3)*12;c.fillRect(j*16,62-h,13,h*2)}c.restore()}
 const logo=new T.MeshStandardMaterial({map:draw(640,160,c=>brand(c,10,16,1)),transparent:true})
 const tape=draw(2048,1024,c=>{
 c.fillStyle='#f5f4f0';c.fillRect(0,0,2048,1024)
 for(let i=0;i<2;i++){
 c.save();c.translate(1024,256+512*i);if(!i)c.rotate(pi)
 brand(c,-401,-100,1.45);c.restore()
 }
 for(let [x,w] of [[300,154],[483,38],[1530,38],[1597,154]]){
 c.fillStyle='#da130b';c.beginPath()
 for(let j=0;j<=128;j++){let y=j*8;c.lineTo(x+96*Math.cos(y*pi/256),y)}
 for(let j=128;j>=0;j--){let y=j*8;c.lineTo(x+w+96*Math.cos(y*pi/256),y)}
 c.fill()
 }
 })
 // Shell of revolution around the inclined shaft.
 const profile=[[-2.48,.44],[-2.41,.68],[-2.2,.86],[-1.14,1.19],[-1,1.2],[.92,1.2],[1.04,1.19],[2.06,.79],[2.28,.72],[2.6,.48]]
 const geom=new T.LatheGeometry(profile.map(([x,r])=>new T.Vector2(r,x)),96)
 geom.rotateZ(-pi/2)
 const uv=geom.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,(profile[i%profile.length][0]+2.48)/5.08,1-uv.getX(i))
 mesh(geom,new T.MeshStandardMaterial({map:tape,metalness:.21,roughness:.34,side:T.DoubleSide}),0,0,0,drum)
 drum.position.set(.74,2.68,0);drum.rotation.order='ZXY';drum.rotation.z=.197
 for(const [x,r,m,b] of [[-2.48,.46,red,.16],[-1,1.208,white,.028],[.92,1.208,white,.028],[2.08,.808,steel,.14],[2.56,.534,red,.06]])cyl(m,x,0,0,r,b,'x',drum,96)
 box(trim,0,.91,0,8.05,.39,1.56)
 box(red,.91,1.22,0,6.35,.19,1.87,.035)
 box(red,-1.83,1.72,0,.42,1.18,1.68,.07)
 cyl(red,-1.89,2.86,0,.322,2.27)
 // Cab shell, seams, grille, headlamps and bumper
 box(white,-3.1,1.77,0,2.12,1.34,2.43,.13)
 box(white,-3.05,2.8,0,2,1.02,2.43,.115)
 box(dark,-4.088,2.803,0,.137,1.01,2.307,.061).rotation.z=-.095
 box(glass,-4.109,2.8,0,.134,.902,2.21,.063).rotation.z=-.095
 box(white,-3.08,3.33,0,2.055,.2,2.48,.1)
 box(trim,-4.115,3.272,0,.285,.108,2.37,.04)
 box(dark,-3,3.451,0,.94,.09,1.32,.04)
 box(trim,-4.18,1.687,0,.104,1.042,2.087,.05)
 for(let i=0;i<18;i++)box(i%4?dark:steel,-4.248,1.23+i*.052,0,.044,i%4?.018:.047,1.995-i*.009)
 box(white,-4.061,.758,0,.496,.705,2.478,.1)
 box(trim,-4.11,.435,0,.466,.165,2.385,.035)
 box(dark,-4.275,.799,0,.111,.534,1.45,.045)
 for(let i=0;i<5;i++)box(trim,-4.337,.609+i*.085,0,.04,.046,1.27)
 box(silver,-4.355,.529,0,.02,.123,.45)
 for(const s of [-1,1]){
 for(let j=0;j<3;j++)box(trim,-4.169,2.145-j*.1,1.09*s,.033,.058,.087)
 box(trim,-4.326,.498,.951*s,.021,.049,.282)
 box(led,-4.34,.498,.951*s,.023,.029,.15)
 }
 for(let i=-3;i<=3;i++)box(red,-4.294,1.725,i*.059,.041,.4-.064*Math.abs(i),.047)
 for(const s of [-1,1]){
 const z=s*1.217
 box(trim,-3.155,2.81,z,1.609,.947,.055,.026)
 box(glass,-3.172,2.814,z+s*.03,1.493,.842,.039,.018)
 box(trim,-3.729,2.837,z+s*.052,.05,.865,.032).rotation.z=-.12
 box(steel,-2.331,1.815,z,.012,.933,.012)
 box(trim,-2.518,2.128,z,.221,.068,.068,.025)
 mesh(new T.PlaneGeometry(1.065,.266),logo,-3.266,1.906,z+s*.012).rotation.y=s===1?0:pi
 box(trim,-4.316,.788,.966*s,.051,.44,.418,.024)
 for(const j of [0,1]){
 box(silver,-4.35,.699+j*.173,.973*s,.04,.134,.367,.015)
 box(led,-4.378,.724+j*.173,.973*s,.021,.047,.346)
 }
 box(amber,-4.324,1.052,.975*s,.04,.04,.358)
 box(amber,-4.25,3.27,.976*s,.039,.049,.165)
 pipe(trim,.037,[-3.92,3.214,z],[-3.96,3.19,1.51*s],[-3.96,2.39,1.51*s],[-3.92,2.278,z])
 box(dark,-3.935,2.881,1.457*s,.175,.48,.256,.074)
 box(dark,-3.935,2.496,1.457*s,.175,.208,.256,.055)
 pipe(trim,.018,[-4.226,2.33,.95*s],[-4.196,2.446,.281*s],[-4.194,2.465,.04*s])
 box(trim,-4.201,2.445,.52*s,.027,.028,.931)
 box(dark,-3.897,.889,s*1.065,.397,.613,.363,.044)
 for(let j=0;j<3;j++)box(silver,-3.938,.536+j*.223,s*1.17,.371,.039,.247)
 box(steel,-1.137,.79,s*.959,1.443,.692,.608,.083)
 for(const x of [-1.62,-.654])box(trim,x,.79,s*.967,.075,.7,.626,.032)
 for(let j=0;j<2;j++)box(silver,.47,.557+j*.416,s*1.18,1.517,.112,.077)
 for(let j=0;j<10;j++)box(j%2?white:tail,.455+j*.298,1.219,s*.953,.276,.069,.042)
 for(const x of [-2.902,1.912,3.267]){
 const tire=new T.Group();rig.add(tire);tire.position.set(x,.586,s*1.049);wheels.push(tire)
 if(x>0)cyl(rubber,x,.586,s*.664,.584,.35)
 cyl(rubber,0,0,0,.585,.351,'z',tire,64)
 for(let i=0;i<48;i++){
 const a=i*pi/24;box(dark,.581*Math.cos(a),.581*Math.sin(a),0,.014,.053,.341,0,tire).rotation.z=a
 }
 for(const [r,l,m] of [[.494,.013,dark],[.475,.021,rubber],[.365,.032,silver],[.329,.04,steel],[.297,.044,silver],[.178,.053,steel],[.121,.083,silver]])cyl(m,0,0,(.17+l/2)*s,r,l,'z',tire)
 for(let i=0;i<10;i++){
 const a=i*pi/5
 for(const [r,l,m,d] of [[.249,.049,trim,.219],[.152,.021,silver,.234]])cyl(m,r*Math.cos(a),r*Math.sin(a),d*s,l,.026,'z',tire,8)
 }
 for(let j=0;j<9;j++){
 const a=.13+j*.36
 box(dark,x+.688*Math.cos(a),.586+.688*Math.sin(a),s*1.065,.073,.276,.442).rotation.z=a
 }
 }
 // Door trim, lower chassis, wheel arch and deck detailing.
 box(dark,-2.229,2.819,s*1.222,.137,.86,.015)
 for(let j=0;j<7;j++)box(steel,-2.229,2.657+j*.075,s*1.235,.107,.014,.012)
 box(dark,-3.117,2.31,s*1.237,1.627,.059,.035)
 box(white,-3.158,2.306,s*1.26,1.594,.012,.025)
 box(steel,-3.87,1.847,s*1.216,.012,.825,.011)
 box(white,-3.157,1.419,s*1.22,1.641,.06,.034,.015)
 box(amber,-3.847,1.279,s*1.231,.126,.054,.024)
 for(const x of [-3.761,-2.194,1.275,3.92]){
 box(trim,x,.604,s*1.021,.052,.614,.387)
 box(steel,x,.339,s*1.024,.067,.043,.39)
 }
 for(const x of [-1.526,-.97,-.434,.254,.906,1.556,2.212,2.86,3.535]){
 box(dark,x,1.103,s*.923,.148,.058,.078)
 box(amber,x,1.103,s*.969,.096,.027,.016)
 }
 for(let j=0;j<4;j++)box(dark,.524,.653+j*.074,s*.785,1.34,.039,.05)
 for(const x of [-.034,.927])box(steel,x,.824,s*1.13,.065,.708,.06)
 box(trim,-1.026,1.146,s*.993,.193,.056,.174,.024)
 cyl(steel,-1.881,2.865,1.139*s,.264,.047)
 cyl(red,-1.881,2.865,1.175*s,.209,.05)
 // Rear discharge and steps
 pipe(red,.079,[2.26,1.28,s*.841],[3.49,3.196,s*.544],[3.742,1.25,s*.854])
 pipe(silver,.035,[4.161,.595,s*1.047],[3.918,3.743,s*1.02],[3.586,3.743,s*1.02])
 box(tail,4.051,.777,s*.875,.058,.15,.372)
 }
 for(let j=0;j<10;j++)box(silver,4.151-j*.024,.729+j*.302,.778,.06,.051,.56)
 pipe(silver,.033,[4.16,.59,.519],[3.918,3.74,.519])
 cyl(red,3.55,3.343,0,.726,.946,'y',rig,16,.237)
 box(steel,3.991,2.013,0,.602,2.24,.607,.072).rotation.z=.43
 box(trim,4.079,.442,0,.207,.143,2.361)
 return {rig,drum,wheels}
}
// Bake rigid pieces together. The six wheels, barrel and body keep their own axes.
export function batch(parent){
 const sets=new Map()
 for(const o of [...parent.children]){
 if(!o.isMesh||o.material.transparent)continue
 if(!sets.has(o.material))sets.set(o.material,[])
 sets.get(o.material).push(o)
 }
 for(const [m,objects] of sets){
 if(objects.length<2)continue
 const vertices=[],normals=[],uv=[],indices=[]
 for(const o of objects){
 o.updateMatrix()
 const g=o.geometry.applyMatrix4(o.matrix),base=vertices.length/3
 vertices.push(...g.attributes.position.array);normals.push(...g.attributes.normal.array);uv.push(...g.attributes.uv.array)
 if(g.index)for(const n of g.index.array)indices.push(base+n)
 else for(let n=0;n<g.attributes.position.count;n++)indices.push(base+n)
 parent.remove(o);g.dispose()
 }
 const g=new T.BufferGeometry()
 for(const [key,arr,size] of [['position',vertices,3],['normal',normals,3],['uv',uv,2]])g.setAttribute(key,new T.Float32BufferAttribute(arr,size))
 g.setIndex(indices);parent.add(new T.Mesh(g,m))
 }
}
