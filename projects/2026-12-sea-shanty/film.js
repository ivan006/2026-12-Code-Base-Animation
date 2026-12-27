// Dock version, song 0:10-0:50. Animation and audio share the song timeline.
const LT={L:[.7,-.55],warm:'255,214,150',amb:'#3a4a7a',am:.65,wm:.5,rim:5,sh:[-1.1,.3,.45,7],shc:'#2a1c4a'};
const hx=(p,q,u)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(p.substr(i,2),16),parseInt(q.substr(i,2),16),u)).toString(16).padStart(2,'0')).join('');
const WOOD='#8a5232',DK='#4a2a30';
const box=(x,y,w,h,f,r)=>{const p=rrect(x,y,w,h,r||8);solid(p,f);stk(p,INK,6)};
const crate=(x,y,s)=>{box(x,y-s,s,s,'#b98a4e');line(poly([[x+10,y-s+10],[x+s-10,y-10]]),DK,9);line(poly([[x+s-10,y-s+10],[x+10,y-10]]),DK,9)};
const barrel=(x,y,r,a)=>{const p=ell(x,y,r,r);solid(p,'#a8673c');stk(p,INK,7);stk(ell(x,y,r*.72,r*.72),DK,8);
  sv();TR(x,y);RO(a);for(const q of [-.4,0,.4])line(poly([[q*r,-r*.6],[q*r,r*.6]]),DK,6);rs()};
const gull=(x,y,s,f)=>{const p=new Path2D();p.moveTo(x-40*s,y-18*s*f);p.quadraticCurveTo(x-18*s,y-26*s,x,y);p.quadraticCurveTo(x+18*s,y-26*s,x+40*s,y-18*s*f);stk(p,'#f8f4ec',9*s)};
const splash=(x,y,u)=>{if(u<=0||u>=1)return;for(let i=0;i<9;i++){const a=-PI*(.12+.095*i),d=60+180*u;
  b.fillStyle='#e8f8ff';b.fill(ell(x+Math.cos(a)*d,y+Math.sin(a)*d+240*u*u,18*(1-u),18*(1-u)))}};
