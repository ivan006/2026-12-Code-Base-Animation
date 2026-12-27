// ===== PART 9 | 80–90 s | Two would-be captains =====
function part9(s){
  const ph=(a,z)=>io(P0(s,a,z));
  const camera=KF(s,[[80,[610,1050,.7]],[80.95,[350,1000,1.19]],
    [82.9,[350,1000,1.28]],[84.85,[350,953,1.48]],[86.6,[350,850,1.32]],
    [88.5,[350,740,1.12]],[89.95,[350,565,1.36]]]);
  part8(s,{camera,crew:()=>duet9(s,ph)});
  dreamFrame(s,ph(89.35,90));
}
function duet9(s,ph){
  const g=1300,drop=ph(80.35,80.88);
  // Set down the same wet mop. Let its cotton touch the deck first.
  const M=stand({c:'sailor',x:590,g,k:1,v:'side',t:s});
  const shoulder=handAt({...M,hands:[[0,0],[0,0]]},1,1);
  const grip=[shoulder[0]+28,lerp(shoulder[1]+59,g-46,drop)];
  const angle=.39-.62*drop,along=d=>[grip[0]+d*Math.cos(angle),grip[1]+d*Math.sin(angle)];
  const claim=ph(84.9,85.55)-ph(86.55,87.1);
  for(let i=0;i<2;i++){
    const t=s-i*.18,u=ph(81+i*.18,82.22+i*.18);
    const turn=2*PI*u+PI*i*ph(82.46,82.91);
    const hop=Math.sin(PI*u),beat=Math.max(0,Math.sin((t-82.75)*PI*2))**2*ph(82.8,83.3);
    const x=lerp(i?590:111,i?500:200,u),y=g-86*hop-21*beat;
    const P=stand({c:i?'sailor':'red_cap_sailor',x,g:y,k:1,v:i?'side':'34',t:s});
    const open=[[82.94,83.22],[83.31,83.63],[83.72,84.09],[84.19,84.81],[85,85.27],[85.35,85.58],[85.68,86.04],[86.15,86.53],[86.66,87.35],[87.49,88.88]].some(([a,z])=>s>=a&&s<z);
    P.face=t<80.52?(i?'mad':'shock'):open?'talk':'smile';
    P.tilt=.12*hop-.085*beat+.08*claim;
    const raise=ph(82.83,83.38),proud=ph(86.5,87.14);
    P.hands=[ARM([-8-83*hop-raise*36-proud*83,0]),ARM([9+81*hop+raise*56+proud*66,0])];
    if(claim>0){const h=handAt({...P,hands:[[0,0],[0,0]]},1,1);P.hw=[null,[h[0]+105-85*claim,h[1]+56-9*claim]]}
    if(i&&s<80.45)P.hw=[grip,along(56)];
    sv();TR(x,0);SC((Math.cos(turn)<0?-1:1)*(.68+.32*Math.abs(Math.cos(turn))),1);TR(-x,0);man(P,1,y,LT);rs();
    if(hop>.1)for(const side of [-1,1]){
      const arc=new Path2D();arc.ellipse(x,y-180,168*hop,34,0,side<0?PI:0,(side<0?PI:0)+1.32);
      stk(arc,'#fff1c6',5)}
    if(s>83&&s<85.35){
      const v=fr((s-83)*1.24+i*.5),nx=x+(i?1:-1)*(80+54*v),ny=835-220*v;
      const r=13*Math.sin(PI*v);solid(ell(nx,ny,r,r*.68),'#ffe390');
      line(poly([[nx+r,ny],[nx+r,ny-3*r],[nx+2*r,ny-2.6*r]]),'#ffe390',r*.42)}
  }
  wetMop(s,grip,angle,along,1060);
  if(s<80.45){fist(grip,1,angle);fist(along(56),1,angle)}
  // Their identical daydreams rise separately and meet on the chorus.
  for(let i=0;i<2;i++){
    const a=86.65+i*.48,u=ph(a,a+.57),x=i?557:143;
    for(let j=0;j<3;j++){
      const r=(10+6*j)*ph(a-.38+j*.12,a-.13+j*.12);
      if(r>0)solid(ell(lerp(i?500:200,x,j/2),745-59*j,r,r),'#cffaff')}
    if(!u)continue;
    sv();TR(x,419+10*Math.sin(s*3+i));SC(u,u);
    halo(0,0,260,'102,237,255',.6);
    const o=ell(0,0,183,192);solid(o,'#284565');stk(o,'#baffff',10);
    sv();for(const q of ALL){q.beginPath();q.ellipse(0,0,179,187,0,0,2*PI);q.clip()}
    const H=stand({c:i?'sailor':'red_cap_sailor',x:0,g:384,k:1,v:'34',t:s});
    H.face='smile';H.hw=[[-91,85],[91,85]];man(H,1,384,LT);
    sv();TR(0,146);RO(.27*Math.sin(s*4+i));
    for(let j=0;j<8;j++){RO(PI/4);box(-6,-139,12,139,'#b87342')}
    stk(ell(0,0,110,110),'#e2a45a',19);solid(ell(0,0,23,23),'#ffdc80');rs();
    fist([-91,85],1,0);fist([91,85],1,0);rs();rs();
  }
}