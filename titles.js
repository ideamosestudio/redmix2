import * as T from './a/three.module.min.js'

// Fixed depth between the production plant and the truck. Depth testing
// keeps the cab, antenna and drum in front of the kinetic typography.
export async function titles(scene){
 await document.fonts.load('220px Anton','HORMIGÓN')
 const words=['HORMIGÓN','BOMBEO','REDMIX']
 const alphabet=[...new Set(words.join(''))]
 const sheet=document.createElement('canvas')
 sheet.width=1024;sheet.height=1024
 const ctx=sheet.getContext('2d'),glyphs={}
 ctx.fillStyle='white';ctx.font='210px Anton'
 const cap=ctx.measureText('H').actualBoundingBoxAscent
 alphabet.forEach((letter,i)=>{
  const x=i%5*200+10,y=Math.floor(i/5)*310+250
  const m=ctx.measureText(letter)
  ctx.fillText(letter,x,y)
  glyphs[letter]={x,y,w:m.width}
 })
 const atlas=new T.CanvasTexture(sheet)
 atlas.minFilter=T.LinearMipmapLinearFilter
 const group=new T.Group()
 scene.add(group)
 const faces=words.map(word=>{
  const length=[...word].reduce((n,c)=>n+glyphs[c].w,0)
  let advance=0
  return [...word].map((c,i)=>{
   const {x,y,w}=glyphs[c]
   const geo=new T.PlaneGeometry(1,1)
   const uv=geo.attributes.uv
   for(let j=0;j<4;j++)uv.setXY(j,(x-3+(w+6)*uv.getX(j))/1024,1-(y+6-(cap*1.24+6)*uv.getY(j))/1024)
   const mat=new T.MeshBasicMaterial({map:atlas,color:0xfffaf1,transparent:true,depthWrite:false,toneMapped:false})
   const mesh=new T.Mesh(geo,mat)
   group.add(mesh)
   const span={mesh,left:(advance+w/2)/length,width:(w+6)/length,order:i/word.length}
   advance+=w
   return span
  })
 })
 const ease=k=>{k=Math.min(1,Math.max(0,k));return k*k*(3-2*k)}
 // Spend most of each scroll interval on the actual letter transition.
 const scrub=s=>2.72*ease(s/.012)+1.04*ease((s-.012)/.044)+.34*ease((s-.056)/.01)
 return (camera,w,h,mobile,time,scroll,pan,reduce)=>{
  const depth=2020,scale=2*depth/camera.projectionMatrix.elements[5]/h
  const span=w*(mobile?.90:.899)
  const height=mobile?Math.min(w*.206,h*.264):Math.min(w*.204,h*.273)
  const top=mobile?Math.max(72,h*.252):Math.max(h*.193,Math.min(133,w*.088)+height*.235+6)
  const offset=mobile?pan*3:pan*12
  const start=(w-span)/2+offset
  // Settle the current word before handing timing over to scroll.
  const clock=reduce?1:time
  const beat=Math.floor(clock/4.1)
  const settle=ease((scroll-.015)/.05)
  const t=clock+(beat*4.1+1-clock)*settle
    +scrub(scroll-.067)+scrub(scroll-.147)
  const which=Math.floor(t/4.1)%words.length
  const progress=t%4.1
  const fade=1-ease((scroll-.225)/.072)
  const f=camera.projectionMatrix.elements
  const cx=depth*f[8]/f[0],cy=depth*f[9]/f[5]
  group.position.set(camera.position.x+cx,camera.position.y+cy,camera.position.z-depth)
  faces.forEach((letters,j)=>{
   const delta=(j-which+3)%3
   for(const {mesh,left,width,order} of letters){
    const delay=order*.34
    let k=0
    {
     const enter=ease((progress+.38-delay)/.68)
     const exit=ease((progress-3.72-delay)/.68)
     if(delta===0)k=enter+exit
     else if(delta===1&&progress>3.72)k=exit
     else if(delta===2&&progress<1.04&&t>=4.1)k=1+enter
     else {mesh.visible=false;continue}
    }
    const alpha=Math.sin(Math.PI*k/2)
    mesh.visible=alpha*fade>.005
    if(!mesh.visible)continue
    mesh.material.opacity=alpha*fade
    const y=top+height*.38+height*(1-k)*.82-scroll*h*.26
    mesh.position.set((start+left*span-w/2)*scale,(h/2-y)*scale,0)
    mesh.rotation.x=(1-k)*.7
    mesh.scale.set(width*span*scale,(1.24+6/cap)*height*scale,1)
   }
  })
 }
}
