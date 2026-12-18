// For stress tests only. Controller has normalised input and no invincibility override.
let botX=0,botY=0,decideAt=0
function navigate(t){ if(t<28){joy.x=t>=14.5&&t<15.28?.29:0;joy.y=t>=14.5&&t<15.28?.15:0;return}
 if(t<decideAt||N>=124)return
 decideAt=t+1/15-.001
 let f=mod(bar(t),1)*8,baseX=132+43*sin(t*1.61)+22*cos(t*.75),baseY=132+61*sin(t*1.27)
 let goal=zones.find(z=>z.type==='box'||z.type==='goal')
 if(goal){if(goal.w<490)baseX=goal.x;baseY=goal.y}
 if(N===123){baseX=300;baseY=135}
 if(cutMode===2){
  let best=1e9,dirX=0,dirY=0
  const imminent=cuts.filter(c=>c.at+c.hold>=t&&c.at<t+.22&&edgeDistance(c,p.x,p.y)<23)
  for(let i=0;i<49;i++){
   const v=i===0?0:i<=16?24:i<=32?48:100
   const vx=v*sin(i*TAU/16),vy=v*cos(i*TAU/16)
   let cost=v*.003
   for(const c of imminent){
    const dt=clamp(c.at-t,0,.068),X=clamp(p.x+vx*dt,16,464),Y=clamp(p.y+vy*dt,32,238)
    const d=edgeDistance(c,X,Y)
    if(d<.45)cost+=(.45-d)*(c.at-t<.075?300:3)
   }
   if(cost<best){best=cost;dirX=vx;dirY=vy}
  }
  joy.x=dirX/180;joy.y=dirY/180
  return
 }
 if(cutMode===3){
  baseY=135+94*sin(2.26*t)
 }
 let pools=bullets.filter(b=>!b.ghost&&abs(b.x-p.x)<142&&abs(b.y-p.y)<142)
 let best=1e9,bx=0,by=0
 for(let s of [0,63,118,180]){
 for(let a=0;a<(s?12:1);a++){
 let vx=cos(a*TAU/12)*s,vy=sin(a*TAU/12)*s,cost=(abs(vx-botX)+abs(vy-botY))*.003
 let end=.4
 for(let b of pools){
 let dx=b.x-p.x,dy=b.y-p.y,xx=b.vx-vx,yy=b.vy-vy
 let h=clamp(-(xx*dx+yy*dy)/(xx*xx+yy*yy+.01),.02,end)
 let d=(dx+xx*h)**2+(dy+yy*h)**2
 let k=1-h*1.47
 if(d<(b.r+2.94)**2)cost+=k*157
 if(d<100)cost+=k*(101-d)*.078
 }
 for(let i=1;i<=8;i++){
 const h=i*.05,y=clamp(p.y+vy*h,32,238),x=clamp(p.x+vx*h,16,464),F=f+h/B
 for(let c of cuts){
  if(t+h<c.at-.03||t+h>c.at+c.hold+.016)continue
  const d=cutDistance(c,x,y,max(c.at,t+h))
  if(d<4)cost+=160*(1-h)
  if(d<14)cost+=(14-d)*.5
 }
 if(x<=16||x>=464||y<=32||y>=238)cost+=4
 for(let s of slashes){if(s.ghost)continue
 let u=(F-s.b)/s.d
 if(u>-.05&&u<1.02){
 let d=seg(x,y,s.x1+s.vx*(u-.085),s.y1+s.vy*(u-.085),s.x1+s.vx*(u+.085),s.y1+s.vy*(u+.085));if(d<17)cost+=240*(1-h)
 }}
 for(let m of marks)if(F>=m.b+1.83&&F<m.b+3.05)for(let X of m.list)if(abs(x-X)<25)cost+=112
 for(let z of zones){
 if(z.type==='plumes'&&abs(x-(488-(F-z.fire)*488*B))<23&&abs(y-z.y)>z.h*.5-5)cost+=235
 if(z.type==='wall'&&abs(x-(488-(F-2-z.id*2)*320*B))<20&&abs(y-z.y)>z.h*.5-6)cost+=212
 if(z.type==='box'&&(z.live||z.id===1&&F>=5.88||z.w>480&&F>1.93)&&max(abs(x-z.x)-z.w*.5,abs(y-z.y)-z.h*.5)>-7)cost+=63
 }
 if(pat.startsWith('C3')&&F>4.7&&F<7)for(let s of track)if(hypot(x-s.x,y-s.y)<19)cost+=23
 if(i===8)cost+=hypot(x-baseX,y-baseY)*(goal?.19:.075)
 }
 if(cost<best){best=cost;bx=vx;by=vy}
 }}
 botX=bx;botY=by;joy.x=bx/180;joy.y=by/180
 if(best>64&&p.inv<=0){if(p.energy>=6)action('shock');else if(p.cd<=0&&best>130)action('dash')}
}
function simTest(level,idle=false){
 let out=[],counts=[],deaths=0
 difficulty=level;start(0);audio.pause();decideAt=0
 let next=0,prev=-1,oldHits=0,peak=0
 for(let j=0;j<=63800;j++){
 let t=j/100
 if(!idle)navigate(t)
 update(t,.01)
 if(mode==='lost'){deaths++;p.hp=hp();mode='play'}
 if(N!==prev){prev=N;out.push([N,0,0,0])}
 if(stats.hits>oldHits){out.at(-1)[1]++;oldHits=stats.hits}
 if(j%10===0){
 let n=bullets.filter(b=>!b.ghost&&b.x>0&&b.x<480&&b.y>20&&b.y<250).length
 out.at(-1)[2]=max(n,out.at(-1)[2]);out.at(-1)[3]++
 if(n>0)counts.push(n)
 }
 }
 mode='test'
 return {level,idle,deaths,hits:stats.hits,peak:max(...counts),mean:round(counts.reduce((a,b)=>a+b)/counts.length),total:spawnNo,damage:out.filter(a=>a[1]>0).map(x=>x[0]+'/'+x[1]).join(' '),connected}
}
let simTime=-1
function shot(n,at,lvl=1){
 if(n>=0){
 difficulty=lvl;start(n);audio.pause();simTime=lastT;decideAt=simTime;botX=botY=0;joy.x=joy.y=0
 }
 mode='play'
 while(simTime<at-1e-7){
 navigate(simTime)
 let dt=min(.01,at-simTime);simTime+=dt;lastT=simTime;update(simTime,dt)
 if(mode==='lost')throw Error('down at '+at)
 }
 render(simTime);mode='test'
}


