// PART 11 | 100–110 s | Back to reality
function part11(s,next){
  const ph=(a,z)=>io(P0(s,a,z)),g=1300;
  if(s<100.94){
    part10(s);
    const u=ph(100.24,100.94);
    if(u){halo(540,790,150+1300*u,'255,213,102',u);
      solid(ell(540,790,1320*u*u,1320*u*u),'#fff6cf')}
    return;
  }
  const cam=next?next.cam:KF(s,[[101,[350,958,1.43]],[102.65,[350,938,1.57]],[103.65,[510,900,.66]],[104.48,[480,584,.59]],
    [105.37,[510,1030,.72]],[106.1,[1000,1070,1.32]],[106.68,[1000,1070,1.34]],
    [107.28,[607,1060,.92]],[108.14,[358,1010,1.02]],[108.96,[245,1070,1.05]],[110,[245,1030,1.15]]]);
  // Load the stern, pop the bow, level out and rebound on impact.
  const squeeze=ph(103.12,103.77)-ph(103.77,104.05);
  const air=P0(s,103.79,105.17),arc=4*air*(1-air);
  const bounce=Math.sin(PI*P0(s,105.16,105.66));
  const pitch=KF(s,[[103.2,0],[103.78,.085],[104.06,-.33],[104.51,0],[105,.18],[105.19,-.085],[105.56,0]]);
  const lift=96*squeeze-820*arc+73*Math.sin(PI*P0(s,105.16,105.46));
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
  sea(1430,'#447f94');next?.farReefs?.();
  sv();TR(310,1400+lift);RO(pitch);SC(1+.045*squeeze,1-.11*squeeze);TR(-310,-1400);
  box(330,180,36,1130,'#6a4230');box(80,290,540,28,'#6a4230');
  const sail=new Path2D();sail.moveTo(100,310);sail.lineTo(600,310);
  sail.quadraticCurveTo(680+20*Math.sin(s*3),560,590,800);sail.lineTo(110,800);
  sail.quadraticCurveTo(190,560,100,310);solid(sail,'#f6ead4');stk(sail,INK,6);
  const sw=30*Math.sin(s*2.4)+185*(arc+.45*bounce)*Math.sin((s-104)*7);
  const bucketY=318+Math.sqrt(331**2-(80+sw)**2);
  if(s<150){cable([[600,318],[680+sw,bucketY-80]]);pail(680+sw,bucketY,.75,1,1,0)}
  box(-98,g-150,36,150,DK);sv();TR(-80,g-170);RO(Math.min(s,150)*4+(next?.wheel??0));
  for(let i=0;i<8;i++){RO(PI/4);box(-6,-125,12,125,WOOD)}
  stk(ell(0,0,94,94),WOOD,20);solid(ell(0,0,22,22),'#ffcc78');rs();
  const hull=poly([[-160,g],[760,g],[690,1650],[-80,1650]]);
  solid(hull,LG(b,0,g,0,1650,[[0,'#a8673c'],[1,'#4a2430']]));stk(hull,INK,7);
  b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',270,1500);
  const plank=poly([[end-510,g-13],[end,g+sag-13],[end,g+sag+20],[end-510,g+20]]);
  solid(plank,'#c99358');stk(plank,INK,6);
  if(next?.crew)next.crew();else{
  const grab=ph(106.65,107.1),hit=ph(108.06,108.84);
  const hands=[];
  for(let i=0;i<2;i++){
    const d=i?1:-1,a=s-i*.14,hat=io(P0(a,101.14,101.56))-io(P0(a,102.05,102.5));
    const fall=ph(108.18-i*.13,108.69-i*.1);
    const x=200+300*i-165*pull+fall*(i?110:215),y=g-100*Math.sin(PI*fall)-(135+i*38)*bounce;
    const P=stand({c:i?'sailor':'red_cap_sailor',v:'34',x,g:y,k:1,t:s,sq:.98*squeeze});
    P.face=a<101.58?'smile':a<102.14?'shock':s<103?'mad':s<105.6?'panic':s<107.95?'mad':'shock';
    P.tilt=.06*d*(1-hat)-.21*Math.sin(PI*pull);
    P.hands=[ARM([-12-153*hat-29*squeeze,12]),ARM([8+150*hat+29*squeeze,10])];
    if(hat>.01)P.hip[1]-=10*hat;
    if(grab>0&&s<108.12){
      const h=[x+95,y-240-27*Math.sin(PI*pull)];
      P.hw=[[x+18,h[1]-15],h];hands.push(...P.hw)}
    // Fold Red Cap over his knees. His mate flips onto his hat and pedals.
    const hip=P.hip[1],spin=(i?PI:-2.09)*fall;
    if(fall>0)for(let j=0;j<2;j++){
      const k=j?1:-1,kick=Math.sin((s-108.5)*10)*k*(next?.kick??1);
      P.feet[j]=[lerp(P.feet[j][0],x+(i?k*68+38*kick:-116+23*k),fall),
        lerp(y,hip+(i?119-39*kick:102+16*k),fall)]}
    next?.react(P,i);
    sv();const turn=next?.pose?.(P,i,x,y,spin)??spin;TR(x,hip+fall*(i?-191:-93));RO(turn);TR(-x,-hip);man(P,1,y,LT);rs();
    if(hat>.75)for(let j=-1;j<=1;j++)line(polyOpen([[x+j*49,y-534],[x+j*75,y-568]]),'#ffe597',7);
  }
  if(hands.length){
    const tie=[end-490+315*pull,g-11];cable([[hands[0][0]-85,hands[0][1]+18],...hands,tie]);
    for(const h of hands)fist(h,1,0);solid(ell(...tie,14,14),WOOD)}
  // The board stops at the rail. The captain keeps going.
  const x=end-132-238*hit,y=g-13+.74*sag-320*Math.sin(PI*hit)-154*hit-170*bounce;
  const C=stand({c:'top_hat_man',x,g:y,k:1,v:'side',fl:1,t:s,sq:.9*squeeze});
  C.face=s<106?'shock':s<108.5?'panic':'shock';
  C.hands=[ARM([-63-55*pull,8]),ARM([62+56*pull,8])];
  next?.react(C,2);
  sv();const angle=(next?.prop||0)+.08*Math.sin(s*10)*(1-hit)-1.52*hit-.46*Math.sin(PI*hit);const rotation=next?.pose?.(C,2,x,y,angle)??angle;TR(x,y-150);RO(rotation);
  TR(-x,150-y);man(C,1,y,LT);rs()}rs();
  if(!next?.hideGull){const fly=ph(107.28,108.64);
  sv();TR(end-25+fly*65,g+sag-59-350*Math.sin(PI*fly)-95*arc);SC(1-.38*squeeze,1);
  for(const j of [-1,1])line(polyOpen([[j*11,23],[j*11,46]]),'#ffc16b',6);
  for(const [X,Y,r,h] of [[0,0,38,28],[-30,-28,20,20]]){solid(ell(X,Y,r,h),'#fff8ec');stk(ell(X,Y,r,h),INK,4)}
  solid(poly([[-48,-32],[-78,-24],[-48,-18]]),'#e7b14a');solid(ell(-34,-33,4,4),INK);
  if(arc>0||fly>0&&fly<1)gull(0,-6,1.4,Math.sin(s*17));rs()}
  sea(1585,LG(b,0,1585,0,2060,[[0,'#347689'],[1,'#12263e']]));
  // Two stationary reefs pass under the airborne hull in the tracking shot.
  const pass=P0(s,103.59,105.33);
  if(pass>0&&pass<1)for(const d of [-1,1]){
    const rx=360+3800*(.5-pass)+d*203;
    reef(rx,1590,d<0?416:340,'#302c48','#665774');
    }
  for(const d of [-1,1])for(let j=0;j<4;j++){
    sv();TR(300+d*(318+j*53),1560);SC(1.2+j*.3,2.4+j*.58);
    splash(0,0,P0(s,105.09+j*.045,105.8+j*.04));rs()}
  if(s>108.25)splash(266,1215,P0(s,108.25,108.81));
  const spark=ph(109.1,109.94);
  if(spark&&s<112){halo(301,1138,146*spark,'83,244,255',.9);solid(ell(301,1138,14*spark,14*spark),'#cbffff')}
  if(next)next.speaker();
  rs();vg(.28,'#1a1c40');
  if(s<101.25){b.save();b.globalAlpha=1-ph(100.94,101.25);b.fillStyle='#fff6cf';BIG(b);b.restore()}
}