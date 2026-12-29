// PART 18 | 170–180 s | One last bucketful
function part18(s){
  const ph=(a,z)=>io(P0(s,a,z)),pulse=(a,z)=>Math.sin(PI*ph(a,z));
  const cam=KF(s,[[170,[270,1230,.91]],[170.62,[321,1440,1.19]],
    [171.8,[269,1106,1.39]],[172.6,[261,1036,1.51]],[173.72,[259,954,2.12]],
    [174.65,[259,1010,1.73]],[175.58,[273,1122,1.63]],[176.28,[271,991,1.71]],
    [177.4,[222,1026,1.14]],[178.56,[255,1002,1.54]],[180,[289,931,.86]]]);
  const clear=ph(170.03,170.65),space=ph(170.08,171.01),cut=1-ph(171.72,172.38);
  const climb=ph(170.46,172.04),reach=ph(170.06,170.6);
  const off=ph(173.64,174.42),back=ph(175.92,176.64),loose=off-back;
  const squeeze=ph(174.42,174.83)-ph(175.48,175.94);
  const twist=squeeze*Math.sin((s-174.42)*13);
  const join=ph(178.04,178.78);
  const x=489-229*reach,y=1731-593*climb+7*Math.sin(PI*6*climb)+10*join*Math.sin(13*s);
  
  const brimY=y-280+210*loose-16*(pulse(173.64,174.16)+pulse(176.13,176.68));
  const width=144-37*loose-12*squeeze;
  const tilted=.19*back+.12*join*Math.sin(13*s)+.32*twist;
  part12(s,{cam,crew,perform(){},after(){
    guides16(s,ph);hold17(cut);
    if(cut){
      sv();b.globalAlpha*=cut*reach;
      for(const X of [201,320])box(X,1300,10,580,'#9e6338',4);
      for(let i=0;i<7;i++)box(201,1320+i*80,129,9,'#d39455',4);rs()
    }
    fisher();
    if(cut)water17(s,cut,1846,0);
    pour17(s-169.58);
    if(s>174.48)deluge18(s,ph);
  }});
  function crew(){
    wake16(s,ph);
    const cast=['top_hat_man','red_cap_sailor','sailor'];
    cast.forEach((c,i)=>{
      const d=[-1,-1,1][i],start=[-106,151,407][i],travel=[-8,-109,100][i];
      const X=start+travel*space,g=i===2?1287:1300;
      const joy=ph(176.68+i*.105,177.14+i*.105),bounce=joy*(.5+.5*Math.sin(s*13+i*2));
      const P=stand({c,x:X,v:'34',g,k:1,t:s});
      P.hip=[X,g-149+13*bounce-8*Math.sin(PI*space)+(i?0:6)];
      P.noL0=P.noL1=true;
      P.tilt=[.1,.173,-.11][i]*(1-space)-d*.07*space+.19*d*bounce;
      P.ht=[-.04,-.06,.16][i]*(1-space)+.12*d*pulse(172.46,173.72)-d*.16*joy;
      if(i===1)P.head=[15,0];
      P.face=joy>.05?laugh16(c,joy,bounce):i===0?shy17(c,1-space,0,0):reconcileFace(c,i===1?0:1,s,ph);
      P.hands=[ARM([-26-46*bounce,20]),ARM([26+43*(joy-bounce),20])];
      P.els=[1,1];
      const hands=[[[-153,1120],[-15,1150]],[[134,1102],[258,1081]],[[375,970],[375,1083]]][i];
      if(space<1)P.hw=hands.map(([a,h],k)=>[lerp(a,X+(k?68:-68),space),lerp(h,P.hip[1]-24,space)]);
      solid(ell(X,g,83,6),'#40223488');man(P,1,g,LT);
      seatedLegs14(X,1,P.hip[1],side=>{
        const f=side===d?ph(170.08,170.61):ph(170.52,171.01);
        return [travel*(f-space),-19*Math.sin(PI*f)]
      })
    });
    const bx=258+116*clear,by=998+137*clear-18*Math.sin(PI*clear);
    sv();b.globalAlpha*=1-clear;
    box(241,694,154,18,'#875131',5);cable([[bx,by],[258,727],[375,727],[375,1240]]);
    for(const X of [258,375]){solid(ell(X,727,24,24),INK);solid(ell(X,727,17,17),'#ffc16d')}rs();
    bucket16([bx,by],1,0);
    box(197-72*reach,1284,126+144*reach,23,'#1c1629',5)
  }
  function fisher(){
    const P=stand({c:'fisher',v:'34',x,g:y+149,k:1,t:s});
    P.hip=[x,y];P.noL0=P.noL1=true;P.tilt=-.09*(1-reach);P.ht=0;
    P.face=join>.37?laugh16('fisher',join,.5+.5*Math.sin(13*s)):blank18(s);
    P.hands=[ARM([-36,17]),ARM([31,19])];P.els=[-1,1];
    const grip=ph(173.34,173.92)-ph(176.48,176.97);
    const ladder=reach*(1-ph(171.67,172.06));
    P.hw=[-1,1].map((d,i)=>{
      const hand=handAt(P,i,1),phase=Math.sin(6*PI*climb)*d;
      const to=[x+d*77,y-131+phase*75];
      const hold=[x+d*(width-24-22*back)*Math.cos(tilted),brimY+9+d*(width-24-22*back)*Math.sin(tilted)];
      return hand.map((v,k)=>lerp(lerp(v,to[k],ladder),hold[k],grip))
    });
    if(s<170.07)P.hw=null;
    if(P.hw)P.els=P.hw.map(([X],i)=>Math.tanh((X-x-(i?56:-57))*.12));
    // Preserve the cast body and face alignment while the removable straw hat moves independently.
    const head=IM.fisher_34_h;
    IM.fisher_34_h=bare18(head);
    try{man(P,1,y+149,LT)}finally{IM.fisher_34_h=head}
    seatedLegs14(x,1,y,d=>[0,y+149-1287-66*ladder*(.5+.5*d*Math.cos(6*PI*climb))]);
    hat18(x-25*(1-reach),brimY,width,tilted,squeeze,twist,back);
    if(grip>.02)for(const [a,h] of P.hw){
      const hand=ell(a,h,15,12);solid(hand,'#ffdfbf');stk(hand,INK,3)
    }
    for(let i=0;i<12;i++){
      const f=(s*1.64+i*.317)%1,dx=(i%2?1:-1)*(50+9*(i%6));
      if(s>174.2+i*.16)continue;
      const X=x+dx,Y=y-255+f*f*365;
      solid(ell(X,Y,4,9),'#63d7f6');solid(ell(X-1,Y-3,1.6,3),'white')
    }
  }
}
function blank18(s){
  const key='fisher_34_soaked18',canvas=IM[key]??(IM[key]=document.createElement('canvas'));
  if(!BOX[key]){canvas.width=480;canvas.height=320;BOX[key]=[320,365,120,80]}
  const q=canvas.getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,120,80);
  q.translate(62,38);q.strokeStyle=q.fillStyle=INK;q.lineCap='round';q.lineWidth=4;
  const shift=s<172.7?-4:s<173.4?5:0;
  for(const d of [-1,1]){
    const x=d*24;q.beginPath();q.moveTo(x-10,-15);q.lineTo(x+10,-15);q.stroke();
    q.beginPath();q.ellipse(x+shift,0,5,Math.abs(s-173.31)<.07?1:8,0,0,PI*2);q.fill()
  }
  q.beginPath();q.moveTo(-12,26);q.lineTo(12,26);q.stroke();return 'soaked18'
}
function deluge18(s,ph){
  const u=ph(174.49,174.83)-ph(175.64,176.18);
  if(u){
    const stream=[];
    for(let i=0;i<27;i++){
      const f=i/26;stream.push([258+11*Math.sin(27*s-8*f)+117*f*f,1106+f*478])
    }
    stk(polyOpen(stream),'#2488b8',51*u);stk(polyOpen(stream),'#71dff9',32*u);stk(polyOpen(stream),'#e6ffff',9*u);
    for(let i=0;i<24;i++){
      const f=(s*2+i*.37)%1;
      solid(ell(260+117*f*f+u*(30+i*2)*Math.sin(i*13+s*3),1103+490*f,5*u,11*u),'#b4ffff')
    }
    splash(375,1584,((s-174.49)*2)%1)
  }
  if(s<175.14)return;
  const hop=ph(175.14,175.94),land=ph(175.94,176.38),watch=ph(176.4,177.1);
  // The rat disappears below the bucket lip, then cautiously peeks out.
  sv();if(s>175.55){b.beginPath();b.rect(-500,-500,2000,1692);b.clip()}
  TR(260+114*hop,1100+151*hop-132*Math.sin(PI*hop)-27*land-19*watch+4*Math.sin(s*10)*watch);RO(2*PI*hop-.13*watch);
  SC(.77*ph(175.14,175.29));rat18(watch);rs()
}
