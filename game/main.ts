import {DynamicTexture} from '@babylonjs/core/Materials/Textures/dynamicTexture'
import {Texture} from '@babylonjs/core/Materials/Textures/texture'
import {Mesh} from '@babylonjs/core/Meshes/mesh'
import {VertexData} from '@babylonjs/core/Meshes/mesh.vertexData'
import {Engine} from '@babylonjs/core/Engines/engine'
import {Scene} from '@babylonjs/core/scene'
import {Vector3 as V} from '@babylonjs/core/Maths/math.vector'
import {Color3 as C,Color4} from '@babylonjs/core/Maths/math.color'
import {FreeCamera} from '@babylonjs/core/Cameras/freeCamera'
import {HemisphericLight} from '@babylonjs/core/Lights/hemisphericLight'
import {DirectionalLight} from '@babylonjs/core/Lights/directionalLight'
import {StandardMaterial} from '@babylonjs/core/Materials/standardMaterial'
import {TransformNode as Node} from '@babylonjs/core/Meshes/transformNode'
import {CreateBox} from '@babylonjs/core/Meshes/Builders/boxBuilder'
import {CreateCylinder} from '@babylonjs/core/Meshes/Builders/cylinderBuilder'
import {CreateSphere} from '@babylonjs/core/Meshes/Builders/sphereBuilder'
import '@babylonjs/core/Materials/standardMaterial'
const el=(s:string)=>document.getElementById(s)!
const engine=new Engine(el('game') as HTMLCanvasElement,true),scene=new Scene(engine)
scene.clearColor=new Color4(.24,.76,.84,1)
const cam=new FreeCamera('follow',new V(0,12,-15),scene)
cam.fov=.78
new HemisphericLight('sky',new V(0,1,0),scene).intensity=.7
new DirectionalLight('sun',new V(-.55,-1,.45),scene).intensity=.57
const mats=new Map<string,StandardMaterial>()
function mat(hex:string){
 if(!mats.has(hex)){const m=new StandardMaterial(hex,scene);m.diffuseColor=C.FromHexString('#'+hex);m.specularColor=C.Black();mats.set(hex,m)}
 return mats.get(hex)!
}
function shape(kind:string,c:string,x:number,y:number,z:number,w:number,h:number,d:number,parent?:Node){
 const a=kind==='box'?CreateBox(kind,{},scene):kind==='ball'?CreateSphere(kind,{segments:3},scene):CreateCylinder(kind,{height:1,tessellation:kind==='ring'?16:7,diameterTop:kind==='cone'?.12:1},scene)
 a.parent=parent||null;a.position.set(x,y,z);a.scaling.set(w,h,d);a.material=mat(c);return a
}
const box=shape.bind(null,'box'),ball=shape.bind(null,'ball'),disc=shape.bind(null,'ring')
const navy='19374a',cream='fff4cf',gold='ffb420',teal='17cec0',red='f65434'
function group(x:number,z:number){let a=new Node('group',scene);a.position.set(x,0,z);return a}
let seed=713
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
disc('209fb8',0,-1.15,0,180,.2,180)
const blockers:V[]=[]
function paint(name:string,size:number,draw:(g:CanvasRenderingContext2D)=>void){
 const t=new DynamicTexture(name,size,scene,false,Texture.NEAREST_SAMPLINGMODE)
 draw(t.getContext() as CanvasRenderingContext2D);t.update(true)
 const m=new StandardMaterial(name,scene);m.diffuseTexture=t;m.specularColor=C.Black();m.backFaceCulling=false
 return m
}
function surface(name:string,pos:number[],uv:number[],idx:number[],material:StandardMaterial){
 const mesh=new Mesh(name,scene),data=new VertexData(),normals:number[]=[]
 VertexData.ComputeNormals(pos,idx,normals)
 data.positions=pos;data.indices=idx;data.normals=normals;data.uvs=uv;data.applyToMesh(mesh);mesh.material=material
 return mesh
}
// Each triangle has one grade, shared by the renderer and movement.
const LIMIT=.72, N=64, side=N+1
const clamp=(v:number)=>Math.max(0,Math.min(1,v))
function hill(x:number,z:number){
 const r=Math.hypot(x,z)
 const mesa=(cx:number,cz:number,rx:number,rz:number,rise:number,edge:number)=>
 rise*clamp((1-Math.hypot((x-cx)/rx,(z-cz)/rz))/edge)
 const west=mesa(-6.5,6.5,5.25,4.65,3.25,.26)
 const east=mesa(6.8,7,4.8,4.2,2.25,.26)
 const ramp=Math.min(2.25,Math.max(0,(z-3)*.45),Math.max(0,(x-1.25)*2.4),Math.max(0,(5.3-x)*2.4),Math.max(0,(11-z)*1.4))
 const bridge=Math.min(2.25,Math.max(0,(z-3)*.45),Math.max(0,(x-3)*1.8),Math.max(0,(8-x)*2),Math.max(0,(10-z)*1.4))
 const ridge=mesa(-1.8,11.4,4.7,3.5,2.2,.38)
 const banks=Math.max(mesa(-8,-2.7,5.4,4.9,1.55,.82),mesa(8,-3.3,5.8,5.8,1.65,.85),mesa(-1,-10,5,4,1.1,.74))
 return Math.max(west,bridge,east*clamp((x-3.9)/1.65),ramp,ridge,banks)*(1-clamp((r-12.8)/1.15))-1.5*clamp((r-13.7)/.9)
}
const heights=Array.from({length:side*side},(_,k)=>hill(k%side/2-16,Math.floor(k/side)/2-16))
function sample(x:number,z:number){
 const X=x*2+32,Z=z*2+32,i=Math.min(63,Math.floor(X)),j=Math.min(63,Math.floor(Z)),k=j*side+i
 const u=X-i,v=Z-j,a=heights[k],b=heights[k+1],c=heights[k+side],d=heights[k+side+1]
 const lo=u+v<=1,gx=2*(lo?b-a:d-c),gz=2*(lo?c-a:d-b)
 return {h:lo?a+(u*gx+v*gz)/2:d+((u-1)*gx+(v-1)*gz)/2,gx,gz,grade:Math.hypot(gx,gz)}
}
function ground(x:number,z:number){return sample(x,z).h}
const rim=Array.from({length:12},(_,i)=>[.32*Math.cos(i*Math.PI/6),.32*Math.sin(i*Math.PI/6)])
function passable(x:number,z:number){
 if(Math.hypot(x,z)>12.6||sample(x,z).grade>LIMIT)return false
 return rim.every(([a,b])=>sample(x+a,z+b).grade<=LIMIT)
}
function traverse(dx:number,dz:number){
 if(passable(p.x+dx,p.z+dz)){p.x+=dx;p.z+=dz;return}
 if(dx&&passable(p.x+dx,p.z))p.x+=dx
 if(dz&&passable(p.x,p.z+dz))p.z+=dz
}
const land=paint('meadow tiles',1024,g=>{
 const tile=(bg:string,colors:string[],stone=false)=>{
  const c=document.createElement('canvas');c.width=c.height=64
  const ctx=c.getContext('2d')!;ctx.fillStyle=bg;ctx.fillRect(0,0,64,64)
  for(let j=0;j<(stone?35:64);j++){
   const x=Math.floor(rnd()*32)*2,y=Math.floor(rnd()*32)*2
   ctx.fillStyle=colors[j%colors.length];ctx.fillRect(x,y,stone?10:4,stone?5:2)
   ctx.fillRect(x+2,y-2,stone?6:2,2)
  }
  return g.createPattern(c,'repeat')!
 }
 const grass=tile('#73c632',['#6abe2b','#84d43b','#63b12a','#91da49'])
 const rock=tile('#aa6643',['#d39063','#864833','#b87749'],true)
 const trail=tile('#eab66c',['#dc9b53','#ffd88b','#d99954'],true)
 g.fillStyle=grass;g.fillRect(0,0,1024,1024)
 for(let j=0;j<12;j++)for(let i=0;i<12;i++){
  const x=i*98+(j%2)*47,y=j*90+(i%3)*14
  g.fillStyle='#459a27'
  for(let k=-2;k<=2;k++){g.fillRect(x+k*3,y+Math.abs(k)*2,2,7);g.fillRect(x+k*4,y+Math.abs(k)*2-2,2,3)}
 }
 const leaves=tile('#218645',['#35aa54','#156a39','#64c848'],true)
 for(let j=0;j<512;j++)for(let i=0;i<512;i++){
  const x=i/16-16,z=16-j/16,h=ground(x,z)
  const path=Math.min(Math.abs(z-.5-1.35*Math.cos(.57*x))+(Math.max(0,Math.abs(x)-7)),Math.abs(x-3.28-.32*Math.sin(z*.7))+Math.max(0,-z,z-8))
  const patch=Math.sin(x*1.3)+Math.sin(z*1.6)+Math.cos(x*.6+z*.5)
  if(h<0)g.fillStyle=rock
  else if(path<.61+.035*Math.sin(i+j))g.fillStyle=path<.51?trail:'#996038'
  else if(patch>1.62&&Math.hypot(x,z-3)>2.5)g.fillStyle=leaves
  else if(Math.abs(Math.hypot(x,z-3)-2.32)<.19)g.fillStyle=trail
  else continue
  g.fillRect(i*2,j*2,2,2)
 }
})
const stone=paint('copper shale',64,g=>{
 g.fillStyle='#623f48';g.fillRect(0,0,64,64)
 for(let j=0;j<4;j++)for(let i=-1;i<4;i++){
  const x=i*22+(j%2)*11,y=j*16
  g.fillStyle=['#985242','#b5674e','#cd7954','#a95c4c'][(j*3+i+5)%4]
  g.fillRect(x,y,20,14);g.fillStyle='#e69766';g.fillRect(x+1,y,17,3)
  g.fillStyle='#793c39';g.fillRect(x+2,y+11,17,3);g.fillRect(x+17,y+7,3,4)
 }
})
const turf={v:[] as number[],u:[] as number[],i:[] as number[]},walls={v:[] as number[],u:[] as number[],i:[] as number[]}
for(let j=0;j<N;j++)for(let i=0;i<N;i++){
 const k=j*side+i
 for(const [a,b,c] of [[k,k+1,k+side],[k+1,k+side+1,k+side]]){
  const slope=sample(i/2-16+(a===k?.16:.34),j/2-16+(a===k?.16:.34))
  const steep=slope.grade>LIMIT,t=steep?walls:turf
  for(const n of [a,b,c]){
   const x=n%side/2-16,z=Math.floor(n/side)/2-16,h=heights[n]
   t.i.push(t.v.length/3);t.v.push(x,h,z)
   if(steep)t.u.push((Math.abs(slope.gx)>Math.abs(slope.gz)?z:x)/3,h/2.5)
   else t.u.push(x/32+.5,z/32+.5)
  }
 }
}
surface('open slopes',turf.v,turf.u,turf.i,land)
surface('rock cuts',walls.v,walls.u,walls.i,stone)
const lookout=group(-5,5.5);lookout.position.y=ground(-5,5.5);lookout.scaling.setAll(.68)
for(let i=0;i<4;i++)shape('drum',i%2?red:cream,0,.36+i*.7,0,1.55-i*.16,.72,1.55-i*.16,lookout)
disc(navy,0,2.85,0,1.68,.18,1.68,lookout)
disc('ffe175',0,3.3,0,1.04,.84,1.04,lookout)
shape('cone',red,0,4,0,1.65,.72,1.65,lookout)
for(const x of [2.12,4.81]){
 const flag=group(x,3.38);flag.position.y=ground(x,3.38)
 disc(navy,0,.99,0,.09,2,.09,flag)
 box(red,.36,1.79,0,.75,.46,.09,flag);box(cream,.26,1.79,-.055,.14,.46,.02,flag)
}
for(let j=0;j<95;j++){
 const a=rnd()*6.28,r=15+rnd()*10
 box('81ebe2',r*Math.cos(a),-1.04,r*Math.sin(a),.45+rnd()*1.3,.025,.1)
}
const base=group(0,3)
blockers.push(base.position,lookout.position)
for(const [w,y,c] of [[4.5,.04,'719d42'],[4,.13,navy],[3.7,.22,cream],[3.3,.26,'427486'],[1.55,.5,navy],[1.3,.8,gold]] as const)disc(c,0,y,0,w,.19,w,base)
const lamps=[]
for(let i=0;i<3;i++)lamps.push(disc('486576',0,1.1+i*.45,0,1.05,.38,1.05,base))
disc(navy,0,2.35,0,1.4,.2,1.4,base)
const light=ball('a6e6ed',0,2.77,0,.85,.9,.85,base)
const beam=disc('ffeba0',0,10,0,.5,14,.5,base);beam.setEnabled(false)
const player=group(0,-3),body=group(0,0);body.parent=player
const shadow=disc('679a49',0,.055,-3,1.48,.022,1)
const suit=paint('Comet flight suit',128,g=>{
 g.fillStyle='#ff9822';g.fillRect(0,0,128,128)
 g.fillStyle='#ffd043';g.fillRect(0,0,128,32)
 g.fillStyle='#ffedac';g.fillRect(0,28,128,3)
 g.fillStyle='#d54125';g.fillRect(0,83,128,45)
 g.fillStyle='#183046';g.fillRect(0,92,128,9)
 g.fillStyle='#fff1bd';g.fillRect(59,91,10,10)
 g.fillStyle='#172235';g.fillRect(62,94,4,4)
 // All facial features are painted on the same continuous shell.
 for(const side of [-1,1]){
  g.save();g.translate(64+side*7,52);g.rotate(side*.18)
  g.fillStyle='#331d2d';g.fillRect(-6,-10,12,22)
  g.fillStyle='#fff8d9';g.fillRect(-5,-8,10,18)
  g.fillStyle='#172235';g.fillRect(-2-side*2,-4,5,12)
  g.fillStyle='white';g.fillRect(-1-side*2,-4,2,4)
  g.fillStyle='#331d2d';g.fillRect(-7,-13,14,5)
  g.restore()
 }
 g.fillStyle='#3a202a';g.fillRect(57,69,13,4);g.fillRect(68,66,4,5)
 g.fillStyle='white';g.fillRect(59,69,6,2)
 for(const x of [0,128]){g.fillStyle='#173745';g.fillRect(x-9,42,18,25);g.fillStyle='#68f2db';g.fillRect(x-6,47,12,4);g.fillRect(x-4,55,8,4)}
})
suit.emissiveColor=new C(.23,.23,.23);suit.diffuseColor=new C(.89,.89,.89)
const shell:number[]=[],coords:number[]=[],faces:number[]=[]
const profile=[[.44,.02],[.5,.36],[.68,.59],[.92,.69],[1.74,.69],[1.98,.6],[2.16,.39],[2.25,.02]]
profile.forEach(([y,r],j)=>{
 for(let i=0;i<=16;i++){
  const a=(i/16-.5)*Math.PI*2,k=j*17+i
  shell.push(Math.sin(a)*r,y,Math.cos(a)*r);coords.push(i/16,(y-.44)/1.81)
  if(i<16&&j<profile.length-1)faces.push(k,k+17,k+1,k+1,k+17,k+18)
 }
})
const suitMesh=surface('Comet',shell,coords,faces,suit);suitMesh.parent=body
const boots=[-1,1].map(s=>ball(navy,s*.37,.18,.09,.54,.36,.77,body))
const gloves=[-1,1].map(s=>ball(cream,s*.98,1,.15,.42,.47,.5,body))

