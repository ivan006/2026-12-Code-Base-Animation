// PART 15 | 140–150 s | Finally, someone listens
function part15(s){
  const ph=(a,z)=>io(P0(s,a,z)),beat=(a,z)=>Math.sin(PI*ph(a,z));
  const cam=KF(s,[[140,[284,1060,1.94]],[140.49,[256,1050,1.87]],
    [141.18,[142,838,1.05]],[141.92,[145,1055,1.25]],
    [142.46,[74,1019,1.86]],[143.31,[211,1040,1.81]],[143.85,[227,1020,1.75]],
    [144.42,[312,1140,1.24]],[145.22,[136,962,1.38]],[145.96,[135,963,1.62]],
    [146.84,[134,1050,1.58]],[147.91,[136,1110,1.51]],[149.24,[136,1141,1.74]],[150,[150,1083,1.28]]]);
  const swap=ph(140.48,141.79),hush=ph(144.18,144.64)-ph(145.12,145.69);
  const hat=ph(146.24,147.16),heart=ph(146.55,147.04)-ph(147.65,148.14),join=ph(147.88,148.81);
  const talk=[ph(140.18,140.49)-ph(142.57,143.02)+beat(143.79,144.28),
    ph(142.48,143.03)-ph(143.83,144.35)];
  const pile=[137,1193],G=ph(149.13,149.98);
  const poses=[];
  part12(s,{cam,hideBird:true,crew:crew15,perform(){},after:extras15});
  function crew15(){
    for(const i of [0,1,2]){
      const cap=i===2,d=i===0?1:-1,side=i===1;
      const ear=ph(141.68+i*.16,142.18+i*.16)-ph(144.16,144.72);
      const x=lerp([151,407,-67][i],[-81,353,136][i],swap)+(cap?0:d*24*join);
      const ground=1300-13*ph(0,1)*Number(side);
      const leap=i===0?545*beat(140.48,141.79):0;
      const y=ground-3-leap-(cap?28*beat(140.66,141.75):0);
      const P=stand({c:['red_cap_sailor','sailor','top_hat_man'][i],v:'34',x,g:ground,k:1,t:s});
      P.hip=[x,y];P.noL0=P.noL1=true;P.id='hearing'+i;
      const speaking=cap?0:talk[i],flutter=Math.sin(18*s+i);
      P.tilt=cap?.08*(1-swap)+.04*Math.sin(7*s)*ear+.12*heart:
        lerp(side?-.06:.073,d*(.087*ear+.11*join+.06*speaking*flutter),ph(140,140.65));
      P.ht=cap?.09*(1-swap)+.12*ear*Math.sin(s*6)+.14*heart:
        lerp(side?-.07:-.05,d*(.12*ear+.07*speaking*flutter),ph(140,140.62));
      const blend=(i,pos,u)=>P.hands[i]=P.hands[i].map((v,k)=>lerp(v,pos[k],u));
      P.hands=[ARM([-26,20]),ARM([26,20])];
      if(!cap){
        blend(i?0:1,ARM([d*(99+25*flutter),14]),speaking);
        blend(i?1:0,ARM([-d*(61+32*flutter),10]),speaking);
        if(side)blend(0,[16,-44+6*flutter],talk[1]);
        P.armTop=1;
        P.face=s<140.23?listeningFace14(P.c,i,1):speaking>.18?(flutter>-.12?'talk':'mad'):
          s<147.6?'shock':'smile';
        const clasp=ph(i?148.32:148.04,i?148.97:148.73);
        P.hw=[null,null];
        if(clasp){const n=i?0:1,h=handAt(P,n,1);
          P.hw[n]=[lerp(h[0],pile[0]+d*7,clasp),lerp(h[1],pile[1]-i*9,clasp)]}
      }else{
        const watch=KF(s,[[140,-.2],[140.35,1],[141.2,-1],[142.56,-1],[142.83,1],[143.35,1],[143.51,-1],[143.8,1],[144.2,-1],[144.4,0]]);
        P.face=s<140.28?'mad':captainFace15(watch,hush,heart,s);
        for(const n of [0,1])blend(n,ARM([(n?1:-1)*134,5]),hush);
        blend(0,[-30,-126],ph(145.85,146.21));
        blend(0,[-38,108],hat);
        blend(1,[-64,46],heart);
        blend(1,[-65,56],join);
        P.armTop=1;
      }
      poses[i]=P;
      solid(ell(x,ground,82,5),'#40223466');
    }
    // The captain slides under Red Cap during the hop.
    for(const i of [2,0,1]){
      const P=poses[i],[x,y]=P.hip;
      for(const d of [-1,1]){
        const foot=limb(b,[x+33*d,y-8],[x+d*95,y-3-(i===0?41*beat(140.48,141.79):0)],82.6,{s:-d},11.5,8.5);
        solid(ell(foot[0],foot[1],15,6),INK)}
      if(i===2&&hat>0)bareHead15(P);
      else man(P,1,y+3,LT);
      if(i===1&&talk[1]>.4){
        const h=handAt(P,0,1);solid(ell(...h,13,18),INK);
        for(let n=0;n<3;n++)stk(polyOpen([[h[0]-9,h[1]-8+n*8],[h[0]-48,h[1]-16+n*14]]),'#fff5bc',3)}
    }
    if(hat>0){
      const P=poses[2],h=handAt(P,0,1);
      sv();TR(lerp(136,h[0]+5,hat),lerp(P.hip[1]-319,h[1]+20,hat)-92*Math.sin(PI*hat));
      RO(-1.51*hat);SC(1-.23*hat,1-.23*hat);const img=IM.top_hat_man_34_h;
      b.drawImage(img,0,0,img.width,img.height*.53,-101,-158,202,165);rs()}
    if(hush>.15)for(const i of [0,1]){
      const h=handAt(poses[2],i,1);solid(ell(...h,12,15),'#ffe1bd');stk(ell(...h,12,15),INK,3)}
    if(s>148.48)for(const i of [0,1]){const p=poses[i];fist(handAt(p,i?0:1,1),1,0)}
  }
  function extras15(){
    // The gull glides back from the rail and adds a webbed foot.
    const flight=ph(147.62,149.65),wing=Math.sin(19*s);
    sv();TR(lerp(720,226,flight),1200-333*Math.sin(PI*flight)-69*flight);
    for(const d of [-1,1]){
      const f=d<0?-71*flight:12;
      stk(polyOpen([[d*10,20],[f,53],[f-19,53]]),'#eea43e',6)}
    solid(ell(0,0,38,27),'#fff9ea');stk(ell(0,0,38,27),INK,4);
    solid(ell(-28,-26,22,22),'#fff9ea');stk(ell(-28,-26,22,22),INK,4);
    solid(poly([[-45,-31],[-70,-22],[-45,-17]]),'#ed9e3c');
    solid(ell(-34,-29,4,5),INK);
    if(flight>0&&flight<1)gull(7,-10,1.2,wing);rs();
    const note=ph(141.5,142.4)-ph(144.51,145.25);
    committee14(s,ph,0,0,{note,leave:ph(147.9,148.42)});
    // A tiny case file opens over the captain's head.
    const evidence=ph(144.25,144.94)-ph(145.82,146.2);
    if(evidence){
      const u=ph(144.25,145.03);
      sv();TR(lerp(526,137,u),lerp(1320,660,u)-155*Math.sin(PI*u));SC(evidence,evidence);
      halo(0,0,272,'99,236,255',.7);
      solid(ell(0,0,201,109),'#28405b');stk(ell(0,0,201,109),'#a1faff',7);
      for(const x of [-128,128])box(x-6,-58,12,101,WOOD);
      pail(-65,-8,.55,1,1,0);
      for(let i=0;i<2;i++){
        const y=37+24*i,p=[];
        for(let x=-164;x<=164;x+=8)p.push([x,y+6*Math.sin(s*8+x*.06)]);
        stk(polyOpen(p),'#6ddbff',10)}
      const H=stand({c:'fisher',x:63,g:47,k:.27,v:'34',t:s});H.face='panic';H.tilt=.26;rig(b,H,.27);
      rs()}
    const helper=ph(141.89,142.48),home=ph(144.58,145.23);
    if(note>.1){
      for(let n=0;n<4;n++){
        const f=fr(s*1.7+n*.25);
        stk(ell(508+12*Math.sin(6*f+n),1323-73*f,4+7*f,4+6*f),'rgba(240,248,255,'+(.65*(1-f)*note)+')',3)}
    }
    if(s<148.2){sv();TR(610-35*helper-347*home+254*ph(146.24,148.2),1189+110*helper-509*home-50*beat(144.58,145.23)+521*ph(146.24,148.2));
      SC(.99-.8*ph(147.7,148.2),.99-.8*ph(147.7,148.2));blueSynapse({id:'helper',look:-1,face:'smile'});rs()}
    if(s>148.03)for(let j=0;j<3;j++){
      const u=ph(148.13+j*.085,149.02+j*.15);
      if(!u)continue;
      sv();TR(lerp(421+j*108,80+j*57,u),lerp(1340,1161-8*(j%2),u)-120*Math.sin(PI*u));
      SC(.66,.66);blueSynapse({id:'team'+j,look:1-j,hands:[[-35,23],[35,23]]});rs()}
    if(G)for(let j=0;j<9;j++){
      const a=j*PI/8,point=r=>[137+Math.cos(a)*r,1192+Math.sin(a)*r];
      const q=point(59+G*350);
      stk(polyOpen([point(65),point(85+G*105),q]),'#ffd769',3);halo(...q,47,'255,192,53',.72);solid(ell(...q,9,9),'#ffed9e')}
  }
}
// Reuse the original painted face and draw the flattened hair underneath the brim.
function bareHead15(P){
  const key='top_hat_man_34_h',img=IM[key];
  if(!bareHead15.layer){
    const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
    const q=c.getContext('2d');q.scale(c.width/202,c.height/312);
    q.fillStyle='#fff0e3';q.strokeStyle=INK;q.lineWidth=6;
    q.beginPath();q.ellipse(100,194,93,67,0,0,7);q.fill();q.stroke();
    q.drawImage(img,0,img.height*.53,img.width,img.height*.47,0,165,202,147);
    q.fillStyle='#78533c';q.beginPath();q.moveTo(6,178);q.lineTo(3,116);q.lineTo(177,115);
    q.lineTo(196,137);q.lineTo(81,140);q.lineTo(61,171);q.closePath();q.fill();q.stroke();
    bareHead15.layer=c}
  IM[key]=bareHead15.layer;
  try{man(P,1,P.hip[1]+3,LT)}finally{IM[key]=img}
}
function captainFace15(look,hush,heart,s){
  const key='top_hat_man_34_heard';
  if(!IM[key]){const canvas=document.createElement('canvas');canvas.width=480;canvas.height=288;IM[key]=canvas;BOX[key]=[320,367,120,72]}
  const q=IM[key].getContext('2d');q.setTransform(4,0,0,4,0,0);q.clearRect(0,0,120,72);
  q.fillStyle=q.strokeStyle=INK;q.lineWidth=4;q.lineCap='round';
  for(const d of [-1,1]){
    const x=60+d*24;
    q.beginPath();q.ellipse(x+look*8,28,5,8,0,0,7);q.fill();
    q.beginPath();q.moveTo(x-10,10+d*7*(s<144.6?1:-1));q.lineTo(x+10,10-d*7*(s<144.6?1:-1));q.stroke()}
  q.beginPath();q.moveTo(45,54);q.quadraticCurveTo(60,s<146.5?42:69,75,54);q.stroke();
  return 'heard'
}