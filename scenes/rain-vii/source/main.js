import * as THREE from 'three';
const $=id=>document.getElementById(id), game=$('game'),canvas=$('world'),hud=$('hud'),ctx=hud.getContext('2d'),audio=$('song'),menu=$('menu')
const PI=Math.PI,TAU=2*PI,{cos,sin,abs,min,max,sqrt,hypot,floor,round,atan2}=Math
const clamp=(v,l=0,h=1)=>min(h,max(l,v)),mix=(a,b,k)=>a+(b-a)*clamp(k),ease=v=>clamp(v)**2*(3-2*clamp(v)),mod=(v,n)=>((v%n)+n)%n
const rnd=i=>mod(sin(i*53.23+12.31)*52341.43,1),B=3/7,T=n=>.546+8*n*B,bar=t=>(t-.546)/B/8
const timeStr=t=>[floor(t/60),floor(t%60)].map(x=>String(x).padStart(2,0)).join(':')
const cyan='#68eeff',gold='#ffdf56',white='#f3f9ff',red='#ff515e',ink='#061322'
const sources={},tex={},scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,16/9,1,1500)
const camZ=135/Math.tan(21*PI/180);camera.position.z=camZ
let gl,soft
if(canvas.getContext('webgl2',{alpha:false,antialias:false})){
 gl=new THREE.WebGLRenderer({canvas,antialias:false,alpha:false});gl.setSize(1280,720,false);gl.setClearColor(0x040b14)
}else{canvas.width=960;canvas.height=540;soft=canvas.getContext('2d');soft.scale(2,2)}
const unit=new THREE.PlaneGeometry(1,1),planes=[],commands=[]
function register(id,im){
 sources[id]=im
 if(gl){const m=tex[id]=new THREE.Texture(im);m.colorSpace=THREE.SRGBColorSpace;m.magFilter=THREE.NearestFilter;m.minFilter=THREE.LinearFilter;m.generateMipmaps=false;m.needsUpdate=true}
}
// Make individual UV cells for the sprite and storyboard atlases.
function cell(id,atlas,x,y,w,h,trim=false){
 const im=sources[atlas],sx=round(im.width*x),sy=round(im.height*y),sw=round(im.width*w),sh=round(im.height*h)
 let c=document.createElement('canvas');c.width=sw;c.height=sh;let cc=c.getContext('2d');cc.drawImage(im,sx,sy,sw,sh,0,0,sw,sh)
 if(trim){const data=cc.getImageData(0,0,sw,sh).data;let l=sw,r=0,u=sh,b=0
 for(let j=0;j<sh;j++)for(let i=0;i<sw;i++)if(data[(j*sw+i)*4+3]>80){l=min(l,i);r=max(r,i);u=min(u,j);b=max(b,j)}
 if(l<r&&u<b){let f=document.createElement('canvas');f.width=r-l+1;f.height=b-u+1;f.getContext('2d').drawImage(c,-l,-u);c=f}}
 register(id,c)
}
function art(id,x,y,w,h=0,a=1,angle=0,mirror=false,light=1,z=0){
 if(!sources[id]||a<=0)return
 if(!h)h=w*sources[id].height/sources[id].width
 commands.push({id,x,y,w,h,a:clamp(a),angle,mirror,light,z})
}
function plate(id,scale=1,dx=0,dy=0,a=1,light=1){
 const im=sources[id],w=max(480,270*im.width/im.height)*scale
 art(id,240+dx,135+dy,w,0,a,0,false,light,-42)
}
function sprite(id,x,y,h,alpha=1,angle=0,flip=false,light=1){let i=sources['s'+id];art('s'+id,x,y,h*i.width/i.height,h,alpha,angle,flip,light,8)}
const dummy=new THREE.Object3D(),col=new THREE.Color()
let rainBatch,pixelBatch,nbR=0,nbP=0,particles=[]
function batch(size){
 if(!gl)return
 const o=new THREE.InstancedMesh(unit,new THREE.MeshBasicMaterial({depthTest:false,depthWrite:false,transparent:true}),size)
 o.frustumCulled=false;o.instanceMatrix.setUsage(THREE.DynamicDrawUsage);o.renderOrder=size;o.material.opacity=size===800?.41:.93;scene.add(o);return o
}
function pix(x,y,w,h,color,alpha=1,angle=0,rain=false,z=0){
 if(x<-30||x>510||y<-30||y>300)return
 if(!gl){particles.push({x,y,w,h,color,alpha,angle});return}
 let bt=rain?rainBatch:pixelBatch,n=rain?nbR++:nbP++
 if(n>=bt.instanceMatrix.count)return
 let d=1-z/camZ
 dummy.position.set((x-240)*d,(135-y)*d,z);dummy.rotation.z=-angle;dummy.scale.set(w*d,h*d,1);dummy.updateMatrix()
 bt.setMatrixAt(n,dummy.matrix);bt.setColorAt(n,col.set(color).multiplyScalar(alpha*alpha))
}
function rain(t,amount=1,reverse=false){
 for(let i=0;i<round(530*amount);i++){
 let s=rnd(i+29),y=mod(rnd(i)*320+t*(reverse?-1:1)*(132+s*214),320)-22,x=mod(rnd(i+231)*530-y*.31,530)-20
 pix(x,y,.23+s*.32,1+s*7,'#8ec7e3',.44+.5*s,.3,true,s*114-50)}
}
function drawWorld(){
 showBullets();
 if(gl){
 for(let i=0;i<commands.length;i++){
 let {id,x,y,w,h,a,angle,mirror,light,z}=commands[i],o=planes[i]
 if(!o){o=planes[i]=new THREE.Mesh(unit,new THREE.MeshBasicMaterial({transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,forceSinglePass:true}));o.renderOrder=i;scene.add(o)}
 o.visible=true;o.material.map=tex[id];o.material.opacity=clamp(a);o.material.color.setScalar(light*light)
 let d=1-z/camZ;o.position.set((x-240)*d,(135-y)*d,z);o.scale.set(w*d*(mirror?-1:1),h*d,1);o.rotation.z=-angle
 }
 for(let i=commands.length;i<planes.length;i++)planes[i].visible=false
 for(const b of [rainBatch,pixelBatch]){b.count=min(b===rainBatch?nbR:nbP,b.instanceMatrix.count);b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true}
 if(post)post();else gl.render(scene,camera)
 }else{
 let c=soft;c.fillStyle='#040b14';c.fillRect(0,0,480,270)
 for(let {id,x,y,w,h,a,angle,mirror,light} of commands){c.save();c.translate(x,y);c.rotate(angle);if(mirror)c.scale(-1,1);c.globalAlpha=a*min(1,light);c.drawImage(sources[id],-w/2,-h/2,w,h);c.restore()}
 for(let o of particles){c.save();c.translate(o.x,o.y);c.rotate(o.angle);c.globalAlpha=o.alpha;c.fillStyle=o.color;c.fillRect(0,0,o.w,o.h);c.restore()}
 }
 particles.length=nbR=nbP=commands.length=0
}
function rect(x,y,w,h,c,a=1){ctx.globalAlpha=clamp(a);ctx.fillStyle=c;ctx.fillRect(x,y,w,h);ctx.globalAlpha=1}
function line(x,y,X,Y,c,w=1,a=1,dash=[]){ctx.beginPath();ctx.globalAlpha=clamp(a);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.setLineDash(dash);ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
function circle(x,y,r,c,width=0,a=1){if(r<=0)return;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.globalAlpha=clamp(a);if(width){ctx.lineWidth=width;ctx.strokeStyle=c;ctx.stroke()}else{ctx.fillStyle=c;ctx.fill()}ctx.globalAlpha=1}
function text(s,x,y,size=6,color=white,align='left',a=1,bold=700){
 ctx.font=bold+' '+size+'px "Microsoft YaHei",sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.globalAlpha=clamp(a)
 ctx.lineJoin='round';ctx.strokeStyle='#020b18b0';ctx.lineWidth=.8;ctx.strokeText(s,x,y);ctx.fillStyle=color;ctx.fillText(s,x,y);ctx.globalAlpha=1
}
function frame(x,y,w,h,c=white,a=1){for(let i of [-1,1])for(let j of [-1,1]){let X=x+i*w/2,Y=y+j*h/2;line(X,Y,X-i*7,Y,c,1.1,a);line(X,Y,X,Y-j*6,c,1.1,a)}}
function glow(x,y,r,c,a=1){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');rect(x-r,y-r,r*2,r*2,g,a)}
function streak(x,y,n,color,vel=50){for(let i=0;i<n;i++){let a=Math.random()*TAU,s=vel*(.3+Math.random());sparks.push({x,y,vx:cos(a)*s,vy:sin(a)*s,life:.15+Math.random()*.38,color})}}
let ac,rainGain
function soundBed(){
 if(!ac||rainGain)return
 const L=ac.sampleRate*4,buf=ac.createBuffer(2,L,ac.sampleRate)
 for(let j=0;j<2;j++){
 let ch=buf.getChannelData(j),v=0
 for(let i=0;i<L;i++){v=.86*v+.14*(Math.random()*2-1);ch[i]=v}
 }
 let src=ac.createBufferSource(),high=ac.createBiquadFilter()
 src.buffer=buf;src.loop=true;high.type='highpass';high.frequency.value=530
 rainGain=ac.createGain();rainGain.gain.value=0;src.connect(high);high.connect(rainGain);rainGain.connect(ac.destination);src.start()
}
function climate(t){
 if(!rainGain)return
 let k=t<T(32)?1:t<T(40)?0:t<T(124)?.72:t<T(126)?0:t<T(136)?1.15:t<T(144)?1.32:0
 let target=mode==='play'&&!audio.paused?audio.volume*k*.064:0
 if(rainGain.last!==target){rainGain.gain.setTargetAtTime(target,ac.currentTime,target?.14:.028);rainGain.last=target}
}
function blip(freq,end,dur,vol=.04,type='sine'){
 if(rebuilding||!ac||audio.volume===0)return
 let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(end,t+dur);g.gain.value=vol*audio.volume;g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(ac.destination);o.start();o.stop(t+dur)
}

let mode='home',difficulty=1,selected=0,entries=[],p,keys={},sparks=[],bullets=[],marks=[],slashes=[],zones=[],track=[],lastT=0,N=-2,beat=-1,pat='',saved=0,cp=0,fail=0,runFrom=0,aim,lock,connected=false,stats,man,lowFX=false,joy={x:0,y:0},touchMode=matchMedia('(pointer:coarse)').matches
const levels=['剧情','暴雨','绝境'],cps=[0,8,16,24,32,40,48,56,64,72,80,88,92,96,100,108,112,116],hp=()=>[8,5,3][difficulty],easy=()=>difficulty===0
const names={A1:'车窗雨',A2:'回拨',A3:'全线停运',B1:'末班快车',B2:'折返票',B3:'撞碎倒影',B4:'跑过三条街',C1:'肋间',C2:'错门',C3:'旧航线',C4:'抱紧'}
const chapters=[[0,'序幕 · 第七站'],[3,'Ⅰ　她的雨'],[32,'广播 · 无人接听'],[39,'Ⅱ　两个人的暴雨'],[88,'崩溃 · 接住'],[92,'Ⅲ　归鸠'],[115,'最后一次呼吸'],[124,'终幕 · 雨停之后']]
function readSave(){try{let o=JSON.parse(localStorage.getItem('rain-vii-02'));if(o){saved=cps.includes(o.cp)?o.cp:0;difficulty=clamp(o.diff??1,0,2);lowFX=!!o.low;audio.volume=o.vol??.7}}catch{}}
function save(){try{localStorage.setItem('rain-vii-02',JSON.stringify({cp:saved,diff:difficulty,vol:audio.volume,low:lowFX}))}catch{}}
function select(i){selected=mod(i,entries.length);[...menu.querySelectorAll('button')].forEach((x,j)=>x.classList.toggle('sel',j===selected))}
function screen(kind,title,buttons,note='',kicker='第七站　/　无人接听',focus=0){
 audio.pause();mode=kind;paintTime(timelineTime());climate(0);$('tools').classList.remove('cinema');stick=null;keys={};joy.x=joy.y=0;$('knob').style.transform='';$('pause').hidden=$('touch').hidden=true
 entries=buttons;menu.className=kind==='home'?'':'veil'
 menu.innerHTML='<div class="label"><strong>VII</strong>'+kicker+'</div>'+(kind==='home'?'<h1>雨停以前</h1><p class="sub">第七站，无人接听</p>':'<h2>'+title+'</h2>')+'<div class="items">'+buttons.map(e=>'<button><span>'+e[0]+'</span><i>'+e[1]+'</i></button>').join('')+'</div>'+(note?'<aside class="note">'+note+'</aside>':'')+'<div class="bottom"><span>方向键选择　/　回车确认　　·　　支持手柄与触控</span><span>浅水 ShallowEnd　《小鸠》　　10′38″</span></div>'
 ;[...menu.querySelectorAll('button')].forEach((b,i)=>{b.onpointermove=()=>select(i);b.onclick=()=>activate(i)})
 select(focus)
}
function activate(i=selected){if(!ac&&window.AudioContext)ac=new AudioContext();if(ac?.state==='suspended')ac.resume();soundBed();blip(500,760,.09);entries[i]?.[2]()}
function home(i=0){
 let btn=[['开始旅程','START  ↗',()=>start(0)],['章节选择','01 — 08',()=>chaptersMenu()],['难度　'+levels[difficulty],'◀  ▶',()=>{difficulty=(difficulty+1)%3;save();home(2)}],['操作说明','GUIDE',guide]]
 if(saved>0)btn.push(['读取断点',timeStr(T(saved)),()=>start(saved)])
 screen('home','',btn,'','洄 江 市　/　暴雨重制版',i)
}
function chaptersMenu(){screen('chapters','沿线直达',[...chapters.map(([n,s])=>[s,timeStr(n?T(n):0),()=>start(n)]),['返回','ESC',()=>home(1)]],'<h3>选择任意一站</h3><p>选段从对应的原曲时间开始，一直播放到结局。完整旅程约十分钟。</p><p>首次体验建议从序幕开始。剧情模式耗尽生命时会自动恢复。</p>','线路图　/　'+levels[difficulty])}
// The song is the authoritative clock. A scrub starts a fresh practice run at that time.
const timeline=$('timeline'),rail=$('rail')
let dragging=null,rebuilding=false,lastSecond=-1
const lengthSec=()=>Number.isFinite(audio.duration)&&audio.duration>0?audio.duration:638
const seekNames=chapters.map(([n,title])=>[n?T(n):0,title]).concat([
 [T(128),'终幕 · 升空'],[T(136),'终幕 · 解体'],[T(144),'终幕 · 云开'],[T(161),'终幕 · 雨停之后']])
function chapterLabel(t){if(puppets(t))return pullName;if(t>=T(3)&&t<28)return '林霁 · 抬头';if(variant(t))return cutTitle[variant(t)];if(t>=T(100)&&t<T(104))return '归鸠 · 三连羽';if(t>=313&&t<315)return '归鸠 · 展盾';if(t>=553&&t<T(184))return '终幕 · 制作人员';let i=seekNames.length-1;while(i>0&&seekNames[i][0]>t)i--;return seekNames[i][1]}
function timelineTime(){return mode==='finish'?lengthSec():['play','pause','lost'].includes(mode)?lastT:0}
function paintTime(t){
 let total=lengthSec(),sec=t>=total?round(total):floor(t)
 timeline.style.setProperty('--at',(100*clamp(t/total))+'%')
 if(sec===lastSecond)return
 lastSecond=sec
 $('elapsed').textContent=timeStr(sec)
 timeline.setAttribute('aria-valuenow',sec)
 timeline.setAttribute('aria-valuetext',timeStr(sec)+' '+chapterLabel(t))
}
const specials=[28,253,275,315,344,373,553]
function setupTimeline(){
 for(let t of specials){
  const tick=document.createElement('i')
  tick.style.cssText='left:'+100*t/lengthSec()+'%;background:#ff9165;width:.44cqw;height:.44cqw'
  rail.insertBefore(tick,$('grip'))
 }
 for(let [n,title] of chapters.slice(1)){
  const tick=document.createElement('i')
  tick.style.left=T(n)/lengthSec()*100+'%';rail.insertBefore(tick,$('grip'))
 }
 timeline.hidden=false;paintTime(0)
}
function pointTime(e){
 const b=rail.getBoundingClientRect()
 const t=clamp((e.clientX-b.left)/b.width)*lengthSec()
 for(let at of specials)if(abs(at-t)<.54)return at
 const marker=chapters.find(([n])=>n>0&&abs(T(n)-t)<min(.55,2*lengthSec()/b.width))
 if(marker)return T(marker[0])+.001
 return t>=lengthSec()-.01?lengthSec():round(10*t)/10
}
function pointHint(t){
 timeline.style.setProperty('--peek',100*t/lengthSec()+'%')
 $('tipTime').textContent=timeStr(t===lengthSec()?round(t):t)
 $('tipName').textContent=chapterLabel(t)
}
function jumpTo(t,stayPaused=mode==='pause'){
 t=clamp(t,0,lengthSec()-.08)
 if(!ac&&window.AudioContext)ac=new AudioContext()
 if(ac?.state==='suspended')ac.resume()
 soundBed()
 audio.pause();climate(t);menu.innerHTML='';stick=null;joy.x=joy.y=0;$('knob').style.transform=''
 const n=max(0,floor(bar(t)))
 // Run up to two preceding phrases silently to reconstruct moving patterns and attack warnings.
 const from=n>=125?n:max(0,n-2)
 rebuilding=true
 try{
  mode='play';resetRun(from,false)
  p.inv=20
  while(lastT+1e-7<t){
   let dt=min(.01,t-lastT);lastT+=dt;update(lastT,dt)
  }
  lastT=t;cp=runFrom=n;p.inv=1.6;trauma=0
  if(n===123&&t>T(124)-1.5){p.x=300;p.y=135}
 }finally{rebuilding=false}
 audio.currentTime=t
 render(t);paintTime(t)
 if(stayPaused)pause();else resume()
}
timeline.onpointerenter=e=>{if(!dragging&&e.pointerType!=='touch'){pointHint(pointTime(e));timeline.classList.add('over')}}
timeline.onpointerleave=()=>timeline.classList.remove('over')
timeline.onpointerdown=e=>{
 e.stopPropagation()
 if(dragging||e.button!==0)return
 e.preventDefault()
 dragging={id:e.pointerId,mode}
 timeline.setPointerCapture(e.pointerId)
 timeline.classList.add('drag')
 audio.pause();climate(lastT)
 const t=pointTime(e);paintTime(t);pointHint(t)
}
timeline.onpointermove=e=>{
 e.stopPropagation()
 if(dragging&&dragging.id!==e.pointerId)return
 let t=pointTime(e);pointHint(t)
 if(dragging)paintTime(t)
 else if(e.pointerType!=='touch')timeline.classList.add('over')
}
function releaseSeek(e,cancel=false){
 if(!dragging||e&&e.pointerId!==dragging.id)return
 const d=dragging;dragging=null
 timeline.classList.remove('drag','over')
 if(timeline.hasPointerCapture(d.id))timeline.releasePointerCapture(d.id)
 if(cancel){paintTime(timelineTime());if(mode==='play')pause();return}
 jumpTo(pointTime(e),d.mode==='pause')
}
timeline.onpointerup=e=>releaseSeek(e)
timeline.onpointercancel=timeline.onlostpointercapture=e=>releaseSeek(e,true)
window.addEventListener('blur',()=>releaseSeek(null,true))
document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseSeek(null,true)})
function seekHotkey(e){
 if(dragging)return true
 const k=e.code,focused=e.target===timeline
 if(k==='BracketLeft'||k==='BracketRight'||focused&&['ArrowLeft','ArrowRight','Home','End'].includes(k)){
  if(!e.repeat){
   const dir=k.endsWith('Left')?-1:1
   jumpTo(k==='Home'?0:k==='End'?lengthSec():timelineTime()+dir*(e.shiftKey?1:5))
  }
  return true
 }
 if(focused&&['Escape','Enter','Space'].includes(k)){timeline.blur();if(k==='Enter')return true}
 return false
}


const how='<h3>把接地线送到风暴中心</h3><p>金色弹幕会自动锁定。Boss 血条随乐曲推进，只需专心躲避。只看胸前的<b>黄色圆点</b>，雨衣擦到攻击不受伤。</p><p><b>方向键 / WASD</b>　移动　　<b>Shift</b>　慢速<br><b>空格</b>　短闪　　<b>E</b>　满电清弹<br><b>Esc / P</b>　暂停与重试</p><p>拖动底部进度条可跳转并重新计分。按 <b>[ ]</b> 前后跳 5 秒，按住 Shift 微调 1 秒。</p><p>手柄用左摇杆、LT、A、X 和菜单键。触屏拖动左侧移动，右侧操作。</p>'
function guide(){screen('guide','送线员手册',[['开始旅程','START',()=>start(0)],['减少特效　'+(lowFX?'开':'关'),'FX',()=>{lowFX=!lowFX;save();guide();select(1)}],['返回','ESC',()=>home(3)]],how+'<p>剧情自动续命，暴雨有断点，绝境仅三格生命且不补给。曲中含一段危急事件广播采样。</p>')}
function pause(){if(mode!=='play')return
 screen('pause',N>=124?'终幕暂停':'线路暂停',[['继续','ESC',resume],['重试本段',timeStr(cp?T(cp):0),()=>start(cp,true)],['减少特效　'+(lowFX?'开':'关'),'FX',()=>{lowFX=!lowFX;save();mode='play';pause();select(2)}],['章节选择','SELECT',chaptersMenu],['返回标题','TITLE',()=>home()]],how,timeStr(lastT)+'　/　'+levels[difficulty])}
