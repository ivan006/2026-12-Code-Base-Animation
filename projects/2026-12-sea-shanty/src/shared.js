// SEA SHANTY | Search for PART 2 through PART 6 to find the related code.
// songTime is absolute. In draw and passage, t = songTime - 10.
// Part   Song seconds   Local t   Action
//   2       10-20         0-10    Dock departure and rail catch
//   3       20-30        10-20    Chart, reef and first sparks
//   4       30-40        20-30    Dream, tumble and synapse chain
//   5       40-50        30-40    Leaky bucket and complaint
//   6       50-60        40-50    Parasol flip, flight and landing
// Dock version, song 0:10-1:00. Animation and audio share the song timeline.
// ===== SHARED | Drawing helpers and props =====
const LT={L:[.7,-.55],warm:'255,214,150',amb:'#3a4a7a',am:.65,wm:.5,rim:5,sh:[-1.1,.3,.45,7],shc:'#2a1c4a'};
const hx=(p,q,u)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(p.substr(i,2),16),parseInt(q.substr(i,2),16),u)).toString(16).padStart(2,'0')).join('');
const WOOD='#8a5232',DK='#4a2a30';
const box=(x,y,w,h,f,r)=>{const p=rrect(x,y,w,h,r||8);solid(p,f);stk(p,INK,6)};
const crate=(x,y,s)=>{box(x,y-s,s,s,'#b98a4e');line(poly([[x+10,y-s+10],[x+s-10,y-10]]),DK,9);line(poly([[x+s-10,y-s+10],[x+10,y-10]]),DK,9)};
const barrel=(x,y,r,a)=>{const p=ell(x,y,r,r);solid(p,'#a8673c');stk(p,INK,7);stk(ell(x,y,r*.72,r*.72),DK,8);
  sv();TR(x,y);RO(a);for(const q of [-.4,0,.4])line(poly([[q*r,-r*.6],[q*r,r*.6]]),DK,6);rs()};
const gull=(x,y,s,f)=>{const p=new Path2D();p.moveTo(x-40*s,y-18*s*f);p.quadraticCurveTo(x-18*s,y-26*s,x,y);p.quadraticCurveTo(x+18*s,y-26*s,x+40*s,y-18*s*f);stk(p,'#f8f4ec',9*s)};
const splash=(x,y,u)=>{if(u<=0||u>=1)return;for(let i=0;i<9;i++){const a=-PI*(.12+.095*i),d=60+180*u;
  b.fillStyle='#e8f8ff';b.fill(ell(x+Math.cos(a)*d,y+Math.sin(a)*d+240*u*u,18*(1-u),18*(1-u)))}};
// ===== SHARED | Open paths and dream effects =====
function polyOpen(points){const p=new Path2D();p.moveTo(...points[0]);for(const v of points.slice(1))p.lineTo(...v);return p}




// A soft, scalloped thought cloud encloses the chorus. All times here are song seconds.
function dreamFrame(time,amount){
  if(amount<=0)return;
  b.save();
  b.globalAlpha=amount;
  b.fillStyle=RG(b,540,960,180,1080,[[0,'#59ebff08'],[.7,'#75cbff28'],[1,'#8076ee99']]);BIG(b);
  const edge=new Path2D();
  const around=(x,y,X,Y,n,ax,ay)=>{
    for(let j=0;j<n;j++){
      const m=(j+.5)/n,v=(j+1)/n,wob=1+.13*Math.sin(time*1.8+j*2.7);
      edge.quadraticCurveTo(lerp(x,X,m)+ax*wob,lerp(y,Y,m)+ay*wob,lerp(x,X,v),lerp(y,Y,v));
    }
  };
  edge.moveTo(63,126);around(63,126,1017,126,5,0,-143);
  around(1017,126,1017,1794,9,95,0);around(1017,1794,63,1794,5,0,144);
  around(63,1794,63,126,9,-95,0);edge.closePath();
  const rim=new Path2D(edge);rim.rect(-5,-5,1090,1930);
  b.shadowBlur=48;b.shadowColor='#93f6ff';b.fillStyle='#cbf4ffe0';b.fill(rim,'evenodd');
  b.strokeStyle='#fcffff';b.lineWidth=8;b.stroke(edge);b.shadowBlur=0;
  for(let i=0;i<40;i++){
    const x=100+hash(i+93)*880,y=165+fr(hash(i+102)-time*.04)*1550;
    if(y>620&&y<1340&&x>185&&x<895)continue;
    const r=4+9*(.5+.5*Math.sin(time*3+i*2));
    b.fillStyle='#eeffff';b.fill(poly([[x,y-r],[x+2,y-2],[x+r*.7,y],[x+2,y+2],[x,y+r],[x-2,y+2],[x-r*.7,y],[x-2,y-2]]));
  }
  b.restore();
}
