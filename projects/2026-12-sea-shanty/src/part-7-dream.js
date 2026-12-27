// ===== PART 7 | 60-70s | All hands on the pump (times are song seconds) =====
function synapse(x,y,r,look){
  halo(x,y,r*4.2,'120,240,255',.75);
  const o=ell(x,y,r,r);solid(o,RG(b,x-r*.28,y-r*.4,0,r*1.5+Math.hypot(x,y)*0,[[0,'#ffffff'],[1,'#69ddeb']]));
  solid(o,'#d9fbff');stk(o,'#2aa8c8',4);
  for(const a of [-1,1])solid(ell(x+r*(look*.18+a*.26),y-r*.08,r*.1,r*.17),'#244364');
  const m=new Path2D();m.moveTo(x-r*.18,y+r*.24);m.quadraticCurveTo(x,y+r*.48,x+r*.2,y+r*.24);stk(m,'#244364',3);
}
// 60-61.4: over the closing Part 6 shot, the bubbles burst and three synapses dive down the hatch.
function part7Open(s){
  dreamFrame(s,io(P0(s,60,60.55)));
  [0,1,2].forEach(i=>{
    const u=P0(s,60.1+i*.15,60.85+i*.15+(i===2?.2:0));
    if(u<=0||u>=1)return;
    const w=i===2?KF(u,[[0,0],[.45,.42],[.68,.42],[1,1]]):u;
    const x=lerp(300+i*60,975,w),y=lerp(880-i*110,1660,w)-520*Math.sin(PI*w);
    synapse(x,y,40-i*6,i===2&&u>.45&&u<.68?-1:1);
  });
}
// 61.4-70: one cutaway of the ship, deck above and flooded hold below.
function part7(s){
  const ph=(a,z)=>io(P0(s,a,z));
  const K=[[61.4,[540,1280,1.35]],[62.2,[540,1280,1.35]],[62.5,[540,760,1.05]],[63.1,[540,760,1.05]],[63.45,[700,750,1.2]],[63.95,[700,750,1.2]],[64,[540,720,1.05]],
    [65.95,[540,720,1.09]],[66,[540,1100,1.08]],[66.7,[600,850,1.15]],[68,[640,800,1.02]],[68.35,[860,960,1.15]],[68.95,[1075,1090,1.9]],[70,[1080,1090,2]]];
  const c=KF(s,K);
  const work=ph(64.5,64.8),beat=Math.sin(2*PI*(s-64.6)/.9)*work,shake=s<64.5?3*Math.sin(s*31)*pul(s,62.2):0;
  const level=1330+270*ph(65.2,70);
  const sing=i=>hash(Math.floor(s*5)+i*7)>.45?'talk':'smile';
  b.fillStyle=LG(b,0,0,0,1400,[[0,'#3f6fb0'],[.6,'#8cc4d8'],[1,'#ffd9a0']]);BIG(b);
  sv();VIEW(c[0],c[1],c[2]);
  // sea outside the hull
  const sea=[];for(let x=-500;x<=1600;x+=40)sea.push([x,1150+14*Math.sin(x*.016+s*2.4)]);
  sea.push([1600,2500],[-500,2500]);solid(poly(sea),LG(b,0,1150,0,2000,[[0,'#3f8a9c'],[1,'#12314e']]));
  box(515,120,34,780,'#6a4230');box(330,150,410,30,'#6a4230');
  const sl=new Path2D();sl.moveTo(350,180);sl.lineTo(720,180);sl.quadraticCurveTo(770,330,710,430);sl.lineTo(360,430);sl.quadraticCurveTo(400,310,350,180);solid(sl,'#f6ead4');stk(sl,INK,6);
  // hull shell and hold interior
  const shell=poly([[20,900],[1060,900],[960,1700],[120,1700]]);solid(shell,'#8a4c30');stk(shell,INK,8);
  const hold=poly([[70,940],[1010,940],[925,1650],[155,1650]]);solid(hold,LG(b,0,940,0,1650,[[0,'#3a2038'],[1,'#663838']]));stk(hold,INK,6);
  for(let y=1010;y<1640;y+=90)line(poly([[100+(y-940)*.12,y],[980-(y-940)*.12,y]]),'#492e36',5);
  halo(230,1060,300,'255,157,39',.8);box(205,1020,50,75,'#ffc665');
  // pump and pipe up to the deck
  box(505+shake,930,70,560,'#7d8794');box(465+shake,1420,150,190,'#5a6472');
  crate(770,1620,180);
  const H=stand({c:'fisher',x:300,g:1620,k:1.05,v:'34',t:s});H.face=s<64?'panic':s<66?'shock':sing(3);
  H.hands[1]=ARM([s<64?95+25*Math.sin(s*9):135,15]);H.armTop=1;man(H,1.05,1620,LT);
  // water in the hold, falling once the pump runs
  const w=[];for(let x=100;x<=980;x+=20)w.push([x,level+12*Math.sin(x*.02+s*5)]);
  const hw=x=>x;w.push([925+(1650-level)*0,1648],[155,1648]);
  sv();for(const q of ALL){q.beginPath();q.moveTo(70,940);q.lineTo(1010,940);q.lineTo(925,1650);q.lineTo(155,1650);q.closePath();q.clip()}
  b.globalAlpha=.88;solid(poly(w),'#2d6a80');b.globalAlpha=1;stk(polyOpen(w.slice(0,-2)),'#8ed3cb',8);rs();
  // deck, rail, bell
  box(0,890,1080,55,'#a8673c');box(590,892,150,50,'#24142a');box(20,790,330,18,'#7a4a32');
  const hit=63.6,ring=s>=hit?Math.sin((s-hit)*16)*Math.exp(-(s-hit)*2):0;
  box(900,640,16,255,'#5a3426');box(900,640,110,16,'#5a3426');
  sv();TR(985,656);RO(.5*ring);solid(poly([[-12,0],[12,0],[36,66],[-36,66]]),'#e7b14a');stk(poly([[-12,0],[12,0],[36,66],[-36,66]]),INK,5);solid(ell(0,74,10,10),DK);rs();
  if(s>=hit&&s<hit+.6)for(const r of [60,95])stk(ell(985,695,r+80*(s-hit),r+80*(s-hit)),'rgba(255,240,170,.7)',6);
  // crew and pump handle: the handle ends are placed from each shoulder, so the hands reach
  const crew=[['sailor',165],['red_cap_sailor',345]].map(([id,x],i)=>{
    const P=stand({c:id,x,g:895,k:1,v:'side',t:s+i,sq:.1*Math.max(0,beat)});
    P.tilt=.12+.08*beat;P.face=s>64.6?sing(i):'mad';return P});
  const sh=P=>handAt({...P,hands:[[0,0],[0,0]]},1,1);
  const q=sh(crew[0]),L=[q[0]+72,q[1]+92+32*beat];
  crew.forEach((P,i)=>{const x=i?sh(P)[0]+62:L[0],y=i?lerp(L[1],730,(x-L[0])/(540-L[0])):L[1];P.hw=[[x+8,y-4],[x-14,y+3]];man(P,1,895,LT);fist([x,y],1)});
  const R=[1080-L[0],L[1]-64*beat];
  const join=ph(64,64.55),cx=lerp(1000,865,join);
  if(s>=64){
    const C=stand({c:'top_hat_man',x:cx,g:895,k:1,v:'side',t:s,sq:.1*Math.max(0,-beat)});
    C.face=s<64.6?'mad':sing(2);C.tilt=.12-.12*beat;
    const cq=sh(C);R[0]=2*cx-cq[0]-72;R[1]=cq[1]+92-32*beat;const m=2*cx;if(join>.8)C.hw=[[m-R[0]-8,R[1]-6],[m-R[0]+14,R[1]+4]];
    sv();TR(cx,0);SC(-1,1);TR(-cx,0);man(C,1,895,LT);rs();
  }
  if(s>=64&&s<65){const u=P0(s,64,65);sv();TR(lerp(930,1250,u),700-260*Math.sin(PI*u)+500*u*u);RO(u*7);cable([[0,0],[0,130]]);const p=new Path2D();p.moveTo(-90,0);p.quadraticCurveTo(0,-110,90,0);p.closePath();solid(p,'#bb4141');stk(p,INK,5);rs()}
  box(525+shake,725,30,170,'#5a6472');
  cable([L,[540+shake,730],R]);solid(ell(540+shake,730,24,24),'#e7b14a');stk(ell(540+shake,730,24,24),INK,5);
  fist(L,1);if(s>64.55)fist(R,1);
  const tap=s>62.5&&s<63.4?26*Math.abs(Math.sin((s-62.5)*9)):0;
  cable([[533,200],[630+tap,505],[740,890]]);
  // jet from the spout over the right rail
  box(555,800,75,34,'#7d8794');
  if(s>64.9){
    const power=.65+.35*Math.max(0,Math.sin(2*PI*(s-64.6)/.9)),j=new Path2D();
    j.moveTo(628,816);j.bezierCurveTo(760,816-430*power,1010,500,1180,1120);
    stk(j,'#2385af',46*power);stk(j,'#9fe6ee',24*power);
    for(let i=0;i<14;i++){const u=fr(i/14+s*1.3);drip(880+300*u+30*hash(i),600+520*u*u,9)}
    splash(1130,1150,fr(s*1.4));
  }
  // the rat: floats, rides the ladle up the hatch, surfs the jet, salutes from the sea
  let rat;
  if(s<66)rat=[760+40*Math.sin(s*1.7),level-5];
  else if(s<66.8){const u=ph(66,66.8);rat=[lerp(760,660,u),lerp(level,790,u)]}
  else if(s<68.3)rat=KF(s,[[66.8,[660,790]],[67.2,[720,330]],[67.7,[960,320]],[68.3,[1110,1140]]]);
  else rat=[1110,1140+10*Math.sin(s*3)];
  if(s>=66&&s<66.8)cable([handAt(H,1,1.05),[rat[0]-270,rat[1]-124]]);
  if(s>=68.3)splash(1110,1160,P0(s,68.3,68.9));
  
  const ha=s>=68.75?-9*Math.abs(Math.sin(s*14)):0;castaway(rat[0],rat[1]+ha,s,1);
  // laughing: happy closed eye, wide mouth, head-back shakes
  if(s>=68.75){sv();TR(rat[0],rat[1]+ha);SC(1.38,1.38);RO(.07*Math.sin(s*7));
    solid(ell(39,-54,10,10),'#a59aa4');stk(polyOpen([[30,-51],[39,-61],[48,-51]]),INK,4);
    const gape=12+8*Math.abs(Math.sin(s*14)),m=poly([[30,-38],[64,-40],[46,-40+gape*1.6]]);solid(m,'#4a1c2c');stk(m,INK,4);
    solid(ell(46,-40+gape,8,5),'#f5868c');rs()}
  // synapses: one rides the pipe, one taps the line, the smallest rings the bell
  let a,d,e;
  if(s<64){
    a=KF(s,[[61.4,[640,1000]],[62,[640,1380]],[62.6,[540,1400]],[63.2,[540,960]],[64,[540,690]]]);
    d=KF(s,[[61.4,[860,1020]],[62.2,[420,1180]],[62.5,[660,505]],[63.4,[660,505]],[64,[360,360]]]);
    e=KF(s,[[61.4,[760,900]],[62.4,[720,1150]],[63,[760,700]],[63.35,[860,610]],[hit,[962,695]],[64,[920,590]]]);
  }else{
    const hop=i=>60*Math.abs(Math.sin(PI*(s-64.6)/.9+i));
    a=[540,280-hop(0)];d=[420,360-hop(1)];e=[665,360-hop(2)];
  }
  synapse(a[0],a[1],34,1);synapse(d[0]+(s<64&&tap?tap-13:0),d[1],28,-1);synapse(e[0],e[1],22,1);
  rs();
  vg(.28,'#1a1c40');
  dreamFrame(s,1);
}