function lost(){fail++;blip(240,30,.75,.16)
 let opts=[['断点重试',timeStr(cp?T(cp):0),()=>start(cp,true)],['剧情模式继续','ASSIST',()=>{difficulty=0;save();start(cp,true)}],['返回标题','TITLE',()=>home()]]
 screen('lost','线路中断',opts,'<h3>'+(puppets(lastT)?pullName:cutTitle[cutMode]||BOOK[N]?.[0])+'</h3><p>'+(puppets(lastT)?'看到林霁手里的丝线绷紧，沿着箭头的垂直方向避开。最后一轮会连续转向。':cutTips[cutMode]||(featherPhrase(N)?'同一组羽墙会快速掠过三次。看右侧的数字预告，顺着缺口做小幅移动。':N<40?'雨柱落下前，避开标亮的列。用 Shift 微移，让黄色圆心穿过缺口。':N<92?'红线锁定后往垂直方向躲。跟在许野身后，刚被冲散的雨幕有一段安全时间。':'白色双框里是安全区。闭翼时连续移动，留足提前量。最后飞入接地框。'))+'</p>',timeStr(lastT)+'　/　'+levels[difficulty])}
function finish(){screen('finish','第七站，已送达',[['再走一次','REPLAY',()=>start(0)],['重看终幕','ENDING',()=>start(124)],['回到标题','TITLE',()=>home()]],'<h3>洄江 · 雨停后的第一晚</h3><p>「买了两个，热的那个归你。」<br>「两个都是热的。」</p><p>—— 第七站的最后一段电话留言</p>'+(runFrom<124?'<p>擦弹 '+stats.graze+'　/　受击 '+stats.hits+'　/　重试 '+fail+'</p>':''),'信号恢复　/　'+levels[difficulty])}
function resume(){
 menu.innerHTML='';mode='play';$('tools').classList.toggle('cinema',lastT>=T(124));$('pause').hidden=false;$('touch').hidden=!touchMode||lastT>=T(124)
 audio.play().catch(e=>{if(e.name!=='AbortError'&&mode==='play')pause()})
}
function resetRun(n,retry){
 resetCuts();resetVolley();resetStrings()
 if(!retry){runFrom=n;stats={hits:0,graze:0};fail=0}
 cp=n;step=-1;trauma=0;chain=0;chainAge=0;burstAt=-90;connected=false;prevBox=null;lastT=n?T(n):0;N=-2;beat=-1;sparks=[];bullets=[];marks=[];zones=[];slashes=[];track=[];keys={}
 p={x:n>=92?210:112,y:135,hp:hp(),energy:0,inv:1,cd:0,dash:0,dx:0,dy:0,hurt:0,shock:0,clear:0,facing:1,moving:false,slow:false}
 enter(max(0,n))
}
function start(n,retry=false){
 resetRun(n,retry);audio.currentTime=lastT;paintTime(lastT);resume()
}
function action(key){
 if(mode!=='play'||connected||N>=124||!cutMode&&(N<3||N===39||N===92||N===115||N>=32&&N<37||N>=90&&N<92))return
 if(key==='dash'&&p.cd<=0){let [x,y]=vector();p.dx=x;p.dy=y;p.dash=.16;p.inv=max(p.inv,.2);trauma=max(trauma,.29);p.cd=1.4;streak(p.x,p.y,16,gold);blip(670,130,.17)}
 if(key==='shock'&&p.energy>=6){trauma=.63;p.shock=.4;p.inv=max(.4,p.inv);p.energy=0;blip(125,890,.28,.12);clearBullets(72)}
}
function clearBullets(r){for(let b of bullets)if(hypot(p.x-b.x,p.y-b.y)<r){b.dead=true;streak(b.x,b.y,3,cyan)}}
function hit(force=false){
 if(rebuilding||(p.inv>0&&!force)||p.hp<=0||connected)return
 p.hp--;stats.hits++;chain=0;trauma=1;p.inv=easy()?1.6:hard()?.77:1.06;p.hurt=.28;clearBullets(36);streak(p.x,p.y,34,red,90);blip(160,45,.21,.12,'triangle')
 if(!p.hp&&easy()){p.hp=8;p.inv=3;streak(p.x,p.y,48,gold)}
 if(!p.hp)lost()
}
let prevPad=[],pad=[0,0],gpSlow=false
function vector(){
 if(rebuilding)return [0,0]
 let x=(+!!(keys.KeyD||keys.ArrowRight))-(+!!(keys.KeyA||keys.ArrowLeft))+joy.x+pad[0],y=(+!!(keys.KeyS||keys.ArrowDown))-(+!!(keys.KeyW||keys.ArrowUp))+joy.y+pad[1],l=max(1,hypot(x,y))
 return [x/l,y/l]
}
function poll(){
 let g=navigator.getGamepads?.()[0];if(!g||g.axes.length<2){pad=[0,0];gpSlow=false;return}
 pad=g.axes.slice(0,2).map(v=>abs(v)<.18?0:v)
 let s=g.buttons.map(b=>b.pressed),tap=i=>s[i]&&!prevPad[i];gpSlow=!!s[6]
 if(mode==='play'){if(tap(0))action('dash');if(tap(2))action('shock');if(tap(9))pause()}
 else if(tap(0)||tap(9))activate();else if(tap(12))select(selected-1);else if(tap(13))select(selected+1);else if(tap(1))back()
 prevPad=s
}
function back(){if(mode==='pause')resume();else if(mode==='play')pause();else if(mode!=='home')home()}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return
 const k=e.code;if(['Tab','F5','F12'].includes(k))return;e.preventDefault();if(seekHotkey(e))return;keys[k]=1
 if(e.repeat||!entries.length)return
 if(k==='Escape'||k==='KeyP')back()
 else if(k==='KeyF')$('full').click()
 else if(mode!=='play'){
 if(k==='ArrowUp'||k==='KeyW')select(selected-1)
 if(k==='ArrowDown'||k==='KeyS')select(selected+1)
 if(k==='Enter'||k==='Space'||mode==='home'&&selected===2&&k.startsWith('Arrow'))activate()
 }else if(k==='Space')action('dash');else if(k==='KeyE')action('shock')
})
window.addEventListener('keyup',e=>delete keys[e.code])
window.addEventListener('blur',()=>{keys={};if(mode==='play')pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
canvas.addEventListener('webglcontextlost',()=>pause())
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else game.requestFullscreen?.().catch(()=>{})}
$('pause').onclick=pause;audio.onended=()=>{if(!dragging&&mode==='play'&&audio.ended)finish()}
function volume(v){audio.volume=v;$('sound').textContent=v?'声 '+round(100*v)+'%':'静音 ×'}
$('sound').onclick=()=>{let opts=[0,.25,.45,.7,1];volume(opts[(opts.indexOf(audio.volume)+1)%opts.length]);save()}
let stick=null
game.onpointerdown=e=>{
 if(mode!=='play'||e.target.tagName==='BUTTON')return
 if(e.pointerType==='touch'){touchMode=true;$('touch').hidden=N>=124}
 if(stick||N>=124)return
 stick={id:e.pointerId,x:e.clientX,y:e.clientY};game.setPointerCapture(e.pointerId)
}
game.onpointermove=e=>{if(!stick||stick.id!==e.pointerId)return;let r=game.clientWidth*.045;joy.x=clamp((e.clientX-stick.x)/r,-1,1);joy.y=clamp((e.clientY-stick.y)/r,-1,1);$('knob').style.transform='translate('+joy.x*75+'%,'+joy.y*75+'%)'}
game.onlostpointercapture=e=>{if(stick?.id===e.pointerId){stick=null;joy.x=joy.y=0;$('knob').style.transform=''}}
for(let [id,act] of [['flash','dash'],['shock','shock'],['slow','slow']]){
 $(id).onpointerdown=e=>{e.target.setPointerCapture(e.pointerId);if(act==='slow')keys.ShiftLeft=1;else action(act)}
 $(id).onlostpointercapture=()=>{if(act==='slow')keys.ShiftLeft=0}
}

let credit=0,prevBox=null
// Score in seconds on the user's recording. All targeting is sampled on the warning edge.
const variant=t=>t>=275&&t<T(88)?1:t>=315&&t<T(100)?2:t>=373&&t<396.92?3:0
const cutTitle=['','折返  /  W','碎界  /  瞬斩','断弦  /  连斩']
const cutHelp=['','沿折线的空隙躲开许野','红线依次落刀　Shift 微调','瞄准线停住后，离开整条色带']
const cutTips=['','许野会沿 W 形折线冲刺。看准线段亮起的顺序，避开折角，红色刀光会切开雨弹。','红线按出现顺序逐刀劈下。按住 Shift 贴缝微调，等刀闪过即可穿回。','预警带记住你刚才的位置。上下移动引开连斩，在吉他停顿时换方向。']
const score=[[],[],[],[]]
function cue(k,at,lead,hold,accent=false){
 const i=score[k].length
 score[k].push({i,k,at,open:max([0,275,315,373][k],at-lead),hold,accent})
}
// First W telegraph at 04:35, first live dash on the next accented beat.
for(let j=2;j<64;j+=j%8===6?2:1){
 const at=T(80)+j*B
 cue(1,at,j===2?at-275:.36,.236,j===2||j%4===0)
}
// Directions are normals to the cutting lines. A sweep starting at the bottom
// lays down horizontal warnings and fires them in the same bottom-to-top order.
function makeSweeps(level){
 const order=[[0,-1],[-90,1],[45,-1],[-45,1],[0,1],[-90,-1],[45,1],[-45,-1],
              [0,-1],[-90,-1],[-32,1],[58,-1],[0,1],[-90,1],[-32,-1],[58,1]]
 const lines=[]
 let wave=0
 for(let n=92;n<100;n++){
  const beats=n<96?[0,2,4,6]:n%2?[0,2,4,5,6]:[0,2,3,4,6]
  for(let beat of beats){
   const first=T(n)+(beat-1)*B
   const [deg,dir]=order[wave%order.length]
   const angle=deg*PI/180,dx=cos(angle),dy=sin(angle)
   const pitch=(wave<4?10.8:wave<16?10.15:9.55)+[3.8,0,-.72][level]
   const offset=mod(wave*5.23+1.8,pitch)
   const extent=abs(dy)*240+abs(dx)*135
   const row=[]
   for(let j=-Math.ceil(extent/pitch)-1;j<=Math.ceil(extent/pitch);j++){
    const d=j*pitch+offset
    if(abs(d)>extent+.001)continue
    const x=240-dy*d,y=135+dx*d
    let lo=-999,hi=999
    for(let [v,m,b] of [[dx,x,480],[dy,y,270]])if(abs(v)>.0001){
     const u=-m/v,w=(b-m)/v
     lo=max(lo,min(u,w));hi=min(hi,max(u,w))
    }
    if(hi-lo>3)row.push({k:2,wave,dx,dy,angle,d,lo,hi,pitch,seed:rnd(j*27+wave*38)})
   }
   if(dir<0)row.reverse()
   const span=B*(wave<4?2.5:2.72)
   for(const [rank,l] of row.entries()){
    const at=first+rank*span/row.length
    lines.push({...l,rank,at,life:min(.0315,span/row.length),open:at-(T(92)-B-315),hold:min(.021,span/row.length),accent:rank===0||rank===floor(row.length*.5)})
   }
   wave++
  }
 }
 lines.sort((a,b)=>a.at-b.at)
 return lines.map((l,i)=>({...l,i}))
}
score[2]=makeSweeps(1)

// Guitar triplet runs, transcribed from spectral onsets in the 6:13 break.
const riffs=[
 [373.394,373.535,373.835,374.12,374.27,374.395,374.53,374.7,374.84,374.99,375.105,375.255,375.385,375.535],
 [376.4,376.8,376.945,377.11,377.24,377.39,377.54,377.68,377.825,377.975,378.11,378.255,378.385,378.535,378.65,378.825,378.975,379.105],
 [380.03,380.235,380.385,380.54,380.675,380.81,380.975,381.105,381.265,381.405,381.53,381.7,381.8,381.95,382.09,382.285,382.415,382.58],
 [383.465,383.665,383.82,383.975,384.1,384.25,384.37,384.52,384.675,384.825,384.98,385.115,385.215,385.38,385.55,385.68,385.83,385.965],
 [386.885,387.1,387.245,387.405,387.535,387.685,387.825,387.96,388.11,388.255,388.4,388.545,388.68,388.81,388.98,389.115,389.255,389.415],
 [390.32,390.52,390.68,390.835,390.96,391.105,391.245,391.38,391.515,391.685,391.845,391.95,392.1,392.24,392.41,392.54,392.69,392.825],
 [393.755,393.95,394.105,394.255,394.395,394.53,394.675,394.81,394.97,395.14,395.25,395.405,395.55,395.685,395.825,395.98,396.13,396.32,396.43,396.56,396.745]]
for(let phrase of riffs)phrase.forEach((at,j)=>cue(3,at,.54,j%6===0?.092:.066,j%6===0||j===phrase.length-1))
let cuts=[],cutMode=0,cursor=0
let currentSweepLevel=1
function resetCuts(){
 cutMode=0;cuts=[];cursor=0
 if(currentSweepLevel!==difficulty){
  score[2]=makeSweeps(difficulty);currentSweepLevel=difficulty
 }
}
function prepareCut(event){
 const {k,i,at,accent}=event
 let c={...event,x:p.x,y:p.y,fired:false}
 if(k===1){
  const flip=i%2,phase=i*1.17
  c.w=easy()?6:hard()?11:8.7
  c.nodes=Array.from({length:5},(_,j)=>({
   x:j===0?-8:j===4?488:j*120+33*sin(phase*1.29+j*3.32),
   y:j%2?222+26*cos(phase+j):j===2?45+26*sin(phase+j):38+19*sin((i+(j===4?!flip:flip))*2.32)
  }))
  // Choose a crest offset on the warning edge. The path is immutable once drawn.
  if(i%3!==1){
   const dir=p.x<240?1:-1
   let pts=c.nodes
   if(dir<0)pts.reverse()
   const x=dir>0?p.x:480-p.x
   const [a,b,d]=pts
   const up=clamp((p.y-a.y)/(b.y-a.y),.01,.99)
   let left=clamp((x+8)/up-8,61,193)
   const bias=11*sin(i*.81)
   let mid=230+bias
   if(x>up*193-8*(1-up)){
    mid=clamp(x+up*116,148,311)
    left=clamp((x-(1-up)*mid)/up,53,mid-47)
   }else mid=max(mid,left+56)
   b.x=dir>0?left:480-left;d.x=dir>0?mid:480-mid
   if(dir<0)pts.reverse()
  }
  if(flip)c.nodes.reverse()
 }else if(k===2){
  return c
 }else{
  c.angle=[-.3,.14,-.06,.33,-.19,.025,.255,-.11,.06,-.36,.21,-.02][i%12]*(i%24<12?1:-1)
  c.w=(accent?10.2:6.45)*(easy()?.67:hard()?1.26:1)
  c.color=accent?'#ffad39':i%2?'#ff286b':'#9962ff'
 }
 return c
}
const edgeHalf=.113,edgeLift=1.65,flashLife=.0315
function edgeDistance(c,x,y){
 const u=(x-240)*c.dx+(y-135)*c.dy,d=(y-135)*c.dx-(x-240)*c.dy
 const q=clamp((u-c.lo)/(c.hi-c.lo))
 return abs(d-c.d)-1.7-edgeHalf-edgeLift*4*q*(1-q)
}
function knifePath(lo,hi,d,m,r){
 const mid=(lo+hi)*.5
 ctx.moveTo(lo,d-m)
 ctx.quadraticCurveTo(mid,d-m-r*2,hi,d-m)
 ctx.lineTo(hi+6,d)
 ctx.lineTo(hi,d+m)
 ctx.quadraticCurveTo(mid,d+m+r*2,lo,d+m)
 ctx.lineTo(lo-6,d);ctx.closePath()
}
function drawGrid(c,t){
 const dt=t-c.at
 if(dt>=c.life||t<c.open)return
 const {angle,d,lo,hi,seed}=c
 ctx.save();ctx.translate(240,135);ctx.rotate(angle)
 if(dt<0){
  const lit=clamp((t-c.open)/.054),lock=clamp(1+dt/.142)
  const tip=mix(lo,hi,ease(lit))
  line(lo,d,tip,d,'#1f000d',1.28,.65)
  line(lo,d,tip,d,'#ff1532',.63+lock*.21,.93)
  line(lo,d,tip,d,'#ffa183',.26,.23+lock*.74)
  line(lo,d,lo+6,d,'#ff6a50',1.35,.84)
  if(lit<1){
   line(max(lo,tip-32),d,tip,d,'#ff3528',1.18)
   line(max(lo,tip-12),d,tip,d,white,.6)
   if(!lowFX)flare(tip,d,16,'#ff1529',.84)
  }else{
   line(hi-6,d,hi,d,'#ff8869',1.22,.91)
   let z=mix(lo,hi,mod(seed+(t-c.open)*1.35,1))
   line(z-8,d,z+2,d,'#ff9c8a',.63,.9)
  }
 }else{
  // No trail. The full blade exists for just over one simulation hit window.
  const age=dt/c.life,amp=1-.61*age*age
  for(let [m,r,shift,col] of [[.22,2.55,.21,'#680024'],[edgeHalf,edgeLift,0,'#ff2540'],[.03,.56,-.84,'#ff9e54'],[.025,.97,.17,'#fffef6']]){
   ctx.beginPath();knifePath(lo,hi,d+shift*amp,m*amp,r*amp);ctx.fillStyle=col;ctx.fill()
  }
  if(!lowFX){
   ctx.globalCompositeOperation='lighter'
   const z=mix(lo,hi,.28+.34*seed+.17*age)
   flare(z,d,62,'#ff3525',.88)
   line(z-31,d-.6,z+46,d+.2,white,.7,.9)
   for(let j=0;j<8;j++){
    let k=c.i*37+j*5,x=mix(lo,hi,rnd(k)),y=d+(j%2?1:-1)*(.91+3*rnd(k+1))
    line(x,y,x+4+31*rnd(k+3),y-.42,j%2?white:'#ff8542',.42,.89)
   }
  }
 }
 ctx.restore()
}
function gridFocus(){
 let visible=false,inside=true
 for(const c of cuts){
  if(c.at+c.hold<=fxNow)continue
  const r=edgeDistance(c,p.x,p.y)
  if(r<7)visible=true
  if(r<0)inside=false
 }
 if(!visible)return
 circle(p.x,p.y,2.46,ink);circle(p.x,p.y,1.7,gold);circle(p.x,p.y,.68,white)
 circle(p.x,p.y,3.6,inside?'#40ffc4':'#ff463b',.8)
}

function cutDistance(c,x,y,t){
 if(c.k===2)return edgeDistance(c,x,y)
 if(c.k===3)return abs((y-c.y)*cos(c.angle)-(x-c.x)*sin(c.angle))-c.w
 let u=(t-c.at)*4/c.hold,d=1e4
 for(let i=0;i<4;i++)if(u>=i&&u<i+1.76){
  const a=c.nodes[i],b=c.nodes[i+1]
  d=min(d,seg(x,y,a.x,a.y,b.x,b.y)-c.w)
 }
 return d
}
function updateCuts(t){
 let k=variant(t)
 if(k!==cutMode){
  cutMode=k;cuts=[];cursor=0;slashes=[];zones=[];marks=[];bullets=[];man=null
  while(cursor<score[k].length&&score[k][cursor].at<t-.017)cursor++
 }
 if(!k)return
 while(cursor<score[k].length&&score[k][cursor].open<=t)cuts.push(prepareCut(score[k][cursor++]))
 while(cuts.length&&cuts[0].at+(k===2?flashLife:cuts[0].hold+.34)<t)cuts.shift()
}
function judgeCuts(t){
 const k=cutMode
 for(const c of cuts){
  const age=t-c.at
  if(age<0)continue
  if(k===2){
   if(age>=c.hold)continue
   if(!c.fired){
    c.fired=true
    if(c.accent){
     trauma=max(trauma,c.rank===0?.42:.3)
     if(!rebuilding)blip(c.rank===0?1230:870,95,.068,.023,'triangle')
    }
   }
   const r=edgeDistance(c,p.x,p.y)
   if(r<0)hit();else if(r<1.05)graze(c)
   continue
  }
  if(!c.fired){
   c.fired=true
   trauma=max(trauma,c.accent?.55:k===1?.42:.29)
   if(!rebuilding){
    if(k!==3||c.accent)blip(540,65,.103,k===3?.029:.044,'triangle')
    if(k===3)streak(c.x,c.y,c.accent?30:13,c.color,175)
    if(k===1)for(let a of c.nodes.slice(1,4))streak(a.x,a.y,9,'#ff3b58',157)
   }
  }
  if(age>=c.hold)continue

  const dist=cutDistance(c,p.x,p.y,t)
  if(dist<0)hit();else if(dist<5)graze(c)
  if(k===1&&bullets.length){
   for(let b of bullets)if(!b.dead&&cutDistance(c,b.x,b.y,t)<5)b.dead=true
  }
 }
}
function cutRunner(t){
 const c=cuts.findLast(s=>s.at<=t)||cuts[0]
 if(!c)return null
 let f=clamp((t-c.at)/c.hold)*4,j=min(3,floor(f)),u=f-j,a=c.nodes[j],b=c.nodes[j+1],v=b.x-a.x
 return {x:clamp(mix(a.x,b.x,u),9,471),y:mix(a.y,b.y,u),h:f>0&&f<4?39:45,
  flip:v>0,active:f>0&&f<4,a:sin(PI*u)*atan2(b.y-a.y,abs(v))*Math.sign(v)*.77,ghost:false}
}

// The highlighted boundaries below share coordinates with cutDistance.
function blade(x,y,X,Y,c,w,a,seed,dir=1){
 if(a<.01)return
 const L=hypot(X-x,Y-y)
 ctx.save();ctx.translate(x,y);ctx.rotate(atan2(Y-y,X-x))
 if(dir<0){ctx.translate(L,0);ctx.scale(-1,1)}
 rect(0,-w,L,2*w,c,.29*a)
 laser(0,0,L,0,c,5.5*w,a*(lowFX?.54:1))
 for(let side of [-1,1]){
  line(0,w*side,L,w*side,c,.8,.96*a)
  line(0,w*side*.71,L,w*side*.71,white,.5,.86*a,[45,2,9,2])
 }
 ctx.beginPath();ctx.moveTo(0,-w*.16);ctx.lineTo(L*.64,-w*.39)
 ctx.lineTo(L,0);ctx.lineTo(L*.28,w*.35);ctx.lineTo(0,w*.22);ctx.closePath()
 ctx.fillStyle='#fffef0';ctx.globalAlpha=a;ctx.fill();ctx.globalAlpha=1
 if(!lowFX){
  for(let j=0;j<16;j++){
   const k=seed*121+j*7,d=rnd(k)*L,v=(rnd(k+1)-.5)*5*w*(1.45-a)
   line(d,v,d+rnd(k+2)*L*.17,v*1.13,j%3?white:c,j%4?.37:1.03,a*.91)
  }
  bolt(0,1,L,0,seed*747,c,.65,a*.82)
 }
 ctx.restore()
}
function drawW(c,t){
 let u=(t-c.at)/c.hold,g=clamp((t-c.open)/(c.at-c.open)),color=c.accent?'#fe234b':'#ff4066'
 for(let j=0;j<4;j++){
  let a=c.nodes[j],b=c.nodes[j+1],h=u*4-j
  if(h<0){
   line(a.x,a.y,b.x,b.y,'#ff2045',c.w*2,.11+.16*g)
   const angle=atan2(b.y-a.y,b.x-a.x),sx=-sin(angle)*c.w,sy=cos(angle)*c.w
   for(let s of [-1,1])line(a.x+s*sx,a.y+s*sy,b.x+s*sx,b.y+s*sy,color,.64,.93,[4,1.2])
   line(a.x,a.y,b.x,b.y,white,.63,.56+.41*g)
   for(let v=0;v<4;v++){
    let f=mod(v*.25+(t-c.open)*1.35,1)
    ember(mix(a.x,b.x,f),mix(a.y,b.y,f),5,1.6,gold,.95,angle)
   }
   if(j<3){circle(b.x,b.y,5+10*(1-g),color,.8);ember(b.x,b.y,5.6,5.6,white,.95,PI/4)}
  }else{
   let a1=clamp(1-max(0,h-1)*.09)*clamp(1-(t-c.at-c.hold)/.213)
   blade(a.x,a.y,b.x,b.y,color,c.w,a1,c.i*4+j)
   if(h<2.7&&!lowFX){
    const u=clamp(h),x=mix(a.x,b.x,u),y=mix(a.y,b.y,u)
    bolt(a.x,a.y,x,y,c.i*5+j,'#fff1ce',.95,a1)
    flare(x,y,86,'#ff6e41',a1)
   }
   if(h<2.7){flare(b.x,b.y,63,color,clamp(1.4-h*.5));circle(b.x,b.y,4+h*13,color,.72,clamp(1-h*.41))}
  }
 }
}
function drawRiff(c,t){
 let age=t-c.at,w=c.w,lead=c.at-c.open,u=clamp(1+age/lead),dir=c.i%2?-1:1
 const color=c.color
 ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.angle)
 if(age<0){
  const col=u>.7?'#ff744e':c.accent?'#ffcd70':'#ff5690'
  rect(-600,-w,1200,w*2,col,.054+.152*u)
  for(let s of [-1,1]){
   line(-600,w*s,600,w*s,col,.52+.42*u,.47+.52*u,[8,1.5])
   let pos=(1-u)*360
   line(s*pos,0,s*(pos+67),0,white,.94,u)
   for(let j=0;j<8;j++)ember(s*(pos+j*12),s*w,5,.9,col,.92-j*.085,0)
  }
  line(-600,0,600,0,col,.72,.93)
  if(u>.55)line(-600,0,600,0,white,.42,u,[9,6])
  let radius=6+(1-u)*16
  circle(0,0,radius,col,.85,.88)
  for(let j=0;j<4;j++)arc(0,0,radius+2,j*PI/2+u*2,j*PI/2+u*2+.74,white,.74,.82)
  ember(0,0,3,3,white,u,PI/4)
 }else{
  let a=clamp(1-max(0,age-c.hold)/.265)**1.36
  if(a>.015){
   blade(-505,0,505,0,color,w,a,c.i,dir)
   let x=dir*(age*4170-210)
   flare(x,0,174,color,a);flare(0,0,72,white,.74*a)
   if(!lowFX){
    for(let i=0;i<26;i++){
     let d=c.i+i*15,x=rnd(d)*930-465,y=(rnd(d+3)-.5)*188*age*2
     line(x,y,x+dir*(12+42*rnd(d+4)),y*1.17,i%2?white:color,i%3?.66:1.45,a)
    }
   }
  }
 }
 ctx.restore()
}
function paintCuts(t){
 if(!cutMode)return
 rect(0,0,480,270,'#040718',cutMode===2?.32:.14)
 for(let c of cuts)if(c.k===1)drawW(c,t);else if(c.k===2)drawGrid(c,t);else drawRiff(c,t)
 if(cutMode===1){
  const m=cutRunner(t)
  if(m?.active){
   flare(m.x,m.y,54,red,.96)
   actor(5,m.x,m.y,m.h,1,m.a,m.flip)
  }
 }
}
function enter(n){
 if(n===124&&N===123&&!connected){hit(true);if(mode==='lost')return}
 let prev=N<0?'':pat
 if(featherPhrase(n))gateGraze=Array.from({length:6},()=>({}))
 N=n;step=-1;pat=BOOK[n]?.[1]||'';beat=-1;credit=0;track=[];man=null;slashes=[];marks=[];zones=[]
 if([5,32,37,39,40,64,90,92,93,108,115,116,123,124].includes(n))bullets=[]
 if(!rebuilding&&cps.includes(n)&&difficulty!==2){
 cp=n;if(n>0){saved=cp;save();p.hp=max(p.hp,n%16===0||n===92?3:2)}}
 if(n===125||n===152||n===161||n===177)blip(n===161?590:270,80,.21,.044,'triangle')
 if(n===124){$('tools').classList.add('cinema');$('touch').hidden=true;blip(90,30,1,.13);streak(320,145,125,cyan,130)}
 aim={x:clamp(p.x,64,416),y:clamp(p.y,64,206)}
 let dir=p.y>135?-1:1
 lock={x:clamp(p.x+65*(p.x>240?-1:1),70,410),y:clamp(p.y+dir*42,74,196),old:prev.startsWith('C4')&&!prev.includes('示')?prevBox:null}
 if(n>=108&&n<=114){lock.x=clamp(p.x+(n>=112?-1:1)*48,90,390);lock.y=clamp(p.y+dir*30,76,194)}
 prevBox={x:lock.x+(n>=112?44:-44),y:lock.y}
 if(pat.includes('B')&&!(n>=74&&n<88)){
 let flip=n%2===1,side=flip?0:480,y=p.y
 const add=(x1,y1,x2,y2,b,d= .91,ghost=false)=>slashes.push({x1,y1,x2,y2,b,d,ghost:ghost||pat.includes('空'),vx:x2-x1,vy:y2-y1})
 if(pat.startsWith('B3')){add(side,33,aim.x,232,2,1);return}
 add(side,y,480-side,y,2)
 if(pat.startsWith('B2')||pat.startsWith('B4')){
 let ret=y+dir*48
 add(480-side,ret,side,pat.startsWith('B4')?clamp(y-dir*24,35,235):ret,5,.97,easy()||pat.includes('半'))
 }}
}
// Fixed subdivisions keep the stream spacing independent of the graphics frame rate.
let step=-1,trauma=0,chain=0,chainAge=0,burstAt=-99,fxNow=0,flow=0,tx=0,ty=0,still=0,spawnNo=0
const hard=()=>difficulty===2
const colors=['#30ddff','#609bff','#c385ff','#ff498c','#ffe282','#77ffe1','#ff684f','#effaff']
const weight=()=>[.76,1,1.21][difficulty]
function pellet(x,y,a,v,c,r=1.6,kind=0,turn=0,acc=0,life=6,ghost=false){
 if(bullets.length>=1750)return
 const d=hard()?1.13:easy()?.91:1
 const vx=cos(a)*v*d,vy=sin(a)*v*d
 bullets.push({x,y,vx,vy,r,c,kind,turn,acc,life,ghost,age:0,id:spawnNo++,x0:x,y0:y})
}
function mist(x,y,alpha,v,c,n,span,spin=0,r=1.64,shape=0,acc=0,life=5.8){
 let count=round(n*weight())
 for(let j=0;j<count;j++){
 const k=j/count-.5
 pellet(x,y,alpha+k*span,v,c,r,shape,spin,acc,life)
 }
}
function tickBeat(b){
 beat=b
 if(N>=124)return
 if(pat.includes('A3')&&(b===0||b===4&&!pat.includes('单'))){
 let list=[]
 for(let j=0;j<8;j++){let first=pat.includes('夹')?[0,2,5,7].includes(j):j%2===N%2
 if(first!==(b===0)||pat.includes('B')&&abs(30+j*60-aim.x)<92)continue;list.push(30+j*60)}
 marks.push({kind:'column',list,b})
 }
 if((b===2||b===6)&&marks.length){trauma=max(trauma,.47);blip(140,42,.25,.055,'triangle')}
 for(let s of slashes)if(s.b===b){blip(340,45,.28,.11,'triangle');streak(s.x1,s.y1,24,red,112);trauma=max(trauma,.54)}
 if(pat.startsWith('C4')&&b===6){blip(130,32,.35,.12);trauma=.92}
 if(puppets(T(N)+b*B)&&b%2===1){
  trauma=max(trauma,.36);blip(1390,290,.096,.029,'triangle')
 }
 if(b===0&&N%4===0){burstAt=T(N);trauma=max(trauma,.36)}
}
// Lin Ji sets the trajectory of whole groups. The same bullet survives each snap.
const puppets=t=>t>=253&&t<275
const pullAt=i=>T(74)+(i*2-1)*B
const pullName='林霁  /  牵丝'
let stringBeat=-1,stringsOn=false,knots=[]
function resetStrings(){stringsOn=false;stringBeat=-1;knots=[]}
function threadHand(t){
 const [x,y]=bossPoint(t)
 const ph=mod((t-pullAt(0))/(t>=pullAt(16)?B:2*B),1)
 const action=sin(PI*clamp((ph-.64)/.36))*.18-.22*Math.exp(-ph*10)
 const a=.055*sin(t*3.5)+action
 const h=143,lx=-46,ly=-52
 return {x:x+lx*cos(a)-ly*sin(a),y:y+lx*sin(a)+ly*cos(a),a,h}
}
function sendThreads(i,now){
 const at=pullAt(i),second=i>=16&&i<24?at+B:0
 const side=i%2===0?1:-1,burst=i>=8&&i<16
 const {x:hx,y:hy}=threadHand(now)
 const shape=i%4
 const send=(x,y,angle,speed,rot,index,leader)=>{
  const count=bullets.length
  const hue=rot>0?0:2
  pellet(x,y,angle,speed,hue,leader?2.13:1.51,leader?2:1,0,0,3.6)
  if(bullets.length===count)return
  const b=bullets.at(-1)
  b.command={at,rot,second,phase:0,leader,index}
 }
 if(!burst){
  // Parallel rain, split directions, then crossed waves with a second pull.
  const n=round((i<8?30:33)*weight())
  const offset=sin(i*1.72)
  for(let j=0;j<n;j++){
   let x=14+451*j/(n-1),d=i<4?side:(j%2?side:-side)
   if(abs(x-135-73*offset)<16)continue
   const handed=(j%6<3?1:-1)*side
   const rot=handed*(i<4?PI/2:i<8?1.19:1.42)
   for(let r=0;r<4;r++){
    let y=d>0?-6+9*r:276-9*r
    const speed=104+50*(1+sin(.48*j+i*.91))+r*3.8
    send(x,y,d*PI/2+(i>=16?.18*sin(i+j*.34):0),speed,rot,j,r===3&&j%3===0)
   }
  }
 }else{
  // Silk fans fired from the palm, first flying straight, then folding inwards.
  const n=round(31*weight()),tilt=.22*sin(i*1.9)
  for(let k=0;k<n;k++){
   const a=(k/(n-1)-.5)*2.74
   const rot=(k<n/2?1:-1)*(shape<2?1.14:1.55)
   for(let r=0;r<4;r++){
    const speed=94+28*r+24*cos(5*a+i*.74)
    send(hx+cos(PI+a)*r*5,hy+sin(PI+a)*r*5,PI+a+tilt,speed,rot,k,r===3&&k%3===0)
   }
  }
 }
}
function puppetry(t){
 if(!puppets(t)){if(stringsOn)resetStrings();return}
 if(!stringsOn){
  stringsOn=true;bullets=[];slashes=[];marks=[];man=null
  stringBeat=max(0,floor((t-pullAt(0)+2*B)/(2*B)))
 }
 while(stringBeat<=24&&pullAt(stringBeat)-2*B<=t+.00001){
  sendThreads(stringBeat,t);stringBeat++
 }
 knots=knots.filter(o=>t-o.t<.292)
}
function snap(b,t){
 const w=b.command
 if(!w||w.phase===2)return
 const delta=w.at-t
 if(delta>0)return
 let a=w.rot,s=w.phase===0?.81:1.12
 const v=hypot(b.vx,b.vy)
 const next=atan2(b.vy,b.vx)+a
 if(w.leader&&b.x>0&&b.x<480&&b.y>0&&b.y<270){
  knots.push({x:b.x,y:b.y,t:w.at,c:b.c,vx:b.vx/v,vy:b.vy/v,nx:cos(next),ny:sin(next)})
 }
 b.vx=cos(next)*v*s;b.vy=sin(next)*v*s
 b.c=w.phase===0?(a>0?3:5):4;b.kind=w.leader?0:2
 if(w.phase===0&&w.second){w.phase=1;w.rot=-a*1.21;w.at=w.second}
 else w.phase=2
}
function conduct(t){
 const hand=threadHand(t)
 let phase=mod(t-pullAt(0),2*B)
 if(t>=pullAt(16))phase=mod(phase,B)
 const k=Math.exp(-phase*10)
 const cast=clamp((phase-(t>=pullAt(16)?B:2*B)+.26)/.26)
 flare(hand.x,hand.y,41+k*57,cyan,.72)
 circle(hand.x,hand.y,1.9,white)
 circle(hand.x,hand.y,10+34*(1-k),cyan,.82,k*.78)
 arc(hand.x,hand.y,11+7*(1-cast),t*6,t*6+5,white,.53,.87)
 const rays=lowFX?4:12
 let used=0
 for(const b of bullets){
  const w=b.command
  if(!w||!w.leader||w.phase===2||b.x<0||b.x>480||b.y<0||b.y>270)continue
  const lead=w.at-t
  if(lead<=0||lead>.37)continue
  const a=1-lead/.37,c=w.rot>0?'#77ecff':'#eea3ff'
  if(used++<rays){
   ctx.beginPath();ctx.moveTo(hand.x,hand.y)
   const r=mod(w.index,5)
   ctx.quadraticCurveTo((hand.x+b.x)*.5,(hand.y+b.y)*.5+(r-2)*32*(1-a),b.x,b.y)
   ctx.strokeStyle=c;ctx.globalAlpha=(.23+.56*a)*sin(PI*a*.61);ctx.lineWidth=.39+.24*a;ctx.stroke();ctx.globalAlpha=1
   const u=ease(a)
   ember(mix(hand.x,b.x,u),mix(hand.y,b.y,u)+2*u*(1-u)*(r-2)*32*(1-a),2.6,1.3,white,.9*a,PI/4)
  }
  const theta=atan2(b.vy,b.vx)+w.rot
  let X=b.x+cos(theta)*11,Y=b.y+sin(theta)*11
  line(b.x,b.y,X,Y,c,.64,a)
  for(let d of [-1,1])line(X,Y,X-3*cos(theta+d*.67),Y-3*sin(theta+d*.67),white,.66,a)
  circle(b.x,b.y,4.1-(a*.7),white,.71,a)
 }
 for(const o of knots){
  const u=clamp((t-o.t)/.292),col=colors[o.c]
  const w=1-u,L=22*w
  line(o.x-o.vx*L,o.y-o.vy*L,o.x,o.y,col,1.03,w)
  line(o.x,o.y,o.x+o.nx*min(22,42*u),o.y+o.ny*min(22,42*u),white,.88,w)
  ember(o.x,o.y,4*w,4*w,white,w,PI/4)
  if(!lowFX)flare(o.x,o.y,13*w,col,w)
 }
}

