// ===== PART 4 | first synapse dream =====
function dreamOne(t,phase,blend,linePts,left,right){
  const fade=phase(30.1,30.93);
  if(fade>0){
    for(let i=0;i<3;i++)for(let j=0;j<14;j++){
      const a=hash(j+50*i)*PI*2,r=fade*(45+100*hash(j+17)),size=7*Math.sin(PI*fade);
      const x=1160+i*71+r*Math.cos(a),y=1070+r*Math.sin(a)-140*fade;
      halo(x,y,size*5,'140,243,255',.62);solid(ell(x,y,size,size),'#ddffff');
    }
  }
  // ===== PART 4 | 30-40s | Synapses and chain, starting at 29s =====
  // Continuous flight from the first chorus pickup, in deck coordinates.
  const link=phase(25.12,26.43)*(1-fade);
  const L=linePts[3],B=left;
  const nodes=[.18,.5,.82].map((u,i)=>{
    const q=blend(L,B,u);q[1]-=18+23*Math.sin(PI*u)+5*Math.sin(t*5-i);
    return q;
  });
  const pulse=(t-26.32)/1.26,echo=(t-28.24)/1.1;
  if(link>0){
    const chain=[L,...nodes,B];
    b.save();b.globalAlpha=link;
    stk(polyOpen(chain),'#225678',10);stk(polyOpen(chain),'#a4f7ff',5);b.restore();
    for(const u of [pulse,echo,(t-29.94)/.46])if(u>=0&&u<=1){
      const point=KF(u,chain.map((q,j)=>[j/4,q,lin]));
      halo(...point,100,'93,245,255',.98);
      solid(ell(...point,10,10),'#fffde8');
    }
  }
  const flight=(i,time)=>{
    const born=19.03+i*.32,start=i===1?right:L,dir=i===1?-1:1;
    const u=cl((time-born)/1.14);
    const end=[start[0]+dir*(i===1?418:235),870+i*48];
    if(u<1)return [lerp(start[0],end[0],u),lerp(start[1],end[1],u)-(i===1?357:226)*Math.sin(PI*u)];
    const v=cl((time-21.5)/2),hop=4*fr(v*3)*(1-fr(v*3));
    const tip=[right[0],right[1]-29-117*hop];
    const work=[L[0]+52,L[1]-58-54*(1-hop)];
    const small=[1320+24*Math.sin(v*PI*3),813+14*Math.cos(v*PI*3)];
    const dip=20*Math.sin(PI*P0(time,24.44,24.96));
    const cradle=[1260+(i===0?-48:i===1?48:0),(i===2?902:936)+dip];
    const target=nodes[[0,2,1][i]];
    if(i===0)return KF(time,[[born+1.14,end],[20.59,[1332,994]],[21.12,[1207,934]],[21.5,work],[23.5,work],[24.18,[1165,909]],[24.44,cradle],[25.12,cradle],[26.43,target]]);
    if(i===1)return KF(time,[[born+1.14,end],[20.88,[1435,644]],[21.23,[1660,702]],[21.5,tip],[23.5,tip],[23.81,[1655,682]],[24.12,[1376,669]],[24.44,cradle],[25.12,cradle],[26.43,target]]);
    if(time<23.5)return KF(time,[[born+1.14,end],[21.04,[1340,849]],[21.5,small],[23.5,small]]);
    const leap=P0(time,23.68,24.44);
    const q=blend([1320,856],cradle,leap);q[1]-=268*4*leap*(1-leap);
    if(time<23.68)return blend(small,[1320,856],io(P0(time,23.5,23.68)));
    return blend(q,target,io(P0(time,25.12,26.43)));
  };
  for(const i of [0,1,2]){
    const born=19.03+i*.32,age=t-born;if(age<0)continue;
    const [X,Y]=flight(i,t),place=[.25,.75,.5][i];
    const flash=Math.max(0,1-5*Math.min(Math.abs(pulse-place),Math.abs(echo-place)));
    const r=(1-fade)*[32,28,24][i]*eo(cl(age/.14))*(1+.22*flash+.16*phase(20.2,21.5)*(1-link));
    if(r<1)continue;
    for(let j=4;j>=0;j--){
      const q=flight(i,Math.max(born,t-j*.0627));
      halo(...q,(141-j*22)*(1+.34*flash),'120,240,255',(1-fade)*(.72-j*.14)*(1-.7*phase(20.5,21.5)+.3*flash));
    }
    sv();TR(X,Y);
    if(i===2)RO(2*PI*phase(23.68,24.44));
    const squash=(phase(24.4,24.54)-phase(24.54,24.81))*.2;
    SC(1+squash,1-squash);
    const orb=ell(0,0,r,r);
    solid(orb,RG(b,-r*.28,-r*.4,0,r*1.48,[[0,'#ffffff'],[.62,'#eaffff'],[1,flash>.5?'#fff49f':'#69ddeb']]));
    stk(orb,'#2aa8c8',4);
    const look=i===2?KF(t,[[20.9,1],[21.16,-1],[21.9,-1],[22.16,1],[22.74,1],[23,-1],[25.1,1]]):i===1?-1:1;
    const blink=1-.91*Math.max(0,1-Math.abs(t-(i===2?21.12:24.74+i*.1))/.11);
    for(const a of [-1,1])solid(ell(r*(look*.18+a*.24),-r*.05,r*.082,r*.16*blink),'#244364');
    if(t>20.82){
      b.save();b.globalAlpha=phase(20.82,21.02);const smile=new Path2D();smile.moveTo(-.15*r,.23*r);smile.quadraticCurveTo(0,.44*r,.17*r,.23*r);
      stk(smile,'#244364',2.6);b.restore();
    }
    rs();
  }
}
