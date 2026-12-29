// PART 19 | 180–190 s | One for the audience
function part19(s){
  const ph=(a,z)=>io(P0(s,a,z)),pulse=(a,z)=>Math.sin(PI*ph(a,z));
  const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
  const notice=ph(180.39,181.32),reach=ph(181.32,182.1),lift=ph(182.23,183.42);
  const glance=ph(183.12,184),wind=ph(184.13,185.02),fling=ph(185.04,185.57);
  const recover=ph(185.72,187.5),splashTime=s-185.46;
  const cam=KF(s,[[180,[289,931,.86]],[181.44,[431,1041,1.71]],[182.22,[405,1104,1.85]],
    [183.14,[234,1120,1.5]],[184.01,[493,964,2.26]],[185,[500,1024,1.72]],
    [185.62,[480,1016,1.98]],[186.4,[413,1011,1.69]],[188.66,[247,990,1.18]],[190,[258,983,1.09]]]);
  const bx=374+82*lift+80*wind-68*fling,by=1135-148*lift+54*wind-139*fling+105*recover;
  const angle=-.37*wind+.36*fling+.17*recover;
  const contact=(x,y)=>[bx+x*Math.cos(angle)-y*Math.sin(angle),by+x*Math.sin(angle)+y*Math.cos(angle)];
  part12(s,{cam,crew,perform(){},after(){guides16(s,ph)}});
  if(splashTime>0)wetLens(splashTime);
  function crew(){
    wake16(s,ph);
    box(125,1284,270,23,'#1c1629',5);
    const recoil=pulse(185.25,186.38);
    for(const [i,c] of ['top_hat_man','red_cap_sailor','fisher','sailor'].entries()){
      const black=i===3,fish=i===2,d=i===3?1:-1;
      const x=[-114,42,260,507][i]-(black?36*(reach-lift):0),g=i<2?1300:1287;
      const joy=black?1-notice+ph(185.62,186.3):1-.85*ph(181.66,182.56)+.85*ph(185.25,186.12);
      const bounce=joy*(.5+.5*Math.sin(s*13+(black?4:i*2)));
      const y=g-149+(fish?10*joy*Math.sin(13*s):13*bounce)+(i===0?6:0)+(black?119*(reach-lift)+36*wind-24*fling:0);
      const P=stand({c,v:'34',x,g,k:1,t:s});P.hip=[x,y];P.noL0=P.noL1=true;
      P.tilt=fish?-.13*recoil:-d*.07+.19*d*bounce-.13*recoil;
      P.ht=fish?0:-d*.16*joy;
      P.hands=fish?[ARM([-36,17]),ARM([31,19])]:[ARM([-26-46*bounce,20]),ARM([26+43*(joy-bounce),20])];
      P.els=fish?[-1,1]:[1,1];
      P.face=joy>.47?laugh16(c,joy,fish?.5+.5*Math.sin(13*s):bounce):reconcileFace(c,i===0?2:0,s,ph);
      if(i===1)P.head=[15,0];
      if(black){
        P.tilt+=-.24*notice+.12*lift+.34*wind-.23*fling;
        P.ht+=.16*notice-.22*glance+.19*fling;
        if(s>180.73&&s<186.05)P.face=grin19(glance,pulse(184.01,184.32),wind-fling);
        const take=ph(181.72,182.32);
        if(take>0){
          P.hw=[-1,1].map((dir,k)=>{
            const [a,h]=KIT(c,'34').sh[k],co=Math.cos(P.tilt),sn=Math.sin(P.tilt);
            const shoulder=[x+a*co-h*sn,y+a*sn+h*co];
            const start=[shoulder[0]+dir*49,shoulder[1]+104];
            return mix(start,contact(dir*52,81),take)
          });
          const kit=KIT(c,'34');
          P.els=P.hw.map(([X,Y],n)=>{
            const dx=(X-x)*Math.cos(P.tilt)+(Y-y)*Math.sin(P.tilt)-kit.sh[n][0];
            return Math.tanh(dx*.12)
          });
        }
      }
      solid(ell(x,g,82,6),'#40223488');
      if(fish){
        const original=IM.fisher_34_h;IM.fisher_34_h=bare18(original);
        try{man(P,1,g,LT)}finally{IM.fisher_34_h=original}
        hat18(x-31*recoil,y-280,144,.19+.12*joy*Math.sin(13*s),0,0,1)
      }else man(P,1,g,LT);
      if(black){
        sv();TR(x,0);SC(-1,1);TR(-x,0);
        seatedLegs14(x,1-.64*(reach-lift),y);rs()
      }else seatedLegs14(x,1,y);
    }
    sv();TR(bx,by);RO(angle);bucket16([0,0],1,0);
    if(fling<1)solid(ell(0,55,52,8*(1-fling)),'#69d9f9');rs();
    if(s>181.72)for(const dir of [-1,1]){
      const [a,h]=contact(dir*52,81),u=ph(181.72,182.32);
      sv();TR(a,h);SC(u,u);const hand=ell(0,0,14,11);solid(hand,'#ffdfbd');stk(hand,INK,3);rs()
    }
    const hop=ph(182.14,182.88),run=ph(182.83,183.54);
    sv();
    if(s<182.41){b.beginPath();b.rect(-500,-500,2000,by+557);b.clip()}
    TR(374-206*hop-163*run,1205+4*Math.sin(s*10)+87*hop-177*Math.sin(PI*hop)-22*Math.abs(Math.sin(3*PI*run)));
    RO(-.13+.23*Math.sin(PI*hop));SC(.77*(1-2*ph(181.72,182.13)+2*ph(183.49,183.83)),.77);rat18(1);rs()
  }
}
function grin19(look,wink,wind){
  const key='sailor_34_prank',canvas=IM[key]??(IM[key]=document.createElement('canvas'));
  if(!BOX[key]){canvas.width=560;canvas.height=480;BOX[key]=[310,347,140,120]}
  const q=canvas.getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,140,120);
  q.translate(60+10*look,48);q.fillStyle=q.strokeStyle=INK;q.lineCap='round';q.lineWidth=4;
  for(const d of [-1,1]){
    const x=d*23;
    q.beginPath();q.ellipse(x-6*(1-look),6*(1-look),6,d>0?8:8-7*wink,0,0,2*PI);q.fill();
    q.beginPath();q.moveTo(x-11,-15-4*d);q.quadraticCurveTo(x,-18-10*look,x+11,-16+4*d);q.stroke()
  }
  q.beginPath();q.moveTo(-16,25);q.quadraticCurveTo(0,32+16*look,18,23-7*look+3*wind);q.stroke();return 'prank'
}

