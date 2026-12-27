// ===== PART 8 | 70-80s | Walk the plank (times are song seconds) =====
function part8(s,next){
  if(s<70.5){part7(s);const u=P0(s,70.1,70.5);
    if(u>0){for(let i=0;i<14;i++){const a=i*PI*2/14,r=200+750*u;solid(ell(540+r*Math.cos(a),960+r*1.5*Math.sin(a),50*(1-u),50*(1-u)),'#e4fbff')}
      b.save();b.globalAlpha=u*u;b.fillStyle='#f4fdff';BIG(b);b.restore()}
    return}
  const ph=(a,z)=>io(P0(s,a,z)),g=1300;
  const cx=KF(s,[[71.8,640],[75.4,1060]]);
  const K=[[70.5,[250,930,1.8]],[71.19,[250,930,1.85]],[71.2,[720,1100,1.15]],[71.9,[720,1100,1.15]],[73.4,[760,1050,1.05]],
    [74.2,[880,1230,1.15]],[75.9,[900,1230,1.2]],[76.2,[1050,940,1.9]],[77.9,[1050,940,2.05]],[78.15,[-70,1100,1.8]],[78.7,[-70,1100,1.8]],[79.3,[610,1050,.7]],[80,[610,1050,.7]]];
  const c=next?next.camera:KF(s,K),sway=8*Math.sin(s*2);
  b.fillStyle=LG(b,0,0,0,1500,[[0,'#2a3050'],[.6,'#66708c'],[1,'#f0b887']]);BIG(b);
  SET.cloud('c2','#8a8aa0','#666684','#44446a',1);
  sv();SET.cput('c2',300+20*s%200,300,1.8);SET.cput('c2',900-10*s%200,520,1.4);rs();
  sv();VIEW(c[0],c[1]+sway,c[2]);
  const sea=(y,a,c1,c2)=>{const p=[];for(let x=-900;x<=2200;x+=40)p.push([x,y+a*Math.sin(x*.016+s*2.6)]);p.push([2200,3000],[-900,3000]);solid(poly(p),LG(b,0,y,0,y+600,[[0,c1],[1,c2]]))};
  sea(1420,12,'#4f8a9c','#1d3a58');
  reef(1270+40*(80-s),1470,230*ph(77.6,79),'#43344a','#7d6a70');
  // mast, sail, broken bucket
  box(330,180,36,1130,'#6a4230');box(80,290,540,28,'#6a4230');
  const sl=new Path2D();sl.moveTo(100,310);sl.lineTo(600,310);sl.quadraticCurveTo(680+20*Math.sin(s*3),560,590,800);sl.lineTo(110,800);sl.quadraticCurveTo(190,560,100,310);solid(sl,'#f6ead4');stk(sl,INK,6);
  const sw=30*Math.sin(s*2.4);cable([[600,318],[680+sw,560]]);pail(680+sw,640,.75,1,1,0);
  // wheel, spinning with nobody on it
  const spin=s<78?.3*Math.sin(s*2):.3*Math.sin(156)+(s-78)*9;
  box(-98,g-150,36,150,DK);
  sv();TR(-80,g-170);RO(spin);stk(ell(0,0,95,95),'#a8673c',22);stk(ell(0,0,106,106),INK,5);
  for(let i=0;i<8;i++){const a=i*PI/4;line(poly([[0,0],[128*Math.cos(a),128*Math.sin(a)]]),'#8a5232',13)}solid(ell(0,0,24,24),'#e7b14a');rs();
  // plank
  const land=P0(s,71.2,71.55),bird=ph(79,79.3),sag=55*ph(73.5,75.4)+45*bird+(s>73.5?6*Math.sin(s*11):0);
  const at=x=>g+(x>740?sag*(x-740)/400:0);
  if(s>=71.2){const lift=(1-land*land)*520,pl=poly([[640,g-lift],[1150,g+sag-lift*1.5],[1150,g+34+sag-lift*1.5],[640,g+34-lift]]);solid(pl,'#c99358');stk(pl,INK,6)}
  // captain: walks out, turns, points back at the ship
  if(s>=71.2){
    const x=cx,gy=at(x),back=s>=76;
    const C=s<75.4?goer({c:'top_hat_man',x,g:gy,k:1,d:x-640,S:80,am:s>71.8?1:0}):stand({c:'top_hat_man',x,g:gy,k:1,v:'side',t:s});
    C.face=s<73.5?'mad':s<76?'panic':s<78?'mad':'shock';
    if(s>73.5&&!back){C.hands=[ARM([12+ph(73.5,73.93)*(82+13*Math.sin(s*5)),0]),ARM([-8-ph(73.5,74.08)*(77+12*Math.cos(s*5)),0])];C.armTop=1;C.tilt=.1*Math.sin(s*7)}
    if(back){const sh=handAt({...C,hands:[[0,0],[0,0]]},1,1),j=s<78?12*Math.abs(Math.sin((s-76)*7)):0;C.hw=[null,[sh[0]+135+j,sh[1]+20]]}
    sv();if(back){TR(x,0);SC(-1,1);TR(-x,0)}man(C,1,gy,LT);rs();
    for(let i=0;i<5;i++){const v=fr(s*1.3+i*.21);drip(x-40+i*20,gy-260+v*v*250,6*(1-v))}
  }
  // crew: Red Cap watches, his mate prods with the mop
  if(next)next.crew();else{  const R=stand({c:'red_cap_sailor',x:s<71.2?250:111,g,k:1,v:'34',t:s});R.face=s<71?'smile':s<78.6?'mad':'shock';
  if(s>=71.2&&s<71.7){R.hands[1]=ARM([150-110*land,15]);R.armTop=1}
  man(R,1,g,LT);
  if(s<71.2){const h=headAt(R,1),u=P0(s,70.55,70.95);if(u>0&&u<1)drip(h[0]+16,h[1]+15-305*(1-u*u),16);splash(h[0]+16,h[1],P0(s,70.95,71.2))}
  if(s>=71.2){
    // Two short pushes, then lower the wet mop as the captain steps out of reach.
    const push=ph(71.67,71.98)-ph(72.12,72.48)+ph(72.55,72.92)-ph(73.14,73.66);
    const rest=ph(73.72,75.55),px=Math.min(590,cx-316);
    const M=goer({c:'sailor',x:px,g,k:1,d:px-324,S:88,am:ph(71.8,72.28)*(1-ph(73.69,74.04))});
    M.face=s<78.6?'mad':'shock';M.tilt=.11*push;
    const shoulder=handAt({...M,hands:[[0,0],[0,0]]},1,1);
    const angle=-.17+.56*rest,cs=Math.cos(angle),sn=Math.sin(angle);
    const grip=[shoulder[0]+28+27*push,shoulder[1]+85-26*rest];
    const along=d=>[grip[0]+d*cs,grip[1]+d*sn];
    M.hw=[grip,along(56)];man(M,1,g,LT);
    wetMop(s,grip,angle,along,cx);
    fist(grip,1,angle);fist(M.hw[1],1,angle);
  }

  } // end Part 8 crew
  box(-300,g-135,950,20,'#7a4a32');
  const hull=poly([[-400,g],[760,g],[690,1650],[-300,1650]]);solid(hull,LG(b,0,g,0,1650,[[0,'#a8673c'],[.12,'#8a4c30'],[1,'#4a2430']]));stk(hull,INK,7);
  b.font=FD(96);b.textAlign='center';b.fillStyle='#ffe2a0';b.fillText('DIPLOMACY',240,1500);
  // shark fin circling under the plank
  if(s>73.6){const fx=960+210*Math.sin(s*2.2),d=Math.cos(s*2.2)>0?1:-1,fy=1530-60*ph(73.6,74.4);
    const f=poly([[fx-70*d,fy+60],[fx+15*d,fy-75],[fx+25*d,fy-15],[fx+75*d,fy+60]]);solid(f,'#5d6b7c');stk(f,INK,6)}
  sea(1580,24,'#3f7a8c','#12263e');
  // the gull lands on the end of the plank
  if(s>78.4){const u=ph(78.4,79),x=lerp(1450,1125,u),y=lerp(700,g+sag-45,u);
    solid(ell(x,y,38,28),'#f8f4ec');stk(ell(x,y,38,28),INK,4);solid(ell(x-30,y-28,20,20),'#f8f4ec');stk(ell(x-30,y-28,20,20),INK,4);
    solid(poly([[x-48,y-32],[x-78,y-24],[x-48,y-18]]),'#e7b14a');solid(ell(x-34,y-33,4,4),INK);
    if(u<1)gull(x+10,y-20,1.6,Math.sin(s*18));else{line(poly([[x-10,y+27],[x-10,y+45]]),'#e7b14a',6);line(poly([[x+12,y+27],[x+12,y+45]]),'#e7b14a',6)}}
  rs();
  vg(.35,'#1a1c40');
  if(s<70.8){b.save();b.globalAlpha=1-P0(s,70.5,70.8);b.fillStyle='#f4fdff';BIG(b);b.restore()}
}

