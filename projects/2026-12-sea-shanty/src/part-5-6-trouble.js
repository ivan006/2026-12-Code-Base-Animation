// ===== PART 5 | 40-50s | Passing days, complaint and leaky bucket =====
function passingDays(t,night){
  b.save();b.globalAlpha=night;
  for(let j=0;j<65;j++){
    b.fillStyle='#fff4db';b.fill(ell(1080*hash(j+55),60+850*hash(j+160),2+j%3,2+j%3));
  }
  b.restore();
  for(const [a,z,moon] of [[32.32,33.37,false],[33.29,34.23,true],[34.15,35.37,false]]){
    const u=P0(t,a,z);if(u<=0||u>=1)continue;
    const x=lerp(-92,1172,u),y=392-299*Math.sin(PI*u);
    halo(x,y,235,moon?'151,215,255':'255,195,72',.85);
    b.fillStyle=moon?'#f1faff':'#fff0ac';b.fill(ell(x,y,62,62));
    if(moon){b.fillStyle='#b7d2ed';for(const [i,j,r] of [[-24,-16,13],[18,19,17],[-28,25,7]])b.fill(ell(x+i,y+j,r,r))}
  }
}



// Time in seconds on the original song. Anchors estimated from the vocal attacks
// and the held vowel in the mixed recording, quantized by the 15 fps draw clock.
function complaintFace(c,time){
  const keys=[[46.61,0],[46.76,.44],[46.94,.82],[47.28,.59],[47.46,0],
    [47.83,0],[48.01,.58],[48.26,.94],[48.41,.45],[48.55,0],
    [48.63,.41],[48.78,0],[48.94,0],[49.08,1],[49.28,.83],[49.72,.97],
    [50.08,.76],[50.26,0]];
  const step=Math.round(KF(time,keys)*5);
  if(!step)return 'mad';
  // Preserve the painted eyes and brow. Only the jaw opening changes.
  const suffix='complaint'+step,base=c+'_side_',name=base+suffix;
  if(!IM[name]){
    const src=IM[base+'mad'],box=BOX[base+'mad'];
    const canvas=document.createElement('canvas');canvas.width=416;canvas.height=252;
    const ctx=canvas.getContext('2d');ctx.scale(4,4);
    ctx.save();ctx.beginPath();ctx.rect(0,0,104,28);ctx.clip();
    ctx.drawImage(src,0,0,104,50);ctx.restore();
    const a=step/5;
    ctx.translate(46,39+5*a);ctx.rotate(-.15);
    ctx.fillStyle='#38202a';ctx.beginPath();ctx.ellipse(0,0,19-6*a,3+12*a,0,0,Math.PI*2);
    ctx.fill();ctx.clip();
    ctx.fillStyle='#bc6960';ctx.beginPath();ctx.ellipse(0,5+11*a,11,3+4*a,0,0,Math.PI*2);ctx.fill();
    IM[name]=canvas;BOX[name]=[box[0],box[1],box[2],box[3]*1.26];
  }
  return suffix;
}


