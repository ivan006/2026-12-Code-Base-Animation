// Vocal-band levels from the supplied mix, one row per second at 15 fps.
const voice13=['789556766544555','895444431656213','111532111233533',
 '332244332155133','420023211643332','211865554444787','746451445512211',
 '433213344321114','333333314154566','544332443337765'].join('');
// PART 13 | 120–130 s | The battle that never was
// The speaker's spark starts in Part 12. Use the same camera through the seam.
function part13(s){
  if(s<121.7)part12(s);
  else vision13(s);
}
function vision13(s){
  const ph=(a,z)=>io(P0(s,a,z)),open=ph(120.24,121.7),seed=ph(119.19,120.12);
  if(!seed)return;
  const cx=lerp(674,540,seed),cy=lerp(824,482,seed)+478*open;
  const radius=seed*144+open*1010;
  b.save();b.lineCap='round';b.lineJoin='round';
  const ink='#2b2036',gold='#ffc551',ice='#a0faff';
  function paint(p,c,w=5,r=ink){b.fillStyle=c;b.fill(p);if(w){b.strokeStyle=r;b.lineWidth=w;b.stroke(p)}}
  const oval=(x,y,w,h,c,k=5,r)=>paint(ell(x,y,w,h),c,k,r);
  const rect=(x,y,w,h,c,k=5)=>paint(rrect(x,y,w,h,Math.min(9,w/3,h/3)),c,k);
  const shape=(pts,c,k=5)=>paint(poly(pts),c,k);
  const line=(pts,c=ink,w=6)=>{b.strokeStyle=c;b.lineWidth=w;b.stroke(polyOpen(pts))};
  function at(x,y,k,draw,a=0,dir=1){b.save();b.translate(x,y);b.rotate(a);b.scale(k*dir,k);draw();b.restore()}
  if(open<1){
    for(let j=0;j<10;j++){
      const a=j*PI/5+s*1.6,r=radius+18+10*Math.sin(j+8*s);
      at(cx+r*Math.cos(a),cy+r*Math.sin(a),seed,()=>{line([[-8,0],[8,0]],'#fff9cc',5);line([[0,-13],[0,13]],ice,5)},a)}
    if(s<120.6)for(let j=0;j<3;j++){
      const v=(j+1)/4;
      oval(lerp(683,cx,v),lerp(828,cy+radius,v),seed*(6+j*5),seed*(6+j*5),'#dbffff',3,ice)}
    const rim=ell(cx,cy,radius,radius);
    b.shadowBlur=34;b.shadowColor='#54eafa';paint(rim,'#212c59',10,ice);b.shadowBlur=0;b.clip(rim)}
  const run=ph(123.44,124.94),stop=ph(124.85,125.32),peace=ph(127.54,128.44);
  const share=ph(128.22,129.04),swap=ph(126.18,127.33),talk=ph(125.58,126.04)-ph(127.76,128.23);
  const zoom=.19+.81*open+.05*ph(122.2,123.18)-.05*ph(123.4,124.3)+.12*share;
  b.translate(cx,cy);b.scale(zoom,zoom);b.translate(-540,-960);
  rect(-2400,-2400,6000,6800,LG(b,0,0,0,1500,[[0,'#353464'],[.47,'#df8881'],[.78,'#ffdc92'],[1,'#926745']]),0);
  oval(540,804,290,290,'#ffe5a1',0);
  for(let i=0;i<9;i++)oval(110+i*122,937+Math.sin(i)*93,306,174,'#947084',0);
  // Castle and thatched village on opposite ridges.
  for(let i=0;i<3;i++){
    const x=35+113*i,y=695-(i%2)*107;
    rect(x,y,91,320,'#747095');shape([[x-16,y],[x+45,y-149],[x+108,y]],'#454370');
    line([[x+45,y-151],[x+45,y-215]]);shape([[x+45,y-215],[x+116,y-189],[x+45,y-177]],'#72bdee');
    rect(x+35,y+37,18,48,ink);
    const h=757+(i%2)*67;
    rect(705+i*124,h,150,161,'#ffd091');shape([[680+i*124,h],[771+i*124,h-100],[880+i*124,h]],'#ab5045');
    rect(754+i*124,h+14,44,91,ink)}
  oval(540,1790,1560,905,'#787855',0);
  oval(540,1870,1350,850,'#b0915c',0);
  for(let j=0;j<80;j++)oval(hash(j+60)*1200,1070+hash(j+8)*870,5+j%15,4,'#926c4b',0);
  function chicken(){
    oval(0,0,42,32,'#fff4d5');oval(28,-29,25,26,'#fff4d5');
    for(let j=0;j<3;j++)oval(13+j*11,-55,7,10,'#e8443b',3);
    shape([[48,-37],[72,-27],[48,-20]],gold,3);oval(34,-30,4,5,ink,0);line([[23,-42],[39,-36]],ink,4);
    oval(-9,1,20,13,'#ffd288',3)}
  const guards=['king','knight','iron_soldier','knight','iron_soldier'];
  const village=['straw_hat_man','thin_villager','rebel_leader','servant','thin_villager'];
  function actor(d,j){
    const royal=d===1,lead=j===0,k=lead?.86:.47+j*.023;
    const t=(s-123.44)*15+j*1.9,charge=ph(123.44,123.7)*(1-stop);
    const x=540-d*((lead?285:353+j*37)-run*(lead?80:88)+stop*8-share*54);
    const y=lead?1340:1130+j*91;
    oval(x,y,103*k,15*k,'#67494b',0);
    const g=y-26*k*charge*Math.abs(Math.sin(t));
    const P=stand({c:(royal?guards:village)[j],v:'side',fl:!royal,x,g,k,t:s});
    P.id=(royal?'guard':'villager')+j;
    P.tilt=.21*charge-.12*(stop-peace);
    P.face=peace>.44?'smile':stop>.3?'shock':charge>.2?'panic':'mad';
    for(let i=0;i<2;i++){
      const sign=i?-1:1,step=sign*Math.sin(t)*charge;
      P.feet[i]=[x+d*k*(sign*15+80*step),g-k*(33*Math.abs(step)+44*Math.max(0,step))]}
    const gesture=lead?100-78*stop+49*peace:43+13*charge;
    P.hands=[ARM([lead&&!royal?-32:-12,18]),ARM([gesture,10])];
    const grip=handAt(P,1,k);
    // Draw on the clipped vision canvas, including the tiny preview on the ship.
    rig(b,P,k);
    if(window.GATE){rr.save();rr.globalAlpha=0;rig(rr,P,k);rr.restore()}
    if(!lead){
      at(...grip,k,()=>{
        at(0,0,1.5,()=>{
          line([[0,85],[0,-370]],'#4f302b',13);
          if(royal)shape([[-25,-358],[0,-441],[25,-358]],'#d4e2e7');
          else if(j===1)oval(0,-373,61,61,'#625967');
          else if(j===2)rect(-31,-433,62,175,'#ecad65');
          else for(const q of [-1,0,1])line([[0,-325],[q*39,-352],[q*39,-434]],ink,13)
        },-.28+.12*Math.sin(j*4)+charge*.23-peace*1.21);
        oval(0,0,12,12,ink,0)
      },0,d);
      if(royal)at(...handAt(P,0,k),k,()=>{oval(0,-16,64,77,'#345a91');oval(0,-16,25,30,gold)})
    }else if(!royal){
      const h=handAt(P,0,k);at(h[0],h[1]-26,1.07,chicken,charge*Math.sin(t)*.34,d)}
  }

  for(let j=4;j>=0;j--)for(const d of [-1,1])actor(d,j);
  // Both messages retain their original colours throughout the exchange.
  function message(royal){
    const edge=royal?'#58bdf4':'#ff8059';
    oval(0,0,197,151,'#fff3d3',13,edge);
    if(royal){
      rect(-106,-35,137,114,'#bc7745');shape([[-125,-34],[-38,-104],[48,-34]],'#6983a8');
      rect(-83,-15,92,92,ink);oval(-39,58,29,18,gold);
      for(let j=0;j<6;j++)at(97,-24,1,()=>line([[0,0],[0,-57],[-12,-43],[0,-57],[12,-43]],'#429ac9',7),j*PI/3)
    }else{
      rect(-113,-98,127,178,'#9b563a');rect(-95,-79,92,137,'#4d2d31');line([[-95,-16],[-3,-16]],'#da9a5b',10);
      oval(76,45,68,30,'#faf8ea');oval(76,45,44,15,'#cfc3b3',3);line([[62,-65],[62,2]],ink,7);oval(62,-66,13,22,'#92869a')}
  }
  if(talk>0)for(const d of [-1,1]){
    const x=540-d*253*(1-2*swap),y=616+d*198*Math.sin(PI*swap);
    at(x,y,talk,()=>message(d===1))}
  if(share){
    at(540,1265,share,()=>{
      rect(-221,-95,442,190,'#ffe5ac');for(const d of [-1,1])rect(d*215-15,-110,30,220,'#d8a35f');
      for(const x of [-134,134]){oval(x,14,51,49,'#c58a42');line([[x-23,-39],[x+23,-39]],ink,9);
        for(let j=-1;j<=1;j++)oval(x+14*j,10,6,13,gold,0)}
      for(const y of [-14,14])line([[-42,y],[42,y]],ink,10)})}
  for(let j=-1;j<=1;j++){
    const u=ph(124.21+.07*j,124.92+.07*j);if(!u)continue;
    const x=540+j*lerp(156,106,u)+j*talk*(147-506*swap)+j*share*126;
    const y=lerp(90,947+53*j*j-74*(1-stop),u)-talk*(j?236+j*198*Math.sin(PI*swap):99-207*Math.sin(PI*swap))-share*252+13*Math.sin(s*8+j);
    at(x,y,u,()=>{
      if(!j&&share){line([[38,24],[38,-151]],ink,7);shape([[38,-149],[140,-140+11*Math.sin(s*9)],[122,-70],[38,-79]],'#fffef3',4)}
      const flag=!j&&share>0;
      const kick=Math.sin(s*9+j*2);
      blueSynapse({id:'messenger'+j,face:peace?'smile':'shock',look:-j,
        hands:[[-45,-14+8*Math.sin(s*13+j)],flag?[38,2]:[45,-14+8*Math.cos(s*13+j)]],
        feet:[[-17-7*kick,43+5*kick],[17-7*kick,43-5*kick]]});
    })}
  b.restore();dreamFrame(s,ph(120.97,121.8))
}