function bossPoint(t){return [365+26*sin(t*.83)+6*cos(t*1.71),120+23*sin(t*1.35)]}
function spray(j,t){
 step=j
 if(t<28||puppets(t))return
 if(cutMode===1){
  if(j%2===0){
   let [x,y]=bossPoint(t)
   if(j%8===0)mist(x-15,y-5,atan2(p.y-y+5,p.x-x+15)+.045,139,3,5,.45,0,1.7,2)
   for(let i=0;i<8;i++)pellet(x-15,y-5,PI+(i-3.5)*.27+sin(t*4)*.48,84,i%2?5:0,1.58,1,.28*cos(t*2),.071,4)
  }
  return
 }
 if(N>=123||N<3||N>=32&&N<37||N===39||N>=90&&N<92||N===115)return
 let A=pat.slice(0,2),l=N*32+j,b=j/4,tau=l*B/4,w=weight(),[xx,yy]=bossPoint(t),x=xx-25,y=yy-12
 if(N===8){const g=ease((t-28)/1.33);x=xx-mix(4.4,25,g);y=yy-mix(2.4,12,g)}
 let sign=N%2?1:-1,ghost=N<5||N===37||N===38||N===92
 if(N===3||N>=37&&N<39){
 if(j%2===0)mist(x,y,PI+sin(tau*1.7)*.72,89,0,8,1.2,0,1.4,1)
 }else if(N<32){
 if(N<10){
 // Six rotating rain bands, each with a bright lead bead.
 let a=1.95+.8*cos(tau*1.41)
 for(let i=0;i<(hard()?8:6);i++){
 let h=a+i*.42
 pellet(x,y,h,83+8*sin(i*3.13),i%2?0:5,j%4===0?2.35:1.55,1,.27*sin(tau),.047)
 if(j%4===0)pellet(x,y,h+.07,69,1,1.38,0,.27*sin(tau))
 }
 if(j%8===0)mist(x,y,PI,65,2,23,3,.09,1.32,0)
 }else if(A==='A1'){
 // Undulating staggered curtains and a counter-moving stream.
 if(j%4===0){
 let a=round(37*w)
 for(let i=-3;i<a+5;i++){
 let X=i*480/a+4*sin(tau*2+i*.27),u=tau*2.3+X*.028
 if(abs(X-177-100*sin(tau*.98))<22)continue
 pellet(X,-8-13*(1+sin(u)),PI*.5+.24*sin(tau),98+17*cos(u),i%5===0?5:0,1.6,1,.1*sin(u*.41))
 }}
 if(j%2===0)for(let i=-2;i<=2;i++)pellet(x,y,PI+sin(tau*2)*.61+.13*i,118,2,1.8,0,-.13)
 }else if(A==='A2'){
 // Nested chrysanthemum fronts; variable lobes, curl and phase.
 if(j%6===0){
 let u=(N%2?230:280)+52*sin(tau*.53),v=127+24*cos(tau),count=round(64*w)
 for(let i=0;i<count;i++){
 let a=TAU*i/count+j*.036,petal=cos(5*a+tau*1.92)
 if(cos(a-PI-sin(tau)*.5)>.981)continue
 pellet(u,v,a,56+petal*18,petal>.56?3:j%12===0?2:0,petal>.56?2:1.45,petal>.56?2:0,.39*sign,.11,4.8)
 }}
 if(j%3===0)mist(x,y,PI+.72*sin(tau*3.7),128,5,5,.46,-.21,1.45,1)
 }else{
 if(j%2===0)for(let i=0;i<7;i++){
 let a=PI+.68*sin(tau*1.9)+.22*(i-3)
 pellet(x,y,a,101,i%2?0:1,1.6,1,.34*sin(tau*.71))
 }
 for(let s of [-1,1])if(j%4===0)mist(224+s*198,255,-PI/2-s*.55,67,2,17,1.38,.36*s,1.55,2)
 }
 }else if(N<90){
 if(N>=88){
 if(j%4===0&&N===88)mist(x,y,PI,67,0,28,3.4,.35,1.4,1)
 return
 }
 let group=N<48?0:N<56?1:N<64?2:N<72?3:N<80?4:5
 // Same charge lane, different water choreography in every phrase group.
 if(group===0||group===3){
 if(j%4===0)for(let i=0;i<24;i++){
 let x0=i*21,fromTop=N%2===0,yy=fromTop?-8:278
 pellet(x0,yy,(fromTop?PI/2:-PI/2)+.19*sin(tau*2+x0*.04),71+14*cos(x0*.07+tau),i%3?1:5,1.44,0,0)
 }
 let arms=group===3?10:8
 for(let i=0;i<arms;i++){
 let a=PI+sin(tau*1.64)*.37+(i-(arms-1)*.5)*.25
 pellet(x,y,a,90+13*sin(tau*2),i%3===0?3:i%2?5:0,j%4===0?2.15:1.52,j%4===0?2:1,.27*cos(tau*.9),.06)
 }
 if(j%4===0)mist(x,y,PI-j*.023,97,2,30,2.89,-.17,1.42,0)
 }else if(group===1||group===4){
 for(let s of [-1,1]){
 let xx=234+121*s,yy=135+106*s
 for(let i=0;i<6;i++){
 let a=-s*(.48+i*.43+sin(tau*1.9)*.58)
 pellet(xx,yy,a,72+8*cos(tau*4),i%2?2:s===1?3:0,1.62,i%3?1:2,.26*s)
 }}
 if(j%8===0)mist(x,y,PI,95,5,22,2.8,.11,1.5,0)
 }else{
 if(j%3===0){
 let count=round((group===5?39:31)*w)
 for(let i=0;i<count;i++){
 let x0=i*480/count,z=sin(tau*2+x0*.026),fromTop=i%2||group===2
 if(abs(x0-210-131*sin(tau*1.2))<19)continue
 pellet(x0,fromTop?-6:272,(fromTop?PI/2:-PI/2)+z*.36,85+15*z,fromTop?0:3,1.56,1,.16*z)
 }}
 if(j%2===0)mist(x,y,PI+.41*cos(tau*3.34),111,group===2?1:2,9,1.52,.24*sin(tau),1.7,2)
 }
 if(A==='B3'&&j>=13&&j<=19&&j%2===1)mist(aim.x,240,-PI/2,93+(j-14)*5,3,26,2.78,.13*sign,1.44,1)
 if(j%8===0&&group>=3)mist(466,135,PI+.26*sin(tau),136,5,10,1.57,-.14,1.58,1)
 }else{
 // Feather constellations. Distinct pulse grammar after the fusion.
 if(A==='C1'){
 for(let s of [-1,1])for(let i=0;i<(hard()?7:5);i++){
 let a=PI+s*(sin(tau*2.3)*.45+.13+i*.21)
 pellet(340,135+16*sin(tau),a,86+16*i%17,i===2?4:s<0?0:2,1.5,2,-s*.28,.066,4.2)
 }
 if(j%4===0)mist(340,135,PI,88,7,24,3.9,sign*.3,1.27,0)
 }else if(featherPhrase(N)){plumageBurst(j,t)
 }else if(A==='C2'||A==='C3'){
 if(j%4===0){
 let count=round(56*w),v=A==='C2'?82:73
 for(let i=0;i<count;i++){
 let a=TAU*i/count+j*.03,r=sin(a*6-tau*2)*.55
 pellet(300+64*cos(tau*.6),135+36*sin(tau*.65),a,v+r*36,r>.27?4:i%2?2:0,1.56,r>.27?2:0,sign*.32,.09,4.2)
 }}
 if(A==='C3'&&j%2===0)mist(0,135,cos(tau*2.4)*.5,92,3,6,1.1,0,1.4,1)
 }else if(A==='C4'){
 if(j<20&&j%3===0)for(let i=0;i<48;i++){
 let a=TAU*i/48+.045*j
 let s=150+55*abs(cos(a))
 pellet(lock.x+s*cos(a),lock.y+s*sin(a),a+PI+.42*sign,88,i%3===0?4:i%2?2:0,1.6,2,-.47*sign,0,1.82)
 }}
 }
 if(ghost)for(let h=bullets.length-1;h>=0&&bullets[h].age===0;h--)bullets[h].ghost=true
}
function flight(t,dt,f){
 const clear=N===31||N===89||N===114||N===122
 let sub=clamp(floor(f*4),0,31)
 while(step<sub)spray(step+1,t)
 let safe=N>=92&&zones.find(z=>z.type==='box'),width=easy()?22:hard()?8:13
 let alive=0
 for(let i=0;i<bullets.length;i++){
 let b=bullets[i]
 if(b.dead)continue
 if(b.command)snap(b,t)
 let a=b.turn*dt,h=1+b.acc*dt-.5*a*a,v=b.vx
 b.vx=h*v-a*b.vy;b.vy=h*b.vy+a*v
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.age+=dt
 if(b.age>b.life||b.x< -42&&b.vx<0||b.x>520&&b.vx>0||b.y< -50&&b.vy<0||b.y>308&&b.vy>0)continue
 let cut=false
 if(safe&&abs(b.y-safe.y)<width&&N<108&&b.x<225&&b.vx<0)cut=true
 if(N>=108&&safe&&safe.w<480&&abs(b.x-safe.x)<19&&abs(b.y-safe.y)<17)cut=true
 if(pat.startsWith('C2')&&zones.some(z=>abs(b.x-z.x)<(z.type==='plumes'?52:43)&&abs(b.y-z.y)<(z.type==='plumes'?z.h*.48:18)))cut=true
 if(marks.length&&marks.some(m=>m.kind==='column'&&f-m.b>1.3&&f-m.b<3)&&abs(b.x%60-30)<9&&b.vy<0)cut=true
 for(let s of slashes)if(s.q>=0&&s.q<=2.56&&seg(b.x,b.y,s.x1,s.y1,s.x,s.y)<(hard()?18:24)){cut=true;if(!lowFX)streak(b.x,b.y,2,colors[b.c],58);break}
 if(cut)continue
 if(clear)b.life=min(b.life,b.age+max(0,(7.75-f)*B))
 let dist2=(p.x-b.x)**2+(p.y-b.y)**2
 if(!b.ghost&&b.age>.21&&b.age<b.life-.12){
 if(dist2<(b.r+1.7)**2)hit()
 else if(dist2<(b.r+6.1)**2)graze(b)
 }
 bullets[alive++]=b
 }
 bullets.length=alive
}