// One copper-banded pail for both sides of the hatch. Origin is the lip.
function pail(x,y,k,crack,open,water){
  sv();TR(x,y);SC(k);
  const handle=new Path2D();handle.moveTo(-76,12);handle.quadraticCurveTo(0,-167,76,12);
  stk(handle,INK,13);stk(handle,'#ecc17e',6);
  const shell=poly([[-84,0],[84,0],[65,130],[-65,130]]);
  solid(shell,LG(b,-82,0,82,0,[[0,'#89472f'],[.35,'#d9984e'],[1,'#773426']]));stk(shell,INK,7);
  for(let i=-2;i<=2;i++)stk(polyOpen([[30*i,0],[24*i,126]]),'#773921',4);
  for(const a of [18,104])box(-81+a*.12,a,162-a*.24,14,'#e6ac61',4);
  solid(ell(0,0,85,17),'#492f2a');stk(ell(0,0,85,17),'#f5c880',6);
  if(water>0)solid(ell(0,3,72*water,10*water),'#72d7e8');
  if(crack>0){const p=polyOpen([[66,32],[48,47],[63,57],[43,73],[55,85],[47,107]]);
    b.save();b.setLineDash([Math.max(.1,125*crack),300]);stk(p,INK,7);b.restore()}
  sv();TR(-65,128);RO(1.85*open);box(-5,0,137,15,'#ab6234',6);rs();rs();
}
function cable(points){const p=polyOpen(points);stk(p,INK,14);stk(p,'#f1c079',7)}
function drip(x,y,r){
  const p=new Path2D();p.moveTo(x,y-r*1.85);p.bezierCurveTo(x-r*2,y+r*1.7,x+r*2,y+r*1.7,x,y-r*1.85);
  solid(p,'#81e3f2');stk(p,'#245474',2);solid(ell(x-r*.2,y-r*.18,r*.2,r*.32),'#fff');
}
function cascade(x,y,h,w,t){
  if(h<1||w<1)return;
  const pts=[];
  for(const side of [-1,1])for(let i=0;i<=16;i++){
    const u=side<0?i/16:1-i/16;
    pts.push([x+side*w*(.72+.52*u+.09*Math.sin(i*2-t*26)),y+h*u])
  }
  solid(poly(pts),LG(b,x-w,0,x+w,0,[[0,'#98f6ff'],[.5,'#369bc8'],[1,'#a3f5f5']]));
  for(let j=0;j<18;j++){
    const u=fr(t*2+hash(j)),X=x+(hash(80+j)-.5)*w*1.45;
    stk(polyOpen([[X,y+h*u],[X+2,y+h*Math.min(1,u+.12)]]),'#eaffff',4)
  }
}
// ===== PART 5 | Deck hoist, also visible in Part 6 =====
function hoist(t,phase){
  const lift=phase(32.5,32.97)*207+phase(33.34,33.81)*155+phase(34.16,34.72)*121;
  const x=1288+10*Math.sin(6*t),y=1344-lift,open=phase(35,35.23);
  box(1185,493,171,24,'#934529',6);
  cable([[1308,518],[1308,550],[x,y-76]]);
  solid(ell(1290,548,33,33),'#995b36');stk(ell(1290,548,33,33),INK,6);
  solid(ell(1290,548,14,14),'#ebba68');
  box(1180,1360,239,49,'#633528',8);box(1194,1365,211,28,'#211e31',6);
  const spill=phase(35.04,35.41);
  cascade(x,y+118,Math.max(0,1380-y-118)*spill,51*spill*(1-phase(35.6,35.87)),t);
  if(t<35.9)splash(x,1370,P0(t,35.24,35.75));
  sv();for(const q of ALL){q.beginPath();q.rect(1050,476,600,905);q.clip()}
  pail(x,y,1,phase(33.34,34.84),open,1-open);
  if(t>34.08&&t<35.17){
    const a=phase(34.08,34.6)*(1-phase(35,35.17));
    for(let i=0;i<10;i++){const u=fr(i/10+t*2.2);drip(x+52+106*a*u,y+72-56*u+200*u*u,6*a)}
  }
  rs()
}
function shadeCaptain(hand){
  const x=hand[0],y=hand[1],top=646;
  cable([[x,y],[x,top-25]]);
  for(let i=0;i<6;i++){
    const a=i/6,z=(i+1)/6,X=u=>x-278+418*u;
    const p=new Path2D();p.moveTo(x,top);p.quadraticCurveTo(X(a),top+14,X(a),top+145);
    p.quadraticCurveTo(X((a+z)/2),top+182,X(z),top+145);p.quadraticCurveTo(X(z),top+14,x,top);
    solid(p,i%2?'#fce6ac':'#bb4141');stk(p,INK,5)
  }
  solid(ell(x,top-4,12,13),'#e7a946');
}
function castaway(x,y,t,dir){
  sv();TR(x,y);SC(1.38*dir,1.38);RO(.07*Math.sin(t*7));
  const tail=new Path2D();tail.moveTo(-26,-31);tail.bezierCurveTo(-119,-86,-94,11,-144,-25);stk(tail,'#f49e98',6);
  solid(ell(-9,-36,44,31),'#827786');stk(ell(-9,-36,44,31),INK,5);
  const head=poly([[5,-27],[10,-80],[69,-46],[55,-31]]);solid(head,'#a59aa4');stk(head,INK,4);
  for(const [X,Y,R,c] of [[9,-70,17,'#ae8792'],[10,-70,10,'#f5afb0'],[39,-54,7,INK],[68,-45,6,INK]]){
    solid(ell(X,Y,R,R),c);stk(ell(X,Y,R,R),INK,2)
  }
  for(const a of [-1,1])stk(polyOpen([[54,-40],[82,-40+a*8]]),INK,2);
  stk(polyOpen([[-65,-4],[-198,-90]]),INK,19);stk(polyOpen([[-65,-4],[-198,-90]]),'#da9653',10);
  const scoop=new Path2D();scoop.moveTo(-84,-16);scoop.quadraticCurveTo(0,78,84,-16);scoop.closePath();
  solid(scoop,'#cb8040');stk(scoop,INK,6);rs()
}