function wetMop(s,grip,angle,along,cx){
    const push=io(P0(s,71.67,71.98))-io(P0(s,72.12,72.48))+io(P0(s,72.55,72.92))-io(P0(s,73.14,73.66));
    const [X,Y]=along(139);
    sv();TR(...grip);RO(angle);
    box(-95,-9,233,18,'#b37640',8);
    stk(polyOpen([[-86,-4],[125,-4]]),'#f1c281',3);
    box(120,-17,33,34,'#36798a',6);box(142,-21,13,42,'#80d6d3',4);rs();
    // Cotton loops hang under gravity. Keep the bundle together and still between pushes.
    const squash=cl((X+86-(cx-66))/32),lag=3*push;
    for(let j=0;j<7;j++){
      const f=j/6,dx=10+f*(60-12*squash),dy=68+24*Math.sin(PI*f)+3*Math.sin(j*7);
      const loop=new Path2D();loop.moveTo(X+10,Y-12+j*4);
      loop.bezierCurveTo(X+dx+9,Y-42+8*f,X+dx+lag,Y+dy*.58,X+dx+lag-7,Y+dy);
      loop.quadraticCurveTo(X+dx+lag-18,Y+dy+8,X+dx+lag-18,Y+dy-16);
      stk(loop,'#47394a',17);stk(loop,['#c5beb3','#fff0ce','#eee0c9'][j%3],10)
    }
    const v=fr((s-71.2)*1.62);
    if(v<.86)drip(X+35+lag,Y+91+142*v*v,8*(1-v));
}
