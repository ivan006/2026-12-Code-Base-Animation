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
    [154.92,[145,980,1.37]],[155.74,[201,1099,1.19]],[157.13,[278,896,.91]],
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
    cap.els=[-1,1];cap.hands[1]=ARM([9,20]);
    const [sx,sy]=KIT(red.c,red.v).sh[0];
    const shoulder=[151+sx*Math.cos(red.tilt)-sy*Math.sin(red.tilt),1297+sx*Math.sin(red.tilt)+sy*Math.cos(red.tilt)];
    const touch=ph(151.92,152.87)-ph(153.8,154.38);
    // Set the whole palm down from above, with only a small lift between pats.
    const target=mix(handAt(cap,1,1),[shoulder[0]-39-16*(1-tap),shoulder[1]+63-23*(1-tap)],touch);
    const grip=[-82+111*show,1133-61*show-47*up[0]-14*beat(155.3,156.04)];
    cap.hw=[null,mix(target,grip,ph(154.48,155.08))];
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
    sv();b.globalAlpha*=u;b.font=FD(96);b.textAlign='center';
    b.shadowColor='#47eaff';b.shadowBlur=24;b.fillStyle='#bcffff';
    b.fillText('DIPLOMACY',270,1500);b.shadowBlur=9;b.fillStyle='#fffadd';b.fillText('DIPLOMACY',270,1500);rs()
  }
  rs()
}

function guides16(s,ph){
  const paths=[
    [[155,[-95,627]],[155.86,[-156,1190]],[157,[-88,1333]],[157.65,[99,825]],[158.5,[55,298]],[159.94,[110,245]]],
    [[155,[200,748]],[155.94,[276,1100]],[156.86,[349,755]],[158.48,[348,143]],[159.94,[348,128]]],
    [[155,[403,683]],[156.16,[731,1205]],[157.43,[663,817]],[158.53,[662,281]],[159.94,[593,245]]]
  ];
  paths.forEach((path,i)=>{
    const [x,y]=KF(s,path),u=ph(155,155.36),dance=Math.sin(s*8+i*2);
    sv();TR(x+u*17*dance,y+u*13*Math.cos(s*7+i));RO(.22*u*dance);SC(.94);
    halo(0,0,100,'99,233,255',.78);
    blueSynapse({id:'observer'+i,look:i===2?-1:1,face:'smile',hands:[[-37,24-u*(41+11*dance)],[37,24-u*(41-11*dance)]],feet:[[-14,43+6*dance],[14,43-6*dance]]});
    rs()
  })
}
