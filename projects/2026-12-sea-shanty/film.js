// SEA SHANTY | Search for PART 2 through PART 6 to find the related code.
// songTime is absolute. In draw and passage, t = songTime - 10.
// Part   Song seconds   Local t   Action
//   2       10-20         0-10    Dock departure and rail catch
//   3       20-30        10-20    Chart, reef and first sparks
//   4       30-40        20-30    Dream, tumble and synapse chain
//   5       40-50        30-40    Leaky bucket and complaint
//   6       50-60        40-50    Parasol flip, flight and landing
//   7       60-70        50-60    All hands on the pump (dream)
// Dock version, song 0:10-1:10. Animation and audio share the song timeline.
// ===== SHARED | Drawing helpers and props =====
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
// ===== SHARED | Timeline, ship motion and camera =====
SCN.push({a:10,z:60,draw(songTime){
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
}});



// Shared silhouette for the chart symbol and the reef that passes the bow.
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
  const fade=phase(30.1,30.93);
  if(fade>0){
    for(let i=0;i<3;i++)for(let j=0;j<14;j++){
      const a=hash(j+50*i)*PI*2,r=fade*(45+100*hash(j+17)),size=7*Math.sin(PI*fade);
      const x=1160+i*71+r*Math.cos(a),y=1070+r*Math.sin(a)-140*fade;
      halo(x,y,size*5,'140,243,255',.62);solid(ell(x,y,size,size),'#ddffff');
    }
  }
  // ===== PART 4 | 30-40s | Synapses and chain, starting at 29s =====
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
// ===== SHARED | Open paths and dream effects =====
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
// ===== PART 5 | 40-50s | Passing days, complaint and leaky bucket =====
function passingDays(t,night){
  b.save();b.globalAlpha=night;
  for(let j=0;j<65;j++){
    b.fillStyle='#fff4db';b.fill(ell(1080*hash(j+55),60+850*hash(j+160),2+j%3,2+j%3));
  }
  b.restore();
  for(const [a,z,moon] of [[32.32,33.37,false],[33.29,34.23,true],[34.15,35.37,false]]){
    const u=P0(t,a,z);if(u<=0||u>=1)continue;
    const x=lerp(-92,1172,u),y=392-299*Math.sin(PI*u);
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


// One copper-banded pail for both sides of the hatch. Origin is the lip.
function pail(x,y,k,crack,open,water){
  sv();TR(x,y);SC(k);
  const handle=new Path2D();handle.moveTo(-76,12);handle.quadraticCurveTo(0,-167,76,12);
  stk(handle,INK,13);stk(handle,'#ecc17e',6);
  const shell=poly([[-84,0],[84,0],[65,130],[-65,130]]);
  solid(shell,LG(b,-82,0,82,0,[[0,'#89472f'],[.35,'#d9984e'],[1,'#773426']]));stk(shell,INK,7);
  for(let i=-2;i<=2;i++)stk(polyOpen([[30*i,0],[24*i,126]]),'#773921',4);
  for(const a of [18,104])box(-81+a*.12,a,162-a*.24,14,'#e6ac61',4);
  solid(ell(0,0,85,17),'#492f2a');stk(ell(0,0,85,17),'#f5c880',6);
  if(water>0)solid(ell(0,3,72*water,10*water),'#72d7e8');
  if(crack>0){const p=polyOpen([[66,32],[48,47],[63,57],[43,73],[55,85],[47,107]]);
    b.save();b.setLineDash([Math.max(.1,125*crack),300]);stk(p,INK,7);b.restore()}
  sv();TR(-65,128);RO(1.85*open);box(-5,0,137,15,'#ab6234',6);rs();rs();
}
function cable(points){const p=polyOpen(points);stk(p,INK,14);stk(p,'#f1c079',7)}
function drip(x,y,r){
  const p=new Path2D();p.moveTo(x,y-r*1.85);p.bezierCurveTo(x-r*2,y+r*1.7,x+r*2,y+r*1.7,x,y-r*1.85);
  solid(p,'#81e3f2');stk(p,'#245474',2);solid(ell(x-r*.2,y-r*.18,r*.2,r*.32),'#fff');
}
function cascade(x,y,h,w,t){
  if(h<1||w<1)return;
  const pts=[];
  for(const side of [-1,1])for(let i=0;i<=16;i++){
    const u=side<0?i/16:1-i/16;
    pts.push([x+side*w*(.72+.52*u+.09*Math.sin(i*2-t*26)),y+h*u])
  }
  solid(poly(pts),LG(b,x-w,0,x+w,0,[[0,'#98f6ff'],[.5,'#369bc8'],[1,'#a3f5f5']]));
  for(let j=0;j<18;j++){
    const u=fr(t*2+hash(j)),X=x+(hash(80+j)-.5)*w*1.45;
    stk(polyOpen([[X,y+h*u],[X+2,y+h*Math.min(1,u+.12)]]),'#eaffff',4)
  }
}
// ===== PART 5 | Deck hoist, also visible in Part 6 =====
function hoist(t,phase){
  const lift=phase(32.5,32.97)*207+phase(33.34,33.81)*155+phase(34.16,34.72)*121;
  const x=1288+10*Math.sin(6*t),y=1344-lift,open=phase(35,35.23);
  box(1185,493,171,24,'#934529',6);
  cable([[1308,518],[1308,550],[x,y-76]]);
  solid(ell(1290,548,33,33),'#995b36');stk(ell(1290,548,33,33),INK,6);
  solid(ell(1290,548,14,14),'#ebba68');
  box(1180,1360,239,49,'#633528',8);box(1194,1365,211,28,'#211e31',6);
  const spill=phase(35.04,35.41);
  cascade(x,y+118,Math.max(0,1380-y-118)*spill,51*spill*(1-phase(35.6,35.87)),t);
  if(t<35.9)splash(x,1370,P0(t,35.24,35.75));
  sv();for(const q of ALL){q.beginPath();q.rect(1050,476,600,905);q.clip()}
  pail(x,y,1,phase(33.34,34.84),open,1-open);
  if(t>34.08&&t<35.17){
    const a=phase(34.08,34.6)*(1-phase(35,35.17));
    for(let i=0;i<10;i++){const u=fr(i/10+t*2.2);drip(x+52+106*a*u,y+72-56*u+200*u*u,6*a)}
  }
  rs()
}
function shadeCaptain(hand){
  const x=hand[0],y=hand[1],top=646;
  cable([[x,y],[x,top-25]]);
  for(let i=0;i<6;i++){
    const a=i/6,z=(i+1)/6,X=u=>x-278+418*u;
    const p=new Path2D();p.moveTo(x,top);p.quadraticCurveTo(X(a),top+14,X(a),top+145);
    p.quadraticCurveTo(X((a+z)/2),top+182,X(z),top+145);p.quadraticCurveTo(X(z),top+14,x,top);
    solid(p,i%2?'#fce6ac':'#bb4141');stk(p,INK,5)
  }
  solid(ell(x,top-4,12,13),'#e7a946');
}
function castaway(x,y,t,dir){
  sv();TR(x,y);SC(1.38*dir,1.38);RO(.07*Math.sin(t*7));
  const tail=new Path2D();tail.moveTo(-26,-31);tail.bezierCurveTo(-119,-86,-94,11,-144,-25);stk(tail,'#f49e98',6);
  solid(ell(-9,-36,44,31),'#827786');stk(ell(-9,-36,44,31),INK,5);
  const head=poly([[5,-27],[10,-80],[69,-46],[55,-31]]);solid(head,'#a59aa4');stk(head,INK,4);
  for(const [X,Y,R,c] of [[9,-70,17,'#ae8792'],[10,-70,10,'#f5afb0'],[39,-54,7,INK],[68,-45,6,INK]]){
    solid(ell(X,Y,R,R),c);stk(ell(X,Y,R,R),INK,2)
  }
  for(const a of [-1,1])stk(polyOpen([[54,-40],[82,-40+a*8]]),INK,2);
  stk(polyOpen([[-65,-4],[-198,-90]]),INK,19);stk(polyOpen([[-65,-4],[-198,-90]]),'#da9653',10);
  const scoop=new Path2D();scoop.moveTo(-84,-16);scoop.quadraticCurveTo(0,78,84,-16);scoop.closePath();
  solid(scoop,'#cb8040');stk(scoop,INK,6);rs()
}

// ===== PART 5 | Flooded hold and rat on the ladle =====
function flooded(t,phase){
  const back=t>=35.55,rush=phase(35.55,35.93),k=1.72,g=1500;
  const lift=phase(32.02,32.55),yank=(Math.sin(2*PI*P0(t,31.4,32.04))**2)*41;
  const hook=phase(31.02,31.38),x=back?523:381;
  b.fillStyle=LG(b,0,0,0,1920,[[0,'#241932'],[.6,'#663838'],[1,'#1f2336']]);BIG(b);
  sv();TR(0,150*lift*(back?0:1));
  for(let j=0;j<18;j++){
    const y=j*103;
    box(-15,y,1110,101,j%2?'#623a3a':'#744637');
    for(let n=0;n<4;n++){const u=hash(n*70+j)*870;stk(polyOpen([[u,y+20+n*18],[u+124,y+21+n*18]]),'#492e36',4)}
  }
  for(const X of [20,860]){box(X,0,119,1560,'#402739');for(let j=0;j<8;j++)solid(ell(X+60,125+j*170,10,10),'#b98558')}
  box(-25,110,1130,123,'#322032');
  for(let j=0;j<3;j++)box(698+j*52,140,44,108,'#ad8157',5);
  const pool=poly([[475,224],[814,224],[1090,1460],[116,1460]]);b.save();b.globalAlpha=.16;solid(pool,'#ffc783');b.restore();
  sv();TR(190,205);RO(.12*Math.sin(t*5));cable([[0,0],[0,212]]);
  box(-51,198,102,126,'#ffc665');box(-62,183,124,24,'#3c2838');box(-62,317,124,24,'#3c2838');
  for(const X of [-29,29])stk(polyOpen([[X,206],[X,316]]),DK,6);
  halo(0,250,430,'255,157,39',.9);rs();
  crate(8,1420,245);barrel(927,1200,183,.4);
  const P=stand({c:'fisher',x,g,k,v:'side',t,sq:back?.38*phase(35.7,35.94):.2});
  P.face=back?(t<35.83?'shock':'panic'):'mad';
  P.ht=back?-.38*phase(36,36.45):-.23*lift;P.tilt=back?.16*rush:.15;
  P.hands=[ARM([20,16]),ARM([41,25])];
  const hand=[626,1000-66*hook+yank];
  if(!back)P.hw=[null,[lerp(hand[0],570,lift),lerp(hand[1],1020,lift)]];
  man(P,k,g,{...LT,L:[-.65,-.7],warm:'255,181,66',amb:'#482a56'});
  if(!back){
    const y=1057+yank-865*lift;
    cable([[626,0],[626,y-123-52*(1-hook)]]);
    const end=y-123-52*(1-hook);stk(ell(626,end,17,20),'#e4af65',8);
    pail(626,y,1.62,0,0,1);
    if(lift<.08)fist(hand,k)
  }else{
    const headY=775+90*rush;
    cascade(548,170,Math.min(1,.56+rush)*headY,118*(1-phase(35.96,36.21)),t);
    splash(549,headY+100,P0(t,35.69,36.25));
    for(let i=0;i<20;i++){const u=fr(hash(i)+3*t);drip(390+hash(i+92)*330,headY+u*482,9*(1-phase(36.29,36.6)))}
  }
  rs();
  for(let layer=0;layer<3;layer++){
    const base=1200+layer*135,pts=[];
    for(let X=-30;X<1140;X+=18)pts.push([X,base+27*Math.sin(.013*X+t*5+layer)-rush*100*Math.exp(-(((X-1100+1150*rush)/230)**2))]);
    const edge=polyOpen(pts);pts.push([1140,2000],[-30,2000]);solid(poly(pts),['#387382','#28596f','#173749'][layer]);stk(edge,'#8ed3cb',8);
    if(layer===1){
      const X=back?1120-1200*phase(35.62,36.65):-30+830*(t-31);
      castaway(X,1417+23*Math.sin(t*5+X*.013)-90*rush,t,back?-1:1)
    }
  }
  vg(.58,'#21132a')
}

function blinkFace(id,face){
  const src=id+'_side_'+face,suffix=face+'Blink',name=id+'_side_'+suffix;
  if(!IM[name]){
    const img=IM[src],c=document.createElement('canvas');c.width=img.width;c.height=img.height;
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0);ctx.clearRect(0,0,c.width,c.height*.45);
    ctx.scale(c.width/100,c.height/50);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.lineCap='round';
    for(const x of [22,76]){ctx.beginPath();ctx.moveTo(x-10,14);ctx.quadraticCurveTo(x,22,x+10,14);ctx.stroke()}
    IM[name]=c;BOX[name]=BOX[src]
  }
  return suffix;
}



// Part 6. The captain, handle and canopy share the same moving grip.
// ===== PART 6 | 50-60s | A little breeze =====
function littleBreeze(t,phase,blend){
  const q=t-40,up=phase(45.84,47.03),drop=ei(P0(t,47.68,48.35));
  const fly=up*(1-drop),air=fly*(359+12*Math.sin(q*8));
  const land=phase(48.35,48.47)-phase(48.47,48.89);
  const gust=phase(44.26,45.1),snap=phase(45.06,45.48),fold=phase(47.54,47.91);
  const grip=phase(45.13,45.79),letGo=phase(48.62,49.02);
  const x=1600+fly*(64+36*Math.sin(5*q)),floor=1400;
  const C=stand({c:'top_hat_man',x,g:floor,k:1,v:'34',t});
  C.hip[1]+=51*land-air;
  const sy=C.hip[1]-162;
  C.face=q<1.35?'mad':q<4.85?'smile':q<5.67?'shock':q<8.44?'panic':'mad';
  const smug=phase(41.53,42.13)-phase(44.35,44.85);
  C.ht=-.14+.4*smug+.11*fly*Math.sin(6*q)-.11*land;
  C.head=[0,-9*smug-21*Math.sin(PI*P0(t,48.33,48.68))+7*land];
  C.armTop=1;
  const ear=phase(41.12,41.65)-phase(44.7,45.15);
  const wag=phase(40.07,40.25)-phase(41.02,41.22);
  C.hands[0]=ARM([-144+wag*13*Math.sin(q*14),14]);
  const shaftX=x+128-75*grip+66*letGo;
  const right=[shaftX,sy+61-103*grip+106*letGo];
  const free=blend(handAt(C,0,1),[x-88,sy-104],ear);
  const left=blend(blend(free,[x+53,sy+16],grip),[x-98,sy+128],letGo);
  C.hw=[left,right];
  if(fly>0){
    C.hang=1;
    C.feet=[-1,1].map((v,i)=>[x+v*(30+fly*39)+32*fly*Math.sin(q*8+i*2),
      floor-air-fly*(40+23*Math.sin(q*9+i*PI))]);
    C.rot=[.5*fly,-.32*fly];
  }
  const lean=gust*.22+fly*.075*Math.sin(q*5)+.32*letGo;
  const top=[right[0]+486*Math.sin(lean),right[1]-488*Math.cos(lean)];
  // The red and cream panels invert about their shared hub, then fold shut.
  sv();TR(...top);RO(lean);
  cable([[0,-25],[0,488]]);
  const radius=1-.89*fold,depth=145-303*snap+422*fold;
  const X=u=>(-278+418*u+65*snap)*radius;
  for(let i=0;i<6;i++){
    const a=i/6,z=(i+1)/6,p=new Path2D(),bend=14-41*snap+92*fold;
    p.moveTo(0,0);p.quadraticCurveTo(X(a),bend,X(a),depth);
    p.quadraticCurveTo(X((a+z)/2),depth+37-65*snap+47*fold,X(z),depth);
    p.quadraticCurveTo(X(z),bend,0,0);
    solid(p,i%2?'#fce6ac':'#bb4141');stk(p,INK,5)
  }
  solid(ell(0,-4,12,13),'#e7a946');rs();
  if(fly>0)soft(ell(x,1396,72-38*fly,10),DK,6+7*fly,.46-.2*fly);
  man(C,1,1400,fly?{...LT,sh:0}:LT);
  // The short visible handle joins both fists below the chin.
  if(grip>0){
    const h=grip*(1-letGo);
    cable([right,[shaftX,right[1]+76*h]]);
  }
  fist(right,1);
  if(grip>.97&&letGo<.03)fist(left,1);
  else{
    sv();TR(...left);RO(-.24+wag*.45*Math.sin(14*q));
    const palm=1-grip;solid(ell(0,-5*palm,11+3*palm,11+11*palm),INK);
    if(palm>0)solid(ell(-12*palm,-3,7*palm,11*palm),INK);
    if(wag>0)solid(rrect(-4,-14-36*wag,10,34*wag+6,5),INK);
    rs()
  }
  if(t>48.33){
    const u=P0(t,48.33,49.15);
    for(const side of [-1,1]){
      const height=540*Math.sin(PI*cl(u*1.5))**.7;
      if(height>1){
        const pts=[[x,1410]];
        for(let i=0;i<=22;i++){
          const f=i/22,h=height*(.52+.38*Math.sin(f*PI)+.23*hash(40+i));
          const px=x+side*(f*186+u*162),py=1410-h;
          pts.push([px,py]);solid(ell(px,py,13,16),'#dcfbff')
        }
        pts.push([x+side*245,1410]);solid(poly(pts),LG(b,0,1410-height,0,1410,[[0,'#eaffff'],[.36,'#75d3df'],[1,'#2385af']]))
      }
    }
    for(let j=0;j<3;j++)splash(x+(j-1)*99,1375,cl(u*1.4-j*.09));
    for(let i=0;i<45;i++){
      const v=cl(u*1.3-hash(i)*.28),side=i%2?1:-1;
      if(v>0&&v<1)drip(x+side*(20+v*(125+hash(i+52)*215)),1398-(330+hash(i+2)*420)*4*v*(1-v),15*(1-v)+3);
    }
    const wet=phase(48.56,48.84);
    for(let i=0;i<7;i++){
      const v=fr((t-48.56)*2.5+i*.34);
      if(wet>0)drip(x-92+hash(i+90)*29,915+v*v*420,wet*7*(1-v));
    }
  }
}
// ===== PART 6 | Wind streaks =====
function squall(t,dx,by,phase){
  const strength=phase(44,44.8)*(1-phase(48.25,49.1));
  if(strength<=0)return;
  sv();TR(dx,by);
  b.save();b.globalAlpha=.65*strength;
  for(let i=0;i<24;i++){
    const x=-160+fr(hash(i)+t*(.72+.3*hash(i+41)))*3000,y=125+hash(45+i)*1370;
    const p=new Path2D();p.moveTo(x,y);p.quadraticCurveTo(x+114,y-19,x+183+120*hash(i+5),y-12);
    stk(p,'#f5fdff',2+hash(i+31)*4);
  }
  b.restore();rs()
}

// ===== PART 7 | 60-70s | All hands on the pump (dream) =====
SCN.push({a:60,z:70,draw(songTime){
  const u=songTime-60; // 0..10 inside Part 7
  const t=songTime-10; // 50..60 matching shared ship timeline
  const ph=(a,z)=>io(P0(u,a,z));
  const bl=(p,q,w)=>p.map((v,i)=>lerp(v,q[i],w));
  const g=1400,k=1,by=23*Math.sin(t*2.1);
  const dx=706.665+38.333*(t-10)+900+300*(t-20);
  const wind=1.16+.08*Math.sin(u*1.8);

  // Shot 2a: below deck in the flooded hold with the jammed pump
  if(u>=2&&u<2.98){
    part7Hold(u,songTime,ph);
    dreamFrame(songTime,1);
    return;
  }

  // Camera keys in ship-local coords (starts on exact Part 6 end frame [963,822,1.26])
  const shot=KF(u,[
    [0,[963,822,1.26]],
    [.55,[1095,905,1.04]],
    [1.15,[1210,1045,1.12]],
    [1.98,[1290,1155,1.28]],
    [2.98,[1420,1040,1.22]],
    [3.38,[1475,990,1.32]],
    [3.99,[1465,1010,1.26]],
    [4,[1285,1085,.90]],
    [4.65,[1310,1075,.89]],
    [5.25,[1530,1015,.85]],
    [5.99,[1475,1035,.88]],
    [6,[1350,1105,1.14]],
    [6.55,[1515,995,1.02]],
    [7.25,[1760,995,.95]],
    [7.99,[1870,1095,.89]],
    [8,[1500,1165,.70]],
    [8.55,[1375,1215,.58]],
    [10,[1385,1225,.60]]
  ]);
  const cam={x:dx+shot[0],y:shot[1],z:shot[2]};
  const dream=u<.72?ph(.22,.72):1;

  // Sky (matches Part 6 sunny daylight ending)
  b.fillStyle=LG(b,0,0,0,1300,[[0,'#3f6fb0'],[.6,'#8cc4d8'],[1,'#ffd9a0']]);BIG(b);
  SET.cloud('c1','#fff6e0','#f2d4c0','#b8a0c0',1);
  sv();LYR(cam,.12);
  halo(880,420,520,'255,225,160',.75);
  b.fillStyle='#fff2c8';b.fill(ell(880,420,80,80));
  SET.cput('c1',180+14*t,330,1.1);
  SET.cput('c1',760+9*t,560,.75);
  rs();

  const wave=(y0,amp,sp,c1,c2)=>{
    const x0=dx-2200,x1=dx+4200,p=[];
    for(let x=x0;x<=x1;x+=40)p.push([x,y0+amp*Math.sin(x*.016+t*sp)]);
    p.push([x1,3400],[x0,3400]);
    solid(poly(p),LG(b,0,y0,0,y0+620,[[0,c1],[1,c2]]));
  };

  sv();VIEW(cam.x,cam.y,cam.z);
  // Distant headlands anchored around dx so the horizon never ends
  for(let j=0;j<2;j++){
    const x0=dx-2200,x1=dx+4200,pts=[[x0,1450]];
    for(let x=x0;x<=x1;x+=50)pts.push([x,1160+j*60+53*Math.sin(x*.006+j*2)+23*Math.cos(x*.014+j)]);
    pts.push([x1,1450]);solid(poly(pts),j?'#659696':'#90afa9');
  }
  wave(1260,10,1.6,'#4f9aa8','#1d4a68');
  for(let i=0;i<44;i++){
    const x=dx-1400+hash(i+420)*4800+18*Math.sin(t+i),y=1280+hash(i+820)*340;
    line(poly([[x,y],[x+20+hash(i)*80,y]]),'#a7dedb88',4);
  }
  for(let i=0;i<4;i++){
    gull(dx+260+i*420+90*Math.sin(u*.7+i),520+i*65+20*Math.sin(t*3+i),.9+.18*(i%2),Math.sin(t*9+i*2));
  }

  // Pump timing: shared downstrokes for shots 3-5
  const cutaway=u>=8;
  const pumpPhase=u>=4?part7Pump(u):0; // 0 = up, 1 = down
  const jetPower=u>=4.72?cl(P0(u,4.72,4.92))*(cutaway?1:(.72+.28*Math.sin((u-4.9)*6)**2)):0;

  sv();TR(dx,by);
  // Mast, sail, yard and pennant
  box(1185,230,36,1180,'#6a4230');
  const sail=new Path2D();
  sail.moveTo(920,340);sail.lineTo(1500,340);
  sail.quadraticCurveTo(1570+198*wind+25*Math.sin(t*1.7),600,1490,860);
  sail.quadraticCurveTo(1200,900+76*wind,930,860);
  sail.quadraticCurveTo(1000+146*wind,600,920,340);
  solid(sail,'#f6ead4');stk(sail,INK,6);
  box(900,320,620,28,'#6a4230');
  solid(poly([[1220,232],[1490,265+9*Math.sin(t*6)],[1220,300]]),'#c0483a');

  // Railing and barrel
  box(700,1268,1020,26,'#7a4a32');
  for(let x=720;x<1720;x+=115)box(x,1285,20,120,'#7a4a32',5);
  barrel(1230,1292,108,1260/108);

  // Hoist pulley & broken cracked bucket stay visible above the hatch
  box(1185,493,171,24,'#934529',6);
  const bx=1288+10*Math.sin(6*t),bucketY=861;
  cable([[1308,518],[1308,550],[bx,bucketY-76]]);
  solid(ell(1290,548,33,33),'#995b36');stk(ell(1290,548,33,33),INK,6);
  solid(ell(1290,548,14,14),'#ebba68');

  // Hatch rim (drawn behind pump cylinder/deckhand)
  box(1180,1360,239,49,'#633528',8);
  box(1194,1365,211,28,'#211e31',6);

  // Brass ship's bell mounted clearly to the LEFT of the captain (unobstructed!)
  const bellSwing=u>=3.44?Math.sin((u-3.44)*22)*Math.exp(-(u-3.44)*2.8)*.62:0;
  part7Bell(1432,945,bellSwing,u>=3.44&&u<4.1?(u-3.44)/.66:0);

  // In shots 1 & 2b: keep Part 6 hoist rope & broken bucket
  if(u<4){
    const ropeEnd=[1260,548];
    const ropeHit=u>=3.10&&u<3.55?Math.sin((u-3.10)*28)*Math.exp(-(u-3.10)*7)*16:0;
    const crew=part7DeckCrewIdle(t,u,ph);
    const pts=crew.pts;
    const rp=new Path2D();rp.moveTo(735,1300);
    rp.quadraticCurveTo(798,1163,...pts[0]);
    for(const pt of pts.slice(1))rp.lineTo(...pt);
    rp.quadraticCurveTo(lerp(pts[3][0],ropeEnd[0],.5)+ropeHit,lerp(pts[3][1],ropeEnd[1],.5)-ropeHit*.4,...ropeEnd);
    cable([[1198,926],[1200,1000],[1214,1180]]);
    stk(rp,'#3d2932',15);stk(rp,'#e9b674',8);
    if(u>=3.10&&u<3.58){
      const w=P0(u,3.10,3.58),rx=lerp(pts[3][0],ropeEnd[0],.45),ry=lerp(pts[3][1],ropeEnd[1],.45);
      b.save();b.globalAlpha=1-w;stk(ell(rx,ry,16+75*w,16+75*w),'#9ff8ff',6*(1-w)+1);b.restore();
    }
    for(const pt of pts)fist(pt,1);
    pail(bx,bucketY,1,1,1,0);

    // Captain at Part 6 end pose, startled by the bell at u=3.44
    const C=stand({c:'top_hat_man',x:1600,g,k,v:'34',t});
    const bellReact=u>=3.44?ph(3.44,3.58):0;
    C.face=u<3.44?'mad':u<3.72?'shock':'smile';
    C.ht=-.14+.16*bellReact;
    C.head=[0,-12*Math.sin(PI*P0(u,3.44,3.68))];
    C.armTop=1;
    const right=[1719,1137-28*bellReact];
    const left=[1502+18*bellReact,1201-32*bellReact];
    C.hw=[left,right];
    // Folded red/cream parasol still in right hand
    sv();TR(right[0]+486*Math.sin(.32),right[1]-488*Math.cos(.32));RO(.32);
    cable([[0,-25],[0,488]]);
    for(let i=0;i<6;i++){
      const a=i/6,z=(i+1)/6,X=v=>(-278+418*v+65)*.11;
      const p=new Path2D();p.moveTo(0,0);p.quadraticCurveTo(X(a),65,X(a),264);
      p.quadraticCurveTo(X((a+z)/2),283,X(z),264);p.quadraticCurveTo(X(z),65,0,0);
      solid(p,i%2?'#fce6ac':'#bb4141');stk(p,INK,5);
    }
    solid(ell(0,-4,12,13),'#e7a946');rs();
    man(C,k,g,LT);fist(right,1);
    sv();TR(...left);RO(-.24);solid(ell(0,0,11,11),INK);rs();
    // Lingering water drips off soaked hat until u=1.4
    const dripFade=1-ph(.9,1.5);
    if(dripFade>0){
      for(let i=0;i<7;i++){
        const v=fr((t-48.56)*2.5+i*.34);
        drip(1508+hash(i+90)*29,915+v*v*420,dripFade*7*(1-v));
      }
    }
    // Thought bubbles at u=0 expanding softly into dream border without hiding Red Cap
    for(let i=0;i<3;i++){
      const grow=i===2?ph(.10,.68):0,fade=1-ph(.42,.74);
      if(fade<=0)continue;
      const x=755+i*57,y=774-i*79,r=(14+12*i)*(i===2?1+8.5*grow:1);
      b.save();b.globalAlpha=(i===2?.72:.92)*fade;
      solid(ell(x,y,r,r),i===2?RG(b,x,y,r*.1,r,[[0,'#f4ffffdd'],[.55,'#9df2ffaa'],[1,'#c8f6ff00']]):'#c8f6ff');
      if(i<2||grow<.35)stk(ell(x,y,r,r),'#fffefa',4);
      b.restore();
    }
  }else{
    // Shots 3-5: All hands on the deck pump!
    // Folded parasol rests neatly leaning against the right bow rail
    sv();TR(1690,1268);RO(.28);
    cable([[0,-460],[0,130]]);
    for(let i=0;i<6;i++){
      const a=i/6,z=(i+1)/6,X=v=>(-278+418*v+65)*.11;
      const p=new Path2D();p.moveTo(0,-460);p.quadraticCurveTo(X(a),-395,X(a),-196);
      p.quadraticCurveTo(X((a+z)/2),-177,X(z),-196);p.quadraticCurveTo(X(z),-395,0,-460);
      solid(p,i%2?'#fce6ac':'#bb4141');stk(p,INK,4);
    }
    solid(ell(0,-464,10,11),'#e7a946');rs();

    // Still show the hanging broken bucket off to the left edge for continuity
    pail(bx,bucketY,1,1,1,0);

    // Pump housing & vertical piston T-handle
    const handleY=1142+68*pumpPhase;
    // Pump cylinder behind handle bar
    part7PumpBody(1465,g,handleY,pumpPhase,jetPower,u);

    // Deckhand (fisher) rising out of the hatch in Shot 4 to launch the rat
    let launchPos=null;
    const rise=u>=6?ph(6.0,6.40)*(1-ph(7.35,7.9)):0;
    if(rise>0){
      const fy=lerp(1510,1305,rise);
      let ladleHold=[1340,1150];
      sv();for(const q of ALL){q.beginPath();q.rect(1130,820,330,545);q.clip()}
      const F=stand({c:'fisher',x:1295,g:fy+155,k:.88,v:'side',t});
      F.hang=1;F.face='smile';F.ht=-.16;F.hands=[ARM([30,15]),ARM([135,12])];
      // Clamp ladle grip strictly within fisher's reach (128 px * .88 = 112 px)
      const fSh=handAt({...F,hands:[[0,0],[0,0]]},1,.88);
      const want=[fSh[0]+48,fSh[1]-68*rise+14*(1-rise)];
      const dxw=want[0]-fSh[0],dyw=want[1]-fSh[1],dist=Math.hypot(dxw,dyw),maxR=102;
      ladleHold=dist>maxR?[fSh[0]+dxw*maxR/dist,fSh[1]+dyw*maxR/dist]:want;
      F.hw=[null,ladleHold];F.armTop=1;
      man(F,.88,fy+155,LT);
      fist(ladleHold,.88);
      rs();
      // Stash ladle launch position locally so the rat renders cleanly ABOVE the crew
      launchPos={x:ladleHold[0]+30,y:ladleHold[1]-24,rise};
    }

    // Three crew members pumping in unison!
    const crewDefs=[
      {c:'red_cap_sailor',x:890,hx:985,fl:0,id:'p7_red'},
      {c:'sailor',x:1065,hx:1160,fl:0,id:'p7_sailor'},
      {c:'top_hat_man',x:1600,hx:1515,fl:1,id:'p7_cap'}
    ];
    for(const cd of crewDefs){
      const sq=.08+.28*pumpPhase;
      const P=stand({c:cd.c,x:cd.x,g,k:1,v:'side',fl:cd.fl,t,sq});
      P.id=cd.id;
      P.hip[1]=1235+36*pumpPhase;
      P.tilt=.12+.22*pumpPhase;
      P.face=pumpPhase>.55?'mad':u>7.4?'smile':'talk';
      const dir=cd.fl?-1:1;
      const grip=[cd.hx,handleY];
      // Two slightly offset grips along the handle bar
      P.hw=[[grip[0]-dir*8,grip[1]-4],[grip[0]+dir*8,grip[1]+2]];
      // Rolled-up white shirt cuffs on the captain during pumping
      if(cd.c==='top_hat_man'){
        man(P,k,g,LT);
        const rollIn=ph(4,4.35);
        for(const j of [0,1]){
          const sh=handAt({...P,hands:[[0,0],[0,0]]},j,1);
          const mid=bl(sh,P.hw[j],.50);
          sv();TR(...mid);RO(Math.atan2(P.hw[j][1]-sh[1],P.hw[j][0]-sh[0]));
          box(-15,-16*rollIn,30,32*rollIn,'#f8f6f0',8);
          stk(rrect(-15,-16*rollIn,30,32*rollIn,8),INK,4);rs();
        }
      }else{
        man(P,k,g,LT);
      }
      fist(P.hw[0],1);fist(P.hw[1],1);
    }

    // Horizontal pump bar + handles drawn right through the fists
    const bar=poly([[940,handleY],[1545,handleY]]);
    stk(bar,INK,22);stk(bar,'#d9984e',11);
    for(const gx of [985,1160,1515])solid(ell(gx,handleY,11,11),'#f5c880');
    for(const cd of crewDefs){
      const dir=cd.fl?-1:1;
      fist([cd.hx-dir*8,handleY-4],1);
      fist([cd.hx+dir*8,handleY+2],1);
    }
    // Redraw brass pump cylinder collar in front of the center piston rod
    box(1441,1180,48,22,'#e6ac61',6);

    // Water jet arching cleanly over the captain's top hat and bow rail!
    if(jetPower>0){
      part7WaterJet(jetPower,t,u);
    }

    // Rat rising/launching on ladle (u=6.08..6.45), drawn cleanly in front of crew!
    if(u>=6.08&&u<6.45&&launchPos){
      const tip=ph(6.24,6.45);
      const startP=[launchPos.x,launchPos.y],endP=part7JetPoint(.18);
      sv();TR(lerp(startP[0],endP[0],tip),lerp(startP[1],endP[1]-22,tip)-195*Math.sin(PI*tip));
      SC(lerp(.70,1,tip),lerp(.70,1,tip));RO(-.28*tip);
      part7SurfRat(t,u>6.26?1:0,0);
      rs();
    }
    // Rat surfing the water jet (u=6.45..7.9) and bobbing/saluting on the sea (u>=7.9)
    if(u>=6.45&&u<7.92){
      const s=P0(u,6.45,7.90);
      const pt=part7JetPoint(lerp(.18,1,s));
      sv();TR(pt[0],pt[1]-22);RO(-.28+.55*s+.08*Math.sin(u*18));
      part7SurfRat(t,1,0);
      rs();
      // Spray trail behind surfing ladle
      for(let i=0;i<6;i++){
        const v=fr(u*4+i*.17),sp=part7JetPoint(Math.max(0,lerp(.18,1,s)-v*.12));
        drip(sp[0]-10-hash(i+3)*18,sp[1]-hash(i+11)*24,8*(1-v));
      }
      if(s>.92)splash(2015,1285,P0(u,7.80,8.25));
    }else if(u>=7.92){
      splash(2015,1285,P0(u,7.82,8.42));
      const rx=1985+12*Math.sin(u*1.7),ry=1248+14*Math.sin(rx*.016+t*1.6);
      const sal=ph(8.35,8.75);
      sv();TR(rx,ry-by);RO(-.04+.08*Math.sin(u*3.5));
      part7SurfRat(t,0,sal);
      rs();
    }
  }

  // Hull exterior (or cutaway showing flooded hold below deck in Shot 5!)
  if(!cutaway){
    const hull=poly([[680,g],[1720,g],[1810,1345],[1650,1700],[790,1700]]);
    solid(hull,LG(b,0,g,0,1700,[[0,'#a8673c'],[.12,'#8a4c30'],[1,'#4a2430']]));stk(hull,INK,7);
    b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',1230,1575);
  }else{
    part7CutawayHull(u,t,pumpPhase,ph);
  }

  // Three blue synapses!
  part7Synapses(u,t,ph);

  rs(); // exit TR(dx,by)

  // Foreground wave (lower in cutaway so the full hull hold stays clearly visible!)
  if(!cutaway){
    wave(1700,24,2.4,'#3f8a9c','#12314e');
  }else{
    // Waves stay below the keel nameplate so DIPLOMACY stays fully readable
    const wy=1892+12*Math.sin(t*2.4);
    const p=[];
    for(let x=dx-2200;x<=dx+4200;x+=45)p.push([x,wy+14*Math.sin(x*.016+t*2.4)]);
    p.push([dx+4200,3400],[dx-2200,3400]);
    solid(poly(p),LG(b,0,wy,0,wy+420,[[0,'#3f8a9c'],[1,'#12314e']]));
    // Subtle foam rim where the water meets the keel edges
    for(let i=0;i<18;i++){
      const fx=dx+560+i*72+10*Math.sin(t*3+i);
      solid(ell(fx,wy+6,22,7),'#c6f5f399');
    }
  }
  rs(); // exit VIEW
  vg(.28,'#1a1c40');
  dreamFrame(songTime,dream);
}});

// Smooth pumping rhythm for Part 7 Shots 3-5 (0=up, 1=down)
function part7Pump(u){
  if(u<4.32)return 0;
  if(u<4.62)return 0;                         // stay cocked high (anticipation)
  if(u<4.88)return ei(P0(u,4.62,4.88));       // first big slam down!
  if(u<5.38)return 1-io(P0(u,4.88,5.38));     // lift up
  if(u<5.68)return ei(P0(u,5.38,5.68));       // second stroke down
  if(u<6.05)return 1-io(P0(u,5.68,6.05));     // lift
  if(u<6.35)return ei(P0(u,6.05,6.35));       // match rising ladle!
  if(u<7.10)return 1-.4*Math.sin(PI*P0(u,6.35,7.10));
  if(u<7.60)return .5+.5*Math.sin(PI*(u-7.10)/.5);
  // Rhythmic steady strokes in Shot 5 cutaway (u=8..10)
  return .5-.5*Math.cos(2*PI*(u-8)*1.15);
}

// Parabolic arc of the water jet from the pump spout cleanly ABOVE captain's top hat
function part7JetPoint(s){
  const x=lerp(1502,2015,s);
  const y=lerp(1135,1288,s)-545*4*s*(1-s);
  return [x,y];
}

function part7WaterJet(power,t,u){
  const steps=26,top=[],bot=[];
  for(let i=0;i<=steps;i++){
    const s=i/steps*power;
    const [x,y]=part7JetPoint(s);
    const w=18+24*s+5*Math.sin(i*1.7-t*22);
    top.push([x,y-w]);bot.unshift([x,y+w]);
  }
  const jet=poly(top.concat(bot));
  solid(jet,LG(b,1500,820,2050,1290,[[0,'#b8fbff'],[.45,'#3ea8cf'],[1,'#a7f6f8']]));
  stk(jet,'#245d80',4);
  for(let i=0;i<16;i++){
    const s=fr(i/16+t*2.4)*power;
    const [x,y]=part7JetPoint(s);
    const [x2,y2]=part7JetPoint(Math.min(1,s+.06));
    stk(polyOpen([[x,y-6+hash(i+30)*12],[x2,y2-6+hash(i+30)*12]]),'#f0ffff',4);
  }
  if(power>.85){
    splash(2015,1285,fr(t*2.1));
    splash(2030,1290,fr(t*2.1+.45));
  }
}

function part7PumpBody(x,g,handleY,pumpPhase,jetPower,u){
  // Vertical piston rod inside the pump head
  box(x-7,handleY,14,1215-handleY,'#9aa2ac',4);
  // Heavy iron/wood bilge pump cylinder anchored to the deck
  box(x-28,1195,56,205,'#4a5360',8);
  box(x-34,1255,68,18,'#e6ac61',4);
  box(x-34,1360,68,22,'#e6ac61',4);
  box(x-42,1385,84,18,'#3a2528',4);
  // Curved discharge spout angled up & right over the bow rail
  const sp=new Path2D();sp.moveTo(x+14,1210);sp.quadraticCurveTo(x+32,1158,x+44,1135);
  stk(sp,INK,28);stk(sp,'#6c7684',18);
  solid(ell(x+44,1135,14,10),'#2a3644');
  // Subtle pressure glow when pumping hard
  if(jetPower>0)halo(x+40,1135,68,'120,240,255',.45*jetPower);
}

function part7Bell(x,y,angle,ring){
  // Sturdy deck post & bracket rising up beside the rail, clearly unobstructed
  box(x+58,y-42,18,358,'#6a4230',5);
  box(x-30,y-44,108,18,'#7c4d35',5);
  solid(ell(x,y-26,11,11),'#e6ac61');stk(ell(x,y-26,11,11),INK,4);
  sv();TR(x,y-24);RO(angle);
  const bell=new Path2D();
  bell.moveTo(-26,0);bell.lineTo(26,0);
  bell.quadraticCurveTo(32,54,64,92);bell.lineTo(-64,92);bell.quadraticCurveTo(-32,54,-26,0);
  solid(bell,LG(b,-58,0,58,0,[[0,'#a86d1f'],[.36,'#ffea8e'],[.62,'#e6b145'],[1,'#7d4a14']]));
  stk(bell,INK,7);
  // Highlight stripe along bell lip
  stk(polyOpen([[-56,82],[56,82]]),'#ffe99c',5);
  solid(ell(0,95,15,15),'#5a3412');stk(ell(0,95,15,15),INK,4);
  rs();
  // Golden concentric sound rings on impact!
  if(ring>0&&ring<1){
    for(const off of [0,.20,.40]){
      const r=cl((ring-off)/.60);if(r<=0)continue;
      b.save();b.globalAlpha=(1-r)*.95;
      stk(ell(x,y+24,62+185*r,48+145*r),'#ffe47c',10*(1-r)+2);
      b.restore();
    }
    halo(x,y+24,185*(1-ring),'255,224,110',.9*(1-ring));
  }
}

function part7DeckCrewIdle(t,u,ph){
  const cheer=u>=3.12?ph(3.12,3.45):0;
  const crew=['red_cap_sailor','sailor'].map((c,i)=>{
    const X=i?1045:825;
    const P=stand({c,x:X,g:1400,k:1,v:'side',t,sq:.05});
    P.hip[1]=1244-10*cheer;
    P.tilt=.05-.06*cheer;
    P.ht=-.18+.18*cheer;
    if(!i&&u<.5)P.ht+=.1*Math.sin(t*22);
    P.face=cheer>.3?'talk':'smile';
    const shoulder=handAt({...P,hands:[[0,0],[0,0]]},1,1);
    const hands=[0,1].map(j=>{
      const x=shoulder[0]+64+35*j-3;
      const y=shoulder[1]+91-.34*(x-shoulder[0]-64+220*i);
      return [x,y];
    });
    P.hw=hands.slice();
    man(P,1,1400,LT);
    return hands;
  });
  return {pts:crew.flat()};
}

// Flooded hold scene for Shot 2a (u=2.0..2.98)
function part7Hold(u,songTime,ph){
  const k=1.72,g=1500,t=songTime-10;
  b.fillStyle=LG(b,0,0,0,1920,[[0,'#241932'],[.6,'#663838'],[1,'#1f2336']]);BIG(b);
  for(let j=0;j<18;j++){
    const y=j*103;
    box(-15,y,1110,101,j%2?'#623a3a':'#744637');
    for(let n=0;n<4;n++){const v=hash(n*70+j)*870;stk(polyOpen([[v,y+20+n*18],[v+124,y+21+n*18]]),'#492e36',4)}
  }
  for(const X of [20,860]){box(X,0,119,1560,'#402739');for(let j=0;j<8;j++)solid(ell(X+60,125+j*170,10,10),'#b98558')}
  box(-25,110,1130,123,'#322032');
  for(let j=0;j<3;j++)box(698+j*52,140,44,108,'#ad8157',5);
  const pool=poly([[475,224],[814,224],[1090,1460],[116,1460]]);
  b.save();b.globalAlpha=.16;solid(pool,'#ffc783');b.restore();

  // Hanging lantern
  sv();TR(190,205);RO(.12*Math.sin(t*5));cable([[0,0],[0,212]]);
  box(-51,198,102,126,'#ffc665');box(-62,183,124,24,'#3c2838');box(-62,317,124,24,'#3c2838');
  for(const X of [-29,29])stk(polyOpen([[X,206],[X,316]]),DK,6);
  halo(0,250,430,'255,157,39',.9);rs();

  // Jammed vertical bilge pump pipe & valve on the right side
  const pipeX=745,jamShake=u>2.25&&u<2.75?Math.sin(u*50)*4:0;
  box(pipeX-34,110,68,1420,'#4b5663',6);
  for(const py of [310,620,930]){box(pipeX-44,py,88,24,'#d99c52',4)}
  // Jammed brass handwheel & tangled seaweed clog
  sv();TR(pipeX-52+jamShake,865);
  stk(ell(0,0,46,46),INK,14);stk(ell(0,0,46,46),'#e4a84f',7);
  for(let a=0;a<3;a++){RO(PI/3);stk(polyOpen([[-44,0],[44,0]]),'#e4a84f',6)}
  rs();
  // Green seaweed jam wrap + red warning X
  stk(polyOpen([[pipeX-46,845],[pipeX+12,895],[pipeX-22,920],[pipeX+44,878]]),'#2f6b4f',14);
  if(u>2.22){
    const w=Math.sin(PI*cl((u-2.22)/.45));
    halo(pipeX-32,865,95,'255,95,70',.5*w);
  }
  // Glowing cyan pulse racing UP the pipe when synapse 0 ascends (u=2.45..2.98)
  if(u>=2.45){
    const up=P0(u,2.45,2.98),py=lerp(900,100,up);
    halo(pipeX,py,115,'120,240,255',.95);
    solid(ell(pipeX,py,24,38),'#eaffff');
    stk(ell(pipeX,py,24,38),'#2aa8c8',4);
  }

  crate(8,1420,245);barrel(927,1200,183,.4);

  // Deckhand pointing at the jammed pump
  const F=stand({c:'fisher',x:385,g,k,v:'side',t,sq:.14});
  F.face=u<2.55?'mad':'shock';
  F.ht=-.08-.18*ph(2.45,2.85);
  F.tilt=.12;
  F.hands=[ARM([28,16]),ARM([95,8])];
  const pointT=[615,875];
  F.hw=[null,pointT];
  man(F,k,g,{...LT,L:[-.65,-.7],warm:'255,181,66',amb:'#482a56'});
  fist(pointT,k);

  // Three synapses splashing down out of the hatch overhead and splitting up
  const s0=KF(u,[[2,[610,180]],[2.32,[555,540]],[2.48,[745,840]],[2.98,[745,100]]]);
  const s1=KF(u,[[2,[585,120]],[2.36,[465,640]],[2.65,[490,610]],[2.98,[620,200]]]);
  const s2=KF(u,[[2,[560,60]],[2.42,[430,770]],[2.72,[460,745]],[2.98,[695,240]]]);
  synapseOrb(s0[0],s0[1],38,1,1,1,u>2.45?1:0,1,0,0);
  synapseOrb(s1[0],s1[1],33,1,1,1,0,1,0,0);
  synapseOrb(s2[0],s2[1],28,-1,1,1,0,1,0,0);

  // Knee-deep layered teal floodwater + rat on ladle
  for(let layer=0;layer<3;layer++){
    const base=1200+layer*135,pts=[];
    for(let X=-30;X<1140;X+=18)pts.push([X,base+27*Math.sin(.013*X+t*5+layer)]);
    const edge=polyOpen(pts);pts.push([1140,2000],[-30,2000]);
    solid(poly(pts),['#387382','#28596f','#173749'][layer]);stk(edge,'#8ed3cb',8);
    if(layer===1){
      const rx=230+180*Math.sin(u*1.1);
      castaway(rx,1417+23*Math.sin(t*5+rx*.013),t,1);
    }
  }
  vg(.52,'#21132a');
}

// Ship cutaway hull for Shot 5 (u=8..10)
function part7CutawayHull(u,t,pumpPhase,ph){
  // Outer thick hull shell silhouette extending down into the sea (room for keel banner!)
  const outer=poly([[680,1400],[1720,1400],[1820,1345],[1705,1905],[765,1905]]);
  solid(outer,LG(b,0,1400,0,1905,[[0,'#7e4330'],[1,'#3a1e2a']]));stk(outer,INK,8);

  // Cutaway interior cavity
  const drop=io(P0(u,8,9.95));
  const waterY=lerp(1585,1765,drop);
  sv();for(const q of ALL){q.beginPath();q.roundRect(790,1425,890,388,24);q.clip()}
  b.fillStyle=LG(b,0,1425,0,1813,[[0,'#2e1e36'],[.55,'#6b3d3a'],[1,'#241d34']]);BIG(b);
  for(let j=0;j<8;j++){
    const y=1425+j*54;
    box(780,y,910,52,j%2?'#623a3a':'#744637');
  }
  for(const X of [810,1605])box(X,1420,52,410,'#402739');
  // Warm swinging lantern inside the hold
  sv();TR(940,1438);RO(.08*Math.sin(t*5));cable([[0,0],[0,56]]);
  box(-18,52,36,46,'#ffc665',4);halo(0,75,180,'255,165,50',.85);rs();
  // Cargo inside the hold
  crate(880,1810,98);
  barrel(1560,1748,64,.4);

  // Smiling deckhand inside the cutaway hold!
  const F=stand({c:'fisher',x:1140,g:1805,k:.78,v:'34',t});
  F.face='smile';F.armTop=1;
  F.hands=[ARM([35,18]),ARM([138+16*Math.sin(u*9),18])];
  man(F,.78,1805,LT);

  // Falling floodwater inside the cutaway hold!
  const wp=[];
  for(let X=780;X<=1700;X+=20)wp.push([X,waterY+12*Math.sin(X*.02+t*6)]);
  const edge=polyOpen(wp);wp.push([1700,1850],[780,1850]);
  solid(poly(wp),LG(b,0,waterY,0,1830,[[0,'#4ba0b0'],[1,'#183f54']]));
  stk(edge,'#9cf0ec',6);

  // Vertical intake pipe running straight from deck pump to hold floor + suction pulses!
  box(1447,1418,36,385,'#4b5663',4);
  for(const py of [1510,1640,1750])box(1440,py,50,14,'#d99c52',3);
  for(let i=0;i<3;i++){
    const v=fr(u*1.7+i/3),py=lerp(1795,1430,v);
    halo(1465,py,46,'120,240,255',.75);
    solid(ell(1465,py,9,16),'#eaffff');
  }
  rs();

  // Crisp plank cutaway rim
  stk(rrect(790,1425,890,388,24),'#e0ad6e',8);
  stk(rrect(790,1425,890,388,24),INK,4);

  // DIPLOMACY banner strip cleanly mounted on the lower keel hull below the cutaway!
  box(980,1818,490,62,'#5a2b22',10);
  stk(rrect(980,1818,490,62,10),'#e0ad6e',4);
  b.font=FD(52);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',1225,1867);
}

// Reusable glowing blue synapse matching Part 4's style
function synapseOrb(x,y,r,lookX,blink,smile,flash,alpha,rot,pinch){
  if(r<1||alpha<=0)return;
  b.save();b.globalAlpha=alpha;
  halo(x,y,r*4.2*(1+.35*flash),'120,240,255',.72+.28*flash);
  sv();TR(x,y);RO(rot||0);
  const orb=ell(0,0,r,r);
  solid(orb,RG(b,-r*.28,-r*.4,0,r*1.48,[[0,'#ffffff'],[.62,'#eaffff'],[1,flash>.45?'#fff49f':'#69ddeb']]));
  stk(orb,'#2aa8c8',4);
  for(const a of [-1,1])solid(ell(r*(lookX*.18+a*.24),-r*.05,r*.082,r*.16*Math.max(.09,blink)),'#244364');
  if(smile){
    const sm=new Path2D();sm.moveTo(-.15*r,.23*r);sm.quadraticCurveTo(0,.44*r,.17*r,.23*r);
    stk(sm,'#244364',2.6);
  }
  if(pinch){
    // Cute little "pinching its nose" curved arms before diving!
    for(const a of [-1,1])stk(polyOpen([[a*r*.85,r*.1],[a*r*.26,r*.06]]),'#2aa8c8',3.5);
    solid(ell(r*.68,-r*.72,4,6),'#d6faff');
  }
  rs();b.restore();
}

function part7Synapses(u,t,ph){
  // Shot 1 (0..2): tumble out of expanded bubble and dive down the hatch single file!
  if(u<2){
    const dive=[
      {born:.48,end:1.18,r:36},
      {born:.66,end:1.38,r:32},
      {born:.84,end:1.98,r:28}
    ];
    dive.forEach((d,i)=>{
      if(u<d.born)return;
      let p,rot=0,blink=1,smile=1,pinch=0;
      if(i<2){
        const v=cl((u-d.born)/(d.end-d.born));
        p=[lerp(869,1295,v),lerp(616,1380,v)-260*Math.sin(PI*v)];
        rot=v*PI*2;
        if(v>.96)return;
      }else{
        if(u<1.28){
          const v=P0(u,d.born,1.28);
          p=[lerp(869,1300,v),lerp(616,1135,v)-160*Math.sin(PI*v)];
          rot=v*PI*1.5;
        }else if(u<1.62){
          // Hesitates clearly above the hatch, blinks nervously, pinches its nose!
          p=[1300,1135+6*Math.sin((u-1.28)*14)];
          blink=u>1.36&&u<1.45?.1:1;
          smile=0;pinch=u>1.44?1:0;
        }else{
          const v=ei(P0(u,1.62,1.98));
          p=[1300,lerp(1135,1385,v)-40*Math.sin(PI*v)];
          blink=.1;smile=0;pinch=1;
        }
      }
      const scale=eo(cl((u-d.born)/.16));
      synapseOrb(p[0],p[1],d.r*scale,1,blink,smile,0,1,rot,pinch);
    });
    return;
  }

  // Shot 2b (2.98..4): pipe exit -> rope tap -> brass bell bonk & dizzy rebound!
  if(u>=2.98&&u<4){
    // Synapse 0: zips along upper deck to oversee
    const s0=KF(u,[[2.98,[1350,1200]],[3.38,[1210,835]],[4,[1205,820]]]);
    synapseOrb(s0[0],s0[1],32,1,1,1,0,1,0,0);
    // Synapse 1: taps the crew's hoist rope at u=3.10
    const s1=KF(u,[[2.98,[1240,1160]],[3.10,[1165,1035]],[3.38,[1095,885]],[4,[1090,880]]]);
    synapseOrb(s1[0],s1[1],29,1,1,1,u>3.08&&u<3.28?1:0,1,0,0);
    // Synapse 2: winds up, rings the brass bell (at 1432,945) with its whole body, rebounds dizzy!
    const s2=KF(u,[[2.98,[1360,1160]],[3.18,[1275,980]],[3.34,[1230,995]],[3.44,[1380,990]],[3.66,[1275,955]],[4,[1290,965]]]);
    const dizzy=u>3.48?Math.sin(u*20)*.25:0;
    synapseOrb(s2[0],s2[1],27,1,u>3.44&&u<3.62?.1:1,u<3.44?1:0,u>3.42&&u<3.66?1:0,1,dizzy,0);
    return;
  }

  // Shots 3-5 (4..10): Cheer and flash in rhythm CLEANLY ABOVE all hats & faces!
  const beat=Math.floor((u-4)*3)%3;
  const spots=[
    [985,805,34],
    [1275,755,30],
    [1510,720,27]
  ];
  spots.forEach(([sx,sy,sr],i)=>{
    const bob=14*Math.sin(u*5+i*2.1);
    const fl=i===beat?1:0;
    if(fl){
      b.save();b.globalAlpha=.45;
      stk(ell(sx,sy+bob,sr*1.8,sr*1.8),'#b5fbff',5);
      b.restore();
    }
    synapseOrb(sx,sy+bob,sr*(1+.16*fl),1,1,1,fl,1,0,0);
  });
}

// Rat riding wooden ladle (with optional salute paw in Shot 5)
function part7SurfRat(t,wideEyed,salute){
  const tail=new Path2D();tail.moveTo(-26,-31);tail.bezierCurveTo(-119,-86,-94,11,-144,-25);stk(tail,'#f49e98',6);
  solid(ell(-9,-36,44,31),'#827786');stk(ell(-9,-36,44,31),INK,5);
  const head=poly([[5,-27],[10,-80],[69,-46],[55,-31]]);solid(head,'#a59aa4');stk(head,INK,4);
  const eyeR=wideEyed?11:7;
  for(const [X,Y,R,c] of [[9,-70,17,'#ae8792'],[10,-70,10,'#f5afb0'],[39,-54,eyeR,wideEyed?'#ffffff':INK],[68,-45,6,INK]]){
    solid(ell(X,Y,R,R),c);stk(ell(X,Y,R,R),INK,2);
  }
  if(wideEyed)solid(ell(41,-54,4,4),INK);
  for(const a of [-1,1])stk(polyOpen([[54,-40],[82,-40+a*8]]),INK,2);
  if(salute>0){
    // Tiny raised saluting paw!
    const arm=polyOpen([[22,-36],[32,-68*salute-20*(1-salute)],[40,-66*salute-20*(1-salute)]]);
    stk(arm,INK,7);stk(arm,'#f4b0ad',3);
  }
  stk(polyOpen([[-65,-4],[-198,-90]]),INK,19);stk(polyOpen([[-65,-4],[-198,-90]]),'#da9653',10);
  const scoop=new Path2D();scoop.moveTo(-84,-16);scoop.quadraticCurveTo(0,78,84,-16);scoop.closePath();
  solid(scoop,'#cb8040');stk(scoop,INK,6);
}