// ===== PART 5 | Flooded hold and rat on the ladle =====
function flooded(t,phase){
  const back=t>=35.55,rush=phase(35.55,35.93),k=1.72,g=1500;
  const lift=phase(32.02,32.55),yank=(Math.sin(2*PI*P0(t,31.4,32.04))**2)*41;
  const hook=phase(31.02,31.38),x=back?523:381;
  b.fillStyle=LG(b,0,0,0,1920,[[0,'#241932'],[.6,'#663838'],[1,'#1f2336']]);BIG(b);
  sv();TR(0,150*lift*(back?0:1));
  for(let j=0;j<18;j++){
    const y=j*103;
    box(-15,y,1110,101,j%2?'#623a3a':'#744637');
    for(let n=0;n<4;n++){const u=hash(n*70+j)*870;stk(polyOpen([[u,y+20+n*18],[u+124,y+21+n*18]]),'#492e36',4)}
  }
  for(const X of [20,860]){box(X,0,119,1560,'#402739');for(let j=0;j<8;j++)solid(ell(X+60,125+j*170,10,10),'#b98558')}
  box(-25,110,1130,123,'#322032');
  for(let j=0;j<3;j++)box(698+j*52,140,44,108,'#ad8157',5);
  const pool=poly([[475,224],[814,224],[1090,1460],[116,1460]]);b.save();b.globalAlpha=.16;solid(pool,'#ffc783');b.restore();
  sv();TR(190,205);RO(.12*Math.sin(t*5));cable([[0,0],[0,212]]);
  box(-51,198,102,126,'#ffc665');box(-62,183,124,24,'#3c2838');box(-62,317,124,24,'#3c2838');
  for(const X of [-29,29])stk(polyOpen([[X,206],[X,316]]),DK,6);
  halo(0,250,430,'255,157,39',.9);rs();
  crate(8,1420,245);barrel(927,1200,183,.4);
  const P=stand({c:'fisher',x,g,k,v:'side',t,sq:back?.38*phase(35.7,35.94):.2});
  P.face=back?(t<35.83?'shock':'panic'):'mad';
  P.ht=back?-.38*phase(36,36.45):-.23*lift;P.tilt=back?.16*rush:.15;
  P.hands=[ARM([20,16]),ARM([41,25])];
  const hand=[626,1000-66*hook+yank];
  if(!back)P.hw=[null,[lerp(hand[0],570,lift),lerp(hand[1],1020,lift)]];
  man(P,k,g,{...LT,L:[-.65,-.7],warm:'255,181,66',amb:'#482a56'});
  if(!back){
    const y=1057+yank-865*lift;
    cable([[626,0],[626,y-123-52*(1-hook)]]);
    const end=y-123-52*(1-hook);stk(ell(626,end,17,20),'#e4af65',8);
    pail(626,y,1.62,0,0,1);
    if(lift<.08)fist(hand,k)
  }else{
    const headY=775+90*rush;
    cascade(548,170,Math.min(1,.56+rush)*headY,118*(1-phase(35.96,36.21)),t);
    splash(549,headY+100,P0(t,35.69,36.25));
    for(let i=0;i<20;i++){const u=fr(hash(i)+3*t);drip(390+hash(i+92)*330,headY+u*482,9*(1-phase(36.29,36.6)))}
  }
  rs();
  for(let layer=0;layer<3;layer++){
    const base=1200+layer*135,pts=[];
    for(let X=-30;X<1140;X+=18)pts.push([X,base+27*Math.sin(.013*X+t*5+layer)-rush*100*Math.exp(-(((X-1100+1150*rush)/230)**2))]);
    const edge=polyOpen(pts);pts.push([1140,2000],[-30,2000]);solid(poly(pts),['#387382','#28596f','#173749'][layer]);stk(edge,'#8ed3cb',8);
    if(layer===1){
      const X=back?1120-1200*phase(35.62,36.65):-30+830*(t-31);
      castaway(X,1417+23*Math.sin(t*5+X*.013)-90*rush,t,back?-1:1)
    }
  }
  vg(.58,'#21132a')
}

