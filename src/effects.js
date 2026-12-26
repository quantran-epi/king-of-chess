import {$,PI,clamp} from './geometry'
import {Vector3} from 'three'
const rand=(a,b)=>a+(b-a)*Math.random()
class Foley{
 enable(){
  if(!window.AudioContext)return
  if(!this.ctx){
   let c=this.ctx=new AudioContext()
   this.bus=c.createDynamicsCompressor();this.bus.connect(c.destination)
   this.noise=c.createBuffer(1,c.sampleRate,c.sampleRate)
   let v=this.noise.getChannelData(0)
   for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1
  }
  if(this.ctx.state==='suspended')this.ctx.resume().catch(()=>{})
 }
 play(type){
  let c=this.ctx;if(!c||c.state!=='running')return
  let t=c.currentTime
  const hit=(freq,end,duration,amp,delay=0,q=0,attack=.003)=>{
   let start=t+delay,o,g=c.createGain(),f
   if(q){
    o=c.createBufferSource();o.buffer=this.noise
    f=c.createBiquadFilter();f.type='bandpass';f.Q.value=q;o.connect(f);f.connect(g)
   }else{o=c.createOscillator();f=o;o.connect(g)}
   g.connect(this.bus)
   f.frequency.setValueAtTime(freq,start);f.frequency.exponentialRampToValueAtTime(end,start+duration)
   g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(amp,start+attack);g.gain.exponentialRampToValueAtTime(.0001,start+duration)
   o.start(start);o.stop(start+duration+.005)
  }
  if(type==='guard'){
   hit(290,80,.133,.128);hit(2745,1260,.18,.184,0,2)
   for(let f of [1408,2759,3889])hit(f,f*.993,.3,.016,.021)
  }
  if(type==='charge'){hit(201,2100,.69,.159,0,1.7,.39);hit(102,493,.73,.052,0,.7,.446)}
  if(type==='shatter'){hit(2984,841,.47,.097,0,.78);hit(4909,3003,.29,.047,.042,3)}
  if(type==='swing')hit(316,2287,.26,.29,0,.62,.107)
  if(type==='click'){hit(985,349,.061,.11);hit(561,520,.092,.085,.009,1)}
  if(type==='land'||type==='step'||type==='wheel'||type==='hoof'){
   let a=type==='step'?.056:type==='land'?.157:type==='wheel'?.063:.113
   hit(rand(149,234),68,.114,a);hit(rand(581,955),327,.105,a*1.2,0,1.05)
   hit(rand(1850,2400),1607,.17,a*.53,.012,3.1)
   if(type==='hoof')hit(301,112,.101,.168,.044,1.5)
  }
  if(type==='boom'||type==='hit'||type==='check'){
   hit(187,38,.385,.33);hit(1193,141,.464,.395,0,.61)
   if(type==='boom')hit(454,55,.87,.43,.04,.8)
   else for(let f of [843,1418,2342,4201])hit(f,f*.993,rand(.26,.88),.035,.01)
  }
 }
}
export class Effects{
 constructor(settings){
  this.opts=settings;this.audio=new Foley();this.c=$('fx').getContext('2d')
  this.dust=Array.from({length:69},()=>[Math.random(),Math.random(),rand(0,6.3),rand(.45,1.55)])
  this.reset();this.resize()
 }
 resize(){
  let r=Math.min(devicePixelRatio,1.5)
  this.c.canvas.width=innerWidth*r;this.c.canvas.height=innerHeight*r;this.c.scale(r,r)
 }
 reset(){this.sparks=[];this.history=[];this.beam=null;this.rings=[];this.needsClear=true}
 sound(name){if(this.opts.sound)this.audio.play(name)}
 burst(pt,color,n,kind='q'){
  const blast=kind==='r',cold=color==='w',tint=blast?'#ff8b29':cold?'#42dfff':'#ff3812'
  this.rings.push({pt:pt.clone(),t:0,tint,blast})
  for(let i=0;i<n;i++){
   let a=rand(0,PI*2),speed=rand(.39,blast?3.4:2.6)
   this.sparks.push({pt:pt.clone(),v:new Vector3(Math.cos(a)*speed,rand(-1.15,2.52),Math.sin(a)*speed),t:0,end:rand(.23,.72),width:rand(.003,.01),color:i%3===0?tint:i%4===0?'#fff6ac':'#ffac41'})
  }
 }
 shatter(pt,team){
  this.sound('shatter')
  for(let i=0;i<22;i++){
   const cold=team==='w',a=i*2.39996
   let center=pt.clone()
   center.y+=rand(-.29,.44)
   this.sparks.push({shard:true,pt:center,v:new Vector3(1.12*Math.cos(a),rand(.43,2.03),1.12*Math.sin(a)),t:0,end:rand(.4,.73),width:rand(.008,.031),color:i%5===0?'#fec666':cold?'#a4eaff':'#ff5027'})
  }
 }
 trail(a,b,color,kind,c){this.history.push({a,b,color,t:0,c,kind})}
 orb(a,b,c,rock,kind,phase){this.beam={a,b,c,rock,kind,phase}}
 draw(cam,t,dt){
  let ctx=this.c,W=innerWidth,H=innerHeight
  ctx.clearRect(0,0,W,H)
  this.needsClear=this.sparks.length>0||this.history.length>0||this.rings.length>0||!!this.beam
  let v=this.opts.scene
  ctx.fillStyle=v===1?'#e2f8ff':v===2?'#ff824e':'#ffce74'
  for(let [x,y,phase,r] of this.dust){
   let X=(x+1+t*.009*r)%1*W+Math.cos(phase+t*.85)*8,Y=((y+t*(v===1?.051:.018)*r)%1)*H
   if(!cam.directed&&X>W*.2&&X<W*.8&&Y>H*.12&&Y<H*.88)continue
   ctx.globalAlpha=(.52+.43*Math.sin(phase+t))*(v===1?.92:.75)
   ctx.beginPath();ctx.ellipse(X,Y,r*(v===2?2.3:1),r,t+phase,0,PI*2);ctx.fill()
  }
  ctx.globalAlpha=1
  if(!this.needsClear)return
  const screen=p=>cam.project(p.x,p.y,p.z)
  const glow=([x,y,s],k,col)=>{
   let r=Math.max(.2,s*k),g=ctx.createRadialGradient(x,y,0,x,y,r)
   g.addColorStop(0,'#fff');g.addColorStop(.09,col+'f8');g.addColorStop(.34,col+'65');g.addColorStop(1,col+'00')
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
  }
  const stroke=(a,b,w,c)=>{
   ctx.strokeStyle=c;ctx.lineWidth=Math.max(.7,w);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()
  }
  ctx.globalCompositeOperation='lighter'
  ctx.lineCap='round'
  for(let h of this.history)h.t+=dt
  this.history=this.history.filter(h=>h.t<.245)
  let prev=null
  for(let h of this.history){
   const a=screen(h.a),b=screen(h.b),col=h.color==='w'?'#32baff':'#ff3814'
   let alpha=(1-h.t/.245)*clamp((h.c-.2)/.125)*clamp((.715-h.c)/.141)
   if(prev){
    let g=ctx.createLinearGradient(a[0],a[1],b[0],b[1])
    g.addColorStop(0,col+'00');g.addColorStop(.74,col+'83');g.addColorStop(.98,col+'e5');g.addColorStop(1,'#fff')
    ctx.globalAlpha=alpha*.89;ctx.fillStyle=g
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(prev.b[0],prev.b[1]);ctx.lineTo(prev.a[0],prev.a[1]);ctx.closePath();ctx.fill()
    stroke(b,prev.b,b[2]*.019,col+'8f');stroke(b,prev.b,b[2]*.004,'#fff9da')
   }
   prev={a,b,col,alpha}
  }
  if(prev){
   const {a,b,col,alpha}=prev
   ctx.globalAlpha=alpha*.75
   stroke(a,b,b[2]*.044,col+'77');stroke(a,b,b[2]*.009,'#f2ffff')
   glow(b,.134,col)
  }
  if(this.beam){
   let {a,b,c,rock,kind,phase:u}=this.beam,x=screen(a),y=screen(b),col=rock?'#fe8220':c==='w'?'#29d9ff':'#ff3a11'
   let amp=clamp((u-.14)/.165),r=x[2]*(.18+amp*.065)
   ctx.globalAlpha=.9*amp
   if(!rock){
    ctx.save();ctx.translate(x[0],x[1]);ctx.rotate(t*1.67)
    for(let j=0;j<3;j++){
     ctx.beginPath();ctx.ellipse(0,0,r*(1-.17*j),r*(1-.17*j),0,0,PI*2);ctx.strokeStyle=j===1?'#fff5c4':col;ctx.lineWidth=1+j*.24;ctx.stroke()
    }
    const count=kind==='q'?8:6
    for(let i=0;i<count;i++){
     const dir=i*PI*2/count
     stroke([r*Math.sin(dir),r*Math.cos(dir)],[r*Math.sin(dir+PI*4/count),r*Math.cos(dir+PI*4/count)],1.45,col)
     glow([r*Math.sin(dir),r*Math.cos(dir),r],.105,'#fff1c7')
    }
    ctx.restore()
   }
   if(!rock||u>.361){
    glow(x,.3,col);glow(y,rock?.28:.36,col)
    stroke(x,y,x[2]*.065,col+'67');stroke(x,y,x[2]*.01,'#fff8d1')
    if(!rock)for(let j of [-1,1]){
     let prev=x
     for(let i=1;i<=15;i++){
      let f=i/15,offset=Math.sin(f*PI)*Math.cos(t*20+f*9)*r*.35*j
      let now=[x[0]+(y[0]-x[0])*f+offset*.3,x[1]+(y[1]-x[1])*f+offset]
      stroke(prev,now,1.89,col);prev=now
     }
    }
   }
   this.beam=null
  }
  for(let ring of this.rings){
   ring.t+=dt
   const [x,y,s]=screen(ring.pt),u=clamp(ring.t/.54),r=(1-(1-u)**3)*s*(ring.blast?.86:.633)
   ctx.globalAlpha=(1-u)**3*.92
   glow([x,y,s],.63,ring.tint)
   for(let j=0;j<2;j++){
    ctx.strokeStyle=j?ring.tint:'#fff5cb';ctx.lineWidth=s*(j?.018:.006)*(1-u)+.5
    ctx.beginPath();ctx.ellipse(x,y,r*(1+j*.14),r*(1+j*.14)*.87,.29,0,PI*2);ctx.stroke()
   }
   const floor=cam.project(ring.pt.x,.012,ring.pt.z)
   ctx.globalAlpha=(1-u)*.5
   ctx.beginPath();ctx.ellipse(floor[0],floor[1],r*1.72,r*1.72*cam.a,0,0,PI*2);ctx.stroke()
  }
  this.rings=this.rings.filter(r=>r.t<.54)
  for(let sp of this.sparks){
   sp.t+=dt
   sp.v.y-=5.58*dt;sp.pt.addScaledVector(sp.v,dt)
   if(sp.pt.y<.01){sp.pt.y=.012;sp.v.y*=-.29}
   let [x,y,s]=screen(sp.pt),a=screen(sp.pt.clone().addScaledVector(sp.v,-.038))
   let k=clamp(1-sp.t/sp.end),r=Math.max(.58,s*sp.width*k)
   ctx.globalAlpha=k
   if(sp.shard){
    ctx.save();ctx.translate(x,y);ctx.rotate(sp.t*16+sp.end*200)
    ctx.fillStyle=sp.color;ctx.beginPath();ctx.moveTo(0,-2.1*r);ctx.lineTo(r,r);ctx.lineTo(-.91*r,r*.43);ctx.fill()
    ctx.restore()
   }else{
    stroke([x,y],a,r,sp.color)
    if(sp.width>.006)glow([x,y,s],.053,sp.color)
   }
  }
  this.sparks=this.sparks.filter(p=>p.t<p.end)
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
 }
}
