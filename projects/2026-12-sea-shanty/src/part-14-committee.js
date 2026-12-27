// PART 14 | 130–140 s | Once more, please
function part14(s){
  const ph=(a,z)=>io(P0(s,a,z));
  const cam=KF(s,[[130,[615,1177,4.1]],[131.24,[615,1177,4.1]],
    [132.14,[531,1320,3.24]],[133.75,[531,1327,3.31]],
    [134.54,[531,1318,3.68]],[135.68,[526,1330,6.65]],
    [138.58,[261,1153,1.1]],[139.54,[301,1165,1.43]],[140,[304,1090,2.02]]]);
  // Pull back around the speaker, keeping him on screen as the crew comes into view.
  if(s>=135.68&&s<138.58){
    const u=ph(135.68,138.58);
    cam[2]=6.65*Math.pow(1.1/6.65,u);
    const travel=(1/cam[2]-1/6.65)/(1/1.1-1/6.65);
    cam[0]=526-265*travel;cam[1]=1330-177*travel;
  }
  // Syllable cues estimated from the mix. Keep the plosive and lip closures.
  const jaw=KF(s,[[135.7,0],[135.88,.42],[136.13,.27],[136.27,0],
    [136.4,.68],[136.64,.48],[136.79,.12],[136.94,.52],[137.11,0],
    [137.23,.56],[137.48,.32],[137.55,.08],[137.68,.83],[137.89,.25],
    [138.04,0],[138.19,0],[138.33,.85],[138.63,.72],[139.18,.63],
    [139.42,.34],[139.53,0]]);
  const round=ph(136.72,136.9)-ph(137.02,137.14)+ph(138.16,138.32)-ph(139.39,139.54);
  const point=1-ph(131.15,131.65);
  const embracing=s>=139.13;
  part12(s,{cam,crew:embracing?()=>embrace15(s,ph):undefined,pose:seat,perform(){
    if(!embracing)for(const x of [151,407,-67])seatedLegs14(x);
    sv();TR(610,1189);RO(.17*Math.sin(PI*ph(131.12,132.4)));
    halo(0,0,109,'105,245,255',.64);
    blueSynapse({point,look:-ph(131.2,131.65),face:s<133.6?'shock':'smile',
      hands:[[-40,lerp(-20,18,1-point)],[44,18-41*point]],squash:-.08*point});rs()
  },after(){
    committee14(s,ph,jaw,round);
  }});
  if(s<131.25)vision13(s,1-ph(130,130.91),1-ph(130.84,131.25));

  // The crew sat down during the vision. Match the deck and stay seated throughout.
  function seat(P,i,x,y){
    const captain=i===2;
    const turn=i===1?ph(138.72,139.12):ph(138.21,139.06);
    const dest=[151,407,-67][i],floor=dest>=195?1287:1300;
    const hip=floor-3;
    const pivot=captain?P.hip[1]:P.hip[1]-(i?191:93);
    // The plank starts at x=195, thirteen units above the deck.
    solid(ell(dest,floor,83,6),'#40223488');
    // Fold the knees upward even when a foot rests on the higher plank.
    P.noL0=P.noL1=true;
    TR(dest-x,hip-pivot);
    P.v='34';P.fl=0;P.head=[0,0];
    P.tilt=captain?.08:i?.09-.15*turn:.05+.023*turn;
    P.ht=captain?.09:i?.19-.26*turn:.15-.20*turn;
    P.face=captain?'mad':listeningFace14(P.c,i,turn);
    if(i===0&&s>=138){
      const shake=sob15(s,ph);
      P.face=emotion15(P.c,i,s);
      P.tilt+=.023*shake;P.ht+=.044*shake;P.head=[0,5*shake];
      P.els=[-1,1]
    }
    if(i===1&&s>=139.1)P.face=emotion15(P.c,i,s);
    for(let j=0;j<2;j++){
      const d=j?1:-1;
      P.hands[j]=ARM([d*26,20])
    }
    return 0
  }
}
// Local face layers keep the prebuilt heads, hats and articulated bodies.
function listeningFace14(c,i,u){
  const step=Math.round(u*5),face='listen14_'+step,key=c+'_34_'+face;
  if(!IM[key]){
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=288;
    const q=canvas.getContext('2d');q.scale(4,4);
    const v=step/5,look=i?1-2*v:1;
    q.translate(64+look*12,26+(1-v)*5);q.lineWidth=4;q.strokeStyle=q.fillStyle=INK;q.lineCap='round';
    for(const d of [-1,1]){
      const x=d*23;
      q.beginPath();q.ellipse(x+look*6,0,5,8,0,0,7);q.fill();
      q.beginPath();q.moveTo(x-9,-14-d*5*v);q.lineTo(x+8,-14-d*5*v-3);q.stroke()
    }
    q.beginPath();q.moveTo(-12,22);q.quadraticCurveTo(1,24+3*v,11,22-4*v);q.stroke();
    IM[key]=canvas;BOX[key]=[316,368+(i?0:8),128,72]
  }
  return face
}
function committee14(s,ph,jaw,round,action={}){
  if(s<131.36)return;
  const rescue=ph(133.18,133.68),tug=Math.sin(PI*rescue),arrive=ph(133.82,134.48);
  const shake=(1-rescue)*Math.sin(41*s)*ph(131.36,131.75);
  const floor=1384;
  sv();TR(540,floor+2*shake);SC(1,ph(131.36,131.77));
  box(-180,-27,360,41,'#ae6d43',6);box(-175,13,350,18,'#82432e',4);
  for(const x of [-119,-14,97]){solid(ell(x,-6,35,8),'#412536');solid(ell(x,-7,27,4),'#201828')}
  for(const x of [-162,-64,48,158])solid(ell(x,-10,3,3),'#5f3934');
  rs();
  for(let j=0;j<3;j++){
    const u=ph(131.72+j*.28,132.17+j*.28);
    if(!u||action.leave===1)continue;
    const stuck=j===1?1-rescue:0,scale=.68;
    const x=[421,526,637][j]+(j===0?47:j===2?-53:0)*ph(132.67,133.16)*(1-rescue);
    const y=floor-44+71*(1-u)+25*stuck-66*tug*(j===1?1:.18)-20*Math.sin(PI*u);
    const reach=ph(132.68,133.13)*(1-rescue);
    const scratch=ph(134.34,134.68)-ph(134.91,135.4);
    const ask=j===1?ph(135.15,135.65):0;
    const hands=[[-43,18],[43,18]];
    if(j===0)hands[1]=[43+reach,18-3*reach];
    if(j===2)hands[0]=[-43-reach,18-3*reach];
    if(j===1)for(const d of [-1,1])hands[d>0?1:0]=[d*43,18-38*stuck];
    if(j===1){
      hands[1][1]-=34*scratch+14*ask;
      hands[0]=[-43,18-29*ask-10*jaw];
    }
    sv();for(const q of ALL){q.beginPath();q.rect(300,1090,480,floor-1095);q.clip()}
    TR(x,y);SC(scale*(1-(action.leave||0)),scale*(1-(action.leave||0)));RO(j===1?shake*.14-.13*ask-.08*jaw:(1-j)*(.24*reach-.37*tug));
    blueSynapse({id:'committee'+j,jaw:j===1?jaw:0,round,face:stuck>.1||j===1&&scratch?'panic':ask&&s<139.53?'talk':'smile',look:j===2?-1:1-2*ask,hands,squash:.045*jaw*(j===1)});
    if(arrive&&j===0){
      sv();TR(-29,35);SC(arrive*.76,arrive*.76);RO(-.15);
      box(-37,-27,74,55,'#355670',4);box(-31,-25,64,48,'#fff0bc',3);
      for(const y of [-13,-3,7])stk(polyOpen([[-22,y],[22,y]]),'#826d55',2);rs()}
    if(j===1&&arrive){
      sv();TR(43,hands[1][1]);SC(arrive,arrive);RO(.43+(action.note||0)*(.88+.22*Math.sin(s*38))+scratch*(-.24+.13*Math.sin(33*s)));
      SC(1,1-.46*(action.note||0));box(-8,-112,16,140,'#ffbd3c',3);box(-9,-121,18,20,'#e98980',3);
      solid(poly([[-8,28],[8,28],[0,52]]),'#ffe5a7');solid(poly([[-3,44],[3,44],[0,53]]),INK);
      if(scratch>.2){box(-14,33,28,20,'#5b888b',3);for(let a=0;a<4;a++){
        const v=fr(s*3+a*.25);solid(ell(14+v*27,41-28*v+50*v*v,5*(1-v),3),'#ffd069')}}
      rs()}
    rs()
  }
}
// Seated knees are in front of the coat. The plank is 13 units above deck.
// Both knees fold to screen right. The feet tuck under the hips as the crew rises.
function seatedLegs14(x,rise=0,y=x>=195?1284:1297,step=null){
  // Draw the distant right leg first. Ease out the depth offset as feet plant.
  const seated=1-rise;
  for(const d of [1,-1]){
    const far=d===1?seated:0,scale=1-.075*far;
    const [dx,dy]=step?step(d):[0,0];
    const fx=x+lerp(d===1?119:89,d*41,rise)+dx;
    const fy=1294-13*io(P0(fx,190,200))+dy-10*far;
    const hip=[x+d*(22-6*seated),y-8-8*far];
    sv();b.shadowColor='#ffe2ac';b.shadowBlur=3;
    const foot=limb(b,hip,[fx,fy],82.6*scale,{s:-1},12*scale,9*scale);
    rs();solid(ell(foot[0]+7*scale,foot[1],15*scale,6*scale),INK)
  }
}
