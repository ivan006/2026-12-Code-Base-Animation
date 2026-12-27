// ===== SHARED | Timeline, ship motion and camera =====
SCN.push({a:10,z:90,draw(songTime){
  if(songTime>=80){part9(songTime);return}
  if(songTime>=70){part8(songTime);return}
  if(songTime>=61.4){part7(songTime);return}
  const t=songTime-10; // elapsed time for the existing dock choreography
  const crest=io(P0(t,46.3,47.52))*(1-io(P0(t,47.52,48.56)));
  const g=1400,dg=g,k=1,by=-206*crest+(8+15*io(P0(t,15,17)))*Math.sin(t*2.1);
  const phase=(a,z)=>io(P0(t,a,z)), blend=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
  if((t>=31&&t<32.5)||(t>=35.55&&t<36.6)){flooded(t,phase);return}
  // The hull, cargo, crew and handhold share one moving coordinate system.
  const dx= t>=10?706.665+38.333*(t-10)+25*Math.max(0,Math.min(t,20)-14)**2+300*Math.max(0,t-20):t<3.8?0:t<5?95*((t-3.8)/1.2)**2:190/2+158.333*(Math.min(t,7)-5)+
    (t>7?158.333*(t-7)-20*(t-7)**2:0);
  const runner=-395+775*(t-4.85), take=6.12, catchAt=6.95;
  const rail=[758+dx,1280+by], jump=P0(t,take,catchAt);
  const follow=lerp(Math.min(589.25,runner)+148,rail[0]+50,jump);
  const widen=phase(6.95,8.55);
  const cam=t<4.85?{x:KF(t,[[0,235],[2.3,695],[3.38,527],[4.85,663]]),
    y:KF(t,[[0,1050],[2.3,1090],[3.38,1210],[4.85,1070]]),
    z:KF(t,[[0,.8],[2.3,.93],[3.38,1.48],[4.85,1.03]])}:
    {x:lerp(follow,1225+dx,widen),y:lerp(1110-110*Math.sin(PI*jump),975,widen),
     z:lerp(1.19,.825,widen)};

  const wind=phase(14.55,15.8)-.38*phase(26,28)+.54*phase(28.55,29.35)+.85*(phase(44.25,44.97)-phase(47.6,48.91));
  if(t>=10){
    // ===== SHARED | Camera keys for Parts 3-6 use local t =====
    const shot=KF(t,[[10,[1225,975,.825]],[11.32,[986,1113,1.56]],[11.59,[986,1113,1.56]],
      [12.35,[1490,1065,1.91]],[13.53,[1490,1080,2.17]],[14.11,[1480,1035,1.76]],
      [14.78,[1010,1084,1.52]],[15.98,[1190,741,1.14]],[16.75,[1310,941,.79]],
      [17.82,[1380,1060,.74]],[18.9,[1310,960,.8]],[19.27,[1260,982,1.03]],[20,[1260,910,1.31]],[21.1,[1350,875,1.55]],[21.65,[1360,980,1.13]],[23.43,[1350,972,1.16]],[23.86,[1350,877,1.32]],[24.35,[1270,830,1.85]],[25.1,[1260,910,2.03]],[26.35,[1170,1090,1.54]],[27.62,[1390,1050,1.48]],[28.25,[1370,1020,1.39]],[29.87,[1230,968,.81]],[31,[875,1000,1.33]],[32.5,[1030,874,1.44]],[34.88,[1030,874,1.44]],[35.54,[1110,1050,1.85]],[36.6,[1020,1090,1.39]],[37.12,[959,1110,1.57]],[38.92,[969,1062,1.85]],[39.24,[969,1062,1.85]],[39.78,[1235,1020,.91]],[40,[1235,1020,.91]],[40.98,[1580,1020,1.68]],[41.972,[1580,1020,1.68]],[41.99,[1028,1040,1.38]],[43.172,[1046,1010,1.39]],[43.19,[1560,940,1.46]],[43.6,[1560,940,1.46]],[44.31,[1320,440,1.32]],[45.19,[1570,836,1.27]],[45.87,[1600,869,1.29]],[46.98,[1400,683,.76]],[47.66,[1400,683,.76]],[48.4,[1550,1024,1.24]],[49.173,[1570,1010,1.49]],[49.19,[950,1000,1.49]],[50,[963,822,1.26]]]);
    Object.assign(cam,{x:dx+shot[0],y:shot[1],z:shot[2]});
  }
  const dream=phase(18.86,19.55)*(1-phase(30.26,31));
  const night=phase(33.05,33.48)-phase(34,34.43);
  const dark=P0(t,6.5,10)*(1-phase(30.7,31.38));
  const dusk=phase(32.86,33.18)-phase(33.18,33.48)+phase(34,34.27)-phase(34.27,34.54);
  b.fillStyle=LG(b,0,0,0,1300,[[0,hx(hx('#3f6fb0','#2a3050',dark),'#151947',night)],[.6,hx(hx(hx('#8cc4d8','#66708c',dark),'#f19069',dusk),'#36497a',night)],[1,'#ffd9a0']]);BIG(b);
  SET.cloud('c1','#fff6e0','#f2d4c0','#b8a0c0',1);SET.cloud('c2','#8a8aa0','#666684','#44446a',1);
  sv();LYR(cam,.12);const daylight=1-phase(30.45,31);if(daylight>0){halo(880,420,520,'255,225,160',.75*(1-.6*dark)*daylight);b.save();b.globalAlpha=daylight;b.fillStyle='#fff2c8';b.fill(ell(880,420,80,80));b.restore()}
  SET.cput('c1',180+14*t,330,1.1);
  if(dark>0){SET.cput('c2',1950-970*dark,300,2);SET.cput('c2',-350+450*dark,480,1.6)}rs();
  if(t>30.8)passingDays(t,night);
  const wave=(y0,amp,sp,c1,c2)=>{const p=[];for(let x=-1000;x<=16000;x+=40)p.push([x,y0-206*crest*Math.exp(-(((x-dx-1220)/960)**2))+amp*Math.sin(x*.016+t*sp)]);
    p.push([16000,3200],[-1000,3200]);solid(poly(p),LG(b,0,y0,0,y0+600,[[0,c1],[1,c2]]))};
  sv();VIEW(cam.x,cam.y,cam.z);
  // Distant headlands, then the water and its moving reflections.
  for(let j=0;j<2;j++){
    const pts=[[-1600,1400]];
    for(let x=-1600;x<=16000;x+=40)pts.push([x,1160+j*60+53*Math.sin(x*.006+j*2)+23*Math.cos(x*.014+j)]);
    pts.push([16000,1400]);solid(poly(pts),j?'#659696':'#90afa9');
  }
  wave(1260,10,1.6,'#4f9aa8','#1d4a68');
  for(let i=0;i<64;i++){const x=-1100+hash(i+400)*4200+18*Math.sin(t+i),y=1280+hash(i+800)*420;
    line(poly([[x,y],[x+20+hash(i)*80,y]]),'#a7dedb88',4)}

  for(let i=0;i<4;i++){const up=P0(t,1.4+i*.15,4);gull(160+i*230+120*t*(i%2?1:-.4),620+i*70-260*up+20*Math.sin(t*3+i),1+.2*(i%2),Math.sin(t*9+i*2))}
  // ===== SHARED | Ship, sail and hull lettering =====
  // ship
  sv();TR(dx,by);
  box(1185,230,36,1180,'#6a4230');
  const sail=new Path2D();sail.moveTo(920,340);sail.lineTo(1500,340);sail.quadraticCurveTo(1570+198*wind+25*Math.sin(t*1.7),600,1490,860);
  sail.quadraticCurveTo(1200,900+76*wind,930,860);sail.quadraticCurveTo(1000+146*wind,600,920,340);solid(sail,'#f6ead4');stk(sail,INK,6);
  box(900,320,620,28,'#6a4230');solid(poly([[1220,232],[1380+110*phase(43.8,44.19),265+12*Math.sin(t*6)*(1-phase(43.8,44.19))],[1220,300]]),'#c0483a');
  box(700,1268,1020,26,'#7a4a32');for(let x=720;x<1720;x+=115)box(x,1285,20,120,'#7a4a32',5);
  const C=stand({c:'top_hat_man',x:1500,g:dg,k,v:'34',t});C.face=t>7.3?'talk':'smile';
  C.hands[1]=ARM([135*phase(7,7.47),15]);C.armTop=1;if(t<10)man(C,k,dg,LT);
  const hull=poly([[680,dg],[1720,dg],[1810,1345],[1650,1700],[790,1700]]);
  solid(hull,LG(b,0,dg,0,1700,[[0,'#a8673c'],[.12,'#8a4c30'],[1,'#4a2430']]));stk(hull,INK,7);
  b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',1230,1575);
  // ===== PART 2 | Hull glint at 17.07-18.72s =====
  // Sweep a narrow diagonal reflection through the painted name.
  if(t>7.07&&t<8.72){
    const u=P0(t,7.07,8.72),w=b.measureText('DIPLOMACY').width;
    const x=1230+(w+142)*(u-.5),power=Math.sin(PI*u)**.55;
    b.save();b.globalAlpha=power;
    b.fillStyle=LG(b,x-65,1529,x+65,1571,[[0,'#fff7b000'],[.29,'#ffcf4c'],[.49,'#ffffff'],[.63,'#ffffff'],[1,'#fff7b000']]);
    b.shadowColor='#ffe687';b.shadowBlur=19;b.fillText('DIPLOMACY',1230,1575);b.restore();
    halo(x,1540,105,'255,204,92',.74*power);
    for(const a of [.19,.53,.81]){
      const r=48*Math.max(0,1-Math.abs(u-a)/.095)**2;
      if(r<.1)continue;
      const X=1230+(w+142)*(a-.5),Y=a===.53?1570:1513;
      const star=poly(Array.from({length:8},(_,i)=>[X+Math.cos(i*PI/4)*(i%2?r*.13:r*.67),Y+Math.sin(i*PI/4)*(i%2?r*.13:r)]));
      solid(star,'#fffdeb');halo(X,Y,r*2,'255,227,139',.85);
    }
  }
  rs();
  // ===== PART 2 | 10-20s | Dock departure and late sailor =====
  // Dock, spectators and the fixed bollard.
  for(let x=-950;x<620;x+=190)box(x,g,40,420,DK);
  box(-1300,g,1940,64,WOOD);
  for(let x=-1300;x<620;x+=110)line(poly([[x,g+4],[x,g+56]]),DK,5);
  for(let i=0;i<4;i++){
    const Q=stand({c:'crowd_'+(i+1),x:-610+i*184,g:g-10,k:.7,v:'34',t:t+i*.7});
    Q.hands[1]=ARM([134+20*Math.sin(t*7+i*1.9),18]);Q.armTop=1;man(Q,.7,g-10,LT)
  }
  crate(-890,g,146);crate(-855,g-146,115);
  box(515,g-92,48,92,'#37404b');box(501,g-98,76,22,'#515b63');
  // The dockhand lifts the loop clear. The free end trails from the hull.
  const pull=phase(2.95,3.75),release=phase(3.78,4.42);
  const P=stand({c:'sailor_b',x:392,g,k,v:'side',t,sq:.55*(1-pull)});
  P.tilt=.27-.36*pull;P.face=t>3.3&&t<3.84?'mad':'smile';
  const hand=[509-60*pull,g-152-83*pull],letGo=phase(3.78,4.18);
  P.hw=[null,blend(hand,handAt(P,1,k),letGo)];P.hands[0]=ARM([26,18]);
  const loop=blend([539,g-66],[488,g-192],pull);
  const tip=blend(loop,[682+dx,1570+by],release);
  const rope=new Path2D();rope.moveTo(715+dx,1320+by);
  rope.quadraticCurveTo((tip[0]+715+dx)/2,1360+release*175,tip[0],tip[1]);
  if(release<1)rope.lineTo(...blend(hand,tip,phase(3.78,3.94)));
  stk(rope,'#573a2a',17);stk(rope,'#edc080',10);
  stk(ell(...tip,34-21*release,13),'#edc080',9);
  man(P,k,g,LT);if(!release)fist(hand,k);
  splash(757+dx,1530,P0(t,4.08,4.67));
  // Loading plank slides back onto the ship before cast-off.
  const plank=phase(2.83,3.57);
  if(plank<1)box(551+dx+157*plank,g-8+by,190*(1-plank),17,'#ca8d55',4);
  if(t<10){
  const d=1260*(1-(1-Math.min(t/2.93,1))**1.32);
  const x=-215+d+dx,deck=g+by*phase(1.58,1.97),stop=phase(2.63,3.03);
  const A=goer({c:'sailor',x,g:deck,k,d,S:90,am:1-stop});
  A.tilt=.28*(1-stop);A.hands=[ARM([30,20]),ARM([32,18])];
  A.hw=[0,1].map(i=>blend([x+111+i*9,deck-178+i*12],handAt(A,i,k),stop));
  man(A,k,deck,LT);barrel(x+185,deck-108,108,d/108);
  if(stop<.9)fist(A.hw[1],k);
  // Match the sprint to the jump, then solve the hanging pose from the rail.
  if(t>=4.65){
    const v=Math.min(t,take),rx=-395+775*(v-4.85),stride=rx+395+155;
    const R=goer({c:'red_cap_sailor',x:rx,g,k,d:stride,S:126,run:1,lift:25});
    R.face='panic';const prep=phase(5.96,take);R.hip[1]+=25*prep;
    const reach=phase(6.04,6.64),climb=phase(7.48,8.59),settle=phase(8.32,8.87);
    const bagStart=[rx-79,g-194+9*Math.sin(v*18)];
    const arms=[ARM([147,15]),ARM([157,10])];
    for(let i=0;i<2;i++)R.hands[i]=blend(R.hands[i],arms[i],reach);
    R.armTop=1;
    if(t>=take){
      const start=R.hip,offset=R.feet.map(p=>[p[0]-start[0],p[1]-start[1]]);
      R.loc=1;R.hang=1;R.hip=[0,0];R.tilt*=1-reach;
      const h=handAt({...R,tilt:0,hands:arms},1,k),hang=[rail[0]-h[0],rail[1]-h[1]];
      const seat=[825+dx,dg+by-165];
      R.hip=blend(blend(start,hang,jump),seat,climb);
      R.hip[1]-=4*jump*(1-jump)*337+145*Math.sin(PI*climb);
      R.hip[1]+=18*Math.sin(PI*phase(8.45,8.84));
      R.feet=offset.map((p,i)=>blend(blend(p,[i?-49:39,143],phase(take,6.52)),
        [i?-17:17,Math.min(165,dg+by-R.hip[1])],phase(8.15,8.58)));
      R.hands=R.hands.map((p,i)=>blend(p,ARM(i?[123+15*Math.sin(t*9),21]:[3,14]),settle));
      R.face=t<8.32?'panic':'smile';
      if(t>=catchAt&&t<8.32){
        const grip=phase(7.84,8.32);
        R.hw=[null,blend(rail,handAt(R,1,k),grip)];
      }
    }
    man(R,k,t<take?g:dg+by,LT);
    if(t>=catchAt&&t<7.84)fist(rail,k);
    const flight=P0(t,take,6.96);
    if(flight<1){const bx=bagStart[0]+346*flight,bb=bagStart[1]+595*flight-265*4*flight*(1-flight);
      sv();TR(bx,bb);RO(.16+flight*4);stk(ell(0,-32,17,17),DK,8);box(-36,-33,72,66,'#899557',15);rs()}
    splash(829,1680,P0(t,6.89,7.46));
  }

  }else{
    passage(t,phase,blend,dx,by);
    // Near reef crosses the foreground while the ship keeps sailing right.
    const rockX=3670-1850*phase(16.18,19.1);
    reef(rockX,1830,336,'#39374c','#847786');
    for(let i=0;i<7;i++)splash(rockX-236+i*79,1695,((t*.84+i*.22)%1));
  }
  if(t>=44)squall(t,dx,by,phase);
  wave(1700,24,2.4,'#3f8a9c','#12314e');
  if(crest>0){
    for(let i=0;i<100;i++){
      const x=dx+400+i*18,y=1700-206*crest*Math.exp(-(((x-dx-1220)/960)**2))+24*Math.sin(x*.016+t*2.4);
      const r=crest*(4+hash(i+70)*14);
      solid(ell(x,y+hash(i+91)*22,r*1.5,r),'#c6f5f3');
      if(i>71)drip(x,y-crest*hash(i+150)*118,r*.54)
    }
  }
  if(wind>0){
    for(let i=0;i<32;i++){
      const u=(t*1.3+hash(i))%1,x=dx+832-u*wind*780,y=1712+hash(i+70)*65+16*Math.sin(u*9+i);
      b.save();b.globalAlpha=wind*(1-u);line(poly([[x,y],[x-88*wind,y+7]]),'#b4e2e5',4+6*hash(i));b.restore()
    }
  }
  rs();
  vg(.28+.15*dark,'#1a1c40');
  if(night>0||dusk>0){
    b.save();b.globalAlpha=.33*night+.12*dusk;b.fillStyle=hx('#f58242','#11154e',night);BIG(b);b.restore();
  }
  dreamFrame(songTime,dream);
  if(songTime>=60)part7Open(songTime);
}});



// Shared silhouette for the chart symbol and the reef that passes the bow.