function seg(x,y,a,b,c,d){let i=c-a,j=d-b,q=clamp(((x-a)*i+(y-b)*j)/(i*i+j*j||1));return hypot(x-a-i*q,y-b-j*q)}
function graze(o){if(p.inv>0||o.grazed)return;o.grazed=true;credit++;chain++;chainAge=2.25;stats.graze++;if(stats.graze%4===0){p.energy=min(6,p.energy+1);blip(p.energy===6?820:420,1010,.1,.025)}streak(p.x,p.y,3,gold,28)}
function moveMan(f){
 man=null
 for(let s of slashes){
 let q=(f-s.b)/s.d
 let active=q>=0&&q<=1,fly=clamp(q)
 s.x=s.x1+s.vx*fly;s.y=s.y1+s.vy*fly;s.q=q
 if(f>=s.b-2&&f<=s.b+s.d+1.5){
 man={x:active?s.x:clamp(s.x,28,452),y:s.y,h:active?34:45,a:active?atan2(s.vy,abs(s.vx))*Math.sign(s.vx):0,flip:s.vx>0,active,ghost:s.ghost}
 if(!active&&q>1)man.flip=!man.flip}
 if(active&&!s.ghost){
 let h=hypot(s.vx,s.vy),dx=s.vx/h*15,dy=s.vy/h*15
 let d=seg(p.x,p.y,s.x-dx,s.y-dy,s.x+dx,s.y+dy)
 if(d<=12)hit();else if(d<20)graze(s)
 }}
}
let gateGraze=[]
const featherPhrase=n=>n>=100&&n<104
const plumage=['#73edff','#cd8aff','#ffcb75']
function volleyGap(group,index){
 const sign=aim.y>135?-1:1
 const offset=group?52-index*13:10+index*13
 return aim.y+sign*offset
}
function featherFlight(f){
 for(let group=0;group<2;group++){
  const g=f-4*group
  if(g<0)continue
  for(let id=0;id<3;id++){
   const fire=1.5+group*4+id*.5,age=(f-fire)*B
   const x=488-age*488,y=volleyGap(group,id),h=easy()?62:hard()?34:42
   if(x< -22)continue
   zones.push({type:'plumes',x,y,h,id,group,fire,age,live:x<=480})
   if(abs(x-p.x)<8.7){
    const dist=h*.5-abs(p.y-y)-2.3
    if(dist<0)hit();else if(dist<5)graze(gateGraze[group*3+id])
   }
  }
 }
}
function plumageBurst(j,t){
 const k=j%16
 if(k!==6&&k!==8&&k!==10)return
 const group=floor(j/16),id=(k-6)/2,sgn=(N+group)%2?-1:1
 const count=round(98*weight()),cx=326+48*cos(t*1.43),cy=129+36*sin(t*2.31)
 const y=volleyGap(group,id)
 for(let i=0;i<count;i++){
  const a=TAU*i/count+sgn*id*.086+t*.076
  const fan=cos(6*a+sgn*id*.27)
  const speed=94+fan*32+id*7
  pellet(cx,cy,a,speed,i%5===0?7:[0,2,4][id],1.47,fan>.27?2:1,sgn*(.25+id*.08),.065,2.32)
 }
 trauma=max(trauma,.26+id*.065)
 if(!rebuilding){streak(471,y,13,plumage[id],125);blip(920+id*141,178,.083,.038,'triangle')}
}
function quillRush(z,t){
 const {x,y,id,age,h}=z,col=plumage[id]
 if(age<0){
  const x0=469-id*14,progress=clamp(1+age/.64)
  frame(x0,y,12,h,col,.42+.55*progress)
  text(String(id+1),x0,y,6,col,'center')
  for(const s of [-1,1]){
   line(x0-5,y+s*h/2,480,y+s*h/2,col,1)
   line(x0-57*progress,y+s*h/2,x0-5,y+s*h/2,col,.48,.82,[3,3])
  }
  return
 }
 const flareIn=clamp(1-age*7)
 if(!lowFX&&flareIn>0)flare(472,y,122,col,flareIn)
 for(let s of [-1,1]){
  const start=y+s*h/2
  laser(x,start,x,start+s*270,col,7.6,.91)
  line(x,start,x+50,start,col,.86,.8)
  flare(x,start,24,col,.85)
  for(let j=0;j<22;j++){
   const Y=start+s*(6.6+j*12.1)
   if(Y< -9||Y>279)break
   const d=rnd(j*37+id*6+s),l=57+31*d+id*5
   const turn=s*(.065+.085*d+.025*sin(t*31+j))
   art(j%5===4?'black':'quill',x+l*.47,Y,l,13.6,.95,PI+turn,false,1.07,45)
   line(x-3,Y,x+l*.71,Y+l*turn*.53,col,.79,.78)
   if(!lowFX){
    line(x-2,Y,x+13,Y+s*1.1,white,.66,.94)
    const u=mod(t*2.2+d,1)
    line(x+l*.65+22*u,Y,x+l+17*u,Y-.5,col,.62,.63*(1-u))
   }
  }
 }
 frame(x,y,15,h,col)
}

function birdZones(f){
 zones=[]
 const k=pat.slice(0,2),extra=easy()?16:hard()?-12:0
 function box(x,y,w,h,active,g=1,id=0){
 let live=active&&!pat.includes('空')&&!pat.includes('示')
 zones.push({type:'box',x,y,w,h,live,g,id})
 if(live&&(abs(p.x-x)>w/2-3||abs(p.y-y)>h/2-3))hit()
 }
 if(k==='C1'){
 let y=mix(aim.y,N===120?135:clamp(aim.y+(aim.y>135?-1:1)*(pat.includes('移')?78:57),60,210),ease((f-2)/4))
 box(240,y,512,(N<94?104:76)+extra,f>=2&&f<6.7,min(clamp((f+.2)/2),clamp((8-f)/1.3)))
 }
 if(featherPhrase(N))featherFlight(f)
 else if(k==='C2')for(let i=0;i<2;i++){
 let y=N===121?135-i*40:aim.y+(aim.y>135?-40:40)*i,x=488-(f-2-i*2)*B*320,h=68+extra
 if(x<-15)continue
 zones.push({type:'wall',x:min(474,x),y,h,live:x<=480,id:i})
 if(abs(x-p.x)<9&&abs(p.y-y)>h/2-3)hit()
 }
 if(k==='C3'){
 if(f<3&&track.length<=floor(f*2))track.push({x:p.x,y:p.y})
 if(f>=5&&f<7)for(let j=1;j<track.length;j++){
 let a=track[j-1],b=track[j],t=(f-5)*3-j+1
 if(t>=0&&t<1.45&&seg(p.x,p.y,a.x,a.y,b.x,b.y)<13)hit()}
 }
 if(k==='C4'){
 if(lock.old&&f<.74)box(lock.old.x,lock.old.y,88+extra,68+extra,true,1,2)
 if(f>=1){
 let second=f>6.77;let dest=second?prevBox:lock
 if(f<6.77||N!==114&&N!==119)box(dest.x,dest.y,88+extra,68+extra,f>=6&&f<6.76,clamp((f-1)/5),second?2:1)
 }}
 if(N===123){
 let x=mix(aim.x,300,ease(f/4)),y=mix(aim.y,135,ease(f/4))
 if(easy()){p.x=mix(p.x,x,.07);p.y=mix(p.y,y,.07)}
 if(!connected&&f>=6&&abs(p.x-300)<=44&&abs(p.y-135)<=34){connected=true;blip(340,1200,.7,.12);streak(p.x,p.y,70,gold,110)}
 zones.push({type:'goal',x,y,w:88,h:68,live:connected,g:1})
 }
}
function update(t,dt){
 trauma=max(0,trauma-dt*2.65);chainAge-=dt;if(chainAge<0)chain=0;let q=max(0,bar(t)),n=floor(q),f=(q-n)*8
 if(n!==N)enter(n)
 if(mode!=='play')return
 for(let s of sparks){s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=64*dt;s.life-=dt}
 sparks=sparks.filter(s=>s.life>0)
 if(N>=124)return
 updateCuts(t)
 puppetry(t)
 if(!cutMode&&(N<3||N>=32&&N<37||N===39||N===90||N===91||N===92||N===115)){p.x=mix(p.x,112,1-Math.exp(-dt*3));p.y=mix(p.y,135,1-Math.exp(-dt*3))}
 for(let k of ['inv','cd','dash','hurt','shock'])p[k]=max(0,p[k]-dt)
 const [x,y]=vector();p.slow=keys.ShiftLeft||keys.ShiftRight||gpSlow;p.moving=hypot(x,y)>.1
 if(x)p.facing=Math.sign(x)
 let v=p.slow?(cutMode===2?38:61):180
 if(!connected&&N>=3&&(cutMode||!(N>=32&&N<37||N===39||N>=90&&N<=92||N===115))){p.x=clamp(p.x+dt*(p.dash?p.dx*287.5:x*v),16,464);p.y=clamp(p.y+dt*(p.dash?p.dy*287.5:y*v),32,238)}
 if(t<28)return
 sampleVolley(t)
 if(cutMode)judgeCuts(t)
 if(cutMode>=2||mode!=='play')return
 if(t>=.546)while(beat<floor(f))tickBeat(beat+1)
 moveMan(f)
 if(N>=92)birdZones(f)
 for(let m of marks)if(m.kind==='column'&&f>=m.b+2&&f<m.b+3)for(let X of m.list){
 let d=abs(X-p.x);if(d<23)hit();else if(d<31)graze(m)}
 flight(t,dt,f)
}
function skydust(t,amount=70){
 for(let i=0;i<amount;i++){let x=mod(rnd(i+10)*510+t*(3+7*rnd(i)),502)-11,y=mod(rnd(i)*287-t*(4+11*rnd(i+5)),278)-4,s=rnd(i+31);pix(x,y,.35+s,.35+s,'#ffe79b',.67+.27*sin(t+i),t+i)}
}
function trail(x,y,X,Y,t){
 ctx.beginPath();ctx.moveTo(x,y)
 for(let i=1;i<=60;i++){let k=i/60;ctx.lineTo(mix(x,X,k),mix(y,Y,k)+sin(k*PI)*(18+sin(i*2.5+t*6)*2+sin(t+k*7)*6))}
 ctx.strokeStyle='#380d1b';ctx.lineWidth=1.6;ctx.stroke();ctx.strokeStyle='#f83948';ctx.lineWidth=.65;ctx.stroke()
}
function actor(id,x,y,h,alpha=1,rotate=0,flip=false){
 const im=sources['s'+id],w=h*im.width/im.height
 ctx.save();ctx.translate(x,y);ctx.rotate(rotate);if(flip)ctx.scale(-1,1);ctx.globalAlpha=clamp(alpha);ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore()
}
const standingHeight=26
function courier(t){
 let x=p.x,y=p.y,h=p.dash?21:standingHeight
 if(N>=116){
 let strength=clamp((N-116)/6)
 let u=1-mod(t*2.33,1)
 ctx.beginPath();ctx.moveTo(-1,230);ctx.quadraticCurveTo(x*.42,248+7*sin(t),x-4,y+4);ctx.strokeStyle='#ffb756aa';ctx.lineWidth=.65;ctx.stroke()
 let n=1-u
 circle(2*n*u*x*.42+x*n*n,u*u*230+2*n*u*(248+7*sin(t))+(y+4)*n*n,1.5,gold)
 if(connected){glow(300,135,85,white,.52);line(300,135,300,242,gold,3);glow(300,237,44,gold,.6)}
 }
 if(p.inv>0)circle(x,y,13.5+sin(t*7),gold,1,p.dash?1:.5)
 if(p.shock)circle(x,y,(.4-p.shock)*170,gold,2,p.shock*2.5)
 if(p.shock){let r=(.4-p.shock)*212;aperture(x,y,t,r,gold,p.shock*2.2);flare(x,y,r,gold,p.shock*2)}
 if(p.dash){laser(x,y,x-56*p.dx,y-56*p.dy,gold,7,p.dash*5);flare(x,y,42,gold,.6)}
 if(p.dash)for(let i=1;i<5;i++)actor(7,x-p.dx*i*6,y-p.dy*i*6,h,.44-i*.08,0,p.facing<0)
 for(let j=0;j<12;j++){
 const k=mod(t*1.88+rnd(j),1),xx=x-5*p.facing-k*(p.moving?26:5)*p.facing,yy=y+k*(12+6*rnd(j))
 line(xx,yy,xx-1.8*p.facing,yy+1,j%3?gold:white,.56,(1-k)*.91)
 }
 glow(x,y,20,gold,.24)
 actor(p.dash?7:6,x,y,h,p.hurt>0?.65:1,p.moving&&!p.dash?.21*p.facing:0,p.facing<0)
 circle(x,y,3.45,ink);circle(x,y,2.65,gold);circle(x,y,1.7,white);arc(x,y,10.2,0,TAU,gold,.58,.73);if(p.cd<=0)arc(x,y,11.4,t*3,t*3+2.4,white,.7,.94)
 if(p.slow)circle(x,y,6.1,white,.55)
 if(p.cd>0){ctx.beginPath();ctx.arc(x,y,8.5,-PI/2,TAU*(1-p.cd/1.4)-PI/2);ctx.strokeStyle=gold;ctx.lineWidth=1;ctx.stroke()}
 if(p.hurt>0&&!lowFX){rect(0,0,480,270,red,p.hurt*.58);frame(240,135,475,265,red)}
}
// One instanced draw for all live projectiles. Sprite local +X is direction of travel.
// Render target uses linear values, permitting hot highlights above 1 for bloom.
let prism,post,stars,postClock=0,heat=0,roll=0,flarePower=0
const bulletRGB=colors.map(x=>new THREE.Color(x))
function makePrism(){
 const geom=new THREE.InstancedBufferGeometry()
 geom.index=unit.index;geom.setAttribute('position',unit.attributes.position);geom.setAttribute('uv',unit.attributes.uv)
 for(const name of ['orbit','tint','style'])geom.setAttribute(name,new THREE.InstancedBufferAttribute(new Float32Array(1800*4),4).setUsage(THREE.DynamicDrawUsage))
 const mat=new THREE.ShaderMaterial({
 transparent:true,depthWrite:false,depthTest:false,premultipliedAlpha:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
 vertexShader:`
 attribute vec4 orbit,tint,style;
 varying vec2 v;
 varying vec4 c,k;
 void main(){
 vec2 forward=orbit.zw;
 v=vec2(uv.x*16.-11.,(uv.y-.5)*10.);
 c=tint;k=style;
 vec2 d=vec2(forward.x,-forward.y);
 vec2 xy=orbit.xy+vec2(1.,-1.)*style.x*(v.x*d+v.y*vec2(-d.y,d.x));
 gl_Position=vec4(xy/vec2(240.,-135.)+vec2(-1.,1.),0.,1.);
 }`,
 fragmentShader:`
 varying vec2 v; varying vec4 c,k;
 void main(){
 float kind=k.y; float l=length(v);
 float r=l;
 if(kind>.5)r=length(vec2((v.x+.24)*.61,v.y*1.06));
 if(kind>1.5)r=(abs(v.x)*.38+abs(v.y)*.94);
 float y=v.y+.014*k.z*v.x*v.x;
 float edge=1.-smoothstep(.98,1.24,r);
 float core=1.-smoothstep(.33,.82,r);
 float comet=exp(-abs(y)*3.4+min(v.x,0.)*.32)*smoothstep(-11.,-4.,v.x)*(1.-smoothstep(0.,1.,v.x));
 float aura=exp(-.26*l*l);
 float line=exp(-abs(y)*16.-abs(v.x)*.53);
 float cut=1.-smoothstep(1.12,1.75,r);
 vec3 pigment=c.rgb*(edge*1.09+comet*.72+line*.53+aura*.48+exp(-abs(r-.89)*9.)*.75);
 pigment+=vec3(1.,1.04,1.1)*core*1.8;
 if(k.w<0.)pigment=c.rgb*.9*(1.-smoothstep(.04,.24,abs(r-.89)))+.2*comet*c.rgb;
 gl_FragColor=vec4(pigment*c.a,cut*.91*c.a);
 }`})
 prism=new THREE.Mesh(geom,mat);prism.frustumCulled=false;prism.renderOrder=3010;scene.add(prism)
}
function showBullets(){
 const active=N>=3&&N<124&&!((N>=32&&N<37)||N===39||N===90||N===91)&&!!p&&(mode==='play'||mode==='test'||mode==='lost')
 if(prism)prism.visible=active
 if(!active)return
 let g=prism?.geometry.attributes,i=0
 for(let b of bullets){
 if(b.dead||b.x< -22||b.x>500||b.y< -18||b.y>290)continue
 let a=clamp(b.age*5.8)*clamp((b.life-b.age)*5),v=hypot(b.vx,b.vy),size=b.r*(1+.5*(1-clamp(b.age*4)))
 if(gl){
 let C=bulletRGB[b.c]
 g.orbit.setXYZW(i,b.x,b.y,b.vx/v,b.vy/v)
 g.tint.setXYZW(i,C.r,C.g,C.b,a*(b.ghost?.65:1));g.style.setXYZW(i,size,b.kind,b.turn*5,b.ghost?-1:1);i++
 }else{
 let c=colors[b.c];line(b.x,b.y,b.x-b.vx*.085,b.y-b.vy*.085,c,1.6,a*.5)
 glow(b.x,b.y,size*3.1,c,.77*a);circle(b.x,b.y,size,c,b.ghost?.6:0,a);if(!b.ghost)circle(b.x,b.y,size*.55,white,0,a)
 }
 }
 if(gl){prism.geometry.instanceCount=i;for(const att of [g.orbit,g.tint,g.style])att.needsUpdate=true}
}
function makePost(){
 const W=canvas.width,H=canvas.height
 const type=gl.extensions.has('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType
 const buf=(w,h)=>new THREE.WebGLRenderTarget(w,h,{type,depthBuffer:false,generateMipmaps:false})
 const base=buf(W,H),ping=buf(W/4,H/4),pong=buf(W/4,H/4)
 const S=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,0,2)
 const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;S.add(quad)
 const shader=(fragmentShader,U)=>new THREE.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:'varying vec2 q; '+fragmentShader,uniforms:Object.fromEntries(Object.keys(U).map(k=>[k,{value:U[k]}]))})
 const pre=shader(`
 uniform sampler2D src; uniform vec2 texel;
 vec3 cut(vec2 p){vec3 c=texture2D(src,p).rgb;return c*smoothstep(.13,.68,max(c.r,max(c.g,c.b)));}
 void main(){
 vec2 f=texel*1.06; vec2 j=vec2(f.x,-f.y);
 gl_FragColor=vec4((cut(q+f)+cut(q-f)+cut(q-j)+cut(q+j))*.25,1.);
 }`,{src:base.texture,texel:new THREE.Vector2(1/W,1/H)})
 const blur=shader(`
 uniform sampler2D src;uniform vec2 delta;
 void main(){vec3 c=texture2D(src,q).rgb*.227;
 vec2 p=delta*1.3846;c+=(texture2D(src,q+p).rgb+texture2D(src,q-p).rgb)*.3162;
 p=delta*3.2307;c+=(texture2D(src,q+p).rgb+texture2D(src,q-p).rgb)*.0703;
 gl_FragColor=vec4(c,1.);}`,{src:ping.texture,delta:new THREE.Vector2()})
 const tone=shader(`
 uniform sampler2D src,bloom;uniform vec4 lens;
 void main(){
 vec2 p=q-.5;
 float r=dot(p,p);
 vec2 dist=p*vec2(1.,.68)*(.0019+lens.y*.013)*r*2.;
 vec3 c=texture2D(src,q).rgb;
 c.r=texture2D(src,q+dist).r;c.b=texture2D(src,q-dist).b;
 vec3 diffuse=texture2D(bloom,q).rgb;
 vec3 wide=(texture2D(bloom,q+vec2(.024,0.)).rgb+texture2D(bloom,q-vec2(.024,0.)).rgb)*.5;
 c+=lens.x*(.71*diffuse+.18*wide);
 c+=lens.z*vec3(.025,.075,.17)*pow(max(0.,1.-length(p-vec2(.03,.17))*2.25),4.);
 c*=1.-.68*r;
 c=c/(1.+.29*c);
 c=mix(vec3(dot(c,vec3(.22,.65,.13))),c,1.08);
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(lens.w*22.),vec2(.06711,.005837))));
 c=pow(max(c,vec3(0.)),vec3(.454545))+(grain-.5)*.013;
 gl_FragColor=vec4(c,1.);
 }`,{src:base.texture,bloom:ping.texture,lens:new THREE.Vector4()})
 const draw=(mat,dest)=>{quad.material=mat;gl.setRenderTarget(dest);gl.render(S,cam)}
 return ()=>{
 gl.setRenderTarget(base);gl.render(scene,camera)
 const glowAmt=lowFX?.32:N>=124?.58:.83
 draw(pre,ping)
 blur.uniforms.src.value=ping.texture;blur.uniforms.delta.value.set(5/W,0);draw(blur,pong)
 blur.uniforms.src.value=pong.texture;blur.uniforms.delta.value.set(0,4/H);draw(blur,ping)
 tone.uniforms.lens.value.set(glowAmt,lowFX?0:trauma*trauma,lowFX?0:heat,postClock)
 draw(tone,null)
 }
}
function fxInit(){
 for(let src of ['parcel','balcony'])for(let j=0;j<(src==='balcony'?3:4);j++)cell(src+j,src,(j%2)*.5+.002,floor(j/2)*.5+.004,.496,.492)
 ;[[0,478],[478,928],[928,1254]].forEach(([a,b],i)=>cell('bank'+i,'cloudbanks',0,a/1254,1,(b-a)/1254))
 stagePoses()
 if(gl){makePrism();makeStorm();post=makePost()}
 for(let i=0;i<3;i++)cell('impact'+i,'impact',0,i/3+.004,1,.325)
 for(let i=0;i<4;i++)cell('d'+i,'detail',i%2/2+.003,floor(i/2)/2+.005,.494,.49)
 cell('quill','wings',0,0,1,.53,true);cell('black','wings',0,.54,1,.46,true)
 cell('down','rail',0,0,1,.495);cell('up','rail',0,.505,1,.495)
}
function additive(fn){ctx.save();ctx.globalCompositeOperation='lighter';fn();ctx.restore()}
function flare(x,y,r,c,a=1){
 if(lowFX)a*=.45
 if(a<=0||r<=0)return
 ctx.save();ctx.translate(x,y);ctx.globalCompositeOperation='lighter'
 glow(0,0,r*.42,c,.41*a)
 ctx.scale(1,.075);glow(0,0,r*1.5,c,.56*a)
 ctx.scale(1,.28);glow(0,0,r*1.25,white,.76*a)
 ctx.restore()
 circle(x,y,r*.022,white,0,a)
}
function ember(x,y,w,h,c,a,rot=0){
 ctx.save();ctx.translate(x,y);ctx.rotate(rot);rect(-w*.5,-h*.5,w,h,c,a);ctx.restore()
}
function arc(x,y,r,a0,a1,c,w=1,a=1){
 if(r<=0)return
 ctx.beginPath();ctx.arc(x,y,r,a0,a1);ctx.strokeStyle=c;ctx.globalAlpha=clamp(a);ctx.lineWidth=w;ctx.stroke();ctx.globalAlpha=1
}
function aperture(x,y,t,r,c,strength=.5){
 ctx.save();ctx.translate(x,y);ctx.rotate(t*.38);ctx.globalCompositeOperation='lighter'
 circle(0,0,r,c,.38,strength*.71);circle(0,0,r*1.12,c,.26,strength*.51)
 for(let i=0;i<6;i++){
 let a=i*PI/3+t*.13
 arc(0,0,r*.94,a,a+.63,c,.86,strength)
 let e=a+t*.5
 for(let j=0;j<7;j++){
 let m=e+j*.041
 line(cos(m)*r,sin(m)*r,cos(m)*r*(j?1.05:1.16),sin(m)*r*(j?1.05:1.16),c,j?.4:1,strength)
 }
 }
 ctx.restore()
}
function bolt(x,y,X,Y,seed,c,w=1,a=1){
 let dx=X-x,dy=Y-y,n=max(1,hypot(dx,dy)),m=clamp(n/18,1,9),steps=round(n/5)+2
 ctx.beginPath();ctx.moveTo(x,y)
 for(let i=1;i<steps;i++){let u=i/steps,k=m*(rnd(seed+i*7)-.5)*sin(PI*u)*2;ctx.lineTo(x+dx*u+dy*k/n,y+dy*u-dx*k/n)}
 ctx.lineTo(X,Y);ctx.strokeStyle=c;ctx.lineWidth=w*3;ctx.globalAlpha=.21*a;ctx.stroke();ctx.lineWidth=w;ctx.globalAlpha=clamp(a);ctx.stroke();ctx.globalAlpha=1
}
function neons(t,q,f){
 let u=t/B,pulse=(ENERGY[floor(t*20)]||0),flowpulse=clamp((pulse-.24)*1.04)
 heat=.18+.32*flowpulse;postClock=t
 const hit=lowFX?0:trauma**2
 tx=hit*2.2*(sin(t*117)+.53*cos(t*66));ty=hit*1.45*sin(t*133)
 let fov=N>=92?1.085+.062*sin(q*1.18):1.09+.034*sin(t*.49)
 if(lowFX)fov=1.05
 const X=clamp((240-p.x)*.039+5*sin(t*.34),-12,12),Y=clamp((135-p.y)*.03+3*sin(t*.54),-7,7)
 plate('stage',fov+.04*hit,tx+X,ty+Y,1,.47+.06*flowpulse)
 let lightning=clamp(1-mod(q+.05,4)*5)*(N>15?.8:.35)
 if(!lowFX&&lightning>.1){
 let x=122+252*rnd(floor(q+.05));additive(()=>{bolt(x,0,x+28,150,floor(t*9),cyan,.6,lightning*.52);glow(x+21,72,160,'#5a9dff',.38*lightning)})}
 rain(t,(lowFX?.22:.84),N>=90&&N<96)
 for(let i=0;i<5;i++){
 let x=22+i*111+X, y=188+Y+i%2*6
 flare(x,y,21+8*sin(i+t*.68),i%2?cyan:'#ff704f',.28+.23*flowpulse)
 }
 if(!lowFX&&N>=40&&N<88) {
 for(let i=0;i<90;i++){
 let x=rnd(i)*480,y=184+39*rnd(i+53),pulse=clamp(.61+.38*sin(t*6+i)+flowpulse*.31)
 rect(x,y,2+rnd(i+127)*7,.36,i%4?cyan:'#ff636e',.33*pulse)
 }}
 if(!lowFX)for(let i=0;i<50;i++){
 let z=rnd(i),X=mod(rnd(i+77)*540-44*z*t,540)-30,Y=mod(rnd(i+161)*303+z*t*126,303)-12
 line(X,Y,X-6*z,Y+z*16,'#9dc7ee',.24+z*.57,.21*z)
 }
}


