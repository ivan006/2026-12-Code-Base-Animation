// SEA SHANTY | Search for PART 2 through PART 6 to find the related code.
// songTime is absolute. In draw and passage, t = songTime - 10.
// Part   Song seconds   Local t   Action
//   2       10-20         0-10    Dock departure and rail catch
//   3       20-30        10-20    Chart, reef and first sparks
//   4       30-40        20-30    Dream, tumble and synapse chain
//   5       40-50        30-40    Leaky bucket and complaint
//   6       50-60        40-50    Parasol flip, flight and landing
// Dock version, song 0:10-1:00. Animation and audio share the song timeline.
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

// Parts 14–16: committee, seated poses, embrace and shared glow.
function committee14(s,ph,jaw,round,action={}){
  if(s<131.36)return;
  const rescue=ph(133.18,133.68),tug=Math.sin(PI*rescue),arrive=ph(133.82,134.48);
  const shake=(1-rescue)*Math.sin(41*s)*ph(131.36,131.75);
  const floor=1384;
  sv();TR(540,floor+2*shake);SC(1,ph(131.36,131.77));
  box(-180,-27,360,41,'#ae6d43',6);box(-175,13,350,18,'#82432e',4);
  for(const x of [-119,-14,97]){solid(ell(x,-6,35,8),'#412536');solid(ell(x,-7,27,4),'#201828')}
  for(const x of [-162,-64,48,158])solid(ell(x,-10,3,3),'#5f3934');
  rs();
  for(let j=0;j<3;j++){
    const u=ph(131.72+j*.28,132.17+j*.28);
    if(!u||action.leave===1)continue;
    const stuck=j===1?1-rescue:0,scale=.68;
    const x=[421,526,637][j]+(j===0?47:j===2?-53:0)*ph(132.67,133.16)*(1-rescue);
    const y=floor-44+71*(1-u)+25*stuck-66*tug*(j===1?1:.18)-20*Math.sin(PI*u);
    const reach=ph(132.68,133.13)*(1-rescue);
    const scratch=ph(134.34,134.68)-ph(134.91,135.4);
    const ask=j===1?ph(135.15,135.65):0;
    const hands=[[-43,18],[43,18]];
    if(j===0)hands[1]=[43+reach,18-3*reach];
    if(j===2)hands[0]=[-43-reach,18-3*reach];
    if(j===1)for(const d of [-1,1])hands[d>0?1:0]=[d*43,18-38*stuck];
    if(j===1){
      hands[1][1]-=34*scratch+14*ask;
      hands[0]=[-43,18-29*ask-10*jaw];
    }
    sv();for(const q of ALL){q.beginPath();q.rect(300,1090,480,floor-1095);q.clip()}
    TR(x,y);SC(scale*(1-(action.leave||0)),scale*(1-(action.leave||0)));RO(j===1?shake*.14-.13*ask-.08*jaw:(1-j)*(.24*reach-.37*tug));
    blueSynapse({id:'committee'+j,jaw:j===1?jaw:0,round,face:stuck>.1||j===1&&scratch?'panic':ask&&s<139.53?'talk':'smile',look:j===2?-1:1-2*ask,hands,squash:.045*jaw*(j===1)});
    if(arrive&&j===0){
      sv();TR(-29,35);SC(arrive*.76,arrive*.76);RO(-.15);
      box(-37,-27,74,55,'#355670',4);box(-31,-25,64,48,'#fff0bc',3);
      for(const y of [-13,-3,7])stk(polyOpen([[-22,y],[22,y]]),'#826d55',2);rs()}
    if(j===1&&arrive){
      sv();TR(43,hands[1][1]);SC(arrive,arrive);RO(.43+(action.note||0)*(.88+.22*Math.sin(s*38))+scratch*(-.24+.13*Math.sin(33*s)));
      SC(1,1-.46*(action.note||0));box(-8,-112,16,140,'#ffbd3c',3);box(-9,-121,18,20,'#e98980',3);
      solid(poly([[-8,28],[8,28],[0,52]]),'#ffe5a7');solid(poly([[-3,44],[3,44],[0,53]]),INK);
      if(scratch>.2){box(-14,33,28,20,'#5b888b',3);for(let a=0;a<4;a++){
        const v=fr(s*3+a*.25);solid(ell(14+v*27,41-28*v+50*v*v,5*(1-v),3),'#ffd069')}}
      rs()}
    rs()
  }
}
// Seated knees are in front of the coat. The plank is 13 units above deck.
// Both knees fold to screen right. The feet tuck under the hips as the crew rises.
function seatedLegs14(x,rise=0,y=x>=195?1284:1297,step=null){
  // Draw the distant right leg first. Ease out the depth offset as feet plant.
  const seated=1-rise;
  for(const d of [1,-1]){
    const far=d===1?seated:0,scale=1-.075*far;
    const [dx,dy]=step?step(d):[0,0];
    const fx=x+lerp(d===1?119:89,d*41,rise)+dx;
    const fy=1294-13*io(P0(fx,190,200))+dy-10*far;
    const hip=[x+d*(22-6*seated),y-8-8*far];
    sv();b.shadowColor='#ffe2ac';b.shadowBlur=3;
    const foot=limb(b,hip,[fx,fy],82.6*scale,{s:-1},12*scale,9*scale);
    rs();solid(ell(foot[0]+7*scale,foot[1],15*scale,6*scale),INK)
  }
}

