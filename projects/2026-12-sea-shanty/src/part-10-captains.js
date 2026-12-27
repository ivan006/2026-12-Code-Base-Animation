// PART 10 | 90–100 seconds | Too many captains
function part10(s){
  if(s<90.78){part9(s);return}
  const ph=(a,z)=>io(P0(s,a,z)),settle=ph(96,97.35),wide=ph(97.35,98.85);
  const fight=ph(91.75,92.3)*(1-settle),pulse=Math.sin((s-92)*4.5);
  const roll=.18*fight*pulse+.016*Math.sin(s*3);
  const g=1380,wy=1090,turn=fight*1.1*pulse+2*PI*ph(94.96,95.98)+.12*Math.sin(s*3)*(1-fight);
  b.fillStyle=LG(b,0,0,0,1800,[[0,'#20234a'],[.48,'#8079ad'],[.7,'#ffcb94'],[1,'#205078']]);BIG(b);
  for(let j=0;j<42;j++)solid(ell(1080*hash(j+21),850*hash(j+91),3,3),'#ffe9ba');
  halo(540,870,490,'255,209,125',.6);
  solid(ell(540,870,162,162),'#ffe1a1');
  const water=(y,c)=>{const pts=[];for(let x=-40;x<1160;x+=20)pts.push([x,y+9*Math.sin(.018*x+s*3)]);solid(poly([...pts,[1180,2100],[-50,2100]]),c)};
  water(978,'#377590');
  for(let j=0;j<26;j++){const x=hash(67+j)*1080,y=990+fr(j*.149+s*.23)*910;
    line(poly([[x,y],[x+40+j*2,y]]),'#87c5ce',4)}
  const pass=ph(98.18,99.58);
  for(const d of [-1,1])reef(540+d*(313+455*pass),1070+690*pass,146+360*pass,'#393452','#896580');
  const close=ph(98.84,99.6),zoom=1.38-.2*ph(91.5,92.4)+.26*ph(94,95)-.88*wide+1.42*close,cy=1010+27*Math.sin(s*2)+178*close; sv();VIEW(540+175*close,cy,zoom);
  TR(540,1280);RO(roll);TR(-540,-1280);
  // Bow, rigging and a sail that fills when the line goes taut.
  box(518,50,44,1320,WOOD);box(48,175,984,32,WOOD);
  for(const x of [80,1000])cable([[540,55],[x,190],[x,1370]]);
  const sail=new Path2D();sail.moveTo(80,210);sail.lineTo(1000,210);
  sail.quadraticCurveTo(850+230*settle,410,975,625);
  sail.quadraticCurveTo(540,460+210*settle,105,625);sail.quadraticCurveTo(245-230*settle,410,80,210);
  solid(sail,'#ffedcc');stk(sail,DK,8);
  stk(ell(540,390,90,90),'#ca7647',8);
  for(let i=0;i<8;i++){sv();TR(540,390);RO(i*PI/4);solid(poly([[-15,-17],[0,i%2?-55:-112],[15,-17]]),i%2?'#ce8049':'#344360');rs()}
  const hull=poly([[-38,g],[1118,g],[947,1600],[540,1780],[133,1600]]);
  solid(hull,LG(b,0,g,0,1770,[[0,'#ba7342'],[1,'#462138']]));stk(hull,INK,10);
  box(-46,g-12,1172,38,'#f0b75f');
  b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',540,1530);
  box(510,wy,60,290,DK);
  for(let i=0;i<2;i++){
    const d=i?1:-1,x=540+d*(175+70*settle),P=stand({c:i?'sailor':'red_cap_sailor',x,g,k:1,v:'34',t:s,fl:i});
    if(i)P.feet.reverse();P.tilt=d*(.09+.13*pulse*fight);P.face=fight>.35?(i?'panic':'mad'):'smile';
    const h=turn*.36*(1-ph(94.7,95)),a=d*h;
    const rim=[540+d*132*Math.cos(a),wy+132*Math.sin(a)];
    const rope=[x+97,1010+80*Math.sin(s*5)*settle];
    const hand=i?[lerp(rim[0],rope[0],settle),lerp(rim[1],rope[1],settle)]:rim;
    if(i)cable([[975,622],[953,825],[lerp(969,hand[0],settle),hand[1]],[956,g]]);
    P.hw=i?[hand,null]:[null,hand];man(P,1,g,LT);
    const [hx,hy]=headAt(P,1);
    sv();TR(hx,hy-48);RO(P.tilt*(i?-1:1));
    const k=ph(90.8+i*.13,91.25+i*.13);SC(k,k);
    const hat=poly([[-144,-83],[-71,-66],[0,-137],[71,-66],[144,-83],[96,0],[-96,0]]);
    solid(hat,'#20233e');stk(hat,INK,10);stk(hat,'#efb94c',5);
    box(-91,-24,182,26,i?'#428da3':'#b43c36');
    solid(ell(0,-65,22,22),'#ffdc75');rs();
  }
  sv();TR(540,wy);RO(turn);
  for(let j=0;j<8;j++){RO(PI/4);box(-8,-173,16,176,'#ad663c');solid(ell(0,-171,11,16),'#ffcf72')}
  stk(ell(0,0,132,132),DK,34);stk(ell(0,0,132,132),'#d9914c',21);
  solid(ell(0,0,33,33),'#ffd06c');stk(ell(0,0,33,33),DK,7);rs();
  for(let i=0;i<2;i++){
    const d=i?1:-1,a=d*turn*.36*(1-ph(94.7,95));
    if(!i||!settle)fist([540+d*132*Math.cos(a),wy+132*Math.sin(a)],1,0)}
  for(let i=0;i<2;i++){const x=lerp(-145-i*150,530+347*Math.sin((s-92)*4.5-1)-i*138,ph(92,92.6))-1170*settle;
    barrel(x,g-66,56,x/56)}
  // The gull skids beak-first to the left, then slides backwards.
  const bx=KF(s,[[92.55,1160],[93.26,298],[94.14,810],[95,1015],[97.5,1015],[99.25,760]]);
  const by=1320-45*Math.sin(PI*ph(98,99.25));
  sv();TR(bx,by);RO(-roll);
  for(const x of [-14,14])line(poly([[x,15],[x,48],[x-15,48]]),'#ea9b42',7);
  for(const [x,y,r,h] of [[0,0,52,34],[-39,-36,27,27]]){solid(ell(x,y,r,h),'#fff8eb');stk(ell(x,y,r,h),INK,5)}
  solid(poly([[-60,-40],[-98,-31],[-61,-24]]),'#ffb542');solid(ell(-45,-41,5,5),INK);
  solid(ell(12,-5,29,15),'#b2cbda');rs();
  // Two guides split up. The third rides a spoke, then arcs onto the gull.
  if(s>94){
    for(const d of [-1,1]){
      const u=ph(94,94.69),x=540+d*lerp(640,87,u)+d*315*settle,y=685+26*Math.sin(s*7+d)+390*settle;
      synapse(x,y,35,-d)}
    const a=turn-PI/2,fly=ph(96.12,99.58),catchUp=ph(94.42,95);
    const x=lerp(lerp(540,540+169*Math.cos(a),catchUp),bx,fly);
    const y=lerp(lerp(90,wy+169*Math.sin(a),catchUp),by-63,fly)-650*Math.sin(PI*fly);
    if(s>94.42)synapse(x,y,29,1);
  }
  rs();
  if(wide>.1)water(960+(1685-cy)*zoom,'#205475');
  dreamFrame(s,1);
  const flash=1-ph(90.78,91.06);if(flash){b.save();b.globalAlpha=flash;b.fillStyle='#dbffff';BIG(b);b.restore()}
}