function laser(x,y,X,Y,c,diameter,alpha=1){
 ctx.save();ctx.translate(x,y);ctx.rotate(atan2(Y-y,X-x))
 let w=hypot(X-x,Y-y),r=diameter*.5
 const g=ctx.createLinearGradient(0,-r*2,0,r*2)
 for(let [v,s] of [[0,'00'],[.24,'22'],[.36,'64'],[.48,'e8'],[.5,'ff'],[.52,'e8'],[.64,'64'],[.76,'22'],[1,'00']])g.addColorStop(v,c+s)
 ctx.globalCompositeOperation='lighter'
 rect(0,-r*2,w,4*r,g,alpha)
 rect(0,-r*.07,w,r*.14,white,alpha*.74);ctx.restore()
}
function drawRainShots(f,t){
 for(let m of marks)if(m.kind==='column')for(let X of m.list){
 const u=f-m.b
 if(u<0||u>3.75)continue
 let k=clamp(u/2),v=u>3?clamp(1-(u-3)*1.4):1
 if(u<2){
 for(let s of [-1,1]){
 let x=X+s*(20+7*(1-k))
 line(x,18,x,249,cyan,.65,.6,[2,3]);line(X+s*20,248,X+s*20,248-228*k,cyan,.82,.94)
 }
 for(let j=0;j<25;j++){let h=mod(t*142+j*9,236),x=X+17*sin(j*.91);line(x,247-h,x,248-h+6,cyan,.7,.46*k)}
 flare(X,242-5*k,k*40,cyan,k)
 }else{
 laser(X,12,X,249,cyan,36*v,v*.9)
 for(let s of [-1,1]){line(X+20*s,16,X+20*s,245,cyan,1.15,v);bolt(X,19,X+15*s,247,floor(t*22)+X+s,white,1.1,v)}
 flare(X,239,62*v,cyan,.83*v)
 for(let j=0;j<38;j++){let h=mod(t*2+j*.119,1);ember(X+(rnd(j)*2-1)*45*h,239-h*(1-h)*rnd(j+1)*191,.7,2,cyan,1-h,j)}
 }
 }
 if(pat==='B3'&&f>=3&&f<5){aperture(aim.x,230,t,20+10*(5-f),red);flare(aim.x,229,38,red)}
 for(let s of slashes){
 let q=s.q,c=s.ghost?'#70a4c4':'#ff2349',dx=s.x2-s.x1,dy=s.y2-s.y1
 if(f<s.b-2&&!(pat.startsWith('B2')&&s.b===5))continue
 if(q<0){
 let u=clamp(1+q*.43),al=.34+.66*u
 ctx.save();ctx.translate(s.x1,s.y1);ctx.rotate(atan2(dy,dx))
 const L=hypot(dx,dy)
 laser(0,0,L,0,c,1+11*u,al*.77)
 for(let h of [-1,1]){
 line(0,11*h,L,11*h,c,.6,al,[5,3])
 for(let j=0;j<28;j++){
 let k=mod(j/28+t*.47,1),w=j%4?2.5:5
 line(k*L,h*(11+w),k*L+2.5,11*h,c,.83,al)}}
 ctx.restore()
 let d=clamp((p.x-s.x1)/(dx||1)),px=s.x1+d*dx,py=s.y1+d*dy
 aperture(px,py,-t*2,12+20*(1-u),red,.8)
 }else if(q<2.75){
 let a=clamp(1.42-q*.74)
 laser(s.x1,s.y1,s.x,s.y,c,11+6*a,a)
 let len=hypot(dx,dy),px=dy/len,py=-dx/len
 for(let j=0;j<33;j++){
 let h=(rnd(j)-.5)*45,amt=rnd(j+4)*min(q,1),u=(1-amt)*.5*rnd(j+39)
 line(s.x-dx*amt+h*px,s.y-dy*amt+h*py,s.x-dx*(amt+u)+h*px,s.y-dy*(amt+u)+h*py,j%5===0?white:c,j%2?.36:1.2,a*.75)}
 if(q<1.4){
 for(let w of [-1,1]){
 ctx.beginPath()
 for(let j=0;j<48;j++){
 let k=j/47,r=(.35+.65*sin(PI*k))*w*8*sin(18*k+t*14)
 let X=mix(s.x1,s.x,k)+r*px,Y=mix(s.y1,s.y,k)+r*py
 if(j)ctx.lineTo(X,Y);else ctx.moveTo(X,Y)
 }
 ctx.lineWidth=.66;ctx.strokeStyle='#ff7d98';ctx.globalAlpha=a*.79;ctx.stroke();ctx.globalAlpha=1
 }
 flare(s.x,s.y,51,c,a)}
 }}
}
function wingWall(y,dir,g,t){
 let slide=dir*(1-ease(g))*86
 if(abs(slide)>69)return
 let c=dir<0?'#59afff':'#cf87ff'
 for(let i=-1;i<18;i++){
 let x=i*31+12,lean=20*sin(t*1.9+x*.006)+24
 let h=110+18*sin(t*2+i),tip=y+slide+dir*(4+3*cos(i+t*4))
 let rot=atan2(-dir*h,lean),len=hypot(h,lean)
 let px=x-lean*.5,py=tip+h*dir*.5
 art(i%3?'black':'quill',px,py,len,39,ease(g)*.74,rot,false,.78,23)
 if(g>.7){
 line(x,tip,x-lean*.31,tip+dir*h*.31,c,.53,.8*g);circle(x,tip,1,c)
 }
 }
 laser(0,y,480,y,c,5,g*.77)
 line(0,y,480,y,white,.68,g)
}
function drawZones(f,t){
 for(let z of zones){
 let {x,y,w,h,g,live}=z,a=y-h/2,b=y+h/2
 if(z.type==='plumes'){quillRush(z,t);continue}
 if(z.type==='box'){
 let v=live?1:g,c=live?white:cyan
 if(w>480){
 for(let d of [-1,1]){let Y=d<0?a:b;wingWall(Y,d,v,t)
 line(0,Y,480,Y,c,.68,.57,[4,4])
 line(0,Y+d*3,480,Y+d*3,c,.4,.5)
 for(let j=0;j<35;j++){let x=mod(j*16+t*48*d,480);line(x,Y+4*d,x+3,Y,c,.84,.85)}}
 }else{
 let r=clamp((6-f)/5),l=x-w/2,R=x+w/2
 const scale=live?0:r*120
 for(let d of [-1,1]){
 let X=x+d*(w*.5+scale),Y=y+d*(h*.5+scale*.67)
 laser(X,0,X,270,cyan,6,live?1:.64);laser(0,Y,480,Y,cyan,6,live?1:.64)
 for(let j=0;j<10;j++){
 let e=(j-4.5)*32+135
 art('quill',X+d*52,e,94,23,.72,d>0?PI:0,false,.85,24)
 }
 }
 if(live){rect(0,0,480,a,ink,.4);rect(0,b,480,270,ink,.45);rect(0,a,l,h,ink,.45);rect(R,a,480-R,h,ink,.45)}
 frame(x,y,w,h,c);aperture(x,y,t,(h*.5+scale*.5),c,.64)
 if(z.id===1&&N!==114&&N!==119){frame(prevBox.x,prevBox.y,w,h,gold,.89);text('Ⅱ',prevBox.x,prevBox.y,6,gold,'center')}
 if(z.id)text(z.id===2?'Ⅱ':'Ⅰ',x,y,7,white,'center',.85)
 }
 }else if(z.type==='wall'){
 if(live)for(let [Y,D] of [[a,-1],[b,1]]){
 laser(x,Y,x,Y+D*238,'#bb92ff',19)
 for(let i=0;i<2;i++)bolt(x,Y,x,Y+D*225,floor(30*t)+i,white,.8,.8)
 flare(x,Y,22,'#b883ff')
 for(let j=0;j<8;j++)art('quill',x+53,Y+D*(j*24+12),110,18,.94,PI+D*.17,false,1,45)
 }
 frame(live?x:451-z.id*26,y,16,h,cyan)
 if(!live)text(String(z.id+1),451-z.id*26,y,6,white,'center')
 }else{
 flare(x,y,85,gold,.88);aperture(x,y,t,30,gold,1)
 frame(x,y,88,68,gold);frame(x,y,84,64,white)
 text(connected?'已接地':'接 地',x,y-24,7,gold,'center')
 line(p.x,p.y,x,y,gold,1,1,[2,3]);circle(x,y,10+sin(t*6)*3,gold,.8)
 }}
 if(pat.startsWith('C3')){
 for(let i=1;i<track.length;i++){
 let a=track[i-1],b=track[i],k=(f-5)*3-i+1,live=k>=0&&k<1.45&&f<7
 if(k>=1.45)continue
 let c=live?'#ff473f':f<3?gold:red
 if(live){laser(a.x,a.y,b.x,b.y,c,19);flare(b.x,b.y,24,c);circle(b.x,b.y,10,c,.7)}
 else{line(a.x,a.y,b.x,b.y,c,1,.9,[2,1]);circle(b.x,b.y,3,c,.7)}
 }}
}
// The shell is an optical layer. Neither the shell nor its fragments enter collision tests.
function shellAt(t,x,y){
 const form=ease((t-313)/.57),after=t-T(123)
 const s=.81+.19*form+.013*cos(t*5)+max(0,after)*.31
 const a=(1-ease(after/.49))*form
 const shell={x:x-5,y:y+15,rx:s*157,ry:s*107,a}
 if(a>0){
  ctx.save();ctx.translate(shell.x,shell.y);ctx.scale(shell.rx,shell.ry)
  const g=ctx.createRadialGradient(0,0,0,0,0,1)
  const peak=t<315?1:.52
  g.addColorStop(0,'#473fce00');g.addColorStop(.68,'#438eff06');g.addColorStop(.91,'#7791ff35')
  g.addColorStop(.98,'#78deff69');g.addColorStop(1,'#9fffffd9')
  ctx.beginPath();ctx.arc(0,0,1,0,TAU);ctx.fillStyle=g;ctx.globalAlpha=a*peak;ctx.fill();ctx.clip()
  if(!lowFX){
   for(let i=-11;i<12;i++)for(let j=-8;j<9;j++){
    let u=i*.094+mod(t*.054,.094),v=j*.155+(i%2)*.0775+mod(t*.045,.155)
    const r=hypot(u,v)
    if(r<.69||r>1.1)continue
    const d=clamp((r-.69)*3.6)*a*(.55+.45*cos(3*t+v*7+u*9))
    ctx.beginPath()
    for(let k=0;k<6;k++){let angle=k*PI/3;ctx.lineTo(u+.061*cos(angle),v+.0845*sin(angle))}
    ctx.closePath();ctx.lineWidth=.0029;ctx.globalAlpha=d*.42;ctx.strokeStyle='#83e9ff';ctx.stroke()
    if(rnd(i*21+j)>.76){ctx.globalAlpha=d*.2;ctx.fillStyle='#b1f3ff';ctx.fill()}
   }
  }
  ctx.restore()
  ctx.save();ctx.translate(shell.x,shell.y);ctx.scale(1,shell.ry/shell.rx)
  circle(0,0,shell.rx,'#a7f9ff',.69,a*.86)
  for(let j=0;j<10;j++){
   const s=t*.35+TAU*j/10
   arc(0,0,shell.rx+3,s,s+.49,j%2?'#8a93ff':cyan,.49,.64*a)
   arc(0,0,shell.rx-2,-s,-s+.14,white,.8,a)
   ember(cos(s)*(shell.rx+3),sin(s)*(shell.rx+3),2.5,2.5,cyan,a,s+PI/4)
  }
  ctx.restore()
  if(t<315){
   flare(shell.x-shell.rx,shell.y,120,cyan,.92*a)
   flare(shell.x,shell.y-shell.ry,153,'#989eff',a)
  }
 }
 if(after>=0&&after<1.14){
  for(let j=0;j<(lowFX?26:138);j++){
   let angle=rnd(j)*TAU,s=1+after*(.22+rnd(j+9)*.89)
   const X=x+cos(angle)*149*s,Y=y+14+sin(angle)*109*s+71*after*after
   ember(X,Y,3+10*rnd(j+129),1+3*rnd(j+90),j%3?cyan:white,1-after/1.14,angle+after*11)
  }
 }
 return after<0?shell:null
}
function interception(s,v){
 const dx=(v.x-s.x)/s.rx,dy=(v.y-s.y)/s.ry
 const radius=hypot(dx,dy)
 // A courier inside the projected silhouette still shoots into the inner face.
 const a=atan2(dy,dx)+.155*sin(v.id*2.1)+(v.id%2?1:-1)*.43*(1-clamp(abs(radius-1)*2.7))
 return {x:s.x+s.rx*cos(a),y:s.y+s.ry*sin(a),a,inside:radius<=1}
}
function impactWave(s,q,u,t){
 const a=1-u,x=q.x,y=q.y
 const alpha=a*(lowFX?.43:.94)
 ctx.save();ctx.translate(s.x,s.y);ctx.scale(1,s.ry/s.rx)
 arc(0,0,s.rx,q.a-u*.37-.06,q.a+u*.37+.06,cyan,5*a+.66,alpha)
 arc(0,0,s.rx+1,q.a-.14,q.a+.14,white,1.6,alpha)
 ctx.restore()
 ctx.save();ctx.translate(x,y);ctx.rotate(q.a);ctx.scale(.32,1)
 circle(0,0,7+u*30,white,1,alpha);circle(0,0,6+u*21,cyan,2,alpha)
 ctx.restore()
 flare(x,y,56,cyan,alpha)
 for(let i=0;i<9;i++){
  let d=q.a+2.6*(rnd(i+1)-.5),r=u*(12+21*rnd(i*3))
  line(x+cos(d)*r,y+sin(d)*r,x+cos(d)*(r+9),y+sin(d)*(r+9),i%2?gold:white,.86,alpha)
 }
}
function lifeAt(t){
 const interval=(a,b)=>clamp(t-a,0,b-a)
 if(t<313){
  const a=28,b=T(90)-.44
  return clamp(1-(t-a-interval(T(32),T(40)))/(b-a-(T(40)-T(32))))
 }
 if(t<315)return ease((t-313.47)/1.27)
 const end=T(124)-.18
 return clamp(1-(t-315-interval(396.92,T(116)))/(end-315-(T(116)-396.92)))
}