// Both parts sample the same continuous pose. The catch finishes before 140.
function embrace15(s,ph,rise=0){
    const pulse=(a,z)=>Math.sin(PI*ph(a,z));
    const fall=ph(139.14,139.86),shiver=sob15(s,ph);
    const comfort=ph(139.59,139.91);
    const pat=pulse(140.12,140.78)+pulse(140.96,141.66);
    plasma15(s,ph,false,163*rise);
    const cast=['red_cap_sailor','sailor','top_hat_man'];
    const people=cast.map((c,i)=>{
      const x=[151,407,-67][i],g=i===1?1287:1300;
      const P=stand({c,v:'34',x,g,k:1,t:s});
      P.hip=[x,g-3];P.noL0=P.noL1=true;
      P.hands=[ARM([-26,20]),ARM([26,20])];
      P.face=i===2&&s<140.13?'mad':emotion15(c,i,s);
      if(i===0){
        P.tilt=.073+.56*fall+.023*shiver;
        P.ht=-.05-.55*fall+.044*shiver;
        P.head=[9*fall,5*shiver+25*fall];
        P.hands=[ARM([-26+18*fall,20]),ARM([26+12*fall,20])];
        P.els=[-1,1];const palm=handAt(P,1,1);
        P.hw=[null,[lerp(palm[0],373,fall),lerp(palm[1],1280,fall)]];
      }else if(i===1){
        P.tilt=-.06+.18*pulse(139.14,139.86)+.205*comfort-.036*pat;
        P.ht=-.07-.15*comfort-.05*pat;
        const h=handAt(P,0,1);
        // The rig draws this hand behind Red Cap. Let the shoulder carry each pat.
        P.hw=[[lerp(h[0],251+5*pat,comfort),lerp(h[1],1209-12*pat,comfort)],null];
      }else{
        P.hip[1]-=147*rise;
        if(s>=148.18)P.face=reconcileFace(c,i,s,ph);
        if(rise)P.els=[-1,1];
        P.tilt=.08+.24*pulse(148.08,149.65);
        P.ht=.09-.09*ph(141.9,142.55);
        P.hands[1]=ARM([26-17*rise-31*(ph(139.14,139.72)-ph(141.62,142.15)),20]);
      }
      solid(ell(x,g,83,6),'#40223488');return P
    });
    for(const i of [2,1,0]){
      const P=people[i];man(P,1,i===1?1287:1300,LT);seatedLegs14(P.hip[0],i===2?rise:0,P.hip[1]);
    }
}

// The same sob continues across the 140-second boundary.
function sob15(s,ph){
  return ph(138.97,139.33)*(1-.66*ph(141.09,142.01))*(.7*Math.sin(19*s)+.3*Math.sin(31*s))
}

