// PART 15 | 140–150 s | Finally heard
function part15(s){
  const ph=(a,z)=>io(P0(s,a,z));
  const cam=KF(s,[[140,[304,1090,2.02]],
    [141.08,[308,1090,2.17]],[141.62,[318,1082,2.26]],
    [142,[106,1050,1.55]],[142.62,[-40,1042,5.25]],[143.55,[-31,1053,11.7]],
    [144.14,[-31,1053,11.85]],[144.78,[-38,1040,4.7]],
    [145.94,[161,1085,1.31]],[150,[165,1080,1.37]]]);
  part12(s,{cam,crew:()=>embrace15(s,ph),perform(){},after(){
    committee14(s,ph,0,0,{leave:ph(140.05,140.53)});
    plasma15(s,ph,true);
    energise15(s,ph)
  }});
}

// Both parts sample the same continuous pose. The catch finishes before 140.
function embrace15(s,ph){
    const pulse=(a,z)=>Math.sin(PI*ph(a,z));
    const fall=ph(139.14,139.86),shiver=sob15(s,ph);
    const comfort=ph(139.59,139.91);
    const pat=pulse(140.12,140.78)+pulse(140.96,141.66);
    plasma15(s,ph,false);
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
        P.tilt=-.06+.18*pulse(139.14,139.86)+.205*comfort;
        P.ht=-.07-.15*comfort-.05*pat;
        const h=handAt(P,0,1);
        P.hw=[[lerp(h[0],251+5*pat,comfort),lerp(h[1],1209-12*pat,comfort)],null];
      }else{
        P.tilt=.08;
        P.ht=.09-.09*ph(141.9,142.55);
        P.hands[1]=ARM([26-31*(ph(139.14,139.72)-ph(141.62,142.15)),20]);
      }
      solid(ell(x,g,83,6),'#40223488');return P
    });
    for(const i of [2,1,0]){
      const P=people[i];man(P,1,P.hip[1]+3,LT);seatedLegs14(P.hip[0]);
    }
    // Keep the reaching arm visible over Red Cap’s coat.
    if(comfort>.02){
      const [x,y]=people[1].hw[0];
      comfortArm15(people[1],comfort);
      sv();TR(x,y);RO(.36);SC(-comfort,comfort);
      const palm=ell(0,0,17,12);solid(palm,'#ffe0be');stk(palm,INK,4);
      for(const v of [-4,2])stk(polyOpen([[7,v],[15,v]]),'#995e51',2);rs()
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

// Repeat the rig's shoulder-to-hand curve in front of the nearer actor.
function comfortArm15(P,amount){
  const [a,h]=KIT(P.c,P.v).sh[0],co=Math.cos(P.tilt),sn=Math.sin(P.tilt);
  const shoulder=[P.hip[0]+a*co-h*sn,P.hip[1]+a*sn+h*co];
  sv();b.globalAlpha*=amount;
  limb(b,shoulder,P.hw[0].slice(),73,{soft:[-1,1]},10,8.5);
  rs()
}