// Cosmetic only. The lock-on volley never touches the enemy projectile or hit lists.
let pulses=[],lastVolley=-1
function resetVolley(){pulses=[];lastVolley=-1}
function sampleVolley(t){
 const id=floor((t-.546)*4/B)
 if(id===lastVolley)return
 lastVolley=id
 if(t<28||N>=32&&N<40||N>=90&&t<313||N===115&&!cutMode||N>=123){pulses.length=0;return}
 pulses.push({id,t,x:p.x,y:p.y,focus:p.slow})
 if(pulses.length>9)pulses.shift()
}
function playVolley(t,bx,by,shell=null){
 if(!pulses.length)return
 const narrow=cutMode===2,lum=lowFX?.68:narrow?.71:1
 const echo='#ff8e21'
 ctx.save()
 ctx.globalCompositeOperation='lighter'
 let pulse=0
 for(const v of pulses){
  const q=shell?interception(shell,v):null
  const X=q?q.x:bx,Y=q?q.y:by

  const angle=atan2(Y-v.y,X-v.x),dist=hypot(X-v.x,Y-v.y)
  const duration=clamp(dist/690,.19,.62),elapsed=t-v.t
  if(elapsed>duration+.21||elapsed<0)continue
  const dx=cos(angle),dy=sin(angle)
  const petals=lowFX||narrow?1:v.id%2===0?2:1
  for(let n=-petals;n<=petals;n++){
   if(!n&&v.id%2)continue
   const life=(elapsed-abs(n)*.012)/duration
   if(life<=0||life>1)continue
   const bend=(v.focus?.43:1)*n*(.68+.32*sin(v.id*.7)) * min(1,dist/120)
   const fan=bend*(v.id%2?52:36)
   const side=n*4*(1-life)+fan*sin(PI*life)*(.9-life*.39)
   const path=life*(.92+.08*life)
   const x=v.x+(X-v.x)*path-side*dy,y=v.y+(Y-v.y)*path+side*dx
   if(hypot(x-p.x,y-p.y)<12||shell&&(hypot((x-shell.x)/shell.rx,(y-shell.y)/shell.ry)<1)!==q.inside)continue
   const rot=angle+atan2(fan*(PI*cos(PI*life)*(.9-life*.39)-.39*sin(PI*life))-4*n,dist*(.92+.16*life))
   const intensity=lum*min(1,life*6)*(!n?.97:.81)
   ctx.save();ctx.translate(x,y);ctx.rotate(rot)
   const len=clamp(dist*.08,7,21)
   ctx.globalAlpha=.63*intensity
   ctx.fillStyle=echo;ctx.beginPath();ctx.moveTo(-len,0);ctx.lineTo(-1,-1.01);ctx.lineTo(3,0);ctx.lineTo(-1,1.01);ctx.closePath();ctx.fill()
   line(-len*.47,0,2,0,'#ffe999',.7,intensity)
   line(-2,0,3,0,'#fffcea',1.14,intensity)
   if(!lowFX)glow(0,0,4.3,echo,.42*intensity)
   ctx.restore()
  }
  const impact=(elapsed-duration)/.173
  if(impact>=0&&impact<=1){
   if(shell){impactWave(shell,q,impact,t);continue}
   pulse=max(pulse,1-impact)
   const cx=X+9*sin(v.id*7.5),cy=Y+11*cos(v.id*3.68)
   for(let i=0;i<7;i++){
    let a=i*2.4+v.id*1.7,r=(5+19*rnd(v.id*7+i))*impact
    line(cx+cos(a)*r,cy+sin(a)*r,cx+cos(a)*(r+7),cy+sin(a)*(r+7),i%2?gold:echo,.87,lum*(1-impact))
   }
  }
 }
 ctx.restore()
 const k=mod((t-.546)*4/B,1)
 const a=atan2(by-p.y,bx-p.x)
 for(let s of [-1,1]){
  let x=p.x+cos(a)*10-sin(a)*s*7,y=p.y+sin(a)*10+cos(a)*s*7
  ember(x,y,4,1.15,'#fffbb0',lum,a)
  flare(x,y,10*(1-k),echo,.72*lum)
 }
 const X=bx,Y=by
 if(!shell&&hypot(X-p.x,Y-p.y)>29){
  const r=13+2*pulse
  for(let i=0;i<4;i++)arc(X,Y,r,i*PI/2+t*.72,i*PI/2+t*.72+.72,gold,.6,.78*lum)
  flare(X,Y,15+pulse*25,echo,.68*lum);circle(X,Y,1.2+1.2*pulse,white,0,lum)
 }
}
function bossLife(t){
 const fraction=lifeAt(t),r=max(fraction,lifeAt(t-.77)),restoring=t>=313&&t<315
 const guarded=t>=313&&t<T(123)
 const k=1-mod((t-.546)*2/B,1),h=4.2,x=144,y=15.2,w=192
 ctx.save();ctx.translate(x,y);ctx.transform(1,0,-.38,1,0,0)
 rect(-1,-1,w+2,h+2,'#020913',.91)
 rect(0,0,w,h,'#263349',.94);rect(0,0,w*r,h,'#ffb871',.9)
 const g=ctx.createLinearGradient(0,0,w*fraction,0)
 g.addColorStop(0,guarded?'#663ae5':'#b81844');g.addColorStop(.73,guarded?'#4e94ff':'#ff3a59');g.addColorStop(1,guarded?'#6efaff':'#ff8464')
 rect(0,0,w*fraction,h,g)
 rect(0,0,w*fraction,.64,'#ffe0b6',.85)
 for(let i=1;i<10;i++)rect(w*i/10-.42,0,.84,h,'#0e101d',.81)
 if(fraction>0)rect(w*fraction-.74,-.35,.84,h+.7,white,.93)
 ctx.restore()
 text('BOSS HP',139,17.3,4.7,'#ffcdbe','right')
 text(Math.ceil(fraction*100)+'%',340,17.3,4.85,'#ffeadc')
 if(fraction>0)flare(x+w*fraction,17.2,(9+k*7)*(restoring?3:1),guarded?cyan:'#ff584e',.42+.44*k)
 if(guarded)text('护盾',112,17.3,4.9,cyan,'right')
 if(N>=90&&t<313)text('信号中断',240,9.2,6,red,'center')
 if(restoring)text('重 构',240,24.8,5.1,cyan,'center')
}


function gauge(t,f){
 let phase=N<32?0:t<313?1:2,title=['01   林 霁','02   林 霁  ×  许 野','03   归 鸠'][phase]
 let info=BOOK[N]?.[0]||'',a=pat.slice(0,2)
 let shade=ctx.createLinearGradient(0,0,0,270)
 for(let [u,s] of [[0,'ee'],[.101,'00'],[.876,'00'],[1,'e8']])shade.addColorStop(u,'#020715'+s)
 rect(0,0,480,270,shade)
 let d=phase===0?cyan:phase===1?'#ff7581':'#c6a4ff'
 for(let i=0;i<hp();i++){ctx.save();ctx.transform(1,0,-.3,1,11+i*8.7,9);rect(0,0,7,4.4,i<p.hp?gold:'#415168');ctx.restore()}
 for(let i=0;i<6;i++)rect(10+i*7.35,16,6,1.4,i<p.energy?cyan:'#4b5a69')
 text(p.energy===6?'E  放电':'',58,17,4.2,cyan)
 if(puppets(t))title='02   林 霁   /   牵 丝'
 text(title,240,9,5.8,white,'center')
 bossLife(t)
 for(let h of [-1,1])for(let j=0;j<4;j++)ember(240+h*(44+5*j),9,2,2,j<=floor(f/2)?d:'#527083',1,PI/4)
 text(timeStr(t),371,12,6,'#b0c3d1','right')
 text('✦  '+(N>=116?'终曲   /   ':'')+(t<28?'第七站':puppets(t)?t<T(76)?'牵丝  /  悬雨':t<T(78)?'牵丝  /  对折':'牵丝  /  双折':featherPhrase(N)?'三连羽':cutTitle[cutMode]||names[a]||info),10,258,6.3,white)
 let help=({A1:N<8?'沿着扇面的空隙移动':'错开波浪雨帘',A2:'寻找花瓣之间的空隙',A3:'离开蓄光的雨柱',B1:'让开红线，跟入尾流',B2:'当心第二次折返',B3:'躲开落点，向上穿过水扇',B4:'两次冲撞，留意斜线',C1:'留在双翼之间',C2:'穿过两道移动的缺口',C3:f<3?'正在记录你的路线':'离开刚才的路线',C4:'先入白框，再移向金框'})[a]
 if(N===8||N===9)help='沿着扇面的空隙移动'
 if(N===123)help='飞到金框内完成接地'
 if(N===115)help='最后八句，向右靠近'
 if(N===38)help='冲过的地方，雨会消失'
 if((N===37||N===38)&&help)help='预演  ·  '+help
 if(featherPhrase(N))help='三连羽　沿着三道缺口移动'
 if(t>=313&&t<315)help='护盾展开'
 if(t<28)help=['方向键 / WASD　自由移动','只有胸前黄点会受伤','按住 Shift 慢移','空格闪避　满电按 E 放电','她抬起手了'][clamp(N-3,0,4)]
 if(puppets(t))help=t<T(78)?'丝线绷紧时，子弹会沿箭头转向':'注意第二次转向'
 text(cutHelp[cutMode]||help||' ',240,258,5.6,white,'center',.93)
 text('擦弹  '+String(stats.graze).padStart(4,'0'),467,257,6.2,gold,'right')
 if(chain>2&&chainAge>0)text(chain+'  CHAIN',464,247,5,cyan,'right',clamp(chainAge*3))
}
function speedline(t,u,x,y,c){
 if(lowFX||u<=0)return
 for(let j=0;j<48;j++){
 let a=TAU*rnd(j+18),h=mod(t*2+rnd(j+315),1),r=103+h*225
 line(x+r*cos(a),y+r*sin(a)*.65,x+(r+70)*cos(a),y+(r+70)*sin(a)*.65,c,j%2?.55:1.43,u*(.14+.45*rnd(j+11))*h)}
}
function strike(i,u,caption){
 if(u<=0||u>=1)return
 let k=min(ease(u*6),ease((1-u)*5)),h=69*k,dx=140*(1-k)*(u<.5?1:-1)+15-32*u
 let c=[cyan,red,cyan][i]
 ctx.save();ctx.translate(240,126);ctx.rotate(-.094)
 ctx.beginPath();ctx.rect(-260,-h,520,2*h);ctx.clip()
 ctx.drawImage(sources['impact'+i],-300+dx,-100,600,200)
 ctx.restore()
 for(let s of [-1,1])laser(-9,149+s*h,489,102+s*h,c,3.6,k)
 speedline(fxNow,k,240,135,white)
 text(caption,301+dx,149+h*.4,13,white,'center',k)
}


function card(s,sub,t,span=3.2,y=186){
 let a=min(ease(t/.35),ease((span-t)/.52));if(!a)return
 rect(0,y-12,480,32,'#020911',.65*a)
 text(s,240,y,10.2,white,'center',a);text(sub,240,y+12,5.9,cyan,'center',a)
}
// This is the playable arena. The courier, floor, camera and HUD remain live.
function stagePoses(){
 const rows=[0,390,793,1254],cols=[0,448,833,1254]
 for(let i=0;i<9;i++){
  const v=floor(i/3),u=i%3
  cell('rise'+i,'rise',cols[u]/1254,rows[v]/1254,(cols[u+1]-cols[u])/1254,(rows[v+1]-rows[v])/1254,true)
 }
}
function puddle(x,y,r,bright){
 ctx.save();ctx.translate(x,y);ctx.scale(1,.139)
 circle(0,0,r,cyan,.82,bright*.61)
 arc(0,0,r*.84,.28,2.75,white,1.64,bright*.57)
 ctx.restore()
}
function awakening(t,wx,wy){
 const frameTimes=[0,13.67,15.84,17.57,19.96,20.91,21.72,23.42,25.29]
 const i=frameTimes.findLastIndex(k=>k<=t)
 const surge=clamp((t-frameTimes[i])/.39)
 const sceneScale=standingHeight/143
 const height=[90,101,111,111,113,123,143,143,143][i]
 const lift=ease((t-24.7)/2.97),take=ease((t-27.57)/.43)
 const breath=sin(t*3.8)+.41*sin(t*7)
 const sob=i<3?sin(19*t)*(.28+.65*clamp(cos(t*4.5))):0
 const h=sceneScale*(height+(i<6?breath+sob*1.8-.95*(1-surge):0))
 const x=mix(342+[8,1,0,0,-2,-4,-2,2,0][i]*sceneScale+sin(t*1.7)*.39,wx,lift)
 const ground=213.4,foot=mix(ground,wy+h*.5,lift)
 const angle=sin(t*2)*.012+sob*.012-(1-surge)*.028
 const y=foot-h*.5
 const src=sources['rise'+i],w=h*src.width/src.height
 // A fixed ground contact and reflections in the same water as the battle.
 ctx.save();ctx.translate(x,ground+1);ctx.scale(.29,.046)
 const stain=ctx.createRadialGradient(0,0,2,0,0,86)
 stain.addColorStop(0,'#020811ed');stain.addColorStop(1,'#06142400')
 rect(-90,-90,180,180,stain,.93*(1-lift*.84));ctx.restore()
 ctx.save();ctx.beginPath();ctx.rect(0,ground,480,50);ctx.clip()
 for(let l=0;l<32;l++){
  const row=src.height*(1-(l+1)/32),dist=l*h/32
  const Y=ground+dist*.53+max(0,ground-foot)*.5
  ctx.globalAlpha=.39*clamp(1-dist/16)*(1-lift*.6)
  ctx.drawImage(src,0,row,src.width,src.height/32,x-w*.5+sin(9*t-l*.78)*.37,Y,w,h/57)
 }
 ctx.restore()
 for(let j=0;j<6;j++){
  let k=mod(t*.71+j*.34,1)
  puddle(x+sin(j*2)*7,ground+j%2*1.1,1+k*(8+j*1.1),.64*(1-k))
 }
 glow(x,y,21,cyan,.08+.045*sin(t*2))
 art('rise'+i,x,y,w,h,1-take,angle,false,1.18,8)
 if(take>0){
  const f=mod(bar(t),1)*8
  const d=ease(clamp(min(mod(f,4),2.46-mod(f,4))*2.3))
  sprite(1,wx,wy,standingHeight,take*d);sprite(2,wx,wy,standingHeight,take*(1-d))
 }
 if(i<4){
  const ex=x+w*[-.326,-.32,-.29,-.272][i],ey=foot-h*[.425,.586,.72,.882][i]
  for(let j=0;j<2;j++){
   let q=mod(t*.93+j*.5,1),fall=ease((q-.18)*1.58),X=ex+j*1.23
   const v=mix(ey+1.2,ground,q*q*1.62)
   if(q<.78)line(X,v-.46-fall*.84,X-.18,v+.31,'#c9ecff',.45,.88)
   else puddle(X,ground,(q-.78)*36,(1-q)*4)
  }
  if(i===3){
   flare(ex,ey,8,cyan,.53+.21*sin(4*t))
   line(ex-.74,ey,ex+.56,ey-.22,white,.49,.94)
  }
 }
 if(i>=4&&i<=6){
  const z=clamp((t-frameTimes[i])/.64)
  puddle(x-4,ground,2+z*16,1-z)
  for(let j=0;j<13;j++){
   const a=x-4+z*(rnd(j)-.5)*21
   const b=ground-sin(PI*z)*rnd(13+j)*4.6
   line(a,b,a+.44,b+1.2,cyan,.55,1-z)
  }
 }
 if(i>=7){
  const X=i===7?x-.45*w:mix(x-.48*w,wx-4.4,take),Y=i===7?foot-.6*h:mix(foot-.82*h,wy-2.4,take)
  const power=ease((t-23.4)/4.5)
  flare(X,Y,5+10*power,cyan,.83)
  for(let j=0;j<36;j++){
   const a=mod(j*.191+t*.68,1),b=rnd(j+3)*41
   line(X+(rnd(j)-.36)*b*.45*a,Y+(7+b*.45)*a,X+(rnd(j)-.36)*b*.45*a,Y+(7+b*.45)*a+1,cyan,.48,(1-a)*power)
  }
  aperture(x,y,t,8+10*power,cyan,.32*power)
 }
 if(t>=27.52){
  const k=ease((t-27.52)/.48)
  flare(mix(x-w*.47,wx-4.4,k),mix(foot-h*.8,wy-2.4,k),21*k,cyan,.86*k)
  puddle(x,ground,k*27,.73*sin(PI*k))
 }
 if(t<11.35)rect(0,0,480,270,ink,clamp((11.35-t)/.51))
 courier(t);gauge(t,mod(bar(t),1)*8)
}

function battle(t,q,f){
 let bob=sin(t*1.85),[wx,wy]=bossPoint(t)
 if(q<3){arrival(t,q);return}
 if(N>=32&&N<37){orbitScene(t,q);return}
 if(N>=90&&t<313){rebirth(t,90+(t-T(90))*2/(313-T(90)));bossLife(t);return}
 neons(t,q,f)
 if(N>=92||t>=313)atmosphere(t,307,115,.26+.14*sin(q*PI),.7)
 if(N===115&&!cutMode){floatFeathers(t,.83);strike(2,clamp((t-396.92)/(T(116)-396.92)),'最 后 的 呼 吸');return}

 if(t<28){awakening(t,wx,wy);return}
 if(N<32){
 if(N>=28&&N<31)for(let j=0;j<12;j++)pix(wx+17+rnd(j)*8,wy-28-rnd(j)*24,1.5,1.5,red,rnd(j))
 
 let shift=mod(f,4);let d=ease(clamp(min(shift,2.46-shift)*2.3));let hand=sin(shift*PI/2),grow=ease((t-28)/1.33)
 sprite(1,wx+hand*4*grow,wy-hand*5*grow,mix(standingHeight,145,grow),d,.05*bob*grow)
 sprite(2,wx+hand*4*grow,wy-hand*5*grow,mix(standingHeight,136,grow),1-d,.05*bob*grow)

 aperture(wx,wy,t,18+52*grow,cyan,.36);flare(wx-mix(4.4,24,grow),wy-mix(2.4,13,grow),15+27*grow,cyan,.74);if(N===3){strike(0,clamp(f/6.7),'林 霁    /    雨 幕');band(16*(1-ease((f-6)/2)));return}

 }else if(N<90&&cutMode!==2){
 if(N===37&&f<2){sprite(0,wx,wy,135,1-f/2);wy+=10}
 let collapse=ease((q-88)/2),k=ease((q-37)*4)
 wy+=collapse*51
 aperture(wx,wy,t,61,cyan,.36)
 if(puppets(t)){
  let hand=threadHand(t);sprite(3,wx,wy,hand.h,1,hand.a)
 }else{
  flare(wx-32,wy-33,33,cyan,.51)
  sprite(3,wx,wy,124,(N===37?k:1)*(1-.56*collapse),collapse*.6)
 }
 if(N>=88)for(let i=0;i<360*collapse;i++)pix(wx+sin(i)*42,wy-mod(t*70+i*7,132),1.4,1.4,cyan,.9)
 let M=cutMode===1&&cutRunner(t)?cutRunner(t):man?{...man}:{x:306+44*sin(t*1.7),y:112+59*cos(t),h:51,flip:false,a:0};let finishRun=slashes.at(-1);if(finishRun&&finishRun.q>1&&f>finishRun.b+finishRun.d+.52){let h=ease((f-finishRun.b-finishRun.d-.52)/1.27);M.x=mix(clamp(finishRun.x2,29,451),wx-40,h);M.y=mix(finishRun.y2,wy+52,h)-88*sin(h*PI);M.y=clamp(M.y,21,238);M.flip=M.x<wx-30;M.active=h>.04&&h<.94;M.h=M.active?32:46;M.ghost=true;M.a=.22*cos(h*PI)}
 if(N===37&&f<2)M={x:mix(wx+18,28,k),y:mix(wy-30,p.y,k),h:44,flip:false,a:0}
 if(N>=88)M={x:mix(41,wx-14,collapse),y:mix(210,wy,collapse),h:54,flip:true,a:0,active:collapse>.22&&collapse<.92,ghost:true}
 if(puppets(t)){
  M={x:wx+46+3*sin(t*1.67),y:wy+23+4*cos(t),h:44,flip:false,a:.08*sin(t),active:false,ghost:true}
 }
 trail(wx+16,wy-17,M.x,M.y,t)
 if(cutMode!==1&&M.active&&!M.ghost)speedline(t,.64,M.x,M.y,red);if(M.active)for(let i=3;i>0;i--)sprite(5,M.x+(M.flip?-1:1)*i*14,M.y,M.h,.13,M.a,M.flip)
 sprite(M.active?5:4,M.x,M.y,M.h,M.ghost?.63:1,M.a,M.flip)
 if(N>=37&&N<39)rect(0,0,480,270,ink,.16*(1-k))
 if(N===39){strike(1,clamp(f/6.9),'');caption('「我跑一趟。你在这儿等我。」','许 野',sin(f*PI/8));band();return}

 }else{
 let v=clamp((t-313)*1.85),w=339+12*bob+21*sin(q*PI)+173*(1-v),x=340+28*sin(t*.8)+tx,y=102+14*cos(t*1.7)+ty
 if(N>=116){x-=18*ease((q-116)/6);y-=13;floatFeathers(t,.5)}
 art('dove',x,y,w,0,v,-.06+.064*sin(t*2.3),false,pat.startsWith('C')?.91:1,4)
 flare(x-155,y+40,45,cyan,.49);for(let i=0;i<65;i++){let k=mod(t*.45+rnd(i),1);pix(mix(rnd(20+i)*620-65,x,k),mix(rnd(i+4)*360-50,y+44,k),1.1,.7,white,.9)}
 if(t<313.64){speedline(t,1-v,285,119,white);strike(2,clamp((t-313)/.64),'共 生 终 形   /   归 鸠')}
 const shield=shellAt(t,x,y)
 if(N<123)playVolley(t,x,y,shield)
 if(!cutMode)drawZones(f,t)
 }
 if(N>=4&&N<90)playVolley(t,wx-6,wy-9+(N>=88?ease((q-88)/2)*51:0))
 if(puppets(t))conduct(t)
 if(cutMode)paintCuts(t);else drawRainShots(f,t)
 courier(t)
 if(cutMode===2)gridFocus()
 gauge(t,f)
 if(N===8||N===40||N===116){const v=clamp(1-(t-T(N))/.28);rect(0,0,480,270,white,lowFX?0:.27*v)}
 
 if(N===8)text('移动　WASD    /    慢速　Shift    /    闪避　空格    /    放电　E',240,225,6.8,white,'center',sin(f*PI/8))
}