// Paint at the head's own coordinates so eyes and tears move with every tremor.
function emotion15(c,i,s){
  const key=c+'_34_heard15',ph=(a,z)=>io(P0(s,a,z));
  if(!IM[key]){
    const canvas=document.createElement('canvas');canvas.width=560;canvas.height=480;
    IM[key]=canvas;BOX[key]=[310,i===0?355:347,140,120]
  }
  const q=IM[key].getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,140,120);
  const cap=i===2,friend=i===1,cry=i===0,dir=friend?-1:1;
  const awe=cap?ph(141.95,142.8):0,light=cap?ph(143.1,144.16):0;
  const sad=cry?ph(138.03,138.74):friend?.45*ph(139.1,139.55)+.55*ph(139.68,140.48):0;
  const wet=cry?ph(138.35,138.72):friend?ph(140.48,141.54):0;
  const wail=cry?ph(138.92,139.2):0;
  const shock=friend?ph(139.1,139.43)-ph(139.65,140.16):0;
  const blink=cap?0:friend?ph(141.55,141.59)-ph(141.61,141.65):0;
  const ink='#281e2e';
  q.translate(70+dir*(12-6*sad),47);q.lineCap='round';q.lineJoin='round';
  const oval=(x,y,w,h,col)=>{q.fillStyle=col;q.beginPath();q.ellipse(x,y,w,h,0,0,PI*2);q.fill()};
  const curve=(x,y,u,v,X,Y,col,width)=>{q.strokeStyle=col;q.lineWidth=width;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(u,v,X,Y);q.stroke()};
  for(const d of [-1,1]){
    const x=23*d,brow=-16-12*shock-3*awe;
    const slant=cap?lerp(-7,4.3,ph(142.05,142.82)):lerp(1,8,sad);
    curve(x-d*11,brow-slant,x,brow-3,x+d*11,brow+slant,ink,4);
    if(wail>.5||blink>.6)curve(x-10,2,x,wail?-9:10,x+10,2,ink,4);
    else{
      q.save();q.translate(-1.5*awe,2*awe);
      oval(x+dir*4,0,5+shock*3+2*awe,8+5*shock+awe,ink);
      if(light)oval(x+4,3,5*light,4*light,'#56bdee');
      oval(x+dir*4-2,-3,1.6+awe,2.2+awe,'white');
      if(light)oval(x+6,3,1.5*light,1.5*light,'#fff3c2');
      q.restore()
    }
    if(wet){
      oval(x,7,11*wet,4*wet,'#50b9df');oval(x-2,6,6*wet,1.5*wet,'#f4ffff');
      const v=cry?ph(138.62,138.98)*(.78+.22*Math.sin(s*14+d)):0;
      if(v){
        const X=x+(cry?13*ph(139.14,139.86):4)*v,Y=8+46*v;
        curve(x,7,x-2,10+20*v,X,Y,'#49badd',6);
        curve(x-1,7,x-3,10+20*v,X-1,Y,'#d1ffff',2);
        oval(X,Y,4.8,6,'#63d9fa');oval(X-1,Y-2,1.6,2,'white')
      }
    }
  }
  const tremble=cry?Math.sin(s*30)*2.4:friend?Math.sin(s*17)*sad:0;
  const attempt=cry?(ph(138.35,138.5)-ph(138.68,138.89))*(.55+.4*Math.sin(s*17)):0;
  const jaw=shock*12+wail*(12+3*Math.sin(s*16))+attempt*9;
  if(cap){
    // Let the lower lip fall while the upper lip and the gaze stay still.
    const drop=ph(142.32,143.35);
    const width=11-4*drop;
    q.beginPath();q.moveTo(-width,26);
    q.bezierCurveTo(-width,24-5*drop,width,24-5*drop,width,26);
    q.bezierCurveTo(width,26+21*drop,-width,26+21*drop,-width,26);
    q.fillStyle=ink;q.fill();q.strokeStyle=ink;q.lineWidth=3;q.stroke();
  }else if(jaw>1){
    oval(0,27,8+10*wail,jaw,ink);
    if(wail>.45)oval(0,27+jaw*.55,9,3.5,'#dc7d84')
  }else curve(-13,25+tremble,0,24-12*sad-tremble,13,25-tremble,ink,4);
  return 'heard15'
}

// Already in place when the camera pulls back. Each pair of palms feeds the same aura.
function energise15(s,ph,lift=0,aura=0){
  const u=ph(144.15,144.56);
  if(!u)return;
  sv();b.globalAlpha*=u;
  [[-95,778-lift,847-lift],[140+lift*.4,891-lift*.95,966-lift*.95],[403,840-aura,914-aura]].forEach(([x,y,target],i)=>{
    const beat=.5+.5*Math.sin(3*s-i*1.4);
    y+=5*beat;
    sv();TR(x,y);SC(.94,.94);
    halo(0,0,92,'98,218,255',.6);
    const hands=[[-37,24],[37,24]];
    blueSynapse({id:'observer'+i,face:'neutral',look:i===2?-1:1,
      blink:Math.sin(4*s+i*2)>.99,hands,feet:[[-14,43],[14,43]]});
    for(const [a,h] of hands){
      const end=(target-y)/.94;
      const ray=new Path2D();ray.moveTo(a,h);ray.quadraticCurveTo(a*.9,h+24,a*.55,end);
      stk(ray,'#52dfff66',13+7*beat);stk(ray,'#dcffff',2+3*beat);
      halo(a,h,24,'166,250,255',.85);halo(a*.55,end,54,'87,226,255',.65+.35*beat)
    }
    rs()
  });
  rs()
}

