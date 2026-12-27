// PART 11 | 100–110 s | Back to reality
function part11(s){
  const ph=(a,z)=>io(P0(s,a,z)),g=1300;
  if(s<100.94){
    part10(s);
    const u=ph(100.24,100.94);
    if(u){halo(540,790,150+1300*u,'255,213,102',u);
      solid(ell(540,790,1320*u*u,1320*u*u),'#fff6cf')}
    return;
  }
  const cam=KF(s,[[101,[350,958,1.43]],[102.65,[350,938,1.57]],[103.65,[510,1030,.71]],
    [105.37,[510,1030,.72]],[106.1,[1000,1070,1.32]],[106.68,[1000,1070,1.34]],
    [107.28,[607,1060,.92]],[108.14,[358,1010,1.02]],[108.96,[245,1070,1.05]],[110,[245,1080,1.15]]]);
  const squeeze=ph(103.42,104.18)-ph(105.04,105.58);
  const pull=.28*ph(107.1,107.49)+.72*ph(107.59,108.12);
  const sag=(100+15*Math.sin(s*10))*(1-pull),end=1150-445*pull;
  b.fillStyle=LG(b,0,0,0,1550,[[0,'#2a3050'],[.6,'#677696'],[1,'#f0b887']]);BIG(b);
  SET.cloud('c2','#8a8aa0','#666684','#44446a',1);
  sv();SET.cput('c2',220,325,1.8);SET.cput('c2',970,570,1.4);rs();
  sv();VIEW(cam[0],cam[1]+9*Math.sin(s*2),cam[2]);
  function sea(y,c){
    const p=[];for(let x=-900;x<2200;x+=37)p.push([x,y+17*Math.sin(x*.013+s*3)]);
    solid(poly([...p,[2200,3200],[-900,3200]]),c)
  }
  sea(1430,'#447f94');
  box(330,180,36,1130,'#6a4230');box(80,290,540,28,'#6a4230');
  const sail=new Path2D();sail.moveTo(100,310);sail.lineTo(600,310);
  sail.quadraticCurveTo(680+20*Math.sin(s*3),560,590,800);sail.lineTo(110,800);
  sail.quadraticCurveTo(190,560,100,310);solid(sail,'#f6ead4');stk(sail,INK,6);
  const sw=30*Math.sin(s*2.4);cable([[600,318],[680+sw,560]]);pail(680+sw,640,.75,1,1,0);
  box(-98,g-150,36,150,DK);sv();TR(-80,g-170);RO(s*4);
  for(let i=0;i<8;i++){RO(PI/4);box(-6,-125,12,125,WOOD)}
  stk(ell(0,0,94,94),WOOD,20);solid(ell(0,0,22,22),'#ffcc78');rs();
  const hull=poly([[-160,g],[760,g],[690,1650],[-80,1650]]);
  solid(hull,LG(b,0,g,0,1650,[[0,'#a8673c'],[1,'#4a2430']]));stk(hull,INK,7);
  b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',270,1500);
  const plank=poly([[end-510,g-13],[end,g+sag-13],[end,g+sag+20],[end-510,g+20]]);
  solid(plank,'#c99358');stk(plank,INK,6);
  const grab=ph(106.65,107.1),hit=ph(108.06,108.53);
  const hands=[];
  for(let i=0;i<2;i++){
    const d=i?1:-1,a=s-i*.14,hat=io(P0(a,101.14,101.56))-io(P0(a,102.05,102.5));
    const fall=ph(108.18-i*.13,108.69-i*.1);
    const x=200+300*i-165*pull+fall*(i?38:97),y=g-42*Math.sin(PI*fall);
    const P=stand({c:i?'sailor':'red_cap_sailor',v:'34',x,g:y,k:1,t:s,sq:.36*fall});
    P.face=a<101.58?'smile':a<102.14?'shock':s<103?'mad':s<105.6?'panic':s<107.95?'mad':'shock';
    P.tilt=.06*d*(1-hat)-.21*Math.sin(PI*pull);
    P.hands=[ARM([-12-153*hat-29*squeeze,12]),ARM([8+150*hat+29*squeeze,10])];
    if(hat>.01)P.hip[1]-=10*hat;
    if(grab>0&&s<108.12){
      const h=[x+95,y-240-27*Math.sin(PI*pull)];
      P.hw=[[x+18,h[1]-15],h];hands.push(...P.hw)}
    sv();TR(x,y-150);RO(d*.58*fall);SC(1-.27*squeeze,1);TR(-x,150-y);man(P,1,y,LT);rs();
    if(hat>.75)for(let j=-1;j<=1;j++)line(polyOpen([[x+j*49,y-534],[x+j*75,y-568]]),'#ffe597',7);
  }
  if(hands.length){
    const tie=[end-490+315*pull,g-11];cable([[hands[0][0]-85,hands[0][1]+18],...hands,tie]);
    for(const h of hands)fist(h,1,0);solid(ell(...tie,14,14),WOOD)}
  // The board stops at the rail. The captain keeps going.
  const x=end-132-298*hit,y=g-13+.74*sag-179*Math.sin(PI*hit)-18*hit;
  const C=stand({c:'top_hat_man',x,g:y,k:1,v:'side',fl:1,t:s,sq:.65*hit});
  C.face=s<106?'shock':s<108.5?'panic':'shock';
  C.hands=[ARM([-63-55*pull,8]),ARM([62+56*pull,8])];
  sv();TR(x,y-150);RO(.08*Math.sin(s*10)*(1-hit)-.16*hit-.57*Math.sin(PI*hit));
  SC(1-.24*squeeze,1);TR(-x,150-y);man(C,1,y,LT);rs();
  const fly=ph(107.28,108.64);
  sv();TR(end-25+fly*65,g+sag-59-350*Math.sin(PI*fly));SC(1-.38*squeeze,1);
  for(const j of [-1,1])line(polyOpen([[j*11,23],[j*11,46]]),'#ffc16b',6);
  for(const [X,Y,r,h] of [[0,0,38,28],[-30,-28,20,20]]){solid(ell(X,Y,r,h),'#fff8ec');stk(ell(X,Y,r,h),INK,4)}
  solid(poly([[-48,-32],[-78,-24],[-48,-18]]),'#e7b14a');solid(ell(-34,-33,4,4),INK);
  if(fly>0&&fly<1)gull(0,-6,1.4,Math.sin(s*17));rs();
  sea(1585,LG(b,0,1585,0,2060,[[0,'#347689'],[1,'#12263e']]));
  // Near faces of the channel slide past on either side.
  const pass=ph(102.9,104.39)-ph(104.79,106);
  if(pass>0)for(const d of [-1,1]){
    const rx=510+d*(2080-795*pass);
    reef(rx,2000,1170,'#302c48','#665774');
    splash(rx-d*820,1590,P0(s,104.16,104.88))}
  if(s>108.25)splash(266,1215,P0(s,108.25,108.81));
  const spark=ph(109.1,109.94);
  if(spark){halo(260,1125,146*spark,'83,244,255',.9);solid(ell(260,1125,14*spark,14*spark),'#cbffff')}
  rs();vg(.28,'#1a1c40');
  if(s<101.25){b.save();b.globalAlpha=1-ph(100.94,101.25);b.fillStyle='#fff6cf';BIG(b);b.restore()}
}