SCN.push({a:10,z:50,draw(songTime){
  const t=songTime-10; // elapsed time for the existing dock choreography
  const g=1400,dg=g,k=1,by=(8+15*io(P0(t,15,17)))*Math.sin(t*2.1);
  const phase=(a,z)=>io(P0(t,a,z)), blend=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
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

  const wind=phase(14.55,15.8)-.38*phase(26,28)+.54*phase(28.55,29.35);
  if(t>=10){
    const shot=KF(t,[[10,[1225,975,.825]],[11.32,[986,1113,1.56]],[11.59,[986,1113,1.56]],
      [12.35,[1490,1065,1.91]],[13.53,[1490,1080,2.17]],[14.11,[1480,1035,1.76]],
      [14.78,[1010,1084,1.52]],[15.98,[1190,741,1.14]],[16.75,[1310,941,.79]],
      [17.82,[1380,1060,.74]],[18.9,[1310,960,.8]],[19.27,[1260,982,1.03]],[20,[1260,910,1.31]],[21.1,[1350,875,1.55]],[21.65,[1360,980,1.13]],[23.43,[1350,972,1.16]],[23.86,[1350,877,1.32]],[24.35,[1270,830,1.85]],[25.1,[1260,910,2.03]],[26.35,[1170,1090,1.54]],[27.62,[1390,1050,1.48]],[28.25,[1370,1020,1.39]],[29.87,[1230,968,.81]],[31,[1230,968,.81]],[31.6,[1210,944,.83]],[34.85,[1210,944,.83]],[35.89,[959,1110,1.57]],[37.12,[959,1110,1.57]],[38.92,[969,1062,1.85]],[39.24,[969,1062,1.85]],[39.78,[1170,1070,1.04]],[40,[1170,1070,1.04]]]);
    Object.assign(cam,{x:dx+shot[0],y:shot[1],z:shot[2]});
  }
  const dream=phase(18.86,19.55)*(1-phase(30.26,31));
  const night=phase(31.91,32.58)-phase(33.4,34.15);
  const dark=P0(t,6.5,10)*(1-phase(30.7,31.38));
  const dusk=phase(31.68,32.1)-phase(32.1,32.56)+phase(33.45,33.8)-phase(33.8,34.24);
  b.fillStyle=LG(b,0,0,0,1300,[[0,hx(hx('#3f6fb0','#2a3050',dark),'#151947',night)],[.6,hx(hx(hx('#8cc4d8','#66708c',dark),'#f19069',dusk),'#36497a',night)],[1,'#ffd9a0']]);BIG(b);
  SET.cloud('c1','#fff6e0','#f2d4c0','#b8a0c0',1);SET.cloud('c2','#8a8aa0','#666684','#44446a',1);
  sv();LYR(cam,.12);const daylight=1-phase(30.45,31);if(daylight>0){halo(880,420,520,'255,225,160',.75*(1-.6*dark)*daylight);b.save();b.globalAlpha=daylight;b.fillStyle='#fff2c8';b.fill(ell(880,420,80,80));b.restore()}
  SET.cput('c1',180+14*t,330,1.1);
  if(dark>0){SET.cput('c2',1950-970*dark,300,2);SET.cput('c2',-350+450*dark,480,1.6)}rs();
  if(t>30.8)passingDays(t,night);
  const wave=(y0,amp,sp,c1,c2)=>{const p=[];for(let x=-1000;x<=16000;x+=40)p.push([x,y0+amp*Math.sin(x*.016+t*sp)]);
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
  // ship
  sv();TR(dx,by);
  box(1185,230,36,1180,'#6a4230');
  const sail=new Path2D();sail.moveTo(920,340);sail.lineTo(1500,340);sail.quadraticCurveTo(1570+198*wind+25*Math.sin(t*1.7),600,1490,860);
  sail.quadraticCurveTo(1200,900+76*wind,930,860);sail.quadraticCurveTo(1000+146*wind,600,920,340);solid(sail,'#f6ead4');stk(sail,INK,6);
  box(900,320,620,28,'#6a4230');solid(poly([[1220,232],[1380,265+12*Math.sin(t*6)],[1220,300]]),'#c0483a');
  box(700,1268,1020,26,'#7a4a32');for(let x=720;x<1720;x+=115)box(x,1285,20,120,'#7a4a32',5);
  const C=stand({c:'top_hat_man',x:1500,g:dg,k,v:'34',t});C.face=t>7.3?'talk':'smile';
  C.hands[1]=ARM([135*phase(7,7.47),15]);C.armTop=1;if(t<10)man(C,k,dg,LT);
  const hull=poly([[680,dg],[1720,dg],[1810,1345],[1650,1700],[790,1700]]);
  solid(hull,LG(b,0,dg,0,1700,[[0,'#a8673c'],[.12,'#8a4c30'],[1,'#4a2430']]));stk(hull,INK,7);
  b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',1230,1575);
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
  wave(1700,24,2.4,'#3f8a9c','#12314e');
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
}});



// Shared silhouette for the chart symbol and the reef that passes the bow.
function reef(x,y,size,ink,lit){
  const pts=[[-1,0],[-.66,-.52],[-.4,-.39],[-.08,-1],[.31,-.59],[.5,-.72],[1,0]];
  const at=([u,v])=>[x+u*size,y+v*size];
  const p=poly(pts.map(at));solid(p,ink);
  solid(poly([pts[3],pts[4],[.52,-.08],[.08,-.25],[-.2,-.09]].map(at)),lit);
  stk(p,DK,Math.max(3,size*.024));
}
function passage(t,phase,blend,dx,by){
  const haul=phase(14.16,14.92)-.36*phase(15.14,15.8)+.36*phase(15.82,16.32)-.6*phase(20.85,21.5)+.46*Math.sin(3*PI*(t-21.5))*phase(21.5,21.68)*(1-phase(23.32,23.5))+.77*phase(28.33,28.92);
  const weary=phase(31,35),sag=phase(35.28,36.24),shout=phase(36.48,36.93);
  const pulls=cl((t-31)/4);
  const strain=lerp(phase(11,11.8)+haul,.44+(1.8-.98*weary)*Math.sin(3*PI*pulls)**2+.5*shout,phase(30.63,31.1));
  const hold=phase(10.2,11.28);
  const shipLight=LT;
  sv();TR(dx,by);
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
    // Four grips on one taut line, rising toward the sail.
    const shoulder=handAt({...P,hands:[[0,0],[0,0]]},1,1);
    const hands=[0,1].map(j=>{
      const x=shoulder[0]+64+35*j-7*strain;
      const y=shoulder[1]+91-.34*(x-shoulder[0]-64+220*i);
      return blend(handAt(P,j,1),[x,y],grip);
    });
    P.hw=hands;man(P,1,1400,shipLight);
    return hands;
  });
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
  const windFill=phase(14.55,15.8)-.38*phase(26,28)+.54*phase(28.55,29.35);const rope=new Path2D();rope.moveTo(735,1300);
  rope.quadraticCurveTo(798,1315-152*hold,...linePts[0]);
  for(const pt of linePts.slice(1))rope.lineTo(...pt);
  const end=[1220,877+37*windFill];
    rope.quadraticCurveTo(...blend([1260,1085],blend(linePts[3],end,.5),hold),...end);
  const rig=(p)=>{stk(p,'#3d2932',15);stk(p,'#e9b674',8)};
  if(t>10){b.save();b.globalAlpha=phase(10,10.48);rig(rope);b.restore()}
  linePts.forEach((pt,i)=>{if(t>=11+i*.08)fist(pt,1)});
  // A folded chart comes out of the captain's coat.
  const C=stand({c:'top_hat_man',x:1500,g:1400,k:1,v:'34',t});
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
  C.hw=[left,right];man(C,1,1400,LT);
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
  const fade=phase(30.1,30.93);
  if(fade>0){
    for(let i=0;i<3;i++)for(let j=0;j<14;j++){
      const a=hash(j+50*i)*PI*2,r=fade*(45+100*hash(j+17)),size=7*Math.sin(PI*fade);
      const x=1160+i*71+r*Math.cos(a),y=1070+r*Math.sin(a)-140*fade;
      halo(x,y,size*5,'140,243,255',.62);solid(ell(x,y,size,size),'#ddffff');
    }
  }
  // Continuous flight from the first chorus pickup, in deck coordinates.
  const link=phase(25.12,26.43)*(1-fade);
  const L=linePts[3],B=left;
  const nodes=[.18,.5,.82].map((u,i)=>{
    const q=blend(L,B,u);q[1]-=18+23*Math.sin(PI*u)+5*Math.sin(t*5-i);
    return q;
  });
  const pulse=(t-26.32)/1.26,echo=(t-28.24)/1.1;
  if(link>0){
    const chain=[L,...nodes,B];
    b.save();b.globalAlpha=link;
    stk(polyOpen(chain),'#225678',10);stk(polyOpen(chain),'#a4f7ff',5);b.restore();
    for(const u of [pulse,echo,(t-29.94)/.46])if(u>=0&&u<=1){
      const point=KF(u,chain.map((q,j)=>[j/4,q,lin]));
      halo(...point,100,'93,245,255',.98);
      solid(ell(...point,10,10),'#fffde8');
    }
  }
  const flight=(i,time)=>{
    const born=19.03+i*.32,start=i===1?right:L,dir=i===1?-1:1;
    const u=cl((time-born)/1.14);
    const end=[start[0]+dir*(i===1?418:235),870+i*48];
    if(u<1)return [lerp(start[0],end[0],u),lerp(start[1],end[1],u)-(i===1?357:226)*Math.sin(PI*u)];
    const v=cl((time-21.5)/2),hop=4*fr(v*3)*(1-fr(v*3));
    const tip=[right[0],right[1]-29-117*hop];
    const work=[L[0]+52,L[1]-58-54*(1-hop)];
    const small=[1320+24*Math.sin(v*PI*3),813+14*Math.cos(v*PI*3)];
    const dip=20*Math.sin(PI*P0(time,24.44,24.96));
    const cradle=[1260+(i===0?-48:i===1?48:0),(i===2?902:936)+dip];
    const target=nodes[[0,2,1][i]];
    if(i===0)return KF(time,[[born+1.14,end],[20.59,[1332,994]],[21.12,[1207,934]],[21.5,work],[23.5,work],[24.18,[1165,909]],[24.44,cradle],[25.12,cradle],[26.43,target]]);
    if(i===1)return KF(time,[[born+1.14,end],[20.88,[1435,644]],[21.23,[1660,702]],[21.5,tip],[23.5,tip],[23.81,[1655,682]],[24.12,[1376,669]],[24.44,cradle],[25.12,cradle],[26.43,target]]);
    if(time<23.5)return KF(time,[[born+1.14,end],[21.04,[1340,849]],[21.5,small],[23.5,small]]);
    const leap=P0(time,23.68,24.44);
    const q=blend([1320,856],cradle,leap);q[1]-=268*4*leap*(1-leap);
    if(time<23.68)return blend(small,[1320,856],io(P0(time,23.5,23.68)));
    return blend(q,target,io(P0(time,25.12,26.43)));
  };
  for(const i of [0,1,2]){
    const born=19.03+i*.32,age=t-born;if(age<0)continue;
    const [X,Y]=flight(i,t),place=[.25,.75,.5][i];
    const flash=Math.max(0,1-5*Math.min(Math.abs(pulse-place),Math.abs(echo-place)));
    const r=(1-fade)*[32,28,24][i]*eo(cl(age/.14))*(1+.22*flash+.16*phase(20.2,21.5)*(1-link));
    if(r<1)continue;
    for(let j=4;j>=0;j--){
      const q=flight(i,Math.max(born,t-j*.0627));
      halo(...q,(141-j*22)*(1+.34*flash),'120,240,255',(1-fade)*(.72-j*.14)*(1-.7*phase(20.5,21.5)+.3*flash));
    }
    sv();TR(X,Y);
    if(i===2)RO(2*PI*phase(23.68,24.44));
    const squash=(phase(24.4,24.54)-phase(24.54,24.81))*.2;
    SC(1+squash,1-squash);
    const orb=ell(0,0,r,r);
    solid(orb,RG(b,-r*.28,-r*.4,0,r*1.48,[[0,'#ffffff'],[.62,'#eaffff'],[1,flash>.5?'#fff49f':'#69ddeb']]));
    stk(orb,'#2aa8c8',4);
    const look=i===2?KF(t,[[20.9,1],[21.16,-1],[21.9,-1],[22.16,1],[22.74,1],[23,-1],[25.1,1]]):i===1?-1:1;
    const blink=1-.91*Math.max(0,1-Math.abs(t-(i===2?21.12:24.74+i*.1))/.11);
    for(const a of [-1,1])solid(ell(r*(look*.18+a*.24),-r*.05,r*.082,r*.16*blink),'#244364');
    if(t>20.82){
      b.save();b.globalAlpha=phase(20.82,21.02);const smile=new Path2D();smile.moveTo(-.15*r,.23*r);smile.quadraticCurveTo(0,.44*r,.17*r,.23*r);
      stk(smile,'#244364',2.6);b.restore();
    }
    rs();
  }
  rs();
}
function polyOpen(points){const p=new Path2D();p.moveTo(...points[0]);for(const v of points.slice(1))p.lineTo(...v);return p}