// A single luminous surface wraps the group, with a current crossing their laps.
function plasma15(s,ph,front,lift=0,aura=0){
  const u=ph(143.68,144.68);
  if(!u)return;
  sv();b.globalAlpha*=u;
  const wave=9*Math.sin(3*s);
  if(!front){
    for(const [x,y] of [[-52,1060],[181,1135],[392,1100]])halo(x,y,310,'58,189,255',.94);
  }
  const p=new Path2D();
  p.moveTo(-160,1180);
  p.bezierCurveTo(-163,1055,-207,837-lift,-73,846+wave-lift);
  p.bezierCurveTo(52+lift*.6,849-lift,28+lift*.4,964-lift*.5,123+lift*.4,968+wave-lift*.95);
  p.bezierCurveTo(221,978-lift*.95,211,902-wave-lift*.55-aura*.5,305,911-aura);
  p.bezierCurveTo(440,921-aura,551,871-aura,527,1102);
  p.bezierCurveTo(521,1190,603,1320,438,1334);
  p.bezierCurveTo(233,1346+wave,163,1312,-28,1338);
  p.bezierCurveTo(-174,1351,-189,1288,-160,1180);p.closePath();
  if(!front){
    solid(p,'#419eff99');
    for(const [w,c] of [[76,'#379bff35'],[40,'#5ecaff66'],[17,'#70eaff88'],[4,'#beffff']])stk(p,c,w)
  }else{
    solid(p,'#66ceff20');
    for(let i=0;i<3;i++){
      const pts=Array.from({length:75},(_,n)=>{
        const t=n/74;
        return [-166+699*t,1212+34*Math.sin(7*t+2*s+i*.43)+21*Math.cos(13*t-s+i*.3)+14*i]
      });
      const path=polyOpen(pts);
      stk(path,'#389fff44',58);stk(path,'#75eaff66',19);stk(path,'#dcffffac',3);
      const [x,y]=pts[Math.floor(((s*.31+i/3)%1)*74)];
      halo(x,y,53,'255,221,154',.88);solid(ell(x,y,5,5),'#fff5cf')
    }
  }
  rs()
}


// Facial continuity from the captain rising through the bucket reveal.
function reconcileFace(c,i,s,ph){
  const cap=i===2,red=i===0;
  if(s<(cap?148.18:red?154:156.45))return emotion15(c,i,s);
  const key=c+'_34_reconcile',canvas=IM[key]??(IM[key]=document.createElement('canvas'));
  if(!BOX[key]){canvas.width=560;canvas.height=480;BOX[key]=[310,red?355:347,140,120]}
  const q=canvas.getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,140,120);
  const turn=ph(154,154.87),smile=cap?ph(155.25,156):red?ph(156.34,157.18):ph(156.65,157.46);
  const look=cap?1:red?1-2*turn:-1+.7*Math.sin(PI*ph(156.64,157.56));
  const close=cap?1-ph(148.18,149.38):red?1-ph(154,154.38):0;
  const joy=cap?0:ph(red?156.12:156.46,red?156.54:156.91),wet=cap?0:1-smile,ink='#281e2e';
  q.translate(70+(cap?12:red?6-19*turn:-6),47);q.lineCap='round';
  function dot(x,y,w,h,col){q.fillStyle=col;q.beginPath();q.ellipse(x,y,w,h,0,0,2*PI);q.fill()}
  function line(x,y,a,b,X,Y,w=4,col=ink){q.strokeStyle=col;q.lineWidth=w;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(a,b,X,Y);q.stroke()}
  for(const d of [-1,1]){
    const x=23*d,h=(cap?4:8)*(1-.85*smile),y=-19+3*smile-8*joy;
    line(x-d*11,y-h,x,y-3,x+d*11,y+h);
    const X=x+look*5,Y=cap?3:red?-5*turn+10*joy:4*joy;
    if(red&&close>.7)line(x-10,2,x,-8,x+10,2);
    else{
      dot(X,Y,cap?7:5+3*joy,cap?9:8+3*joy,ink);dot(X-2,Y-3,2,2.3,'white');
      if(cap)dot(X,Y+3,4,3,'#65bce2')
    }
    if(wet){
      dot(x,7,11*wet,4*wet,'#50b9df');dot(x-2,6,6*wet,1.5*wet,'white');
      if(red){const v=1-ph(154.1,156.9);line(x,8,x,27*v+8,x+9*v,8+43*v,5*v+.01,'#64cdf6')}
    }
  }
  if(joy>.5){q.fillStyle=ink;q.beginPath();q.moveTo(-17,21);q.quadraticCurveTo(0,26,17,21);
    q.bezierCurveTo(14,46,-14,46,-17,21);q.fill();dot(0,34,8,3.2,"#e28382")}
  else if(close>.08)dot(0,cap?30:27,cap?7:13,close*(cap?11:13),ink);
  else line(-14,26-5*smile,0,cap?25+16*smile:14+25*smile,14,26-5*smile);
  return 'reconcile'
}

