// PART 17 | 160–170 s | The hands were heard
function part17(s){
  const ph=(a,z)=>io(P0(s,a,z)),pulse=(a,z)=>Math.sin(PI*ph(a,z));
  const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
  const cam=KF(s,[[160,[300,917,.855]],[160.87,[217,1121,1.48]],
    [161.68,[247,1218,1.39]],[162.58,[293,1091,1.63]],[163.77,[245,1134,1.46]],
    [164.32,[89,1032,1.35]],[165.18,[-98,933,2.43]],[166.49,[-96,927,2.66]],
    [167.32,[-28,963,2.07]],[168.34,[138,1033,1.35]],[169,[163,1024,1.39]],[170,[283,991,.94]]]);
  const beats=[160.23,161.58,162.73,163.88,165.03,166.18,168.79];
  const together=ph(161.21,162.03),pause=ph(166.98,167.45)-ph(168.54,168.91);
  const blush=ph(164.18,165.16),scratch=ph(164.69,165.36)-ph(166.12,166.81);
  const thumbs=ph(166.64,167.38)-ph(168.87,169.57);
  let dip=0,toss=0,load=0,sweep=0,drained=0,flash=0;
  for(const a of beats){
    dip+=ph(a,a+.38)-ph(a+.46,a+.78);
    toss+=ph(a+.49,a+.8)-ph(a+.86,a+1.13);
    load+=ph(a+.32,a+.49)-ph(a+.71,a+.84);
    sweep+=ph(a-.17,a+.27)-ph(a+.42,a+.85);
    drained+=ph(a+.69,a+1.05);
    flash+=pulse(a+.55,a+1.1)
  }
  const level=ph(160.04,160.65)*Math.max(0,1-drained/7);
  part12(s,{cam,crew,perform(){},after(){
    guides16(s,ph);
    for(const a of beats)pour17(s-a-.7);
  }});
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
    const red=actor('red_cap_sailor',151,1151+107*dip-7*toss+7*grin);
    red.head=[15,0];red.tilt=.003+.12*dip+.16*toss-.14*grin;
    red.ht=-.06+.17*dip-.19*toss-.07*grin;red.els=[1,-1];
    const center=[156+13*dip+41*toss,1078+119*dip+17*toss+9*grin];
    const angle=.98*dip+1.31*toss;
    const at=(x,y)=>[center[0]+x*Math.cos(angle)-y*Math.sin(angle),center[1]+x*Math.sin(angle)+y*Math.cos(angle)];
    red.hw=[at(-51,0),at(51,0)];
    const laugh=.5+.5*Math.sin((s-156)*12);
    const mate=actor('sailor',407,1138+13*laugh*(1-relax)+34*sweep*together+9*grin);
    mate.tilt=lerp(.105-.14*laugh,-.13-.16*sweep+.1*pause,relax);
    mate.ht=lerp(.10-.19*laugh,.16+.09*sweep-.26*grin,relax);
    if(s<160.41||grin>.25)mate.face=laugh16(mate.c,1,laugh);
    const blade=[399-144*sweep,1265],high=[405-47*sweep,974+28*sweep];
    const grip=t=>mix(high,blade,t);
    mate.hands[1]=ARM([39+48-17*laugh,20]);
    mate.hw=[mix([392,1080+15*laugh],grip(.42),together),mix(handAt(mate,1,1),grip(.18),together)];
    captain();draw(mate,1287,.26*sweep*together);
    if(together){
      sv();b.globalAlpha*=together;
      const shaft=polyOpen([high,blade]);stk(shaft,INK,15);stk(shaft,'#dd9955',9);
      const [x,y]=blade;box(x-56,y-8,112,27,INK,6);box(x-53,y-5,106,14,'#74d3c2',4);
      mate.hw.forEach(p=>palm(p));rs()
    }
    draw(red,1300,.72*dip);
    sv();TR(...center);RO(angle);bucket16([0,-103],1,0);
    if(load>.01)solid(ell(0,-48,49*load,8),'#7ceaff');rs();
    red.hw.forEach((p,i)=>palm(p,angle+(i?PI:0)));
    if(level>.001){
      const wave=Array.from({length:73},(_,i)=>{
        const x=12+9*i;
        return [x,1287-level*(82+6*Math.sin(i*.58+s*8)+24*sweep*together*Math.exp(-(((x-blade[0]+36)/51)**2)))]
      });
      sv();b.globalAlpha*=Math.min(1,level*8);
      solid(poly([...wave,[660,1297],[12,1297]]),'#329ed3b0');
      stk(polyOpen(wave),'#b4f8ff',5);
      for(let i=0;i<11;i++){
        const x=35+54*i+12*Math.sin(s*4+i);
        stk(polyOpen([[x,1288-level*(17+i%3*13)],[x+26,1288-level*(20+i%3*13)]]),'#ddffffaa',3)
      }
      rs()
    }
    if(flash)halo(236,1255,150,'50,218,255',.68*flash)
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

function shy17(c,blush,down,approval){
  const key=c+'_34_shy17',canvas=IM[key]??(IM[key]=document.createElement('canvas'));
  if(!BOX[key]){canvas.width=560;canvas.height=480;BOX[key]=[310,347,140,120]}
  const q=canvas.getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,140,120);
  q.translate(82,47+5*down);q.lineCap='round';q.lineWidth=4;q.strokeStyle=INK;
  function curve(x,y,a,h,X,Y){q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(a,h,X,Y);q.stroke()}
  function oval(x,y,w,h,color){q.fillStyle=color;q.beginPath();q.ellipse(x,y,w,h,0,0,2*PI);q.fill()}
  for(const d of [-1,1]){
    const x=23*d;
    if(blush)oval(x*1.27,15,15*blush,8*blush,'#ef807a99');
    curve(x-10,-19-5*d*down,x,-23,x+10,-19+5*d*down);
    if(approval>.6)curve(x-9,4,x,-9,x+9,4);
    else{oval(x+5,3+5*down,6,8,INK);oval(x+3,1+5*down,2,2,'white')}
  }
  if(approval>.6){oval(0,29,15,10,INK);oval(0,33,8,4,'#e78487')}
  else curve(-14,25,0,35-5*down,14,25-6*blush)
  return 'shy17'
}

// A ribbon breaks into droplets as it clears the near rail.
function pour17(t){
  if(t<0||t>1.08)return;
  const at=u=>[245+234*u,1080-350*u+893*u*u];
  const pts=[];
  for(let i=0;i<=24;i++){
    const u=(t-i*.011)/.9;if(u>=0&&u<=.95)pts.push(at(u))
  }
  if(pts.length>1){
    stk(polyOpen(pts),'#238fcf',36);stk(polyOpen(pts),'#70ddfc',26);stk(polyOpen(pts),'#edffff',6)
  }
  for(let i=0;i<24;i++){
    const u=(t-i*.009)/.9;if(u<0||u>1)continue;
    const [x,y]=at(u),r=3+i%6;
    solid(ell(x+u*47*Math.sin(i*11),y+u*67*Math.cos(i*3),r,r*1.4),'#bbfaff')
  }
  splash(476,1587,P0(t,.79,1.08))
}
