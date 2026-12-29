// PART 16 | 150–160 s | The repaired bucket
function part16(s){
  // Compress only the reunion. The ship, waves and light stay on song time.
  const time=(a,z)=>io(P0(s,a,z));
  const t=150+Math.min(1.5,s-150)*2.63+Math.max(0,Math.min(1.5,s-151.5))*1.45+Math.max(0,s-153)*1.76;
  const ph=(a,z)=>io(P0(t,a,z)),beat=(a,z)=>Math.sin(PI*ph(a,z));
  const step=ph(150.35,151.49),bend=ph(151.38,152.62);
  const tap=ph(152.87,153.06)-ph(153.19,153.39)+ph(153.43,153.62)-ph(153.76,153.94);
  const turn=ph(153.95,155.13),release=ph(153.96,154.61);
  const show=ph(155.1,156.05),glint=beat(155.93,156.6);
  const up=[ph(158.02,159.04),ph(158.31,159.38)],wipe=beat(156.73,157.55);
  const cam=KF(s,[[150,[90,984,1.46]],[151.18,[150,1070,1.97]],
    [152.16,[51,1001,1.92]],[152.94,[32,1115,2.27]],[153.66,[214,1058,1.69]],
    [154.92,[145,980,1.37]],[155.55,[89,1040,1.64]],[156.96,[158,883,1.36]],[157.48,[180,889,1.27]],
    [158.9,[300,921,.82]],[160,[300,917,.855]]]);
  const lift=163-bend*60+48*up[0],aura=157*up[1];
  part12(s,{cam,crew,perform(){},after(){
    const clear=ph(152.2,152.9)-ph(153.92,154.6)+.68*show;
    sv();b.globalAlpha*=(1-.78*clear)*(1-time(155.15,156.65));plasma15(s,ph,true,lift,aura);rs();
    if(s<155)energise15(s,time,lift,aura);
    else guides16(s,time);
  }});
  function crew(){
    if(s>=155)wake16(s,time);
    sv();b.globalAlpha*=1-.86*time(155,157.3);
    plasma15(s,time,false,lift,aura);rs();
    const x=-67+55*step-94*turn,hip=1150+55*bend-48*up[0];
    const [red,mate,cap]=['red_cap_sailor','sailor','top_hat_man'].map((c,i)=>{
      const X=[151,407,x][i],g=i===1?1287:1300;
      const P=stand({c,v:'34',x:X,g,k:1,t:s});
      P.hip=[X,i===2?hip:g-3-146*up[i]];P.noL0=P.noL1=true;
      P.hands=[ARM([-26,20]),ARM([26,20])];
      P.face=i<2&&t<(i?156.45:154)?emotion15(c,i,s):reconcileFace(c,i,t,ph);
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
    cap.tilt=.08+.31*bend-.29*turn;
    cap.ht=-.12*bend+.27*turn+.075*beat(155.44,156.04);
    cap.ht-=.43*time(156.15,157.35);
    red.ht-=.49*time(156.32,157.5);
    mate.ht-=.32*time(156.5,157.68);
    cap.els=[-1,1];cap.hands[1]=ARM([9,20]);
    const [sx,sy]=KIT(red.c,red.v).sh[0];
    const shoulder=[151+sx*Math.cos(red.tilt)-sy*Math.sin(red.tilt),1297+sx*Math.sin(red.tilt)+sy*Math.cos(red.tilt)];
    const touch=ph(151.92,152.87)-ph(153.8,154.38);
    // Set the whole palm down from above, with only a small lift between pats.
    const target=mix(handAt(cap,1,1),[shoulder[0]-39-16*(1-tap),shoulder[1]+63-23*(1-tap)],touch);
    const grip=[-82+111*show,1133-61*show-47*up[0]-14*beat(155.3,156.04)];
    cap.hw=[null,mix(target,grip,ph(154.48,155.08))];
    const receive=time(154.9,155.52),carry=time(155.56,156.21),raise=time(156.19,157.07);
    const laugh=time(155.92,156.66),bounce=laugh*(.5+.5*Math.sin((s-156)*12));
    const cheer=raise*(.5+.5*Math.sin((s-157)*7)),hold=[];
    if(s>=154.9){
      // Pass the handle, then cradle the pail in both palms for the lift.
      grip[0]+=115*carry+10*raise+3*cheer;
      grip[1]-=7*carry+42*raise+5*cheer;
      cap.hw[1]=mix([29,1025],[-15,1150],time(155.57,156.16));
      cap.ht+=.18*carry-.12*cheer;
      red.tilt+=.09*carry;
      red.els=[-1+2*time(155.86,156.22),1-2*time(155.74,156.14)];
      red.ht+=.22*raise+.045*cheer;
      const brace=time(155.66,156.16);
      for(let i=0;i<2;i++){
        const d=i?1:-1,u=i?brace:receive;
        const palm=[grip[0]+d*(11+40*brace),grip[1]+103*brace];
        const [a,h]=KIT(red.c,red.v).sh[i],co=Math.cos(red.tilt),sn=Math.sin(red.tilt);
        const origin=[151+a*co-h*sn,red.hip[1]+a*sn+h*co];
        const rest=[origin[0]+red.hands[i][0]*co-red.hands[i][1]*sn,origin[1]+red.hands[i][0]*sn+red.hands[i][1]*co];
        const end=mix(rest,palm,u);
        red.hw[i]=end;
        hold.push([end,u,d]);
      }
      mate.tilt+=.28*laugh-.14*bounce;
      mate.ht+=.18*laugh-.19*bounce;
      mate.hip[1]+=13*bounce;
      mate.hw=[mix([314,1125],[392,1080+15*bounce],laugh),null];
      mate.hands[1]=ARM([39+48*laugh+17*bounce,20]);
      if(laugh)mate.face=laugh16(mate.c,laugh,bounce);
    }
    if(t>=155.06&&show<.69)bucket16(grip,show,glint);

    for(const P of [cap,mate,red]){
      man(P,1,P===mate?1287:1300,LT);
      if(P!==cap)seatedLegs14(P.hip[0],up[P===red?0:1],P.hip[1]);
      else seatedLegs14(x,1,hip,d=>{
        const stride=d===1?ph(150.24,150.98):ph(150.89,151.64);
        const back=d<0?ph(153.95,154.56):ph(154.53,155.13);
        return [55*(stride-step)-94*(back-turn),-19*Math.sin(PI*stride)-15*Math.sin(PI*back)]
      })
    }
    function palm([X,Y],k,a){
      if(k<.01)return;
      sv();TR(X,Y);RO(a);SC(k,k);
      const p=ell(0,0,16,11);solid(p,'#ffe0be');stk(p,INK,3.5);
      for(const v of [-3,2])stk(polyOpen([[6,v],[14,v]]),'#995e51',2);rs()
    }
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
    if(show>=.69)bucket16(grip,show,glint+Math.sin(PI*time(157,157.65)));
    palm(grip,ph(155.47,155.76)*(1-time(155.52,155.68)),-.1);
    // Grip the lower band with both hands.
    for(const [end,u,d] of hold){
      if(!u)continue;
      const cup=time(155.68,156.16);
      sv();TR(...end);SC(-d*u,u);RO(-.35*(1-cup));
      const hand=new Path2D();hand.moveTo(-10,6);
      hand.quadraticCurveTo(-19,-1,-12,-15);
      hand.quadraticCurveTo(-8,-22,-5,-15);
      hand.lineTo(-5,-7);hand.quadraticCurveTo(1,-6,12,-9);
      hand.bezierCurveTo(24,-11,23,3,13,7);
      hand.quadraticCurveTo(1,12,-10,6);hand.closePath();
      solid(hand,'#ffe0be');stk(hand,INK,3.3);
      for(const y of [-3,2])stk(polyOpen([[7,y],[17,y-2]]),'#aa6950',1.6);
      rs()
    }
  }
}