// Celebration and illuminated ship shared by Parts 16 and 17.
function laugh16(c,u,bounce){
  const key=c+'_34_laugh16',canvas=IM[key]??(IM[key]=document.createElement('canvas'));
  if(!BOX[key]){canvas.width=560;canvas.height=480;BOX[key]=[310,347,140,120]}
  const q=canvas.getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,140,120);
  q.translate(62,47);q.lineCap='round';q.strokeStyle=q.fillStyle='#281e2e';q.lineWidth=4;
  for(const x of [-23,23]){
    q.beginPath();q.moveTo(x-10,2);q.quadraticCurveTo(x,-12,x+10,2);q.stroke();
    q.beginPath();q.moveTo(x-9,-17);q.quadraticCurveTo(x,-24,x+9,-18);q.stroke()
  }
  const h=43+17*u-16*bounce;
  q.beginPath();q.moveTo(-21,15);q.quadraticCurveTo(0,22,21,15);
  q.bezierCurveTo(17,h,-17,h,-21,15);q.fill();q.save();q.clip();
  q.fillStyle='#ee8584';q.beginPath();q.ellipse(0,12+.55*h,15,7,0,0,7);q.fill();
  q.restore();return 'laugh16'
}

function bucket16([x,y],show,glint){
  sv();TR(x,y);RO(.21*Math.sin(PI*show));SC(.48+.23*show);
  pail(0,77,1,0,0,0);
  box(-43,124,86,43,INK,7);box(-39,128,78,35,'#ffd277',5);
  for(const a of [-30,30])for(const h of [136,155])solid(ell(a,h,3,3),'#885020');
  stk(polyOpen([[-10,132],[3,143],[-4,150],[8,159]]),'#b67a28',4);
  if(glint>0){
    halo(41,132,88,'255,225,126',glint);
    sv();TR(41,132);SC(glint);solid(poly([[0,-49],[6,-7],[36,0],[6,6],[0,49],[-6,6],[-36,0],[-6,-7]]),'#fffbe2');rs()
  }
  rs()
}


