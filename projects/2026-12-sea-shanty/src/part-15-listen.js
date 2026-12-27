// PART 15 | 140–150 s | Finally heard
function part15(s){
  const ph=(a,z)=>io(P0(s,a,z)),pulse=(a,z)=>Math.sin(PI*ph(a,z));
  const cam=KF(s,[[140,[284,1060,1.94]],[141.29,[375,1033,3.51]],
    [141.88,[364,1038,3.62]],[142.76,[220,1087,2.14]],
    [143.69,[217,1078,2.22]],[145.44,[117,1054,3.57]],
    [146.45,[12,1051,2.03]],[147.31,[-63,1025,3.46]],
    [148.13,[-65,1035,3.64]],[149.31,[-64,1076,2.79]],[150,[-62,1080,2.66]]]);
  const fall=ph(141.89,142.77),sob=ph(141.39,141.93)*(1-.66*ph(143,146));
  const shiver=sob*(.7*Math.sin(19*s)+.3*Math.sin(31*s));
  const comfort=ph(142.62,143.17),gasp=ph(146.46,146.91)-ph(147.58,148.21);
  const heart=ph(148,148.97),nod=pulse(148.64,149.63);
  const pat=pulse(143.19,143.76)+pulse(143.93,144.53)+pulse(144.8,145.52);
  part12(s,{cam,crew:people,perform(){
    sv();TR(610,1189);halo(0,0,99,'105,245,255',.48);
    blueSynapse({face:'neutral',look:-1});rs()
  },after(){committee14(s,ph,0,0)}});
  function people(){
    const cast=['red_cap_sailor','sailor','top_hat_man'];
    const people=cast.map((c,i)=>{
      const x=[151,407,-67][i],g=i===1?1287:1300;
      const P=stand({c,v:'34',x,g,k:1,t:s});
      P.hip=[x,g-3];P.noL0=P.noL1=true;
      P.hands=[ARM([-26,20]),ARM([26,20])];
      P.face=s<140.13?(i===2?'mad':listeningFace14(c,i,1)):emotion15(c,i,s);
      if(i===1){
        P.tilt=-.06-.55*fall+.023*shiver;
        P.ht=-.07+.56*fall+.044*shiver;
        P.head=[-9*fall,5*shiver+39*fall];
        const explain=pulse(140.13,141.56);
        P.hands=[ARM([-26-60*explain+28*fall,20]),ARM([26+36*explain-18*fall,20])]
      }else if(i===0){
        P.tilt=.073-.18*pulse(141.77,142.92)-.205*comfort;
        P.ht=-.05+.15*comfort+.05*pat;
        const h=handAt(P,1,1);
        P.hw=[null,[lerp(h[0],321-5*pat,comfort),lerp(h[1],1205-13*pat,comfort)]];
      }else{
        P.tilt=.08-.14*gasp-.08*heart;
        P.ht=.09-.21*gasp+.22*nod;
        P.head=[0,10*heart-9*gasp];
        P.hands=[ARM([-26-19*gasp,20]),ARM([26+18*gasp,20])];
        const h=handAt(P,1,1);
        P.hw=[null,[lerp(h[0],x+4,heart),lerp(h[1],g-124,heart)]];
        P.armTop=1
      }
      solid(ell(x,g,83,6),'#40223488');return P
    });
    for(const i of [2,0,1]){
      const P=people[i];man(P,1,P.hip[1]+3,LT);seatedLegs14(P.hip[0]);
      if(i===2&&heart){const h=P.hw[1];solid(ell(...h,15,11),'#ffddbd');stk(ell(...h,15,11),INK,3)}
    }
    // His forearm wraps behind his friend. The hand reappears on the back.
    if(comfort>.02){
      const [x,y]=people[0].hw[1];
      stk(polyOpen([[x-40*comfort,y-12*comfort],[x,y]]),INK,9*comfort);
      sv();TR(x,y);RO(-.36);SC(comfort,comfort);
      const palm=ell(0,0,17,12);solid(palm,'#ffe0be');stk(palm,INK,4);
      for(const v of [-4,2])stk(polyOpen([[7,v],[15,v]]),'#995e51',2);rs()
    }
  }
}

// Paint at the head's own coordinates so eyes and tears move with every tremor.
function emotion15(c,i,s){
  const key=c+'_34_heard15',ph=(a,z)=>io(P0(s,a,z));
  if(!IM[key]){
    const canvas=document.createElement('canvas');canvas.width=560;canvas.height=480;
    IM[key]=canvas;BOX[key]=[310,i===0?355:347,140,120]
  }
  const q=IM[key].getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,140,120);
  const cap=i===2,friend=i===0,cry=i===1,dir=cry?-1:1;
  const panic=ph(146.46,146.91)-ph(147.58,148.21);
  const sad=cry?ph(140.29,141.5):friend?ph(142.16,143.73):ph(146.13,146.88);
  const wet=cry?ph(140.72,141.43):friend?ph(143.42,145.36):ph(148.05,148.98);
  const wail=cry?ph(141.42,141.82):0;
  const shock=friend?ph(141.5,141.88)-ph(142.72,143.5):cap?panic:0;
  const blink=cap?ph(148.61,148.78)-ph(149.05,149.31):friend?ph(144.5,144.62)-ph(144.68,144.81):0;
  const ink='#281e2e';
  q.translate(70+dir*(12-6*sad),47);q.lineCap='round';q.lineJoin='round';
  const oval=(x,y,w,h,col)=>{q.fillStyle=col;q.beginPath();q.ellipse(x,y,w,h,0,0,PI*2);q.fill()};
  const curve=(x,y,u,v,X,Y,col,width)=>{q.strokeStyle=col;q.lineWidth=width;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(u,v,X,Y);q.stroke()};
  for(const d of [-1,1]){
    const x=23*d,brow=-16-12*shock;
    const slant=lerp(cap?-7:1,8,sad);
    curve(x-d*11,brow-slant,x,brow-3,x+d*11,brow+slant,ink,4);
    if(wail>.5||blink>.6)curve(x-10,2,x,wail?-9:10,x+10,2,ink,4);
    else{
      oval(x+dir*4,0,5+shock*3,8+5*shock,ink);
      oval(x+dir*4-2,-3,1.6,2.2,'white')
    }
    if(wet){
      oval(x,7,11*wet,4*wet,'#50b9df');oval(x-2,6,6*wet,1.5*wet,'#f4ffff');
      const v=cry?ph(141.43,141.78)*(.78+.22*Math.sin(s*14+d)):cap&&d===1?ph(148.69,149.93):0;
      if(v){
        const X=x+(cry?-13*ph(141.9,142.8):4)*v,Y=8+46*v;
        curve(x,7,x-2,10+20*v,X,Y,'#49badd',6);
        curve(x-1,7,x-3,10+20*v,X-1,Y,'#d1ffff',2);
        oval(X,Y,4.8,6,'#63d9fa');oval(X-1,Y-2,1.6,2,'white')
      }
    }
  }
  const tremble=cry?Math.sin(s*30)*2.4:friend?Math.sin(s*17)*sad:0;
  const attempt=cry?(ph(140.22,140.38)-ph(140.93,141.2))*(.55+.4*Math.sin(s*17)):0;
  const jaw=shock*12+wail*(12+3*Math.sin(s*16))+attempt*9;
  if(jaw>1){
    oval(0,27,8+10*wail,jaw,ink);
    if(wail>.45)oval(0,27+jaw*.55,9,3.5,'#dc7d84')
  }else curve(-13,25+tremble,0,24-12*sad-tremble,13,25-tremble,ink,4);
  return 'heard15'
}