function blinkFace(id,face){
  const src=id+'_side_'+face,suffix=face+'Blink',name=id+'_side_'+suffix;
  if(!IM[name]){
    const img=IM[src],c=document.createElement('canvas');c.width=img.width;c.height=img.height;
    const ctx=c.getContext('2d');ctx.drawImage(img,0,0);ctx.clearRect(0,0,c.width,c.height*.45);
    ctx.scale(c.width/100,c.height/50);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.lineCap='round';
    for(const x of [22,76]){ctx.beginPath();ctx.moveTo(x-10,14);ctx.quadraticCurveTo(x,22,x+10,14);ctx.stroke()}
    IM[name]=c;BOX[name]=BOX[src]
  }
  return suffix;
}



// Part 6. The captain, handle and canopy share the same moving grip.
// ===== PART 6 | 50-60s | A little breeze =====
function littleBreeze(t,phase,blend){
  const q=t-40,up=phase(45.84,47.03),drop=ei(P0(t,47.68,48.35));
  const fly=up*(1-drop),air=fly*(359+12*Math.sin(q*8));
  const land=phase(48.35,48.47)-phase(48.47,48.89);
  const gust=phase(44.26,45.1),snap=phase(45.06,45.48),fold=phase(47.54,47.91);
  const grip=phase(45.13,45.79),letGo=phase(48.62,49.02);
  const x=1600+fly*(64+36*Math.sin(5*q)),floor=1400;
  const C=stand({c:'top_hat_man',x,g:floor,k:1,v:'34',t});
  C.hip[1]+=51*land-air;
  const sy=C.hip[1]-162;
  C.face=q<1.35?'mad':q<4.85?'smile':q<5.67?'shock':q<8.44?'panic':'mad';
  const smug=phase(41.53,42.13)-phase(44.35,44.85);
  C.ht=-.14+.4*smug+.11*fly*Math.sin(6*q)-.11*land;
  C.head=[0,-9*smug-21*Math.sin(PI*P0(t,48.33,48.68))+7*land];
  C.armTop=1;
  const ear=phase(41.12,41.65)-phase(44.7,45.15);
  const wag=phase(40.07,40.25)-phase(41.02,41.22);
  C.hands[0]=ARM([-144+wag*13*Math.sin(q*14),14]);
  const shaftX=x+128-75*grip+66*letGo;
  const right=[shaftX,sy+61-103*grip+106*letGo];
  const free=blend(handAt(C,0,1),[x-88,sy-104],ear);
  const left=blend(blend(free,[x+53,sy+16],grip),[x-98,sy+128],letGo);
  C.hw=[left,right];
  if(fly>0){
    C.hang=1;
    C.feet=[-1,1].map((v,i)=>[x+v*(30+fly*39)+32*fly*Math.sin(q*8+i*2),
      floor-air-fly*(40+23*Math.sin(q*9+i*PI))]);
    C.rot=[.5*fly,-.32*fly];
  }
  const lean=gust*.22+fly*.075*Math.sin(q*5)+.32*letGo;
  const top=[right[0]+486*Math.sin(lean),right[1]-488*Math.cos(lean)];
  // The red and cream panels invert about their shared hub, then fold shut.
  sv();TR(...top);RO(lean);
  cable([[0,-25],[0,488]]);
  const radius=1-.89*fold,depth=145-303*snap+422*fold;
  const X=u=>(-278+418*u+65*snap)*radius;
  for(let i=0;i<6;i++){
    const a=i/6,z=(i+1)/6,p=new Path2D(),bend=14-41*snap+92*fold;
    p.moveTo(0,0);p.quadraticCurveTo(X(a),bend,X(a),depth);
    p.quadraticCurveTo(X((a+z)/2),depth+37-65*snap+47*fold,X(z),depth);
    p.quadraticCurveTo(X(z),bend,0,0);
    solid(p,i%2?'#fce6ac':'#bb4141');stk(p,INK,5)
  }
  solid(ell(0,-4,12,13),'#e7a946');rs();
  if(fly>0)soft(ell(x,1396,72-38*fly,10),DK,6+7*fly,.46-.2*fly);
  man(C,1,1400,fly?{...LT,sh:0}:LT);
  // The short visible handle joins both fists below the chin.
  if(grip>0){
    const h=grip*(1-letGo);
    cable([right,[shaftX,right[1]+76*h]]);
  }
  fist(right,1);
  if(grip>.97&&letGo<.03)fist(left,1);
  else{
    sv();TR(...left);RO(-.24+wag*.45*Math.sin(14*q));
    const palm=1-grip;solid(ell(0,-5*palm,11+3*palm,11+11*palm),INK);
    if(palm>0)solid(ell(-12*palm,-3,7*palm,11*palm),INK);
    if(wag>0)solid(rrect(-4,-14-36*wag,10,34*wag+6,5),INK);
    rs()
  }
  if(t>48.33){
    const u=P0(t,48.33,49.15);
    for(const side of [-1,1]){
      const height=540*Math.sin(PI*cl(u*1.5))**.7;
      if(height>1){
        const pts=[[x,1410]];
        for(let i=0;i<=22;i++){
          const f=i/22,h=height*(.52+.38*Math.sin(f*PI)+.23*hash(40+i));
          const px=x+side*(f*186+u*162),py=1410-h;
          pts.push([px,py]);solid(ell(px,py,13,16),'#dcfbff')
        }
        pts.push([x+side*245,1410]);solid(poly(pts),LG(b,0,1410-height,0,1410,[[0,'#eaffff'],[.36,'#75d3df'],[1,'#2385af']]))
      }
    }
    for(let j=0;j<3;j++)splash(x+(j-1)*99,1375,cl(u*1.4-j*.09));
    for(let i=0;i<45;i++){
      const v=cl(u*1.3-hash(i)*.28),side=i%2?1:-1;
      if(v>0&&v<1)drip(x+side*(20+v*(125+hash(i+52)*215)),1398-(330+hash(i+2)*420)*4*v*(1-v),15*(1-v)+3);
    }
    const wet=phase(48.56,48.84);
    for(let i=0;i<7;i++){
      const v=fr((t-48.56)*2.5+i*.34);
      if(wet>0)drip(x-92+hash(i+90)*29,915+v*v*420,wet*7*(1-v));
    }
  }
}
// ===== PART 6 | Wind streaks =====
function squall(t,dx,by,phase){
  const strength=phase(44,44.8)*(1-phase(48.25,49.1));
  if(strength<=0)return;
  sv();TR(dx,by);
  b.save();b.globalAlpha=.65*strength;
  for(let i=0;i<24;i++){
    const x=-160+fr(hash(i)+t*(.72+.3*hash(i+41)))*3000,y=125+hash(45+i)*1370;
    const p=new Path2D();p.moveTo(x,y);p.quadraticCurveTo(x+114,y-19,x+183+120*hash(i+5),y-12);
    stk(p,'#f5fdff',2+hash(i+31)*4);
  }
  b.restore();rs()
}
