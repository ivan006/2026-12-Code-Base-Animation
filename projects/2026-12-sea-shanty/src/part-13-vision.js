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
function vision13(s,closing,glow){
  const ph=(a,z)=>io(P0(s,a,z)),open=closing??ph(120.24,121.7),seed=glow??ph(119.19,120.12);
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
  const run=ph(120.65,122.16),stop=ph(121.92,122.32),wait=ph(127.62,128.68);
  const view=KF(s,[[121.57,[540,1030,.62]],[122.18,[679,946,3.04]],
    [123.32,[676,946,3.18]],[123.62,[401,974,3.02]],[124.85,[401,976,3.19]],
    [125.1,[422,878,2.12]],[125.63,[404,890,2.35]],[125.89,[665,871,2.2]],
    [126.45,[676,883,2.43]],[126.85,[540,966,1.86]],[127.84,[540,971,1.9]],
    [128.55,[540,1180,.69]],[130,[540,1196,.734]]]);
  const zoom=lerp(.19,view[2],open);
  b.translate(cx,cy);b.scale(zoom,zoom);b.translate(-view[0],-view[1]);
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
  // Use the cast heads and animate the expressions in their local coordinates.
  function expression(P,k,d,royal,shout,gasp,think){
    const neck=CAST[P.c].side.chin-12,shift=royal?-250:-277;
    at(...P.hip,k,()=>at(0,neck,1,()=>at(0,shift-neck,1,()=>{
      const jaw=shout*(.68+.32*Math.sin(21*s));
      for(const f of [-1,1]){
        const x=21*f;
        oval(x,-6,6+gasp*3,8+gasp*8,ink,0);
        oval(x+2,-9,2,3,'white',0);
        const y=-23-13*gasp-7*think*f;
        line([[x-12,y+f*11*shout],[x+12,y-f*11*shout]],ink,6)}
      if(jaw+gasp>.03){
        oval(5,24,10+15*jaw,4+17*jaw+12*gasp,'#542036',3);
        if(jaw>.45)oval(6,24+11*jaw,12*jaw,4,'#f49486',0)
      }else line([[-10,25],[4,23],[17,24-4*think]],ink,4)
    }),P.ht),P.tilt*d,d)
  }
  function dust(x,y,j,d){
    const fade=(1-ph(128.1,129.93))*ph(120.6,121.25);
    if(!fade)return;
    for(let n=0;n<8;n++){
      const v=fr(n*.125+j*.21+(Math.min(s,122.45)-120)*.81);
      const drift=ph(122,129);
      b.save();b.globalAlpha=fade*(.66-.42*drift)*(1-v*.72);
      const r=28+v*83+drift*58;
      oval(x-d*(v*222+drift*110)+38*Math.sin(n*4+j),y-13-v*(92+drift*94),r*1.28,r*.76,n%2?'#f9dfac':'#e7ba82',0);
      b.restore()}
  }
  function actor(d,j){
    const royal=d===1,lead=j===0,k=.86;
    const t=(s-120.5)*15+j*1.9,charge=ph(120.51,121.07)*(1-stop);
    const x=540-d*([182,399,580,375,571][j]+(1-run)*202);
    const y=[1340,1190,1235,1655,1680][j];
    const sit=!royal&&j===4?ph(128.52,129.38):0;
    const shrug=royal&&j===3?Math.sin(PI*ph(128.34,130.1)):0;
    const rub=royal&&j===1?wait:0;
    const lean=!royal&&j===3?wait:0;
    const inspect=royal&&j===4?ph(128.15,129.13):0;
    oval(x,y,89,15,'#735145',0);
    const g=y-30*charge*Math.abs(Math.sin(t));
    const P=stand({c:(royal?guards:village)[j],v:shrug||rub?'34':'side',fl:!royal,x,g,k,t:s});
    P.id=(royal?'guard':'villager')+j;
    P.tilt=.19*charge+.28*lean-.14*sit;
    P.face=wait?(j%2?'shock':'smile'):charge?'mad':'shock';
    P.ht=inspect*(.22+.13*Math.sin(s*5))+.15*shrug;
    P.hip[1]+=sit*137;
    for(let i=0;i<2;i++){
      const sign=i?-1:1,step=sign*Math.sin(t)*charge;
      P.feet[i]=[x+d*k*(sign*(P.v==='34'?-30:15)+80*step+sit*126),g-k*(33*Math.abs(step)+44*Math.max(0,step))]}
    P.hands=[ARM([-17,16]),ARM([53+17*charge,12])];
    const shout=royal?ph(123.36,123.58)-ph(124.86,125.1):ph(121.83,122.1)-ph(123.32,123.61);
    const gasp=royal?ph(125.06,125.24)-ph(125.69,126.13):ph(125.76,125.95)-ph(126.39,126.7);
    const think=ph(royal?126.27:126.46,royal?126.89:127.04);
    const mix=(i,pos,u)=>P.hands[i]=P.hands[i].map((v,k)=>lerp(v,pos[k],u));
    if(lead){
      P.face='blank';
      P.ht=.085*Math.sin(17*s)*shout-.22*gasp-.16*think+.065*think*Math.sin(s*5);
      P.tilt+=shout*(.12+.04*Math.sin(s*17))-.2*gasp+.17*think;
      P.hip[1]-=shout*8*Math.abs(Math.sin(s*12));
      P.hands=[ARM([royal?-15:-32,18]),ARM([45+charge*38,12])];
      mix(1,[121+13*Math.sin(s*19),-34+36*Math.cos(s*19)],shout);
      mix(1,[110,65],gasp);
      mix(1,[-13,-36+6*Math.sin(s*14)],think);
      if(think>.1)P.armTop=1;
    }else{
      mix(1,[-74,36+21*Math.sin(s*12)],rub);mix(0,[-9,133],rub);
      if(rub)P.els=[1,-1];
      for(const sign of [-1,1])mix(sign>0?1:0,[sign*105,-65],shrug);
      mix(1,[98,22],lean);mix(0,[107,43],lean);
      mix(1,[89,-28],inspect);mix(1,[93,70],sit);
    }
    const grip=handAt(P,1,k);
    rig(b,P,k);
    if(window.GATE){rr.save();rr.globalAlpha=0;rig(rr,P,k);rr.restore()}
    if(lead){
      if(think>.1)oval(...grip,10*think,10*think,'#ffe6c7',3);
      if(shout>.01)at(...grip,shout,()=>{
        oval(0,0,17,16,'#ffe6c7',3);
        for(let z=-1;z<=1;z++)oval(z*9,-9,5,8,'#ffecd1',2)
      });
      expression(P,k,d,royal,shout,gasp,think);
      if(!royal){const h=handAt(P,0,k);at(h[0],h[1]-26,1.16,chicken,.18*Math.sin(s*9),d)}
      if(gasp>.2)for(let n=0;n<3;n++)line([[x+d*103,y-375+n*24],[x+d*(135+15*gasp),y-403+n*38]],'#fff7c3',7);
      return
    }
    const rest=wait*(royal?j!==4:j!==3);
    const px=lerp(grip[0],x-d*67,rest),py=lerp(grip[1],y-8,rest);
    at(px,py,k,()=>{
      const length=lean?268:0;
      line([[0,lerp(100,length,lean)],[0,-364]],'#4f302b',12);
      if(royal)shape([[-24,-354],[0,-438],[24,-354]],'#d4e2e7');
      else if(j===1)oval(0,-363,56,56,'#625967');
      else if(j===2)rect(-31,-422,62,175,'#ecad65');
      else for(const q of [-1,0,1])line([[0,-319],[q*36,-347],[q*36,-428]],ink,12)
    },d*lerp(.19+.1*Math.sin(j)+charge*.45-.45*stop+.23*lean,-1.56,rest)-d*.24*inspect,d);
    if(royal&&j===2)at(...handAt(P,0,k),k,()=>{oval(0,-16,64,77,'#345a91');oval(0,-16,25,30,gold)})
  }
  for(const j of [1,2,3,4,0])for(const d of [-1,1]){
    actor(d,j);
    dust(540-d*([182,399,580,375,571][j]+(1-run)*202),[1340,1190,1235,1655,1680][j],j,d)}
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
  // Each speaker sends one picture. Both clear before the quiet beat.
  // The first message goes to the king, the second to the villagers.
  for(const d of [1,-1]){
    const a=d===1?124.77:125.48;
    const u=ph(a,a+.56),show=ph(a,a+.22)-ph(a+.8,a+1.04);
    if(!show)continue;
    const x=540+d*(155-251*u),y=695-62*Math.sin(PI*u);
    at(x,y,.62*show,()=>message(d<0));
    at(x,y+116,.93*show,()=>blueSynapse({id:'courier'+d,look:-d,face:'shock'}))
  }
  for(let j=-1;j<=1;j++){
    const u=ph(126.39+j*.06,126.99+j*.06);
    if(!u)continue;
    at(540+j*(95+wait*67),717+35*j*j+12*Math.sin(s*5+j),u,()=>{
      blueSynapse({id:'mediator'+j,face:'smile',look:-j,feet:[[-18,45],[18,44]]})})}
  b.restore();dreamFrame(s,closing??ph(120.97,121.8))
}
