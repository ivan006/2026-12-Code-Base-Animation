// Reusable blue synapse. Draw the studio skeleton first, then its round face.
// Local coordinates are relative to the face centre. Standing soles are at y=50.
CAST.blue_synapse={'34':{w:[124,124],sh:[0,-80],chin:0}};
function blueSynapse({id='speaker',face='smile',jaw=0,round=0,look=0,blink=false,
  hands=[[-45,19],[45,19]],feet=[[-14,49],[14,49]],point=0,squash=0}={}){
  const pose={id:'blue-'+id,c:'blue_synapse',v:'34',hip:[0,17],hw:hands,feet,gy:50};
  rig(b,pose,.2);
  // The studio only collects joint measurements on its rig canvas.
  if(window.GATE){rr.save();rr.globalAlpha=0;rig(rr,pose,.2);rr.restore()}
  const dark='#193755';
  b.save();b.translate(0,31*squash);b.scale(1+squash,1-squash);
  b.shadowColor='#65e6ff';b.shadowBlur=15;
  const body=ell(0,0,32,32);solid(body,RG(b,-10,-12,0,50,[[0,'#ffffff'],[.63,'#acf8ff'],[1,'#38b8da']]));
  b.shadowBlur=0;stk(body,'#177d9b',3);
  for(const d of [-1,1]){
    const x=9*d+3*look;
    if(face==='dead'){for(const k of [-1,1])stk(polyOpen([[x-3,-3+k*4],[x+3,-3-k*4]]),dark,2)}
    else{
      solid(ell(x,-3,3.4,blink?1:5.4),dark);
      if(!blink)solid(ell(x-1,-5,1,1),'white')}
    if(face==='mad'||point)stk(polyOpen([[5*d,-12],[14*d,-16]]),dark,2.2);
    if(face==='panic')stk(polyOpen([[5*d,-17],[14*d,-13]]),dark,2.2)
  }
  const open=jaw||(face==='shock'?.64:face==='panic'?.84:0);
  if(open){
    solid(ell(0,11,face==='shock'?4:(5+4*open)*(1-.42*round),1+7*open),dark);
    if(open>.5&&face!=='shock')solid(ell(0,12+4*open,4-1.6*round,2),'#e98285')
  }else{
    const m=new Path2D();m.moveTo(-6,10);m.quadraticCurveTo(0,face==='smile'?17:face==='mad'?6:10,6,10);stk(m,dark,2.7)}
  b.restore();
  if(point){const [x,y]=hands[1];stk(polyOpen([[x,y],[x,y-10*point]]),INK,2.4)}
}