body.rotation.y=Math.PI
const homes=[[-5,0],[5,0],[3,8]]
const crates=homes.map(([x,z])=>{
 const a=group(x,z);a.position.y=ground(x,z);box('bc6124',0,.63,0,1.16,1.15,1.16,a)
 for(const s of [-1,1]){
 box(gold,0,.64+s*.48,0,1.3,.2,1.3,a)
 for(const t of [-1,1])box(gold,s*.52,.64,t*.52,.19,1.08,.19,a)
 box(navy,0,.64,s*.59,.58,.58,.04,a);box(cream,0,.64,s*.62,.33,.33,.04,a).rotation.z=.785
 }
 box(navy,0,1.22,0,.64,.04,.64,a);box(cream,0,1.25,0,.36,.04,.36,a).rotation.y=.785
 return a
})
let altitude=0;let held:Node|null=null,score=0,vy=0,time=0
const keys=new Set<string>(),p=player.position
const dist=(a:Node)=>Math.hypot(p.x-a.position.x,p.z-a.position.z)
const near=()=>crates.find(a=>a.isEnabled()&&a!==held&&dist(a)<2)
function interact(){
 if(held){
 if(dist(base)<2.8){held.setEnabled(false);lamps[score++].material=mat(teal);el('count').textContent=score+'/3';document.querySelectorAll('i')[score-1].className='on'
 if(score===3){light.material=mat(gold);beam.setEnabled(true);el('win').style.display='block'}}
 else held.position.set(p.x,ground(p.x,p.z),p.z)
 held=null
 }else held=near()||null
}
window.onkeydown=e=>{
 if(e.repeat)return
 if(watching&&e.code==='KeyP'){paused=!paused;showMode();return}
 if(watching&&/^(Arrow|Key[WASDE]|Space)/.test(e.code)){watching=false;keys.clear();showMode()}
 if(e.code==='KeyR'){location.replace(location.pathname);return}
 keys.add(e.code)
 if(e.code==='KeyE'&&score<3)interact()
 if(e.code==='Space'&&altitude===0)vy=7
}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>keys.clear()
const down=(a:string,b:string)=>Number(keys.has('Key'+a)||keys.has('Arrow'+b))
let watching=location.search.includes('watch'),paused=false,frame=0
const tour='150 27W 45A 70 1E 100 63D 20W 70 1E 105 14S 45D 60 1E 90 63A 20W 65 1E 90 27D 59W 80 1E 80 64S 17A 80 1E'.split(' ')
function showMode(){
 el('zone').textContent=watching?(paused?'PAUSED · P to resume':'DEMO · P to pause / WASD to take over'):'SUNREACH COVE'
}
showMode()
function tick(dt:number){
 if(watching){
  if(paused||document.hidden)return
  keys.clear()
  const action=tour[0]||'',key=action.replace(/[0-9]/g,'')
  if(!action){watching=false;showMode()}
  else if(key==='E')interact()
  else if(key)keys.add('Key'+key)
  if(++frame===parseInt(action)){frame=0;tour.shift()}
 }
 time+=dt
 const x=down('D','Right')-down('A','Left'),z=down('W','Up')-down('S','Down'),len=Math.hypot(x,z)
 if(len){
 const speed=(held?4.7:6.6)*dt/len
 traverse(x*speed,z*speed)
 const angle=Math.atan2(x,z)-body.rotation.y
 body.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*.24
 }
 for(const b of blockers){
 const dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz),r=b===base.position?1.18:1
 if(d<r&&d>0){traverse(dx*(r/d-1),dz*(r/d-1))}
 }
 const r=Math.hypot(p.x,p.z);if(r>12.6){p.x*=12.6/r;p.z*=12.6/r}
 vy-=19*dt;altitude=Math.max(0,altitude+vy*dt);if(!altitude)vy=0;const floor=ground(p.x,p.z);p.y=floor+altitude
 shadow.position.set(p.x,floor+.064,p.z);shadow.rotation.x=Math.atan(ground(p.x,p.z-.5)-ground(p.x,p.z+.5));shadow.rotation.z=Math.atan(ground(p.x+.5,p.z)-ground(p.x-.5,p.z))
 const stride=len?Math.sin(time*15):0
 boots.forEach((a,i)=>a.position.z=stride*(i?1:-1)*.23)
 body.position.y=Math.abs(stride)*.09;gloves.forEach((g,i)=>{g.position.z=.17+stride*(i?-1:1)*.34;g.position.y=held?2.38:1+.055*Math.sin(time*4)})
 if(held)held.position.set(p.x,p.y+2.5,p.z)
 light.position.y=2.82+.09*Math.sin(time*3)
}
let acc=0
const focus=p.clone()
engine.runRenderLoop(()=>{
 acc+=Math.min(.1,engine.getDeltaTime()/1000)
 while(acc>=1/60){tick(1/60);acc-=1/60}
 focus.y+=(ground(p.x,p.z)-focus.y)*.12;focus.x+=(p.x*.82-focus.x)*.13;focus.z+=(p.z*.82-focus.z)*.13
 cam.position.set(focus.x,10.5+focus.y,focus.z-15.5);cam.setTarget(new V(focus.x,.6+focus.y,focus.z+2.55))
 el('action').textContent=score===3?'All cells delivered':held?dist(base)<2.8?'E  ·  Install cell':'Carry to the tower   /   E  ·  Drop':near()?'E  ·  Pick up cell':'Find a gold power cell'
 scene.render()
})
window.onresize=()=>engine.resize()
