import * as T from './a/three.module.min.js'
const PI=Math.PI
export function plant(scene,rock){
 const light=new T.HemisphereLight(0xffe6d4,0x463225,1.04)
 scene.add(light)
 const sun=new T.DirectionalLight(0xffbc77,3.1);sun.position.set(6,2,-7);scene.add(sun)
 scene.fog=new T.FogExp2(0xa58165,.000196)
 const sky=new T.Mesh(new T.SphereGeometry(14900,48,30),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{clock:{value:0}},
 vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 ray;uniform float clock;
 float hash(vec2 p){vec3 h=fract(vec3(p.xyx)*.1031);h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);}
 float n(vec2 p){vec2 f=fract(p);f=f*f*(3.-2.*f);vec2 i=floor(p);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){vec3 dir=normalize(ray);vec2 d=vec2(dir.x,dir.y)/max(.2,-dir.z);vec2 p=(d*vec2(3.,7.)+vec2(clock*.032,3.1));float c=0.;float k=.52;
 for(int i=0;i<6;i++){c+=n(p)*k;p=mat2(1.86,-.83,.83,1.86)*p;k*=.51;}
 float h=max(.0,d.y);float r=length(d-vec2(.371,.134));float sun=exp(-r*6.);
 vec3 col=mix(vec3(.92,.58,.315),vec3(.17,.198,.24),smoothstep(.04,.56,h+c*.1));
 col=mix(col,vec3(.14,.14,.16)+vec3(.17,.14,.14)*c,smoothstep(.265,.65,c+h*.22));
 col+=vec3(1.,.435,.132)*sun*(1.3-c)*1.44+vec3(1.,.82,.42)*exp(-r*28.)*1.7+vec3(1.)*(1.-smoothstep(.013,.016,r));
 col+=.014*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(col,1.);}`}))
 scene.add(sky)
 rock.wrapS=rock.wrapT=T.RepeatWrapping;rock.anisotropy=4
 const floor=new T.Mesh(new T.PlaneGeometry(21000,14500),new T.MeshStandardMaterial({color:0x756d68,map:rock,bumpMap:rock,bumpScale:.75,metalness:.23,roughness:.49}))
 rock.repeat.set(25,18);floor.rotation.x=-PI/2;floor.position.z=-3100;scene.add(floor)
 const metal=new T.MeshStandardMaterial({color:0x454346,metalness:.38}),tin=new T.MeshStandardMaterial({color:0xb2b2b0,roughness:.72}),red=new T.MeshStandardMaterial({color:0x882313}),rail=new T.MeshStandardMaterial({color:0xb36a35}),lamp=new T.MeshBasicMaterial({color:0xffab44})
 const group=new T.Group();scene.add(group)
 const box=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,40),cone=new T.CylinderGeometry(1,.2,1,40)
 function piece(shape,m,x,y,z,w,h,l,tilt=0){const o=new T.Mesh(shape,m);o.position.set(x,y,z);o.scale.set(w,h,l);o.rotation.z=tilt;group.add(o);return o}
 const beam=(...q)=>piece(box,...q)
 function tank(x,z,h,r){
 const y=325+h/2
 piece(tube,tin,x,y,z,r,h,r)
 piece(cone,tin,x,244,z,r,162,r)
 for(let j=0;j<10;j++)piece(tube,j===7||j===3?red:metal,x,325+j*h/10,z,r+1,j===3||j===7?46:2,r+1)
 for(let j=0;j<12;j++){
 const a=j*PI/6,u=x+Math.sin(a)*r,v=z+Math.cos(a)*r
 if(j%3===0)beam(metal,u,167,v,12,334,12)
 beam(metal,u,345+h,v,3,43,3)
 if(j<5)beam(tin,u,y,v,2,h,2)
 }
 for(const t of [324,337,358])piece(tube,metal,x,h+t,z,r+3,3,r+3)
 piece(tube,metal,x,h+357,z,21,67,21);piece(tube,metal,x,h+391,z,27,7,27)
 beam(lamp,x+28,h+393,z,9,7,8)
 for(let s of [-1,1]){
 beam(metal,x+r+8,y-64,z+s*14,4,h+184,4)
 beam(metal,x,169,z+r,8,Math.hypot(2*r,310),9,s*Math.atan(2*r/310))
 }
 for(let k=0;k<h+199;k+=17)beam(metal,x+r+8,172+k,z,5,3,30)
 }
 tank(-1210,-2900,875,127);tank(-929,-2930,798,124);tank(-670,-3050,575,113)
 tank(1770,-4250,835,175);tank(2140,-4250,733,160)
 function conveyor(x,y,z,width,a){
 const ca=Math.cos(a),sa=Math.sin(a)
 for(const j of [-21,0,28])beam(metal,x-j*sa,y+j*ca,z,width,j===0?14:4,39,a)
 for(let u=-width/2;u<width/2;u+=50){
 beam(metal,x+ca*u,y+sa*u,z,4,58,18,a)
 beam(metal,x+ca*(u+24),y+sa*(u+24),z,5,73,12,a+.82)
 if(Math.round((u+width/2)/50)%5===0)beam(metal,x+ca*u,(y+sa*u)/2,z,14,y+sa*u,15)
 }}
 conveyor(-1910,547,-2730,1520,.36);conveyor(1097,422,-4180,1390,.345)
 for(let j=0;j<10;j++){
 const x=-860+158*j
 for(let k=0;k<4;k++)beam(metal,x,138+68*k,-3440,18,448,18)
 beam(tin,x,528,-3450,158,214,254)
 for(let i=0;i<12;i++)beam(metal,x+i*13-73,528,-3321,2,212,6)
 beam(metal,x,425,-3298,165,12,67)
 beam(rail,x,464,-3270,165,3,4)
 beam(rail,x,443,-3270,4,43,4)
 beam(metal,x,212,-3410,10,444,14,.31)
 }
 for(let j=0;j<17;j++){
 const x=-2900+j*180
 for(let k=0;k<2;k++){
 const y=255+k*220
 beam(metal,x,y/2,-2200,30,y,32)
 beam(metal,x,y,-2200,182,29,90)
 }
 for(let k=0;k<3;k++)beam(metal,x+7*k,510,-2200,2,96+10*k,2)
 if(j>5)break
 }
 const buckets=new Map()
 for(const mesh of group.children){
 const id=mesh.geometry.id+'-'+mesh.material.id
 if(!buckets.has(id))buckets.set(id,[])
 buckets.get(id).push(mesh)
 }
 group.clear()
 for(const list of buckets.values()){
 const batch=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
 list.forEach((o,i)=>{o.updateMatrix();batch.setMatrixAt(i,o.matrix)})
 group.add(batch)
 }
 const dust=new T.BufferGeometry(),points=[]
 for(let k=0;k<1850;k++)points.push(Math.random()*3900-2080,Math.random()**2*660,Math.random()*-2900-510)
 dust.setAttribute('position',new T.Float32BufferAttribute(points,3))
 const particles=new T.Points(dust,new T.PointsMaterial({color:0xffce92,size:2.3,transparent:true,opacity:.33,depthWrite:false,blending:T.AdditiveBlending}))
 scene.add(particles)
 return time=>{sky.material.uniforms.clock.value=time;particles.position.x=230*Math.sin(time*.12);particles.position.y=14*Math.sin(time*.54)}
}
