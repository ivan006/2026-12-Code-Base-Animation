// PART 1 | 0–10 s | Morning at the harbour
function part1(s){
  const ph=(a,z)=>io(P0(s,a,z));
  const [x,y,z]=KF(s,[[0,[-2450,1130,1.06]],[2.45,[-2060,1105,.88]],
    [4.45,[-1465,1200,1.02]],[6.13,[-655,1260,1.08]],
    [8.42,[902,967,.557]],[10,[235,1050,.8]]]);
  // Approach Part 2 with the same barrel rotation and forward velocity.
  const run=P0(s,3.2,10),travel=-1010*(1-run**3.82);
  drawEarlyVoyage(s,{cam:{x,y,z},travel,harbour,near});
  if(s<3.36)wetLens(4.54+s);

  function harbour(){
    // Beyond the quay: the tide wall, lantern tower and fish sheds.
    box(-3390,1180,2640,90,'#635059');
    for(let i=0;i<10;i++){
      const X=-3340+242*i,h=181+hash(i+12)*135,Y=1190-h;
      const wall=['#bf6150','#d49b64','#507887','#ecd4a0'][i%4];
      box(X,Y,234,h,wall);solid(poly([[X-12,Y],[X+115,Y-104],[X+248,Y]]),'#433a4d');
      box(X+178,Y-89,23,76,'#6e4c49');box(X+82,1096,68,94,'#433849');
      for(let n=0;n<3;n++){
        const a=X+26+n*68;box(a,Y+32,40,60,'#504656');
        box(a+5,Y+37,30,48,'#ffdd93');box(a+18,Y+37,4,48,'#725653');box(a+5,Y+59,30,4,'#725653')
      }
      box(X-7,Y-8,248,16,'#723e38');
      const f=14*Math.sin(3*s+i);
      for(let n=0;n<5;n++)box(X+30+n*8+f,1270+n*15,117-n*14,6,wall+'75',3)
    }
    sv();TR(-2345,1160);
    solid(poly([[-98,0],[-54,-520],[54,-520],[98,0]]),'#fff0ce');
    for(const h of [110,300]){
      const w=98-h*.084;solid(poly([[-w,-h],[w,-h],[w-8,-h-92],[8-w,-h-92]]),'#c85042')
    }
    box(-77,-542,154,30,INK);box(-50,-633,100,91,'#ffdb79');
    for(let i=-1;i<=1;i++)box(i*50-5,-633,10,91,INK);
    solid(poly([[-80,-632],[0,-709],[80,-632]]),'#932f2c');halo(0,-584,135,'255,226,125',.86);rs();
    for(let i=0;i<7;i++){
      const X=-2980+i*287+37*s;gull(X,495+76*Math.sin(i*6.8+s)+i*25,.72+.16*(i%3),Math.sin(7*s+i))
    }
    for(let i=0;i<3;i++){
      sv();TR(-2670+i*560+13*s,1470+i%2*83+11*Math.sin(3*s+i));RO(.038*Math.sin(2*s+i));
      const paint=['#cf6044','#32707c','#b44139'][i];
      box(-15,-565,16,528,'#603931');
      const sail=poly([[-29,-525],[-37,-154],[-212,-146]]);
      solid(sail,'#fff2d3');stk(sail,INK,5);
      solid(poly([[0,-535],[116,-509+10*Math.sin(s*5)],[0,-485]]),paint);
      box(20,-232,164,152,'#f9cc85');box(3,-246,200,22,INK);
      for(let a=0;a<3;a++)box(33+51*a,-210,38,56,'#345467',6);
      const hull=poly([[-262,-121],[259,-121],[195,0],[-170,0]]);
      solid(hull,paint);stk(hull,INK,7);box(-250,-105,483,15,'#ffe4b5');
      for(const X of [-127,102]){stk(ell(X,-65,35,35),INK,16);stk(ell(X,-65,35,35),'#514958',6)}
      for(let n=0;n<7;n++)box(-172+n*17+16*Math.sin(s*4+n),9+n*14,370-n*39,7,n%2?'#b3e6df9c':paint+'a0',4);
      rs()
    }
    for(let j=0;j<46;j++){
      const X=-3210+hash(j+34)*2260,Y=1300+hash(j+332)*370;
      box(X+14*Math.sin(4*s+j),Y,35+hash(j)*72,4,'#e5ffff8c',2)
    }
    for(let j=0;j<4;j++)box(-1640+137*j,1398,40,369,DK);
    box(-1680,1400,385,64,WOOD);
    const worker=stand({c:'fisher',x:-1520,g:1395,k:.72,v:'34',t:s});
    const heave=.5+.5*Math.sin(3*s);
    worker.tilt=.16*heave;worker.face='smile';
    worker.hands=[ARM([32,28]),ARM([19,32])];man(worker,.72,1395,LT);
    crate(-1444,1380-43*heave,106);
  }
  function near(){
    for(const X of [-2670,-2120,-1560,-1180]){
      const a=X-.21*(x+1600);
      box(a,1519,67,572,'#482f31',6);box(a-6,1510,80,26,'#ad6c43',8);
      for(let i=0;i<4;i++)box(a-11,1560+i*15,89,14,'#d99f64',6);
      if(X< -1180){
        const rope=new Path2D();rope.moveTo(a+38,1592);rope.quadraticCurveTo(a+265,1820,a+(X===-1560?412:586),1592);stk(rope,INK,24);stk(rope,'#d5a168',14)
      }
    }
    box(-1640,1620,565,46,WOOD);
    for(const X of [-1610,-1160])box(X,1666,44,460,DK);
    for(let i=0;i<3;i++)barrel(-1540+i*178,1528,92,0);
    const r=ph(4.44,7.98);
    if(r>0&&r<1){
      sv();TR(-1410+2000*r,1395-14*Math.abs(Math.sin(17*s)));SC(.66);RO(.1*Math.sin(15*s));rat18(0);rs()
    }
  }
}
