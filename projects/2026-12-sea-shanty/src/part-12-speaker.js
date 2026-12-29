// PART 12 | 110–120 s | A synapse speaks
function part12(s,next){
  const ph=(a,z)=>io(P0(s,a,z)),pop=P0(s,112,113.52);
  const cam=next?.cam??KF(s,[[110,[245,1030,1.15]],[111.86,[294,1090,1.83]],
    [112.68,[365,1000,1.25]],[113.6,[347,1090,1.18]],[115.65,[350,1080,1.2]],
    [116.65,[565,1175,2.16]],[117.94,[610,1190,2.75]],[120,[615,1177,4.1]]]);
  const shake=ph(110.24,111.9)*(1-ph(112,112.28))*Math.sin(s*28);
  cam[0]+=shake*9;
  part11(s,{cam,wheel:next?.wheel,farReefs:next?.farReefs,crew:next?.crew,pose:next?.pose,hideGull:s>=117.85,kick:1-ph(114.9,115.55),prop:.32*ph(114,114.85),
    // Keep Part 11's contact points. Only the heads and bracing arm rise.
    react(P,i){
      const follow=ph(112,113.52),lift=ph(114+i*.37,114.8+i*.37);
      P.ht=[-.12,.19,.12][i]*Math.sin(PI*pop)+[.22,-.25,-.32][i]*follow;
      if(i===0)P.head=[43*lift,6*lift];
      if(i===2){
        const brace=ph(114,114.85);
        P.hands[1]=ARM([118-45*brace,8+75*brace]);
        P.hands[0]=ARM([-118+97*brace,8+6*brace]);
      }
      if(s>114.4+i*.35)P.face=i===1?'shock':'smile';
    },speaker:()=>{
    const r=ph(110.25,111.69),boxUp=ph(116.05,116.63),step=ph(116.81,117.38);
    const top=1287;
    const x=lerp(301,610,io(pop))-43*ph(115.88,116.35)*(1-step);
    const y=lerp(1138-43*r,top-32,pop)-256*4*pop*(1-pop)-48*step-74*Math.sin(PI*step);
    if(s<112.45)halo(301,1138,210*(1-ph(112,112.45)),'78,228,255',.72);
    if(boxUp){
      sv();TR(612,top);SC(boxUp,boxUp);
      box(-46,-44,92,44,'#ad6339',3);box(-50,-48,100,10,'#f2bd70',3);
      for(const d of [-1,1])solid(ell(36*d,-21,3,3),DK);
      b.font=FD(23);b.fillStyle='#fff0bf';b.textAlign='center';b.fillText('SOAP',0,-13);rs()}
    if(s>112&&s<112.55)splash(301,1110,P0(s,112,112.55));
    if(next)next.perform();else if(r)speaker12(x,y,r,s,ph,s<120?null:{
      jaw:cl((Number(voice13[Math.round((s-120)*15)])-1)/5),
      hand:d=>d===1?[47,-27]:[-40,14-34*ph(120,120.6)]});
    // The gull cranes its neck into the close-up.
    if(s>=117.85&&!next?.hideBird){
      sv();TR(lerp(715,720,ph(118.45,119.6)),1213-13*ph(118.45,119.6)+4*Math.sin(6*s));RO(-.23);
      const lean=ph(117.85,119.6);
      box(-15,0,32,38+40*lean,'#faf5dd',13);
      solid(ell(24,40+28*lean,38,28),'#fff9ea');stk(ell(24,40+28*lean,38,28),INK,4);
      solid(ell(0,0,33,33),'#fff9ea');stk(ell(0,0,33,33),INK,4);
      solid(poly([[-28,-5],[-74,4],[-28,10]]),'#ed9e3c');
      solid(ell(-13,-9,6,8),INK);solid(ell(-15,-11,2,2),'white');rs()}
    next?.after();
  }});
  if(!next&&s>119.19)vision13(s);
}
function speaker12(x,y,r,s,ph,song){
  const cough=Math.sin(PI*P0(s,114.53,114.91))+.8*Math.sin(PI*P0(s,115,115.33));
  const point=ph(117.46,117.98),land=Math.sin(PI*P0(s,113.52,113.82));
  const squash=.21*land+.14*cough-.08*point;
  const hop=Math.sin(PI*ph(116.81,117.38));
  const rise=ph(112,112.35)-ph(113.19,113.52);
  const kick=rise*Math.sin(12*s)+hop;
  sv();TR(x,y-18*r);SC(r,r);
  halo(0,0,109,'105,245,255',.64);
  blueSynapse({point,squash,blink:cough>.52||s>118.35&&s<118.5,
    face:song?'talk':cough>.2||s<113.52?'shock':point?'neutral':'smile',
    jaw:song?.jaw||0,
    hands:[song?song.hand(-1):[-43+16*cough,19-8*cough],[44,18-43*point]],
    feet:[[-14-9*kick,49-10*Math.abs(kick)],[14-7*kick,49-5*Math.abs(kick)]]});
  rs()
}
