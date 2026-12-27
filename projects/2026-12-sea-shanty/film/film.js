// Test clip: song 0:10-0:20, "There once was a ship that set to sea". Vertical 1080x1920.
const LT={L:[.7,-.55],warm:'255,214,150',amb:'#3a4a7a',am:.65,wm:.5,rim:5,sh:[-1.1,.3,.45,7],shc:'#2a1c4a'};
SCN.push({a:0,z:31,draw(t){
  const g=1400,k=1.1,by=14*Math.sin(t*2.1);
  // one camera key per row: time, x, y, zoom
  const K=[[0,540,960,1],[3.8,540,960,1.07],[4.6,860,840,1.45],[6.4,860,840,1.52],[7.3,540,960,1],[10,540,960,1.05],
    [10.9,290,840,1.45],[11.9,290,840,1.5],[12.7,860,840,1.45],[14.6,860,840,1.52],[15.5,540,960,1],[19,540,960,1.04],
    [20,540,1020,1.03],[24.5,540,1020,1.06],[25.3,540,960,1],[28,540,1000,1.02],[31,540,1020,1.06]];
  const cam={x:KF(t,K.map(r=>[r[0],r[1]])),y:KF(t,K.map(r=>[r[0],r[2]])),z:KF(t,K.map(r=>[r[0],r[3]]))};
  b.fillStyle=LG(b,0,0,0,1300,[[0,'#3f6fb0'],[.6,'#8cc4d8'],[1,'#ffd9a0']]);BIG(b);
  SET.cloud('c1','#fff6e0','#f2d4c0','#b8a0c0',1);
  sv();LYR(cam,.12);halo(880,420,520,'255,225,160',.75);b.fillStyle='#fff2c8';b.fill(ell(880,420,80,80));
  SET.cput('c1',180+14*t,330,1.1);SET.cput('c1',760+9*t,640,.7);rs();
  const wave=(y0,amp,sp,c1,c2)=>{const p=[];for(let x=-600;x<=1700;x+=40)p.push([x,y0+amp*Math.sin(x*.016+t*sp)]);
    p.push([1700,2500],[-600,2500]);solid(poly(p),LG(b,0,y0,0,y0+600,[[0,c1],[1,c2]]))};
  sv();VIEW(cam.x,cam.y,cam.z);
  wave(1210,10,1.6,'#4f9aa8','#1d4a68');
  sv();TR(0,by);
  // mast and sail
  solid(rrect(575,230,34,1180,10),'#6a4230');
  const belly=30*Math.sin(t*1.7),sail=new Path2D();sail.moveTo(340,340);sail.lineTo(860,340);
  sail.quadraticCurveTo(940+belly,560,850,780);sail.quadraticCurveTo(600,830+belly,350,780);sail.quadraticCurveTo(420+belly,560,340,340);
  solid(sail,LG(b,340,0,880,0,[[0,'#d8c8b8'],[1,'#fff4dc']]));stk(sail,INK,6);
  solid(rrect(320,325,560,26,12),'#6a4230');
  solid(poly([[609,232],[760,262+10*Math.sin(t*6)],[609,296]]),'#c0483a');
  // railing
  solid(rrect(20,1268,1040,24,10),'#7a4a32');
  for(let x=40;x<1060;x+=115)solid(rrect(x,1285,20,120,6),'#7a4a32');
  const hull=poly([[20,g],[1060,g],[1150,1345],[990,1700],[130,1700]]);
  solid(hull,LG(b,0,g,0,1700,[[0,'#a8673c'],[.12,'#8a4c30'],[1,'#4a2430']]));stk(hull,INK,7);
  for(const y of [1470,1620])line(poly([[50,y],[1085,y]]),'rgba(40,16,30,.35)',6);
  b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',560,1575);
  halo(560,1540,420,'255,230,150',.55*pul(t,7.4));
  // hands haul the rope
  const pull=Math.sin(t*PI*1.2),men=[['sailor',165],['sailor_b',365]].map(([c,x],i)=>{
    const Q=stand({c,x,g,k,v:'side',t:t+i*.4}),h=Math.sin(t*PI*1.2-i*.35);
    const p=[x+85*k-30*h*k,g-235*k+10*h];Q.hw=[[p[0]+16,p[1]-14],[p[0]-8,p[1]+4]];
    Q.tilt=-.06-.09*h;Q.face=((t>8.2&&t<10)||t>19)&&hash(Math.floor(t*6)+i)>.45?'talk':'smile';
    return {Q,p}});
  // the head studies his plans, facing away
  const C=stand({c:'top_hat_man',x:860,g,k,v:'34',t});C.face=((t>4.8&&t<6.2)||(t>12&&t<14.5)||t>19)&&hash(Math.floor(t*5))>.35?'talk':'smile';
  C.head=[0,7*pul(t,5.2)];const q=[948,g-245*k+5*Math.sin(t*2)-38*P0(t,11.9,12.4)*(1-P0(t,14.4,15))];C.hw=[null,q];
  man(C,k,g,LT);
  solid(rrect(q[0]-34,q[1]-72,104,118,8),'#f6ead0');stk(rrect(q[0]-34,q[1]-72,104,118,8),INK,5);
  for(let i=0;i<4;i++)line(poly([[q[0]-14,q[1]-44+i*22],[q[0]+48,q[1]-44+i*22]]),'#5a6a9a',4);
  fist(q,k);
  for(const m of men)man(m.Q,k,g,LT);
  const rope=new Path2D();rope.moveTo(592,620+6*pull);rope.lineTo(men[1].p[0],men[1].p[1]);rope.lineTo(men[0].p[0],men[0].p[1]);
  stk(rope,'#c9a46a',11);for(const m of men)fist(m.p,k);
  // chorus: sparks try to cross from the hands to the head, then fizzle
  for(let n=0;n<8;n++){const T=19.3+n*1.45,u=(t-T)/1.1;if(u<0||u>1.45)continue;
    const back=n%2,x0=back?800:440,x1=back?650:610,at=v=>[lerp(x0,x1,v),1010-190*Math.sin(PI*v*.75)];
    if(u<1){for(let j=4;j>=0;j--){const p=at(cl(u-j*.07));halo(p[0],p[1],150-j*22,'120,240,255',.8-j*.14)}
      const p=at(u);b.fillStyle='#eaffff';b.fill(ell(p[0],p[1],28,28));stk(ell(p[0],p[1],28,28),'#2aa8c8',5)}
    else{const e=at(1);POOF(e[0],e[1],55,t,T+1.1)}}
  rs();
  wave(1665,24,2.4,'#3f8a9c','#12314e');
  rs();
  vg(.28,'#1a1c40');
}});