// A soft, scalloped thought cloud encloses the chorus. All times here are song seconds.
function dreamFrame(time,amount){
  if(amount<=0)return;
  b.save();
  b.globalAlpha=amount;
  b.fillStyle=RG(b,540,960,180,1080,[[0,'#59ebff08'],[.7,'#75cbff28'],[1,'#8076ee99']]);BIG(b);
  const edge=new Path2D();
  const around=(x,y,X,Y,n,ax,ay)=>{
    for(let j=0;j<n;j++){
      const m=(j+.5)/n,v=(j+1)/n,wob=1+.13*Math.sin(time*1.8+j*2.7);
      edge.quadraticCurveTo(lerp(x,X,m)+ax*wob,lerp(y,Y,m)+ay*wob,lerp(x,X,v),lerp(y,Y,v));
    }
  };
  edge.moveTo(63,126);around(63,126,1017,126,5,0,-143);
  around(1017,126,1017,1794,9,95,0);around(1017,1794,63,1794,5,0,144);
  around(63,1794,63,126,9,-95,0);edge.closePath();
  const rim=new Path2D(edge);rim.rect(-5,-5,1090,1930);
  b.shadowBlur=48;b.shadowColor='#93f6ff';b.fillStyle='#cbf4ffe0';b.fill(rim,'evenodd');
  b.strokeStyle='#fcffff';b.lineWidth=8;b.stroke(edge);b.shadowBlur=0;
  for(let i=0;i<40;i++){
    const x=100+hash(i+93)*880,y=165+fr(hash(i+102)-time*.04)*1550;
    if(y>620&&y<1340&&x>185&&x<895)continue;
    const r=4+9*(.5+.5*Math.sin(time*3+i*2));
    b.fillStyle='#eeffff';b.fill(poly([[x,y-r],[x+2,y-2],[x+r*.7,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r*.7,y],[x-2,y-2]]));
  }
  b.restore();
}
function passingDays(t,night){
  b.save();b.globalAlpha=night;
  for(let j=0;j<65;j++){
    b.fillStyle='#fff4db';b.fill(ell(1080*hash(j+55),60+850*hash(j+160),2+j%3,2+j%3));
  }
  b.restore();
  for(const [a,z,moon] of [[30.83,32.48,false],[32.23,33.77,true],[33.55,35.28,false]]){
    const u=P0(t,a,z);if(u<=0||u>=1)continue;
    const x=lerp(-92,1172,u),y=535-405*Math.sin(PI*u);
    halo(x,y,235,moon?'151,215,255':'255,195,72',.85);
    b.fillStyle=moon?'#f1faff':'#fff0ac';b.fill(ell(x,y,62,62));
    if(moon){b.fillStyle='#b7d2ed';for(const [i,j,r] of [[-24,-16,13],[18,19,17],[-28,25,7]])b.fill(ell(x+i,y+j,r,r))}
  }
}



