// ===== PART 3 | 20-30s | Chart and reef =====
function reef(x,y,size,ink,lit){
  const pts=[[-1,0],[-.66,-.52],[-.4,-.39],[-.08,-1],[.31,-.59],[.5,-.72],[1,0]];
  const at=([u,v])=>[x+u*size,y+v*size];
  const p=poly(pts.map(at));solid(p,ink);
  solid(poly([pts[3],pts[4],[.52,-.08],[.08,-.25],[-.2,-.09]].map(at)),lit);
  stk(p,DK,Math.max(3,size*.024));
}
// ===== SHARED | Parts 3-6 | Crew, rope, cargo and captain =====
function passage(t,phase,blend,dx,by){
  const haul=phase(14.16,14.92)-.36*phase(15.14,15.8)+.36*phase(15.82,16.32)-.6*phase(20.85,21.5)+.46*Math.sin(3*PI*(t-21.5))*phase(21.5,21.68)*(1-phase(23.32,23.5))+.77*phase(28.33,28.92);
  const weary=phase(32.5,35),sag=phase(35.28,36.24),shout=phase(36.48,36.93);
  const pulls=cl((t-32.5)/2.5);
  const strain=lerp(phase(11,11.8)+haul,.44+(1.8-.98*weary)*Math.sin(3*PI*pulls)**2+.5*shout,phase(30.63,31.1));
  const hold=phase(10.2,11.28);
  const shipLight=LT;
  sv();TR(dx,by);
  let gesture;
  const pointOut=phase(41.94,42.35)-phase(43.02,43.58);
  const crew=['red_cap_sailor','sailor'].map((c,i)=>{
    const X=i?1045:825,grip=phase(10.04+i*.28,11.03+i*.28);
    const P=stand({c,x:X,g:1400,k:1,v:'side',t,sq:.12*strain});
    P.hip[1]=1235+7*strain+24*sag-18*shout;
    P.tilt=.17*grip-.21*strain+.12*sag-.14*shout;
    const start=i?[[30,20],[32,18]]:[[3,14],[123+15*Math.sin(t*9),21]];
    P.hands=start.map(([a,f],j)=>ARM([lerp(a,44+j*11-6*strain,grip),lerp(f,33+6*strain,grip)]));
    P.face=haul>.43?'mad':'smile';P.armTop=!i&&grip<.45;
    if(t>=30.96){
      const glance=phase(35+i*.26,35.45+i*.26)-phase(36.45,37.12);
      P.ht=.16*weary+.22*sag-.56*shout+(i?.3:-.31)*glance;
      P.head=[-4*glance,6*sag-5*shout];
      P.face=complaintFace(c,t+10);
    }
    if(!i){
      for(const hit of [30.85,38.33]){
        const u=P0(t,hit-.37,hit),h=headAt(P,1);
        if(u>0&&u<1)drip(h[0]+16,h[1]+15-305*(1-u*u),12);
        if(t>=hit&&t<hit+.21){if(t<hit+.11)P.face=blinkFace(P.c,P.face);P.head=[0,8];P.ht=(P.ht||0)+.12;splash(h[0]+16,h[1],P0(t,hit,hit+.21))}
      }
    }
    // Four grips on one taut line, rising toward the sail.
    if(i)P.tilt+=.19*pointOut;
    const shoulder=handAt({...P,hands:[[0,0],[0,0]]},1,1);
    const hands=[0,1].map(j=>{
      const x=shoulder[0]+64+35*j-7*strain;
      const y=shoulder[1]+91-.34*(x-shoulder[0]-64+220*i);
      return blend(handAt(P,j,1),[x,y],grip);
    });
    if(t>40.3){
      P.face=t<44.65?'mad':t<48.92?'shock':'smile';
      P.ht+=-.25*pointOut-.29*(phase(45.1,46.1)-phase(47.7,48.47));
      if(!i&&t>49.25)P.ht+=.1*Math.sin(t*22)*phase(49.25,49.55);
    }
    P.hw=hands.slice();
    if(!i&&pointOut>0)P.hw[1]=blend(hands[1],[shoulder[0]+129,shoulder[1]+13],pointOut);
    man(P,1,1400,shipLight);
    if(!i&&pointOut>0){
      gesture=[shoulder,P.hw[1]];
    }
    return hands;
  });
  if(gesture){
    const [[a,b],[x,y]]=gesture,ex=(a+x)/2,ey=(b+y)/2+28;
    stk(polyOpen([[a,b],[ex,ey],[x,y]]),INK,10);
    fist([x,y],1);stk(polyOpen([[x,y],[x+31*pointOut,y-22*pointOut]]),INK,9)
  }
  // ===== PART 3 | Dream transition at 29s =====
  // A chain of thought bubbles rises from Red Cap before the dream fills the frame.
  if(t>18.34&&t<19.55){
    for(let i=0;i<3;i++){
      const u=phase(18.34+i*.15,18.62+i*.15)*(1-phase(19.02,19.54));
      if(!u)continue;
      const x=720+54*i,y=800-i*84-24*u,r=(16+13*i)*u;
      b.save();b.globalAlpha=.86;solid(ell(x,y,r,r),'#bbf3ff');stk(ell(x,y,r,r),'#f9ffff',4);b.restore();
    }
  }
  barrel(1230,1292,108,1260/108);
  const linePts=crew.flat().map((h,i)=>blend([h[0],1245-i*12],h,phase(10+i*.08,11+i*.08)));
  const windFill=phase(14.55,15.8)-.38*phase(26,28)+.54*phase(28.55,29.35)+.85*(phase(44.25,44.97)-phase(47.6,48.91));const rope=new Path2D();rope.moveTo(735,1300);
  rope.quadraticCurveTo(798,1315-152*hold,...linePts[0]);
  for(const pt of linePts.slice(1))rope.lineTo(...pt);
  const end=t>=32.5?[1260,548]:[1220,877+37*windFill];
    rope.quadraticCurveTo(...blend([1260,1085],blend(linePts[3],end,.5),hold),...end);
  if(t>=32.5)cable([[1198,926],[1200,1000],[1214,1180]]);
  const rig=(p)=>{stk(p,'#3d2932',15);stk(p,'#e9b674',8)};
  if(t>10){b.save();b.globalAlpha=phase(10,10.48);rig(rope);b.restore()}
  linePts.forEach((pt,i)=>{if(t>=11+i*.08&&(i!==1||pointOut<.04))fist(pt,1)});
  if(t>=32.5)hoist(t,phase);
  // ===== PART 6 | Captain and next chorus pickup =====
  if(t>=40){
    littleBreeze(t,phase,blend);
    for(let i=0;i<3;i++){
      const u=phase(49.35+i*.15,49.61+i*.15);
      if(u){const x=755+i*57,y=793-i*79-u*19,r=(14+12*i)*u;
        solid(ell(x,y,r,r),'#c8f6ff');stk(ell(x,y,r,r),'#fffefa',4)}
    }
    rs();return
  }
  // ===== PART 3 | Chart reveal and shared captain poses for Parts 4-5 =====
  // A folded chart comes out of the captain's coat.
  const C=stand({c:'top_hat_man',x:t>=32.5?1600:1500,g:1400,k:1,v:'34',t});
  const open=phase(11.86,12.38)-phase(13.61,14.04);
  const trace=phase(12.38,13.54), point=phase(13.7,14.2);
  C.face=t<10.35||t>13.85&&t<14.6?'talk':'smile';
  if(t>20.6&&t<21.42)C.face="shock";if(t>28&&t<28.52)C.face="talk";C.ht=.16*open+.12*Math.sin(PI*phase(27.32,27.92));C.armTop=1;
  C.hands[1]=ARM([135-125*phase(10,11.5)+93*point-90*phase(23.55,24.32)+96*phase(27.65,28.17)-72*phase(28.18,28.53),15]);
  const chartX=1500,chartY=1180,route=[[1476,1172],[1473,1148],[1504,1146],[1551,1153],[1590,1194]];
  const pen=KF(trace,route.map((v,i)=>[i/4,v,lin]));
  const refuse=phase(39.49,39.92);
  if(t>31){C.ht=-.14*phase(37.5,38.6);C.face=t>39.65?'mad':'smile'}
  if(t>=39.45)C.hands[0]=ARM([-23-121*refuse,14+23*Math.sin(PI*refuse)]);
  const left=blend(blend(handAt(C,0,1),[1383,1190],open),[1353,1140],phase(25.1,26.37)*(1-phase(30.75,31.28)));
  const right=blend(handAt(C,1,1),pen,open);
  if(t>=32.5){
    right[0]=1728;right[1]=1134;
    shadeCaptain(right);
  }
  C.hw=[left,right];man(C,1,1400,LT);
  if(t>=32.5)fist(right,1);
  if(open>.001){
    sv();TR(chartX,chartY);SC(open,Math.sqrt(open));TR(-chartX,-chartY);
    box(1372,1110,256,145,'#ffe1a4',10);
    for(let x=1436;x<1628;x+=64)line(poly([[x,1118],[x,1247]]),'#d6ac72',3);
    reef(1500,1224,47,'#514355','#948078');
    const trail=new Path2D();trail.moveTo(...route[0]);
    for(let i=1;i<=trace*4;i++)trail.lineTo(...route[i]);trail.lineTo(...pen);
    b.save();b.setLineDash([8,6]);stk(trail,'#b33b2c',6);b.restore();
    for(const a of [-1,1])line(poly([[1581,1194-9*a],[1599,1194+9*a]]),'#a83325',5);
    rs();fist(left,1);fist(right,1);
  }
  // The same dark, rounded hand as the rig, with a thumb opening on the lift.
  if(t>=39.45){
    sv();TR(...left);RO(-.24*refuse);
    solid(ell(0,-5*refuse,11+3*refuse,11+11*refuse),INK);
    if(refuse>.01)solid(ell(-12*refuse,-3,7*refuse,11*refuse),INK);
    rs()
  }
  if(t>=31){rs();return}
  dreamOne(t,phase,blend,linePts,left,right);
  rs();
}
