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
cam.fov=.83
new HemisphericLight('sky',new V(0,1,0),scene).intensity=.7
new DirectionalLight('sun',new V(-.55,-1,.45),scene).intensity=.57
const mats=new Map<string,StandardMaterial>()
function mat(hex:string){
 if(!mats.has(hex)){const m=new StandardMaterial(hex,scene);m.diffuseColor=C.FromHexString('#'+hex);m.specularColor=C.Black();mats.set(hex,m)}
 return mats.get(hex)!
}
function shape(kind:string,c:string,x:number,y:number,z:number,w:number,h:number,d:number,parent?:Node){
 const a=kind==='box'?CreateBox(kind,{},scene):kind==='ball'?CreateSphere(kind,{segments:5},scene):CreateCylinder(kind,{height:1,tessellation:kind==='ring'?48:9,diameterTop:kind==='cone'?.12:1},scene)
 a.parent=parent||null;a.position.set(x,y,z);a.scaling.set(w,h,d);a.material=mat(c);return a
}
const box=shape.bind(null,'box'),ball=shape.bind(null,'ball'),disc=shape.bind(null,'ring')
const navy='19374a',cream='fff4cf',gold='ffb420',teal='17cec0',red='f65434'
function group(x:number,z:number){let a=new Node('group',scene);a.position.set(x,0,z);return a}
let seed=713
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
disc('209fb8',0,-1.15,0,180,.2,180)
for(const [w,y,c] of [[34,-1,'56d7cd'],[31,-.82,'b1eee1'],[30,-.64,'f1c274'],[29,-.46,'ffdd93'],[27,-.28,'679944'],[26.6,-.12,'77b955']] as const)disc(c,0,y,0,w,.24,w)
for(let i=0;i<170;i++){
 const a=rnd()*6.28,r=16+rnd()*24
 box(i%3?'7de3de':'45c8ce',Math.sin(a)*r,-1.04,Math.cos(a)*r,.4+rnd()*1.9,.02,.09)
}
const blockers:V[]=[]
for(let i=0;i<19;i++){
 const a=i*6.283/19,r=11.7+rnd()*1.25,x=Math.sin(a)*r,z=Math.cos(a)*r
 if(z< -7&&Math.abs(x)<8)continue
 const tree=group(x,z);blockers.push(tree.position)
 disc('6eac49',.3,.015,.2,2.6,.025,1.8,tree)
 if(i%4===0){ball('718d88',0,.48,0,1.8,1.6,1.6,tree);ball('afbab0',.55,.28,-.4,1,.9,1,tree);continue}
 shape('cone','975338',0,1,0,.76,2.6,.76,tree)
 for(let j=0;j<3;j++)shape('cone',['147454','21965c','54b956'][j],0,1.65+j*.7,0,2.7-j*.5,1.8,2.7-j*.5,tree)
 tree.scaling.y=.65+rnd()*.6
}
for(let i=0;i<110;i++){
 let x=rnd()*24-12,z=rnd()*24-12
 if(Math.hypot(x,z)>12||Math.abs(x)<2)continue
 disc(i%2?'a7d45c':'82bf50',x,.009,z,.4+rnd(),.01,.45)
 if(i%3===0)for(let k=0;k<3;k++)ball(k?cream:gold,x+k*.15,.095,z+rnd()*.4,.14,.18,.14)
}
const base=group(0,3)
blockers.push(base.position)
for(const [w,y,c] of [[4.5,.04,'719d42'],[4,.13,navy],[3.7,.22,cream],[3.3,.26,'427486'],[1.55,.5,navy],[1.3,.8,gold]] as const)disc(c,0,y,0,w,.19,w,base)
const lamps=[]
for(let i=0;i<3;i++)lamps.push(disc('486576',0,1.1+i*.45,0,1.05,.38,1.05,base))
disc(navy,0,2.35,0,1.4,.2,1.4,base)
const light=ball('a6e6ed',0,2.77,0,.85,.9,.85,base)
const beam=disc('ffeba0',0,10,0,.5,14,.5,base);beam.setEnabled(false)
const player=group(0,-3),body=group(0,0);body.parent=player
const shadow=disc('679a49',0,.025,-3,1.48,.022,1)
const boots=[-1,1].map(s=>box(navy,s*.25,.2,0,.41,.38,.6,body))
ball('ee7034',0,.76,0,1.06,1.05,.93,body)
box(red,0,1.13,0,1.05,.22,1,body)
ball(gold,0,1.65,0,1.48,1.22,1.29,body)
ball(navy,0,1.62,.39,1.26,.84,.72,body)
for(const s of [-1,1]){
 box(teal,s*.23,1.65,.725,.11,.26,.065,body)
 box(gold,s*.48,2.17,0,.31,.52,.37,body).rotation.z=-s*.24
 ball(cream,s*.57,.8,.18,.39,.43,.44,body)
}
box(navy,0,.81,-.48,.7,.69,.35,body);box(teal,0,.84,-.67,.46,.13,.04,body)
body.rotation.y=Math.PI
const homes=[[-5,0],[5,0],[3,8]]
const crates=homes.map(([x,z])=>{
 const a=group(x,z);disc("588d42",.12,.022,.11,1.75,.024,1.5,a);box('bc6124',0,.63,0,1.16,1.15,1.16,a)
 for(const s of [-1,1]){
 box(gold,0,.64+s*.48,0,1.3,.2,1.3,a)
 for(const t of [-1,1])box(gold,s*.52,.64,t*.52,.19,1.08,.19,a)
 box(navy,0,.64,s*.59,.58,.58,.04,a);box(cream,0,.64,s*.62,.33,.33,.04,a).rotation.z=.785
 }
 box(navy,0,1.22,0,.64,.04,.64,a);box(cream,0,1.25,0,.36,.04,.36,a).rotation.y=.785
 return a
})
let held:Node|null=null,score=0,vy=0,time=0
const keys=new Set<string>(),p=player.position
const dist=(a:Node)=>Math.hypot(p.x-a.position.x,p.z-a.position.z)
const near=()=>crates.find(a=>a.isEnabled()&&a!==held&&dist(a)<2)
function interact(){
 if(held){
 if(dist(base)<2.8){held.setEnabled(false);lamps[score++].material=mat(teal);el('count').textContent=score+'/3';document.querySelectorAll('i')[score-1].className='on'
 if(score===3){light.material=mat(gold);beam.setEnabled(true);el('win').style.display='block'}}
 else held.position.set(p.x,0,p.z)
 held=null
 }else held=near()||null
}
window.onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='KeyR'){location.reload();return}
 keys.add(e.code)
 if(e.code==='KeyE'&&score<3)interact()
 if(e.code==='Space'&&p.y===0)vy=7
}
window.onkeyup=e=>keys.delete(e.code)
window.onblur=()=>keys.clear()
const down=(a:string,b:string)=>Number(keys.has('Key'+a)||keys.has('Arrow'+b))
function tick(dt:number){
 time+=dt
 const x=down('D','Right')-down('A','Left'),z=down('W','Up')-down('S','Down'),len=Math.hypot(x,z)
 if(len){
 const speed=(held?4.7:6.6)*dt/len
 p.x+=x*speed;p.z+=z*speed
 const angle=Math.atan2(x,z)-body.rotation.y
 body.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*.24
 }
 for(const b of blockers){
 const dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz),r=b===base.position?1.18:1
 if(d<r&&d>0){p.x+=dx*(r/d-1);p.z+=dz*(r/d-1)}
 }
 const r=Math.hypot(p.x,p.z);if(r>13.5){p.x*=13.5/r;p.z*=13.5/r}
 vy-=19*dt;p.y=Math.max(0,p.y+vy*dt);if(!p.y)vy=0
 shadow.position.set(p.x,.025,p.z)
 const stride=len?Math.sin(time*15):0
 boots.forEach((a,i)=>a.position.z=stride*(i?1:-1)*.23)
 body.position.y=Math.abs(stride)*.09
 if(held)held.position.set(p.x,p.y+2.5,p.z)
 light.position.y=2.82+.09*Math.sin(time*3)
}
let acc=0
const focus=p.clone()
engine.runRenderLoop(()=>{
 acc+=Math.min(.1,engine.getDeltaTime()/1000)
 while(acc>=1/60){tick(1/60);acc-=1/60}
 focus.x+=(p.x*.82-focus.x)*.13;focus.z+=(p.z*.82-focus.z)*.13
 cam.position.set(focus.x,12.5,focus.z-14.5);cam.setTarget(new V(focus.x,.6,focus.z+1.6))
 el('action').textContent=score===3?'All cells delivered':held?dist(base)<2.8?'E  ·  Install cell':'Carry to the tower   /   E  ·  Drop':near()?'E  ·  Pick up cell':'Find a gold power cell'
 scene.render()
})
window.onresize=()=>engine.resize()