// Time in seconds on the original song. Anchors estimated from the vocal attacks
// and the held vowel in the mixed recording, quantized by the 15 fps draw clock.
function complaintFace(c,time){
  const keys=[[46.61,0],[46.76,.44],[46.94,.82],[47.28,.59],[47.46,0],
    [47.83,0],[48.01,.58],[48.26,.94],[48.41,.45],[48.55,0],
    [48.63,.41],[48.78,0],[48.94,0],[49.08,1],[49.28,.83],[49.72,.97],
    [50.08,.76],[50.26,0]];
  const step=Math.round(KF(time,keys)*5);
  if(!step)return 'mad';
  // Preserve the painted eyes and brow. Only the jaw opening changes.
  const suffix='complaint'+step,base=c+'_side_',name=base+suffix;
  if(!IM[name]){
    const src=IM[base+'mad'],box=BOX[base+'mad'];
    const canvas=document.createElement('canvas');canvas.width=416;canvas.height=252;
    const ctx=canvas.getContext('2d');ctx.scale(4,4);
    ctx.save();ctx.beginPath();ctx.rect(0,0,104,28);ctx.clip();
    ctx.drawImage(src,0,0,104,50);ctx.restore();
    const a=step/5;
    ctx.translate(46,39+5*a);ctx.rotate(-.15);
    ctx.fillStyle='#38202a';ctx.beginPath();ctx.ellipse(0,0,19-6*a,3+12*a,0,0,Math.PI*2);
    ctx.fill();ctx.clip();
    ctx.fillStyle='#bc6960';ctx.beginPath();ctx.ellipse(0,5+11*a,11,3+4*a,0,0,Math.PI*2);ctx.fill();
    IM[name]=canvas;BOX[name]=[box[0],box[1],box[2],box[3]*1.26];
  }
  return suffix;
}