// Light follows the deck, spars, curved sail edges and waterline in ship coordinates.
function wake16(s,ph){
  const swell=20*Math.sin(s*3);
  function flow(start,end,points,width=1){
    const u=ph(start,end);if(!u)return;
    const pts=[],n=points.length-1;
    for(let i=0;i<n;i++){
      const [x,y]=points[i],[X,Y]=points[i+1],len=Math.hypot(X-x,Y-y);
      for(let k=0;k<18;k++){
        const f=k/18;if((i+f)/n>u)break;
        const w=width*5*Math.sin(f*PI)*Math.sin(s*5+i+f*7);
        pts.push([lerp(x,X,f)-w*(Y-y)/len,lerp(y,Y,f)+w*(X-x)/len])
      }
    }
    if(u===1)pts.push(points[n]);
    if(pts.length<2)return;
    const path=polyOpen(pts);
    for(const [r,c] of [[60,'#308fff38'],[31,'#3acfff6b'],[13,'#63f4ffc9'],[4,'#edffff']])stk(path,c,r*width);
    const [x,y]=pts[pts.length-1];halo(x,y,87*width,'95,230,255',.86);
    for(let i=0;i<3;i++){
      const [a,h]=pts[Math.floor(((s*.68+i/3)%1)*pts.length)];
      halo(a,h,35*width,'131,239,255',.7);solid(ell(a,h,5*width,5*width),'#fffbd9')
    }
  }
  sv();b.lineJoin=b.lineCap='round';
  const ropes=[[[711,1294],[665,788],[610,304],[348,193]],[[348,193],[85,304]]];
  for(const rope of ropes)stk(polyOpen(rope),'#593f39',6);
  flow(156.24,158.38,ropes[0],.53);
  flow(158.38,158.97,ropes[1],.54);
  flow(155,155.86,[[172,1279],[79,1294],[-49,1287],[-157,1301]]);
  flow(155,156.22,[[172,1279],[337,1290],[510,1284],[694,1298],[757,1300]]);
  flow(155.47,156.94,[[348,1290],[337,1101],[357,951],[348,796]],1.3);
  flow(155.86,157.42,[[-157,1301],[-129,1416],[-96,1572],[85,1568],[290,1576]],.8);
  flow(156.22,157.42,[[757,1300],[726,1452],[703,1573],[514,1567],[290,1576]],.8);
  const cloth=new Path2D();cloth.moveTo(100,310);cloth.lineTo(600,310);
  cloth.quadraticCurveTo(680+swell,560,590,800);cloth.lineTo(110,800);cloth.quadraticCurveTo(190,560,100,310);cloth.closePath();
  sv();b.clip(cloth);
  const front=850-660*ph(156.78,158.78);
  for(let i=0;i<4;i++){
    const edge=Array.from({length:64},(_,k)=>[80+k*10,front+26*i+24*Math.sin(k*.19+s*3+i*.6)+12*Math.cos(k*.35-s*4)+Math.abs(k-27)*2]);
    solid(poly([...edge,[730,825],[80,825]]),['#2687f26b','#38bfff61','#55edff50','#178be64d'][i]);
    stk(polyOpen(edge),'#e1ffff99',5)
  }
  for(let i=0;i<9;i++){
    const y=front+67*i+25;
    stk(polyOpen(Array.from({length:52},(_,k)=>[95+11*k,y+19*Math.sin(k*.16+s*2+i)])),'#ddffff55',5)
  }
  rs();
  for(const d of [-1,1]){
    const L=d<0,base=L?110:590,top=L?100:600,ctrl=L?190:680+swell;
    flow(156.82,157.47,[[348,797],[lerp(348,base,.52),801],[base,800]],.82);
    flow(157.41,158.47,Array.from({length:13},(_,k)=>{
      const u=k/12,v=1-u;return [base*v*v+2*ctrl*v*u+top*u*u,800*v*v+1120*v*u+310*u*u]
    }),.76);
    flow(158.4,158.91,[[top,310],[top,295],[348,295]],.74);
    flow(157.05,158.57,[[348,797],[348+d*8,588],[348,310],[348,182]],.55)
  }
  const u=ph(158.52,159.42);
  if(u){
    sv();b.globalAlpha*=u;
    for(let i=0;i<17;i++){
      const x=300+92*Math.sin(i*8+s*2),y=1598+i*8,w=205-9*i;
      stk(polyOpen([[x-w,y],[x,y+3],[x+w,y]]),'#78ecff55',4)
    }
    rs();
    sv();b.globalAlpha*=u;b.font=FD(96);b.textAlign='center';
    b.shadowColor='#47eaff';b.shadowBlur=24;b.fillStyle='#bcffff';
    b.fillText('DIPLOMACY',270,1500);b.shadowBlur=9;b.fillStyle='#fffadd';b.fillText('DIPLOMACY',270,1500);rs()
  }
  rs()
}

function guides16(s,ph){
  const paths=[
    [[155,[-95,627]],[155.86,[-156,1190]],[157,[-174,1333]],[157.65,[-229,825]],[158.5,[55,298]],[159.94,[110,245]]],
    [[155,[200,748]],[155.94,[276,1100]],[156.86,[349,755]],[158.48,[348,143]],[159.94,[348,128]]],
    [[155,[403,683]],[156.16,[731,1205]],[157.43,[663,817]],[158.53,[662,281]],[159.94,[593,245]]]
  ];
  paths.forEach((path,i)=>{
    const [x,y]=KF(s,path),u=ph(155,155.36),dance=Math.sin(s*8+i*2);
    sv();TR(x+u*17*dance,y+u*13*Math.cos(s*7+i)-120*ph(162.2,163.7));RO(.22*u*dance);SC(.94);
    halo(0,0,100,'99,233,255',.78);
    blueSynapse({id:'observer'+i,look:i===2?-1:1,face:'smile',hands:[[-37,24-u*(41+11*dance)],[37,24-u*(41-11*dance)]],feet:[[-14,43+6*dance],[14,43-6*dance]]});
    rs()
  })
}
