// PART 17 | 160–170 s | The hands were heard
function part17(s){
  const ph=(a,z)=>io(P0(s,a,z)),pulse=(a,z)=>Math.sin(PI*ph(a,z));
  const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
  const cam=KF(s,[[160,[300,917,.855]],[160.56,[226,1106,1.23]],
    [161.31,[248,1619,1.26]],[161.64,[249,1628,1.28]],[162.42,[241,1266,.98]],
    [163.62,[225,1323,.95]],[164.38,[144,1165,1.12]],[165.18,[-98,933,2.43]],
    [166.49,[-96,927,2.66]],[167.32,[-28,963,2.07]],[168.34,[138,1033,1.35]],
    [169,[174,1175,1.13]],[170,[270,1230,.91]]]);
  const beats=[160.56,162.64,164.39,168.27];
  const rig=ph(160.06,160.52),together=ph(160.36,161.04);
  const blush=ph(164.18,165.16),scratch=ph(164.69,165.36)-ph(166.12,166.81);
  const thumbs=ph(166.64,167.38)-ph(168.87,169.57);
  let dip=0,toss=0,load=0,drained=0,flash=0,tug=0;
  for(const a of beats){
    const slow=a===160.56?.27:0;
    dip+=ph(a,a+.50+slow)-ph(a+.68+slow,a+1.15+slow);
    toss+=ph(a+1.13+slow,a+1.36+slow)-ph(a+1.46+slow,a+1.68+slow);
    load+=ph(a+.47+slow,a+.65+slow)-ph(a+1.33+slow,a+1.5+slow);
    drained+=ph(a+.66+slow,a+1.1+slow);
    flash+=pulse(a+.74+slow,a+1.49+slow);
    tug+=pulse(a+.62+slow,a+.94+slow)+pulse(a+.94+slow,a+1.2+slow)
  }
  const level=1618+57*drained,reach=ph(160.08,160.54);
  const center=[156+102*reach+17*toss,1078+23*reach+(level-1104)*dip+12*toss];
  const angle=1.26*toss+1.35*dip;
  const at=(x,y)=>[center[0]+x*Math.cos(angle)-y*Math.sin(angle),center[1]+x*Math.sin(angle)+y*Math.cos(angle)];
  const hook=at(0,-103);
  part12(s,{cam,crew,perform(){},after(){
    guides16(s,ph);hold17(rig,()=>{
    const helper=stand({c:'fisher',v:'34',x:489,g:1880,k:1,t:s});
    helper.face=flash>.4?'talk':'smile';helper.tilt=-.09-.14*dip;
    helper.hands=[ARM([-36-38*dip,17]),ARM([31+47*flash,19])];man(helper,1,1880,LT);
    });
    if(center[1]>=1260){
      drawPail(true)
    }
    if(rig)water17(s,rig,level,dip);
    for(const a of beats)pour17(s-a-1.31-(a===160.56?.27:0));
  }});
  function drawPail(below=false){
    if(rig&&(!below||hook[1]>1290)){sv();b.globalAlpha*=rig;cable([[258,below?1290:727],hook]);rs()}
    sv();TR(...center);RO(angle);bucket16([0,-103],1,0);
    if(load>.01)solid(ell(0,-48,49*load,8),'#7ceaff');rs()
  }
  function actor(c,x,y){
    const P=stand({c,v:'34',x,g:y+149,k:1,t:s});
    P.hip=[x,y];P.noL0=P.noL1=true;P.hands=[ARM([-26,20]),ARM([26,20])];
    P.face=reconcileFace(c,c==='sailor'?1:c==='top_hat_man'?2:0,s,ph);
    return P
  }
  function palm([x,y],angle=0){
    sv();TR(x,y);RO(angle);const p=ell(0,0,15,11);solid(p,'#ffe0be');stk(p,INK,3);
    for(const v of [-3,2])stk(polyOpen([[5,v],[13,v]]),'#ad6f57',1.6);rs()
  }
  function draw(P,g,u){
    solid(ell(P.hip[0],g,83,6),'#40223488');
    man(P,1,g,LT);seatedLegs14(P.hip[0],1-u,P.hip[1])
  }
  function crew(){
    wake16(s,ph);
    sv();b.globalAlpha*=.14*(1-ph(160,160.74));plasma15(s,ph,false,151,157);rs();
    const relax=ph(160,160.42),grin=pulse(167.47,168.74);
    const red=actor('red_cap_sailor',151,1151+23*dip-7*toss+7*grin);
    red.head=[15,0];red.tilt=.003+.17*reach+.08*toss-.14*grin;
    red.ht=-.06+.23*dip-.19*toss-.07*grin;red.els=[1,-1];
    const free=ph(160.23,160.56);
    red.hw=[mix(at(-51,0),[134,1102],free),mix(at(51,0),[258,1081],free)];
    red.hw[1]=mix(red.hw[1],[hook[0]-19,hook[1]+35],toss);
    const laugh=.5+.5*Math.sin((s-156)*12);
    const mate=actor('sailor',407,1138+13*laugh*(1-relax)+38*tug+9*grin);
    mate.tilt=lerp(.105-.14*laugh,-.11+.14*tug,relax);
    mate.ht=lerp(.1-.19*laugh,.18+.14*tug-.26*grin,relax);
    if(s<160.41||grin>.25)mate.face=laugh16(mate.c,1,laugh);
    mate.hw=[mix([392,1080+15*laugh],[375,970+115*tug],together),
      mix([502,1098],[375,1083-88*tug],together)];
    mate.els=[1,-1];
    captain();
    if(rig){sv();b.globalAlpha*=rig;cable([[258,727],[375,727],[375,1240]]);rs()}
    draw(mate,1287,.26*tug);draw(red,1300,.19*dip);
    if(rig){
      sv();b.globalAlpha*=rig;
      box(197,1284,126,23,'#1c1629',5);
      box(241,694,154,18,'#875131',5);
      cable([[375,947],[375,1240]]);
      for(const x of [258,375]){
        solid(ell(x,727,24,24),INK);solid(ell(x,727,17,17),'#ffc16d');solid(ell(x,727,6,6),INK)
      }
      for(let i=0;i<12;i++)solid(ell(375,764+i*38+((1900-center[1])%38),4,6),'#9e643f');
      if(flash)halo(318,725,126,'50,218,255',.85*flash);
      rs()
    }
    if(center[1]<1260)drawPail();
    else cable([[258,727],[258,Math.min(1290,hook[1])]]);
    if(together>.1)mate.hw.forEach(h=>palm(h,1.24));
    if(free<1)palm(red.hw[0]);palm(red.hw[1],.98)
  }
  function captain(){
    const dipHead=pulse(164.46,166.93),rub=scratch*Math.sin(18*s);
    const cap=actor('top_hat_man',-106,1157);
    cap.tilt=.1-.12*scratch+.07*thumbs;
    cap.ht=-.04+.31*dipHead-.15*thumbs+.035*rub;
    cap.face=shy17(cap.c,blush,dipHead,thumbs);
    cap.hw=[mix(handAt(cap,0,1),[-176+4*rub,926+7*rub],scratch),
      mix([-15-27*scratch,1150-19*scratch],[40,971+5*Math.sin(s*6)],thumbs)];
    cap.els=[-1,1];cap.armTop=thumbs>.05;draw(cap,1300,0);
    if(scratch>.04){
      palm(cap.hw[0],-1.1);
      const [x,y]=cap.hw[0];
      for(const a of [-5,2,9])stk(polyOpen([[x+a,y-5],[x+a+5,y-16]]),'#ffd8b3',4)
    }
    if(thumbs>.03){
      sv();TR(...cap.hw[1]);SC(thumbs);RO(-.12);
      const hand=new Path2D();hand.moveTo(-15,14);hand.lineTo(-18,-7);
      hand.bezierCurveTo(-5,-19,-12,-43,-2,-45);hand.bezierCurveTo(9,-48,10,-28,7,-17);
      hand.lineTo(24,-16);hand.bezierCurveTo(36,-15,29,14,22,17);hand.closePath();
      solid(hand,'#ffddb6');stk(hand,INK,4);
      for(let y=-8;y<14;y+=8)stk(polyOpen([[16,y],[28,y]]),'#ac6647',2);
      const pop=pulse(167.2,167.8);
      if(pop)for(let i=-1;i<=1;i++){sv();RO(i*.75);stk(polyOpen([[0,-55],[0,-55-23*pop]]),'#ffe077',5);rs()}
      rs()
    }
  }
}

