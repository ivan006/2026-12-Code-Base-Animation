// PART 10 | 90–100 s | The synapse relay
// The same three tracks receive the sparks in the last half-second of Part 9.
function relayPoint(i,t){
  const d=i-1;
  return [540+d*(288+78*Math.sin(2*PI*t))*(1-.28*t)+88*Math.sin(PI*2*t),1660-935*t-112*Math.abs(d)*Math.sin(PI*t)];
}
function relayWorld(s){
  const ph=(a,z)=>io(P0(s,a,z)),u=ph(89.5,89.96),lit=ph(97.76,98.68);
  b.save();b.globalAlpha=ph(89.5,89.91);
  b.fillStyle=LG(b,0,0,0,1920,[[0,'#151639'],[.55,'#233065'],[1,'#381e55']]);BIG(b);
  for(let j=0;j<94;j++){
    b.fillStyle=j%4?'#7495c3':'#fce9af';b.fill(ell(1080*hash(j+37),1920*hash(j+9),1+j%3,1+j%3))}
  b.restore();
  function wire(points,on){
    const p=polyOpen(points);b.save();b.globalAlpha=u;
    b.lineCap='round';b.lineJoin='round';b.shadowColor=on?'#ffb53c':'#4be9ff';b.shadowBlur=22;
    b.strokeStyle=on?'#ffb449':'#3482b5';b.lineWidth=17;b.stroke(p);
    b.strokeStyle=on?'#fff5bc':'#83edf4';b.lineWidth=5;b.stroke(p);b.restore();
  }
  function node(x,y,on){
    b.save();b.globalAlpha=u;b.fillStyle=on?'#ffce53':'#244776';b.fill(ell(x,y,23,23));
    b.strokeStyle=on?'#fff7c0':'#98faff';b.lineWidth=6;b.stroke(ell(x,y,23,23));b.restore();
  }
  for(let i=0;i<3;i++){
    const points=Array.from({length:61},(_,j)=>relayPoint(i,j/60));
    wire(points,false);
    const advance=relayRun(i,s);
    if(advance>.02)wire(points.slice(0,1+Math.ceil(advance*60)),true);
    for(const t of [0,.33,.66,1])node(...relayPoint(i,t),advance>=t&&s>91);
    for(const t of [.24,.58]){
      const [x,y]=relayPoint(i,t),d=i===0?-1:1;
      wire([[x,y],[x+88*d,y+60],[x+156*d,y+25]],lit>.65);
      node(x+156*d,y+25,lit>.65)}
  }
  // Unpowered branches above the broken connection.
  for(let j=-2;j<=2;j++){
    const x=540+j*205,y=225+68*Math.abs(j);
    const p=polyOpen([[540,405],[540+j*68,354],[x,y],[x+j*63,0]]);
    b.save();b.globalAlpha=u;b.strokeStyle='#414975';b.lineWidth=16;b.stroke(p);b.restore();
    if(lit>0)wire([[540,405],[540+lit*j*68,405-51*lit],[lerp(540,x,lit),lerp(405,y,lit)]],true);
    node(x,y,lit>.92)}
  node(540,405,s>=97.76);
  if(s<90)for(let j=0;j<144;j++){
    const a=j*2.4,r=236*Math.sqrt(hash(j+83)),i=j%3;
    const [x,y]=relayPoint(i,hash(j+71)),v=io(cl((s-89.5-.09*hash(j+7))/.36));
    const X=lerp(j%2?813:267,x,v),Y=lerp(745,y,v);
    solid(ell(X+r*Math.cos(a)*(1-v),Y+r*Math.sin(a)*(1-v),3+8*(1-v),3+8*(1-v)),j%5?'#bbffff':'#ffde82')}
}
function relayRun(i,s){return io(P0(s,91.36+i*.16,i===1?93.87:94.44))}
function relayGold(x,y){
  halo(x,y,89,'255,172,42',.95);solid(ell(x,y,21,21),'#ffba36');solid(ell(x-3,y-4,13,13),'#fffac7');
}
function part10(s){
  const ph=(a,z)=>io(P0(s,a,z)),zoom=1+.42*ph(93.5,94.6)-.42*ph(97.76,98.82);
  sv();VIEW(540,960-283*ph(92.25,94.55)-95*ph(95,96)+224*ph(98,99.2),zoom);
  b.fillStyle='#151639';BIG(b);relayWorld(s);
  
  const pulse=KF(s,[[96.12,[570,634]],[96.7,[570,528]],[97.28,[570,422]],[97.76,[540,405]]]);
  if(s>96.12)stk(polyOpen([[540,725],[540,pulse[1]]]),'#ffdc72',8);
  for(let i=0;i<3;i++){
    const d=i-1,t=relayRun(i,s),start=ph(90+i*.15,90.89+i*.15);
    const [x,y]=relayPoint(i,t),bridge=ph(94.72+i*.13,96.12);
    const celebrate=ph(97.92,98.82);
    let X=lerp(x,540,bridge),Y=lerp(y,[565,671,459][i],bridge);
    X+=d*(105*Math.sin(PI*bridge)+192*celebrate);
    Y+=(i===1?0:160)*Math.sin(PI*bridge)+celebrate*(817-[565,671,459][i]-92*Math.abs(Math.sin(s*5+i)));
    Y-=Math.sin(PI*start)*145;
    const r=(i===1?44:54)*start;
    
    if(r>0){
      if(t>0&&t<1)for(let j=1;j<5;j++){const p=relayPoint(i,Math.max(0,t-j*.018));solid(ell(...p,13-j*2,13-j*2),'#ffe8a4')}
      synapse(X,Y,r,-d);
      if(s<94.64||i===1&&s<96.12)relayGold(X+30,Y-37);
      if(i!==1&&s>=94.64)relayGold(x,y);
    }
  }
  if(s>=96.12)relayGold(...pulse);
  if(s>98)for(let j=0;j<7;j++){
    const v=P0(s,98+j*.16,98.84+j*.16);
    if(v<=0||v>=1)continue;
    const x=130+hash(j+43)*820,y=175+hash(j+56)*480;
    for(let k=0;k<13;k++){const a=k*2*PI/13;
      solid(ell(x+214*v*Math.cos(a),y+214*v*Math.sin(a)+68*v*v,15*(1-v),15*(1-v)),j%2?'#fff1a2':'#aaffff')}}
  rs();dreamFrame(s,1);
}