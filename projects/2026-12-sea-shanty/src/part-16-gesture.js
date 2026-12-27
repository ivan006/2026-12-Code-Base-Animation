// PART 16 | 150–160 s | The repaired bucket
function part16(s){
  const ph=(a,z)=>io(P0(s,a,z)),beat=(a,z)=>Math.sin(PI*ph(a,z));
  const rise=ph(150.32,151.77),step=ph(151.78,152.37),bend=ph(152.18,152.92);
  const tap=ph(152.87,153.06)-ph(153.19,153.39)+ph(153.43,153.62)-ph(153.76,153.94);
  const turn=ph(153.95,155.13),release=ph(153.96,154.61);
  const show=ph(155.1,156.05),glint=beat(155.93,156.6);
  const up=[ph(158.02,159.04),ph(158.31,159.38)],wipe=beat(156.73,157.55);
  const cam=KF(s,[[150,[165,1080,1.37]],[151.79,[68,985,1.59]],
    [153.1,[153,1079,2.06]],[153.84,[170,1080,2.24]],[155,[43,996,1.97]],
    [156.02,[21,1124,2.55]],[156.22,[21,1124,2.6]],[157.07,[235,1063,1.78]],
    [158.05,[169,1072,1.35]],[159.46,[148,974,1.37]],[160,[144,986,1.45]]]);
  const lift=rise*163-bend*60+48*up[0],aura=157*up[1];
  part12(s,{cam,crew,perform(){},after(){
    const clear=ph(152.2,152.9)-ph(153.92,154.6)+.68*show;
    sv();b.globalAlpha*=1-.78*clear;plasma15(s,ph,true,lift,aura);rs();
    energise15(s,ph,lift,aura);
  }});
  function crew(){
    plasma15(s,ph,false,lift,aura);
    const x=-67+55*step-94*turn,hip=1297-147*rise+55*bend-48*up[0];
    const [red,mate,cap]=['red_cap_sailor','sailor','top_hat_man'].map((c,i)=>{
      const X=[151,407,x][i],g=i===1?1287:1300;
      const P=stand({c,v:'34',x:X,g,k:1,t:s});
      P.hip=[X,i===2?hip:g-3-146*up[i]];P.noL0=P.noL1=true;
      P.hands=[ARM([-26,20]),ARM([26,20])];
      P.face=face16(c,i,s,ph);
      solid(ell(X,g,83,6),'#40223488');return P
    });
    const tremor=.34*(.7*Math.sin(19*s)+.3*Math.sin(31*s))*(1-turn);
    red.tilt=.633+.023*tremor-.63*turn-.09*up[0];
    red.ht=-.60+.044*tremor+.46*turn+.16*beat(156.28,156.93)+.32*up[0];
    red.head=[9+6*turn,5*tremor+25*(1-turn)];
    red.hands=[ARM([-8-18*turn,20]),ARM([38-12*turn,20])];red.els=[-1,1];
    const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
    red.hw=[null,mix([373,1280],handAt(red,1,1),ph(153.95,154.7))];
    red.hw[1]=mix(red.hw[1],[182,1064],wipe);
    red.hands[0]=ARM([-26-32*beat(157.45,158.54)-18*up[0],20]);
    mate.hands[1]=ARM([26+53*beat(157.16,158.27)+13*up[1],20]);
    mate.tilt=.145-.23*release-.17*beat(156.62,157.94)-.09*up[1];
    mate.ht=-.22+.15*release+.13*beat(157,157.68)+.31*up[1];
    mate.hw=[mix([251,1209],handAt(mate,0,1),release),null];
    cap.tilt=.08+.24*beat(150.1,151.59)+.31*bend-.29*turn;
    cap.ht=-.12*bend+.27*turn+.075*beat(155.44,156.04);
    cap.els=[-1,1];cap.hands[1]=ARM([26-17*rise,20]);
    const [sx,sy]=KIT(red.c,red.v).sh[0];
    const shoulder=[151+sx*Math.cos(red.tilt)-sy*Math.sin(red.tilt),1297+sx*Math.sin(red.tilt)+sy*Math.cos(red.tilt)];
    const touch=ph(152.24,152.97)-ph(153.8,154.38);
    // Set the whole palm down from above, with only a small lift between pats.
    const target=mix(handAt(cap,1,1),[shoulder[0]-39-16*(1-tap),shoulder[1]+63-23*(1-tap)],touch);
    const grip=[-82+111*show,1133-61*show-47*up[0]-14*beat(155.3,156.04)];
    cap.hw=[null,mix(target,grip,ph(154.48,155.08))];
    if(s>=155.06&&show<.69)bucket16(grip,show,glint);

    for(const P of [cap,mate,red]){
      man(P,1,P===mate?1287:1300,LT);
      if(P!==cap){
        const u=up[P===red?0:1],X=P.hip[0];
        for(const d of [-1,1]){
          const fx=X+d*(89-48*u),fy=(fx>=195?1287:1300)-6;
          const foot=limb(b,[X+d*22,P.hip[1]-8],[fx,fy],82.6,{s:-d},12,9);
          solid(ell(foot[0]+d*5,foot[1],15,6),INK)
        }
      }
      else for(const d of [-1,1]){
        const stride=d===1?ph(151.65,152.1):ph(152.05,152.5);
        const back=d<0?ph(153.95,154.56):ph(154.53,155.13);
        const fx=-67+d*(89-47*rise)+55*stride-94*back;
        const fy=1294-19*Math.sin(PI*stride)-15*Math.sin(PI*back);
        const knee=d===1?-1:1-2*ph(150.65,151.5);
        const foot=limb(b,[x+d*22,hip-8],[fx,fy],82.6,{s:knee},12,9);
        solid(ell(foot[0]+d*5,foot[1],15,6),INK)
      }
    }
    function palm([X,Y],k,a){
      if(k<.01)return;
      sv();TR(X,Y);RO(a);SC(k,k);
      const p=ell(0,0,16,11);solid(p,'#ffe0be');stk(p,INK,3.5);
      for(const v of [-3,2])stk(polyOpen([[6,v],[14,v]]),'#995e51',2);rs()
    }
    palm(mate.hw[0],1-release,3.5);
    if(touch>.01){
      // Keep the patting forearm in front of the sailor's sleeve.
      const [a,h]=KIT(cap.c,cap.v).sh[1],co=Math.cos(cap.tilt),sn=Math.sin(cap.tilt);
      sv();b.globalAlpha*=touch;
      limb(b,[x+a*co-h*sn,hip+a*sn+h*co],cap.hw[1].slice(),73,{s:1},10,8.5);
      rs();
      // Wrist at the arm endpoint, palm parallel to the shoulder on contact.
      sv();TR(...cap.hw[1]);RO(-.54-.07*(1-tap));SC(touch,touch);
      const hand=new Path2D();hand.moveTo(-3,-6);
      hand.bezierCurveTo(3,-9,9,-17,16,-15);
      hand.quadraticCurveTo(20,-13,15,-8);
      hand.bezierCurveTo(27,-8,41,-6,41,0);
      hand.quadraticCurveTo(41,6,34,7);
      hand.bezierCurveTo(24,9,11,12,-3,5);
      hand.closePath();solid(hand,'#ffe0be');stk(hand,INK,3);
      for(const h of [-2,3])stk(polyOpen([[26,h],[38,h]]),'#b67455',1.5);
      rs()
    }
    palm(red.hw[1],wipe,3.4);
    if(show>=.69)bucket16(grip,show,glint);
    palm(grip,ph(155.47,155.76),-.1)
  }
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

function face16(c,i,s,ph){
  const cap=i===2,red=i===0;
  if(s<(cap?150.28:red?154:156.45))return emotion15(c,i,s);
  const key=c+'_34_reconcile',canvas=IM[key]??(IM[key]=document.createElement('canvas'));
  if(!BOX[key]){canvas.width=560;canvas.height=480;BOX[key]=[310,red?355:347,140,120]}
  const q=canvas.getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,140,120);
  const turn=ph(154,154.87),smile=cap?ph(155.25,156):red?ph(156.34,157.18):ph(156.65,157.46);
  const look=cap?1:red?1-2*turn:-1+.7*Math.sin(PI*ph(156.64,157.56));
  const close=cap?1-ph(150.28,151.39):red?1-ph(154,154.38):0;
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
