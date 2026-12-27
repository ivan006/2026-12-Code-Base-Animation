// PART 12 | 110–120 s | A synapse speaks
function part12(s){
  const ph=(a,z)=>io(P0(s,a,z)),pop=P0(s,112,113.84);
  const cam=KF(s,[[110,[245,1030,1.15]],[111.86,[294,1090,1.83]],
    [112.66,[318,698,1.08]],[113.85,[335,830,1.19]],[115.55,[335,737,1.48]],
    [116.42,[335,625,2.26]],[117.94,[335,588,2.75]],[120,[335,558,4.1]]]);
  const shake=ph(110.24,111.9)*(1-ph(112,112.28))*Math.sin(s*28);
  cam[0]+=shake*9;
  part11(s,{cam,crew:()=>recover12(s,ph),speaker:()=>{
    const r=ph(110.25,111.69),boxUp=ph(116.05,116.63),step=ph(116.81,117.38);
    const top=668;
    const x=lerp(301,330,pop)+101*Math.sin(2*PI*pop)-44*ph(115.88,116.35)*(1-step);
    const y=lerp(1138-43*r,top-32,pop)-487*4*pop*(1-pop)-48*step-74*Math.sin(PI*step);
    if(s<112.45)halo(301,1138,210*(1-ph(112,112.45)),'78,228,255',.72);
    if(boxUp){
      sv();TR(332,top);SC(boxUp,boxUp);
      box(-46,-44,92,44,'#ad6339',3);box(-50,-48,100,10,'#f2bd70',3);
      for(const d of [-1,1])solid(ell(36*d,-21,3,3),DK);
      b.font=FD(23);b.fillStyle='#fff0bf';b.textAlign='center';b.fillText('SOAP',0,-13);rs()}
    if(s>112&&s<112.55)splash(301,1110,P0(s,112,112.55));
    if(r)speaker12(x,y,r,s,ph,s<120?null:{
      jaw:cl((Number(voice13[Math.round((s-120)*15)])-1)/5),
      hand:d=>d===1?[47,-27]:[-40,14-34*ph(120,120.6)]});
    // The gull cranes its neck into the close-up.
    if(s>118.45){
      sv();TR(lerp(640,444,ph(118.45,119.6)),665+4*Math.sin(6*s));RO(-.23);
      box(-19,0,43,350,'#faf5dd',18);
      solid(ell(0,0,33,33),'#fff9ea');stk(ell(0,0,33,33),INK,4);
      solid(poly([[-28,-5],[-74,4],[-28,10]]),'#ed9e3c');
      solid(ell(-13,-9,6,8),INK);solid(ell(-15,-11,2,2),'white');rs()}
  }});
  if(s>119.19)vision13(s);
}
function recover12(s,ph){
  const lean=ph(114.12,115.35);
  for(const i of [0,1,2]){
    const d=i===0?-1:1,u=ph(112+i*.035,112.98+i*.17),arc=Math.sin(PI*u);
    const x=lerp([250,445,335][i],[35,634,335][i],u);
    const y=1300-(i===2?154*(1-u):0)-(i===2?296:202)*arc;
    const P=stand({c:['red_cap_sailor','sailor','top_hat_man'][i],x,g:y,k:1,v:i===2?'side':'34',fl:i!==0?1:0,t:s});
    if(i===1)P.feet.reverse();
    P.face=s<113.6?'panic':s<115.2?'shock':'smile';
    P.tilt=i===2?0:.32*lean;
    P.hands=[ARM([-14-94*arc,9]),ARM([15+96*arc,9])];
    const a=[-2.09,PI,-1.52][i]*(1-u);
    sv();TR(x,y-150-[93,191,0][i]*(1-u));RO(a);TR(-x,150-y);man(P,1,y,LT);rs()
  }
}
function speaker12(x,y,r,s,ph,song){
  const cough=Math.sin(PI*P0(s,114.53,114.91))+.8*Math.sin(PI*P0(s,115,115.33));
  const point=ph(117.46,117.98),land=Math.sin(PI*P0(s,113.84,114.12));
  const squash=.21*land+.14*cough-.08*point;
  const hop=Math.sin(PI*ph(116.81,117.38));
  const rise=ph(112,112.35)-ph(113.36,113.84);
  const kick=rise*Math.sin(12*s)+hop;
  sv();TR(x,y-18*r);SC(r,r);
  halo(0,0,109,'105,245,255',.64);
  blueSynapse({point,squash,blink:cough>.52||s>118.35&&s<118.5,
    face:song?'talk':cough>.2||s<113.84?'shock':point?'neutral':'smile',
    jaw:song?.jaw||0,
    hands:[song?song.hand(-1):[-43+16*cough,19-8*cough],[44,18-43*point]],
    feet:[[-14-9*kick,49-10*Math.abs(kick)],[14-7*kick,49-5*Math.abs(kick)]]});
  rs()
}