const shots=[
[152,0,'后街　/　派送中','「您拿好。……出太阳了。」'],
[156,1,'六楼　/　阳台','烟灰落了一截，她也没察觉。'],
[160,2,'市立医院　/　07 床','「嘘，听。」'],
[161,3,'住院部','窗户一扇接一扇地打开。'],
[165,4,'夜班接线室','她在地图上，重新写下第七站。'],
[169,5,'跨江高架','阿禾终于看清，钥匙上刻着一行小字。'],
[173,6,'第七站　/　后街','第一辆救援车，停在了这里。'],
[177,7,'17 号　/　林霁　许野','收件人　　先到家的那一个。'],
[181,8,'雨停以后','']]
// Turbulent cloud field and illuminated orbital streamers. Renders between the sky and foreground.
let storm
function makeStorm(){
 if(!gl)return
 const noise=new Uint8Array(256*256*4)
 for(let j=0;j<noise.length;j++)noise[j]=floor(254*rnd(j+83))
 const t=new THREE.DataTexture(noise,256,256,THREE.RGBAFormat)
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true
 storm=new THREE.Mesh(unit,new THREE.ShaderMaterial({uniforms:{map:{value:t},state:{value:new THREE.Vector4()},pivot:{value:new THREE.Vector2()}},transparent:true,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy*2.,0.,1.);}`,
 fragmentShader:`
 varying vec2 q;
 uniform sampler2D map;uniform vec4 state;uniform vec2 pivot;
 float noise(vec2 p){
 vec2 s=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return texture2D(map,(s+f+.5)/256.).r;
 }
 mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
 float fbm(vec2 p){
 float f=.0,g=.52;
 for(int j=0;j<5;j++){f+=noise(p)*g;p=mat2(1.62,-1.23,1.23,1.62)*p+32.41;g*=.52;}return f;
 }
 void main(){
 float time=state.x,power=state.y,pull=state.z,dawn=state.w;
 vec2 p=(q-pivot)*vec2(1.78,1.);
 float d=length(p);
 vec2 st=p*vec2(1.,1.55);
 float z=length(st);
 float th=atan(st.y,st.x);
 vec2 field=turn(.93*log(.07+z)+time*.16)*st*3.;
 float f=fbm(field+fbm(field*1.8-time*.17)*.78+time*.08);
 float stratus=fbm(p*4.+time*.08+f);
 float cloud=smoothstep(.2,.79,f*1.22-.19*stratus);
 float a=th+4.4*log(z+.1)+time*.96;
 float stream=pow(max(0.,cos(3.*a+.42*f)),9.);
 float thread=pow(max(0.,cos(3.*a+f*.45)),120.);
 float streak=pow(max(.0,sin(41.*z-6.*a+16.*f)),9.);
 float spiral=(stream*.46+thread*.82+streak*.23)*cloud;
 float gate=smoothstep(.027,.14+.21*(1.-pull),z);
 vec3 ice=vec3(.015,.25,.68),pink=vec3(.78,.06,.17);
 vec3 c=mix(ice,pink,.5+.5*sin(a*2.+1.8));
 vec3 l=c*(spiral*1.8+cloud*cloud*.36)*(.45+pull)*gate;
 l+=vec3(.21,.53,1.)*(.6+.5*f)*(.009/(d+.016)+.21*cloud);
 float corona=exp(-abs(z-.094-.33*(1.-pull))*31.);
 l+=vec3(.26,.8,1.)*corona*(.25+stream+streak*.42)*pull;
 l+=vec3(.9,.8,1.)*.0023/(.0025+abs(p.y))*exp(-d*3.)*pull;
 float shafts=pow(noise(vec2(th*41.+time*.16,7.)),3.);
 vec3 light=vec3(1.,.51,.15)*(.22+.8*shafts+.4*stratus)*exp(-d*2.9);
 light+=vec3(1.,.41,.1)*.006/(abs(p.y)+.006)*exp(-abs(p.x)*3.);
 float fade=smoothstep(.12,.46,stratus+f*.3);
 vec3 m=mix(l,light,dawn);
 gl_FragColor=vec4(m,power*fade*(.72+.22*pull));
 }`
 }))
 storm.frustumCulled=false;storm.renderOrder=.5;storm.visible=false;scene.add(storm)
}
function atmosphere(t,x,y,a,pull=0,dawn=0){
 if(!storm||lowFX){glow(x,y,138,dawn?'#ffaa48':cyan,a*.23);return}
 storm.visible=a>.01;storm.material.uniforms.state.value.set(t,clamp(a),clamp(pull),dawn)
 storm.material.uniforms.pivot.value.set(x/480,1-y/270)
}
function projectField(t,x,y,a,depth=1,warm=false){
 if(a<.01)return
 // Perspective fly-through. Depth controls size, parallax, and shutter trail length.
 const count=lowFX?100:610
 for(let i=1;i<count;i++){
 let z=.13+mod(i*.0619-t*.11*depth,1)
 let u=(rnd(i)-.5)*548,v=(rnd(i+711)-.5)*275
 let X=x+u/z,Y=y+v/z
 if(X< -12||X>492||Y< -12||Y>282)continue
 let size=(.14+.44*rnd(i+35))/z,len=size+min(24,abs(depth)*.009*hypot(u,v)/(z*z))
 pix(X,Y,len,size,warm?(i%3?'#ffd898':white):i%4?'#a7eaff':white,(.36+.61*rnd(i+937))*a,atan2(v,u),false,100-z*110)
 }}
function plume(t,x,y,R,turn,a,power=1){
 if(a<.01)return
 let count=lowFX?220:1040
 for(let j=0;j<count;j++){
 let side=j%2,seed=rnd(j),k=mod(seed+turn*.14,1),radius=R*(.03+.97*k),angle=turn*2.48+k*8.9+side*PI+.23*(rnd(j+623)-.5)
 let z=sin(angle)*.5*k,pr=1/(1-.65*z)
 let X=x+cos(angle)*radius*pr,Y=y+sin(angle)*radius*.38*pr+sin(t+seed*7)*7*k
 let v=angle+.9
 pix(X,Y,(.6+power*3.8*k)*pr,.32+.54*rnd(j+51),side?(j%5?'#ff567c':'#ffd09c'):(j%7?'#42dfff':white),a*(.43+.54*rnd(j+97)),v,false,z*210)
 }
}
function quills(x,y,s,phi,loss,side){
 const lift=sin(phi)*.22
 const ex=x+side*s*.38,ey=y+s*(lift-.48),rootAngle=atan2(ey-y,ex-x)
 for(let j=18;j>=0;j--){
 let u=j/18,k=clamp((loss-u)*6)
 let a=-1.21+u*1.77+lift+.145*sin(phi-u*1.72)
 let r=s*(1.07-u*.49+.05*cos(j*1.7))
 let baseX=mix(ex,x,u*.7),baseY=mix(ey,y,u*.73)
 let px=baseX+side*cos(a)*r*.5+side*k*s*(1.44-u),py=baseY+sin(a)*r*.5+k*s*(1.53+u)
 let d=side>0?a:PI-a
 art(j%4===1?'quill':'black',px,py,r,r*.23,1-k,d+k*side*1.2,false,1.13,j)
 }
 art('black',(ex+x)/2,(ey+y)/2,s*.86,s*.18,1-loss,rootAngle,false,.86,18)
}
function floatFeathers(t,k,dark=false){
 for(let i=0;i<12;i++){
 let z=rnd(i+30),x=mod(rnd(i)*720-t*27*(z+.4),720)-125
 let y=mod(rnd(57+i)*410+t*32*(.5+z),410)-60
 let w=8+48*z*z
 art(i%2?'black':'quill',x,y,w,w*.19*(.35+abs(.62*sin(t*2.1+i))),clamp(k*(.42+.5*z)),1.2*sin(t+i)+i,false,dark?.4:.91,130*z)
 }}
function tiltPlate(id,x,y,scale,dx=0,dy=0,alpha=1,spin=0,lum=1){
 let im=sources[id],w=max(480,270*im.width/im.height)*scale,h=w*im.height/im.width
 let u=(.5-x)*w,v=(.5-y)*h
 art(id,240+u*cos(spin)-v*sin(spin)+dx,135+u*sin(spin)+v*cos(spin)+dy,w,h,alpha,spin,false,lum,-51)
}
function band(h=19){rect(0,0,480,h,'#020409');rect(0,270-h,480,h,'#020409')}
function caption(title,sub,a=1,align='left',y=223){
 let x=align==='left'?24:456
 const grad=ctx.createLinearGradient(0,y-54,0,260);grad.addColorStop(0,'#02081300');grad.addColorStop(1,'#040715ed')
 rect(0,y-54,480,314-y,grad,a)
 text(sub,x,y-14,5.5,'#ffd59b',align,a,600);text(title,x,y+1,8.5,'#fff6e4',align,a,600)
}
function flicker(t,amount){
 if(lowFX||amount<.03)return
 let n=floor(t*24)
 for(let j=0;j<17;j++){
 let y=rnd(n+j)*260
 rect(rnd(n*7+j)*442,y,96,rnd(j)*3,j%3?cyan:red,amount*.2*rnd(n+j))
 }
}
function panWipe(k,redMode=false){
 if(k<0||k>=1)return
 let x=790*k-152,c=redMode?red:cyan
 ctx.save();ctx.transform(1,0,-.32,1,x,0)
 for(let j=0;j<12;j++)rect(-110+j*16,0,5+5*rnd(j),270,j%3?ink:c,.32)
 rect(-47,0,110,270,'#040a12',.98);rect(52,0,2,270,c)
 ctx.restore()
}
function orbitScene(t,q){
 let u=q-32
 if(u<1.86){
 let k=ease(u/1.86)
 tiltPlate('m1',.5,.51,1.22-.12*k,38-54*k,0,1,.019*(1-k),.91)
 rain(t,.9);flare(422-181*k,130,59,'#ffbc61',.84)
 for(let i=0;i<3;i++){let x=mod(t*263+i*193,592)-60;rect(x-4,0,4,270,ink,.65);rect(x+4,0,1,270,ink,.8)}
 caption('末班车从他们面前开了过去。','档案 07    /    待撤离人数   0',ease(u*3))
 }else if(u<3.32){
 let k=ease((u-1.86)/1.46)
 tiltPlate('m2',.47,.441,1.06+.47*k,-17*k,4,1,.025*k)
 rain(t,.31);caption('电话接通了。可地图上，已经没有这条街。','旧城区    /    最后一次呼叫',1,'right')
 }else if(u<4){
 tiltPlate('d0',.515,.434,1.19+(u-3.32)*.53,0,0);rain(t,.33)
 }else{
 let k=ease((u-4)*1.2)
 tiltPlate('d1',.517,.414,1.57-.52*k,-10,0,1,.032*(1-k))
 flare(219,144,65+80*k,red,.79);rain(t,.44)
 speedline(t,1-k,220,144,red)
 }
 flicker(t,1-u%1);band(21)
 panWipe((u-1.78)/.17);panWipe((u-3.25)/.15,true)
 rect(0,0,480,270,ink,clamp((u-4.83)*6))
}
function arrival(t,q){
 let k=q/3
 if(q<1.54){
 let u=ease(q/1.6)
 tiltPlate('down',.5,.5,1.15+u*.86,0,-8,1,.074-.39*u,.76)
 projectField(t,240,119,.9,3.5)
 for(let i=0;i<4;i++)flare(70+111*i,106+36*sin(t+i),26,cyan,.43)
 text('洄  江  市',240,125,14,white,'center',ease(q*4)*ease((1.48-q)*3))
 text('07     /     暴 雨 第  107  天',240,146,5.3,white,'center',ease(q*4)*ease((1.48-q)*3))
 band(21);rect(0,0,480,270,ink,1-ease(t/.85))
 }else{
 let u=ease((q-1.54)/1.46)
 tiltPlate('cover',.64,.425,1.34-.33*u,25-13*u,0,1,-.032*(1-u),.83)
 rain(t,1.25);flare(127,173,49,cyan,.83)
 caption('「你们终于肯停这一站了。」','林 霁     /     雨务员',min(ease((q-1.54)*4),ease((3-q)*4)))
 band(21)
 }
 panWipe((q-1.47)/.15)
}
function rebirth(t,q){
 let k=q-90
 if(k<1.19){
 tiltPlate('m3',.51,.468,1.08+.29*ease(k),-11,6,1,.043*ease(k),.9)
 rain(t,.88)
 caption(k<.64?'「别跑了。」':'「嗯。」',k<.64?'林 霁':'许 野',1,'right')
 }else{
 let h=(k-1.19)/.81
 tiltPlate('up',.5,.5,1.13+.85*h,0,10*h,1,.19*h,.63)
 atmosphere(t,240,134,.85,h)
 plume(t,240,135,235*(1-h)+42,t,1,2.5)
 let size=113-87*h
 sprite(8,240,131,size,1-ease(h*1.38),.12*h)
 projectField(t,240,135,1,3.6)
 flare(240,135,260*h,'#68eaff',h*.91)
 speedline(t,h,240,135,white)
 rect(0,0,480,270,white,ease((h-.82)*6))
 }
 band(18)
}


// Three recurring match cuts: the reflected city, their hands, the last reflected sun.
// Fictional crew. The track retains its real artist credit.
const rollText=[
 ['#','制 作 人 员','BEFORE THE RAIN ENDS'],
 ['制作','迟昼工作室'],['监制','纪南乔'],['导演','岑夏'],['联合导演','俞山鸣'],
 ['#','故事与角色','STORY & CAST'],
 ['编剧','周迟　沈蘅'],['叙事设计','苏远音'],['分镜','余桥　阿野'],['对白演出','江念'],
 ['林霁','温知雨'],['许野','路鸣川'],['送线员','白屿'],['接线员','池澄'],
 ['#','美术与摄影','ART & CAMERA'],
 ['美术监督','钟海岚'],['人物原案','蓝鲸尾'],['归鸠设计','柏今　禾木'],['场景原画','程以北　青苔'],['像素绘制','徐礼　雨子'],['色彩设计','唐未央'],['摄影监督','宫千树'],['镜头设计','连川　白杨'],['剪辑','千叶舟'],
 ['#','战斗与特效','COMBAT & VFX'],
 ['战斗设计','陈泊舟'],['弹幕编排','三十七号'],['关卡设计','乔岩　曲风'],['特效监督','罗焰'],['打击演出','米岸　小凛'],['光影合成','一川星'],
 ['#','程序与技术','ENGINEERING'],
 ['主程序','陆舟'],['渲染开发','朔风　郁行'],['玩法程序','雨巷猫'],['音乐同步','杜清和'],['界面设计','鹿青　林洋'],['测试','栖迟　阿启　北港'],
 ['#','声音与音乐','SOUND & MUSIC'],
 ['声音设计','沈泽深'],['环境录音','南沚'],['混音','施言'],
 ['音乐','《小鸠》'],['','浅水 ShallowEnd'],['','After Life After Death'],
 ['#','特别鸣谢','SPECIAL THANKS'],
 ['','第七站的夜班接线员'],['','最后一班车的乘客'],['','以及屏幕前的你'],
 ['#','谢 谢 游 玩','END OF THE LINE']
]
function crewRoll(t){
 if(t<553||t>=T(184))return
 const u=(t-553)/(T(184)-553),a=min(.22+.78*ease((t-553)/.48),ease((1-u)*21)),x=401
 const g=ctx.createLinearGradient(283,0,480,0)
 g.addColorStop(0,'#04081900');g.addColorStop(.34,'#060c20be');g.addColorStop(1,'#03091cf1')
 rect(283,0,197,270,g,a)
 ctx.save();ctx.beginPath();ctx.rect(306,20,174,230);ctx.clip()
 let y=225-u*1460
 for(let [role,name,en] of rollText){
  if(role==='#'&&en!=='BEFORE THE RAIN ENDS')y+=17
  const b=min(ease((y-20)/22),ease((248-y)/21))*a
  if(b>0){
   if(role==='#'){
    line(x-45,y-17,x-6,y-17,'#ffc67c',.46,b*.74);ember(x,y-17,3,3,gold,b,PI/4);line(x+6,y-17,x+45,y-17,'#ffc67c',.46,b*.74)
    text(name,x,y-3,9.3,'#fff1d5','center',b)
    text(en,x,y+8,4.35,'#ffc88c','center',b,600)
   }else if(!role)text(name,x,y,6.6,white,'center',b)
   else{
    text(role,389,y,5.65,'#ffcea6','right',b,500)
    text(name,398,y,6.85,'#f6fbff','left',b,600)
   }
  }
  y+=role==='#'?38:20
 }
 ctx.restore()
}

// The flare axis runs through the moving optical centre. Aperture ghosts fall
// on the opposite side of the frame from the sun.
function eveningLens(x,y,power,t,stretch=1){
 if(power<.001)return
 let f=power*(lowFX?.36:1),dx=240-x,dy=135-y
 additive(()=>{
  ctx.save();ctx.translate(x,y);ctx.scale(1,.08)
  glow(0,0,153*stretch,'#ffb656',.65*f)
  ctx.scale(1,.22);glow(0,0,187*stretch,'#fff5c8',.78*f)
  ctx.restore()
 })
 additive(()=>{
  glow(x,y,111*stretch,'#ff9245',.32*f)
  ctx.save();ctx.translate(x,y);ctx.rotate(-.014)
  ctx.scale(1,.009);glow(0,0,320*stretch,'#ffcd8d',.53*f);ctx.restore()
  for(let [k,r,c,b] of [[.49,9,'#ffc075',.13],[.72,4,'#ffc55b',.25],[1.27,3,'#ffb160',.2],[1.58,15,'#eb672d',.18],[1.96,8,'#66e5fa',.17],[2.22,3,'#92d4ee',.23],[2.66,34,'#f66138',.13],[3.37,53,'#7d9cce',.095]]){
   let X=x+k*dx,Y=y+k*dy
   if(X<-r||X>480+r||Y<-r||Y>270+r)continue
   ctx.save();ctx.translate(X,Y);ctx.rotate(.23+.07*t);ctx.scale(.92,1)
   const g=ctx.createRadialGradient(0,0,0,0,0,r)
   g.addColorStop(0,c+'28');g.addColorStop(.74,c+'6f');g.addColorStop(.89,c+'db');g.addColorStop(1,c+'00')
   ctx.beginPath()
   for(let j=0;j<8;j++)ctx.lineTo(r*cos(j*PI/4),r*sin(j*PI/4))
   ctx.closePath();ctx.globalAlpha=clamp(f*b*1.72);ctx.fillStyle=g;ctx.fill();ctx.restore()
  }
 })
}
// Feather each shaft across its short axis, not along a hard polygon edge.
function eveningRays(x,y,t,a){
 if(a<=0)return
 additive(()=>{
  ctx.save();ctx.translate(x,y)
  for(let j=0;j<17;j++){
   let angle=(rnd(j+80)-.5)*2.58+.036*sin(t*.22+j*2),w=.016+.084*rnd(j+174)
   ctx.save();ctx.rotate(angle)
   let g=ctx.createLinearGradient(0,1,0,330)
   g.addColorStop(0,'#fff1bf00');g.addColorStop(.24,'#ffdfa1');g.addColorStop(1,'#ffaf5200')
   ctx.fillStyle=g;ctx.globalAlpha=clamp(a*(lowFX?.24:1)*(.012+.035*rnd(j+119)))
   for(let m=1;m<=5;m++){
    let s=w*330*m/5
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-s,330);ctx.lineTo(s,330);ctx.closePath();ctx.fill()
   }
   ctx.restore()
  }
  ctx.restore()
 })
}
function cloudRelease(t,q){
 let v=q-144,k=v/8,track=ease(k),drift=.67*track+.33*k
 let zoom=2.03-1.01*drift,dx=-39+55*drift+6*sin(PI*2*k),dy=107*(1-drift)
 let x=240+dx,y=135+(.264-.5)*270*zoom+dy
 let edge=ease((v-.64)/2.5),sun=ease((v-2.52)/.75),day=ease((v-.75)/2.65)
 tiltPlate('sun',.5,.5,zoom,dx,dy,1,0,.26+.74*day)
 // Independent cloud planes with a slower gilded cloud deck at the horizon.
 let back=.75*ease(v/6.7)+.25*k,mid=.72*ease(v/5.2)+.28*k,near=.77*ease(v/4.28)+.23*k
 for(let s of [-1,1]){
  let left=s<0
  art('bank2',x+s*(152+340*back)+26,y+4-62*back,570,133,1-ease((v-3.5)/3.8),s*.063,left,.49+.63*edge)
  art('bank1',x+s*(137+446*mid)-15,y-91-86*mid+12*s,686,270,1-ease((v-4)/3.5),PI-s*.13,left,.66+.56*edge)
  art('bank1',x+s*(128+418*mid)+36,y+122+140*mid-21*s,618,243,1-ease((v-3.1)/2.7),s*.1,!left,.72+.48*edge)
 }
 art('bank0',x-85-410*near,y-128-158*near,830,346,1-ease((v-2.6)/2.2),PI-.078,true,.73+.46*edge)
 art('bank0',x+213+435*near,y+89+149*near,965,372,1-ease((v-2.6)/2.4),.17,true,.82+.39*edge)
 art('bank0',x-160-467*near,y+169+117*near,896,344,1-ease((v-2.6)/2.5),-.17,false,.88+.41*edge)
 rect(0,0,480,270,'#091943',.3*(1-day))
 let pulse=Math.exp(-((v-3.12)**2)/.19)
 eveningRays(x,y,t,sun*(.75+.34*sin(k*PI)))
 eveningLens(x,y,sun*(.49+.84*pulse+.16*sin(PI*k)),t,1.06)
 additive(()=>{
  for(let j=0;j<62;j++){
   let z=rnd(j+182),l=(.5+.5*sin(t*(2+3*rnd(j+92))+j*7))**5
   let X=x+(rnd(j+6)-.5)*(26+45*z)*zoom,Y=y+(91+z*84)*zoom
   if(Y<255)line(X,Y,X+zoom*(2+7*l),Y,'#ffe2a4',.44,l*sun*.72)
  }
 })
 skydust(t,round(16+45*edge));projectField(t,x,y,.28,.18,true)
 rect(0,0,480,270,'#fff4d8',1-ease(v/.73))
 if(q>=148)caption('雨 停 了。','洄 江 市    /    第 七 站',min(ease(q-148),ease(151.7-q)),'right')
}

// Each cut has a new camera origin. All effects share the same shot transform.
// [in point (measures), eye x/y, starting/ending zoom, camera x/y, cigarette x/y]
const streetBoards=[
 [[0,.493,.36,1.045,1.32,12,0],[1.12,.421,.223,1.045,1.19,5,10],[2.18,.49,.286,1.23,1.09,-12,9],[2.60,.46,.274,1.055,1.23,-5,10]],
 [[0,.531,.425,1.04,1.31,-8,0,.506,.482],[1,.537,.39,1.10,1.255,-11,8,.513,.505],[2.02,.606,.203,1.065,1.53,-58,26,.316,.361]]
]
function cigaretteSmoke(x,y,t,scale){
 additive(()=>{
  glow(x,y,2.4*scale,'#ff6528',.52+.19*sin(t*2))
  circle(x,y,.53*scale,'#ffc172',0,.91)
  for(let j=0;j<4;j++){
   let X=x,Y=y
   for(let i=1;i<=46;i++){
    const a=i/46
    let u=x+scale*a*(12+7*sin(11*a-t*1.6)+2.7*sin(22*a-t*.93+j*.75)),v=y-a*scale*54
    line(X,Y,u,v,'#e0eaff',(.33+a*(1.35+j*.27))*scale,.082*(1-a))
    X=u;Y=v
   }
  }
 })
}
function streetCloseUp(t,q){
 let id=q<156?0:1,[n,,place,words]=shots[id],v=q-n,u=v/4,keys=streetBoards[id]
 let j=keys.findLastIndex(row=>v>=row[0]),[at,fx,fy,za,zb,cx,cy,sx,sy]=keys[j]
 let p=(v-at)/((keys[j+1]?.[0]??4)-at),d=p*.67+.33*ease(p)
 let name=(id?'balcony':'parcel')+j,z=mix(za,zb,d),im=sources[name],w=max(480,270*im.width/im.height)*z,h=w*im.height/im.width
 let X=240+cx*d+(id?-1:1)*3*sin(p*PI),Y=135+cy*d,rot=(id?1:-1)*(.018-.034*d)
 if(j>=1)Y+=min((h-270)*.41,(id&&j===2)?52:25)
 const track=(ax,ay)=>[X+(ax-.5)*w*cos(rot)-(ay-.5)*h*sin(rot),Y+(ax-.5)*w*sin(rot)+(ay-.5)*h*cos(rot)]
 const [ex,ey]=track(fx,fy)
 let hit=id?2.35:1.82,front=v-hit,lit=ease((front+.27)/.52)
 art(name,X,Y,w,h,1,rot,false,.87+.15*ease((v-.26)/2.42),-51)
 let slope=id?.71:.56,phase=clamp(front,-1.4,1.4),edge=ex-ey*slope+phase*164
 // Soft traveling cloud shadow on the wet floor, then hands, cheek, eyes.
 const g=ctx.createLinearGradient(edge-79,0,edge+79/(1+slope*slope),-(158*slope)/(1+slope*slope))
 g.addColorStop(0,'#ef9a2c00');g.addColorStop(.34,'#ffbc5918');g.addColorStop(.43,'#ffdb8154')
 g.addColorStop(.54,'#452d452a');g.addColorStop(.69,'#0e173b69');g.addColorStop(1,'#09163475')
 rect(0,0,480,270,g)
 let peak=Math.exp(-((front-.07)**2)/.07),sun=ease((v-.39)/1.42),shade=id?0:ease((v-2.14)/.26)
 let lx=36+88*sun+19*sin(v*1.78),ly=9+24*sin(v*.82)
 eveningRays(lx,ly-46,t,.58*sun)
 additive(()=>{
  glow(ex-11,ey+7,31+11*j,'#ffae54',.29*peak+lit*(.095-.048*shade))
  glow(lx,ly,210,'#ff983e',.25*sun)
 })
 eveningLens(lx,ly,(.24*sun+.74*peak+.13*lit)*(1-.4*shade),t,.88)
 if(id){
  cigaretteSmoke(...track(sx,sy),t,[.39,.67,1][j]*z)
  {
   const [rx,ry]=track(...[[.389,.359],[.125,.528],[.109,.572]][j])
   ctx.save();ctx.translate(rx,ry);ctx.scale(1,.58)
   for(let r=0;r<3;r++){
    let life=mod(.58*t+r/3,1)
    circle(0,0,life*[11,20,22][j]*z,'#fff1cb',.45,(1-life)*.46)
   }
   ctx.restore()
  }
 }
 for(let i=0;i<34;i++){
  let x=mod(rnd(i+781)*540+9*t+4*sin(i+t*1.2),510)-15,y=mod(rnd(i+812)*290-t*5,290)-10
  let alpha=ease((edge-x+slope*y)/85)*(.45+.4*sin(i+t*2))
  circle(x,y,.22+rnd(i+346)**4*.75,'#ffeda9',0,alpha)
 }
 const rim=ctx.createRadialGradient(ex,ey,55,ex,ey,333)
 rim.addColorStop(0,'#04081700');rim.addColorStop(1,'#05081f72');rect(0,0,480,270,rim)
 caption(words,place,min(ease((u-.56)*9),ease((1-u)*7)),id?'right':'left',229)
}

function epilogue(t,q){
 const r=mod(q,1)
 if(q<125){
 let k=ease(r*1.6),kick=Math.exp(-r*10)
 tiltPlate('stage',.5,.5,1.08+.42*k,-32*k,24*k,1,.05*sin(k*PI),.74)
 rain(t,.72)
 art('dove',300-28*k,113+121*k,386+148*k,0,1,.08-.39*k)
 sprite(6,116-k*39,137+65*k,29+k*8)
 floatFeathers(t,1-r)
 for(let i=0;i<560;i++){
 let f=rnd(i+51),angle=rnd(i+11)*TAU
 let R=r*(68+f*300),x=268+cos(angle)*R,y=142+sin(angle)*R*.56+125*r*r
 pix(x,y,2+5*f,1,i%2?cyan:'#ff7979',1-r,angle)
 }
 laser(300,145,290,267,gold,23*(1-r),1-r);flare(292,155,160,kick>.5?white:cyan,kick)
 speedline(t,kick,297,139,cyan)
 band(19*k);rect(0,0,480,270,white,kick*(lowFX?.18:.62));rect(0,0,480,270,'#000000',ease((r-.38)*1.6))
 return
 }
 if(q<128){
 let u=(q-125)/3
 tiltPlate('d2',.53,.53,1.49-.38*u,18*u,4,1,-.07+.075*u,.96)
 rain(t,.33)
 rect(0,0,480,270,'#000000',1-ease((q-125.52)*1.22))
 caption('「换我背你。」','许 野',min(ease(q-126),ease((128-q)*1.9)),'right')
 }else if(q<132){
 let k=(q-128)/4,lift=ease((k-.26)*1.37),x=257-27*k,y=169-86*lift+5*cos(t*2.7)+10*sin(k*PI*4)*sin(PI*k)
 let sc=1.14+.21*(1-lift)
 tiltPlate('stage',.5,.567,sc,0,-8+32*lift,1,.024*(1-lift),.74)
 let rise=ease((k-.52)*2.15)
 if(rise>0)tiltPlate('up',.5,.5,1.23,0,27*rise, rise,.8*rise*.08,.81)
 rain(t,.62);projectField(t,x,y,.41,-1.1)
 const h=90+47*k
 for(let s of [-1,1])quills(x+6,y-13,33+83*ease(k*2.2),t*2.65,-1,s)
 sprite(8,x,y,h,1,.04*sin(t*2.65))
 if(k<.45){
 ctx.save();ctx.translate(x,447-y);ctx.scale(1,-.55);actor(8,0,0,h,.34);ctx.restore()
 for(let j=0;j<4;j++){
 const a=mod(j*.25+t*.58,1)
 ctx.save();ctx.translate(x,221);ctx.scale(1,.09);circle(0,0,167*a,cyan,2,(1-a)*(1-k*2.2));ctx.restore()}
 }
 flare(x-8,y-12,46,cyan,.4);floatFeathers(t,.6*lift)
 }else if(q<136){
 let i=N-132
 const cuts=['m0','m1','m2','d3'],k=ease(r)
 const id=cuts[i],dir=i%2?1:-1
 tiltPlate(id,.5,.5,1.12+.14*k,dir*(24-51*k),5*cos(k*PI),1,.027*dir*(1-k))
 const v=mod(r+.12,1)
 if(i<3)rain(t,.33)
 let X=570-730*ease(v)
 for(let j=0;j<3;j++){let x=X+j*17;rect(x,-4,6,280,ink,.77);rect(x+5,-4,1,280,'#7093ab',.88)}
 line(0,200,480,200,ink,3,.62)
 flare(53+311*r,197,33,'#ffa53a',.45)
 caption(['他们曾经分一副耳机。','等同一班车。','拨过同一个号码。','后来，共用一颗心。'][i],'07   /   0'+(i+1),min(ease(r*6),ease((1-r)*7)),'left',231)
 panWipe((mod(r+.081,1))/.16)
 }else if(q<140){
 const k=(q-136)/4,u=ease(k),side=sin(PI*k)
 let x=240+48*sin(k*PI*1.8),y=160-48*u+6*sin(t*2.2)
 let w=1.32+.42*u
 tiltPlate('down',.5,.5,w,13*cos(t*.81),12*sin(t*.58),1,-.24+.47*u,.68)
 let cut=ease((k-.25)*2)
 if(cut>0)tiltPlate('cloud',.5,.5,1.31-.14*cut,0,0,cut,.16*(1-cut),.75)
 atmosphere(t,240,96,.43*cut,.45)
 projectField(t,x,y,.81,1.64)
 let span=113+41*side,phi=t*2.63
 for(let s of [-1,1])quills(x+4,y-16,span,phi,k*.65-.2,s)
 sprite(8,x,y,130-42*u,1,.1*sin(t*.72))
 floatFeathers(t,.9);rain(t,.29,true)
 glintStream(x,y,t,k)
 }else if(q<141.63){
 let k=(q-140)/1.63
 tiltPlate('d3',.5,.5,1.12+k*.39,19-21*k,-13*k,1,.05*sin(PI*k))
 projectField(t,268,166,1,1,true)
 flare(255,172,112,gold,ease(k))
 rect(0,0,480,270,'#ffeabd',ease((k-.91)*11))
 }else if(q<144){
 let k=(q-141.63)/2.37,u=ease(k),x=240,y=156-65*u
 tiltPlate('cloud',.5,.5,1.36+.32*u,0,20*u,1,.04+.22*u,.65)
 atmosphere(t,240,101,.9,k)
 plume(t,240,108,214-166*u,t*.87,.99,2)
 projectField(t,x,y,.9,-2.8)
 let sc=104-74*k
 const diss=ease(k*1.8)
 ctx.save();ctx.beginPath();ctx.rect(0,0,480,y+sc*(.55-1.18*diss));ctx.clip()
 actor(8,x,y,sc,1-.3*diss,sin(t)*.038);ctx.restore()
 for(let i=0;i<900;i++){
 let a=rnd(i+6),h=clamp((diss-a)*1.5),s=i%2?1:-1
 if(a>diss)continue
 let theta=h*10+t,rad=(11+63*rnd(i+39))*sin(PI*h)
 let X=mix(x+sc*(rnd(i)-.5)*.58,240,h)+s*rad*cos(theta+a),Y=mix(y+sc*(.5-a),100,h)+rad*sin(theta)*.41
 pix(X,Y,h*2+.78,.9,s>0?'#ff785c':cyan,1,t+i)
 }
 let v=ease((k-.35)*1.7)
 flare(240,100,174*v,white,.99);speedline(t,.6*ease(k),240,100,cyan)
 if(v>.04)laser(240,110,240,110-v*236,cyan,3+32*v*v,.91)
 rect(0,0,480,270,'#fff4cf',max(1-ease(k*10),ease((k-.83)*6)))
 }else if(q<152){
 cloudRelease(t,q)
 }else if(q<160){
 streetCloseUp(t,q)
 }else if(q<184){
 let i=shots.findLastIndex(o=>q>=o[0]),[n,id,place,words]=shots[i],end=shots[i+1]?.[0]||184
 let u=(q-n)/(end-n),k=ease(u)
 const shot=(j,v,a)=>{
 let im=shots[j][1],dir=j%2===0?1:-1
 if(im===2)tiltPlate('p2',.5,.5,1.048,0,0,a)
 else if(im===8)tiltPlate('p8',.5,.5,1.16+v*.67,0,18*v,a)
 else tiltPlate('p'+im,.5,.5,1.12+(dir>0?v:1-v)*.17,dir*(19-46*v),-11+17*v,a,.016*(1-v)*dir,1.02)
 }
 if(i>0&&u<.12&&i!==2&&i!==3){shot(i-1,1,1);shot(i,k,ease(u/.12))}
 else shot(i,k,1)
 if(id!==2){
 projectField(t,230,100,.48,.19,true);skydust(t,23)
 let xx=[324,81,0,376,332,360,68,406,261][id]
 flare(xx+17*k,116+14*cos(t*.32),48+31*sin(k*PI),'#ffb457',.44)
 }

 if(id===3)for(let j=0;j<6;j++)glow(47+76*j,110,53,'#ffcf79',.35*ease((u-j*.13)*6))
 if(id===5&&u>.48)text('「给先到家的那一个」',29,186,7,white,'left',ease((u-.48)*5))
 if(id!==8)caption(words,place,min(ease(u*6),ease((1-u)*6)),id===2||id>=3?'left':i%2?'right':'left',229)
 else caption('林霁　·　许野','后街十七号',sin(u*PI),'left')
 }else if(q<185){
 tiltPlate('sun',.5,.5,1.15,0,0,1,0,.55)
 let a=ease(r*1.38),y=55+147*a
 line(0,34,480,50,ink,3)
 for(let s of [-1,1]){let x=240+s*34*(1-ease(r*5));circle(x,y,5,'#ffb65c');circle(x,y,5.3,white,.6);flare(x-1.8,y-2,13,gold,.88)}
 if(a>.97){ctx.save();ctx.translate(240,206);ctx.scale(1,.22);circle(0,0,max(1,(r-.67)*460),white,1);ctx.restore()}
 rect(0,0,480,270,'#000000',ease((r-.77)/.23))
 }else{
 rect(0,0,480,270,'#000000')
 circle(190,135,2,red,0,1-ease(r*5));text('第 七 站　 已 送 达',240,135,8,white,'center',ease(r*6))
 }
 band(18);crewRoll(t)
}
function glintStream(x,y,t,k){
 for(let i=0;i<420;i++){
 let s=i%2?1:-1,u=mod(t*.57+rnd(i),1),px=x+s*(12+u*172+sin(8*u+t)*11)*rnd(i+21),py=y+u*(90+rnd(i+12)*87)-22*abs(sin(i))
 pix(px,py,.6+u*1.4,.72,i%3?cyan:gold,(1-u)*.92,t*2+i)
 }
}


let mouseX=0,mouseY=0,parX=0,parY=0,menuT=0
game.addEventListener('pointermove',e=>{
 const r=game.getBoundingClientRect();mouseX=(e.clientX-r.left)/r.width-.5;mouseY=(e.clientY-r.top)/r.height-.5
})
function titleFX(t){
 let h=1-Math.exp(-4*clamp(t-menuT,0,.1));menuT=t
 parX+=((lowFX?0:mouseX)-parX)*h;parY+=((lowFX?0:mouseY)-parY)*h
 if(mode!=='home')return
 let v=.5+.5*sin(t*1.82),pulse=mod(t*.18,1),x=149+7*sin(t*.19)+parX*12,y=174+3*cos(t*.27)+parY*8
 flare(x,y,26+v*18,cyan,.82)
 let spark=clamp(1-mod(t+1.4,7.64)*2)
 if(!lowFX){
 additive(()=>{
 bolt(180,0,240,110,floor(t*11),cyan,.48,.5*spark)
 glow(191,55,155,cyan,.41*spark)
 })
 for(let j=0;j<265;j++){
 let k=mod(t*.22+j*.6131,1),a=(k*10.3-rnd(j+22)*.8+t*1.14),r=10+138*k*k
 let px=x+r*cos(a)*1.42,py=y-k*164+sin(a)*r*.29
 let w=.44+.85*rnd(j+702)
 pix(px,py,w,w*.77,j%7?cyan:white,sin(k*PI)*.9,a)
 }}
 for(let j=0;j<18;j++){
 let z=rnd(j*11),k=mod(t*(.068+z*.12)+rnd(j+13),1),x0=rnd(j+7)*565-84*k+parX*24
 let y0=k*365-48
 if(x0<211)continue
 glow(x0,y0,2+z*9,cyan,(.07+.13*z)*sin(k*PI))
 }
 ctx.save();ctx.translate(x,y);ctx.scale(1,.27)
 circle(0,0,2+26*mod(t*.6,1),cyan,.87,1-mod(t*.6,1))
 ctx.restore()
}

function render(t){
 ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,480,270)
 const q=max(0,bar(t)),f=mod(q,1)*8
 if(storm)storm.visible=false;postClock=fxNow=t;heat=0;
 if(mode==='play'){
  let hide=!cutMode&&(N>=32&&N<40||N===115||N>=90&&N<=92||N>=124)
  $('tools').classList.toggle('cinema',N<4||hide);$('touch').hidden=!touchMode||N<3||hide
 }if(N>=124)epilogue(t,q);else battle(t,q,f)
 additive(()=>{for(let s of sparks)line(s.x,s.y,s.x-s.vx*.034,s.y-s.vy*.034,s.color,.88,s.life*4)})
 drawWorld()
}
function loop(stamp){
 if(dragging){if(!gl)requestAnimationFrame(loop);return}
 poll()
 if(mode==='play'){
 let t=audio.currentTime
 climate(t);if(audio.seeking)return
 if(t+0.05<lastT||t-lastT>2){lastT=max(0,t-.05);bullets=[];p.inv=.95}
 while(lastT+.00001<t&&mode==='play'){
 let dt=min(1/100,t-lastT);lastT+=dt;update(lastT,dt)
 }
 render(lastT);paintTime(lastT)
 }else if(['home','guide','chapters','finish'].includes(mode)){
 if(storm)storm.visible=false;let t=postClock=stamp*.001;trauma=0;heat=0
 ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,480,270)
 if(mode==='finish'){plate('sun',1.03);skydust(t)}
 else{plate('cover',1.05+.015*cos(t*.33),-16+8*sin(t*.19)+6*parX,3*cos(t*.27)+parY*5);rain(t,lowFX?.13:.56);titleFX(t)
 for(let j=0;j<42;j++){let k=mod(t*.18+rnd(j),1);pix(96+176*rnd(j*3+7),208-k*124,.7,.8,cyan,sin(PI*k))}
 }
 drawWorld()
 }
 if(!gl)requestAnimationFrame(loop)
}
async function init(){
 audio.volume=.7;readSave();volume(audio.volume)
 await Promise.all(Object.keys(DATA).map(async id=>{let im=new Image();im.src='data:image/png;base64,'+DATA[id];await im.decode();register(id,im);delete DATA[id]}))
 const atlasCells=[[.01,.001,.305,.333],[.335,.001,.304,.333],[.675,.001,.318,.34],[.01,.343,.29,.321],[.33,.37,.271,.267],[.61,.37,.38,.27],[.02,.67,.261,.316],[.306,.68,.34,.31],[.675,.666,.28,.329]]
 atlasCells.forEach((v,i)=>cell('s'+i,'cast',...v,true))
 for(let i=0;i<9;i++)cell('p'+i,'people',i%3/3+.0015,floor(i/3)/3+.002,.33,.328)
 for(let i=0;i<4;i++)cell('m'+i,'memory',i%2/2+.002,floor(i/2)/2+.003,.496,.494)
 cell('cloud','sky',.01,.001,.98,.49);cell('sun','sky',.01,.505,.98,.49)
 rainBatch=batch(800);pixelBatch=batch(5200);fxInit();setupTimeline();$('load').hidden=true;home()
 if(gl)gl.setAnimationLoop(loop);else requestAnimationFrame(loop)
 // DEVELOPMENT
}
init().catch(e=>{$('load').textContent='载入失败 · '+e.message;console.error(e)})
let cinemaTimer
game.addEventListener('pointermove',e=>{if(timeline.contains(e.target))return;if($('tools').classList.contains('cinema')&&mode==='play'){$('tools').classList.add('visible');clearTimeout(cinemaTimer);cinemaTimer=setTimeout(()=>$('tools').classList.remove('visible'),1450)}})
game.addEventListener('pointerdown',()=>{if($('tools').classList.contains('cinema')&&mode==='play')$('tools').classList.toggle('visible')})

