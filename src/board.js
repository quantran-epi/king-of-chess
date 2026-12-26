import {canvas,PI,square,$,clamp,rig} from './geometry.js'
import {Matrix4} from 'three'
const band=4.4,edge=8.8
function gold(c,x,y){
 let g=c.createLinearGradient(0,0,x,y)
 ;['#68411f','#ffe2a0','#a4743d','#ffedac','#8e5929','#dca860','#684326'].forEach((v,i)=>g.addColorStop(i/6,v))
 return g
}
function diamond(c,x,y,d,col){
 c.save();c.translate(x,y);c.rotate(PI/4);c.fillStyle=col;c.fillRect(-d/2,-d/2,d,d);c.restore()
}
function sideFace(){
 let el=canvas(2112,98),c=el.getContext('2d')
 let g=c.createLinearGradient(0,0,0,98)
 for(let [k,col] of [[0,'#eed48f'],[.05,'#856643'],[.08,'#3c2e24'],[.15,'#2a211a'],[.28,'#120e0c'],[.32,'#6d452d'],[.37,'#1c1718'],[.76,'#35211c'],[.8,'#967045'],[.87,'#110e0f'],[.93,'#402c21'],[1,'#100f11']])g.addColorStop(k,col)
 c.fillStyle=g;c.fillRect(0,0,2112,98)
 let brass=gold(c,2092,0)
 c.fillStyle=brass
 c.fillRect(0,14,2112,4);c.fillRect(0,72,2112,3)
 for(let k=0;k<2112;k+=12){c.fillStyle='rgba(0,0,0,.21)';c.fillRect(k,37,3,33)}
 for(let i=0;i<=8;i++){
  let x=96+i*240
  diamond(c,x,54,25,brass);diamond(c,x,54,17,'#472a1b');diamond(c,x,54,8,brass)
  for(let u of [-1,1]){
   c.fillStyle=brass;c.fillRect(x+u*26,53,u*52,2);diamond(c,x+u*82,54,5,brass)
  }
 }
 for(let i of [0,1]){
  c.save();if(i){c.translate(2112,0);c.scale(-1,1)}
  c.beginPath();c.moveTo(0,0);c.lineTo(83,0);c.lineTo(36,47);c.lineTo(69,92);c.lineTo(0,92);c.fillStyle=brass;c.fill()
  diamond(c,18,48,22,'#492a19');diamond(c,18,48,16,brass)
  c.restore()
 }
 return el
}
function makeSurface(img,coordinates){
 const el=$('table');el.width=el.height=2816
 const c=el.getContext('2d'),w=el.width,brass=gold(c,w,w*.37)
 c.fillStyle='#231e1b';c.fillRect(0,0,w,w)
 function stroke(d,col,n){c.lineWidth=n;c.strokeStyle=col;c.strokeRect(d,d,w-2*d,w-2*d)}
 stroke(4,brass,8);stroke(11,'#674424',5);stroke(15,brass,3)
 stroke(68,'#120f12',94);stroke(64,'#332a26',82);stroke(64,'#1e1d20',74)
 stroke(25,brass,3);stroke(105,brass,4);stroke(117,brass,9);stroke(125,'#54391f',3)
 c.drawImage(img,128,128,2560,2560)
 let v=c.createRadialGradient(1360,955,270,1408,1408,1795);v.addColorStop(0,'#fff8dd13');v.addColorStop(.6,'#a6702404');v.addColorStop(1,'#0404094b')
 c.fillStyle=v;c.fillRect(128,128,2560,2560)
 for(let i=0;i<4;i++){
  c.save();c.translate(1408,1408);c.rotate(i*PI/2);c.translate(-1408,-1408)
  for(let j=0;j<=8;j++){
   let x=128+320*j
   c.fillStyle=brass
   if(j>0&&j<8){
    for(let t of [-1,1]){
     c.beginPath();c.moveTo(x+t*14,65);c.lineTo(x+t*98,65);c.lineTo(x+t*35,70);c.fill()
     diamond(c,x+t*102,65,6,brass)
    }
    diamond(c,x,65,18,brass);diamond(c,x,65,10,'#412a1c')
   }
   if(j<8&&coordinates){
    c.textAlign='center';c.textBaseline='middle';c.font='bold 52px Georgia, serif'
    let val= ['ABCDEFGH','87654321','HGFEDCBA','12345678'][i][j]
    c.fillStyle='#f5d397';c.save();c.translate(x+160,69);c.rotate(PI);c.fillText(val,0,0);c.restore()
   }
  }
  c.fillStyle='#32241d';c.fillRect(4,4,121,121)
  c.strokeStyle=brass;c.lineWidth=6;c.strokeRect(5,5,120,120)
  diamond(c,65,65,83,brass);diamond(c,65,65,75,'#1b1b1d')
  c.translate(65,65)
  for(let j=0;j<8;j++){
   c.rotate(PI/4);c.beginPath();c.moveTo(0,10);c.quadraticCurveTo(-17,22,0,j%2?51:36);c.quadraticCurveTo(17,22,0,10)
   c.fillStyle=brass;c.fill()
  }
  diamond(c,0,0,16,brass)
  c.restore()
 }
}
// Contact occlusion and projected silhouettes on a layer pinned to the stone.
const shadeAtlas=new Map()
export function silhouette(p){
 let key=p.c+p.k+p.yaw.toFixed(2)
 if(shadeAtlas.has(key))return shadeAtlas.get(key)
 let img=canvas(260),c=img.getContext('2d'),data=c.createImageData(260,260)
 const {pos,bone,palette:m}=rig({...p,x:0,z:0,y:0,pose:null,size:1},new Matrix4())
 for(let i=0,a=0;i<bone.length;i++,a+=3){
  let j=bone[i]*16,x=pos[a],y=pos[a+1],z=pos[a+2],vy=m[j+1]*x+m[j+5]*y+m[j+9]*z+m[j+13]
  let u=Math.round(95+99*(m[j]*x+m[j+4]*y+m[j+8]*z+m[j+12]+vy*.505)),v=Math.round(99+99*(m[j+2]*x+m[j+6]*y+m[j+10]*z+m[j+14]+vy*.355))
  let r=vy>.12?6:4
  for(let b=-r;b<=r;b++)for(let a=-r;a<=r;a++)data.data[((v+b)*260+u+a)*4+3]=230
 }
 c.putImageData(data,0,0)
 let blur=canvas(260),b=blur.getContext('2d');b.filter='blur(4px)';b.drawImage(img,0,0);b.filter='none'
 let v=b.createRadialGradient(95,99,19,95,99,50)
 v.addColorStop(0,'#000');v.addColorStop(.34,'#000c');v.addColorStop(.64,'#0005');v.addColorStop(1,'#0000')
 b.fillStyle=v;b.fillRect(0,0,260,260)
 shadeAtlas.set(key,blur);return blur
}
export class Board{
 async init(coords){
  this.tex=new Image();this.tex.src='stone.webp';await this.tex.decode()
  this.skin(coords)
  this.sides=[]
  for(let i=0;i<4;i++){
   const c=sideFace();$('floor').prepend(c);this.sides.push(c)
  }
  this.projected=[]
  this.shadow=$('shadow');this.shadow.width=this.shadow.height=1260
  this.mark=$('marks');this.mark.width=this.mark.height=1600
 }
 skin(coords){this.filmTexture=null;this.dirty=true;makeSurface(this.tex,coords)}
 enableCache(){
  this.flat=canvas(1)
  this.highlight=canvas(1);this.highlight.id="highlight";this.mark.after(this.highlight);this.mark.hidden=true
  this.stage=canvas(1792)
  this.flat.id='cache'
  this.dirty=true
  $('floor').after(this.flat,this.highlight)
 }
 // Cache a projection of the static surface on machines without hardware compositing.
 // Every pixel row follows the exact inverse projection, with bilinear filtering.
 flatten(cam){
  if(!this.flat||!this.dirty)return
  this.dirty=false
  const n=this.stage.width
  let b=this.stage.getContext('2d',{willReadFrequently:true})
  for(let el of [$('table'),this.shadow])b.drawImage(el,0,0,n,n)
  let tex=new Uint32Array(b.getImageData(0,0,n,n).data.buffer)
  let ratio=clamp(Math.min(devicePixelRatio,1.65),1,1.65)
  let w=this.flat.width=Math.round(innerWidth*ratio),h=this.flat.height=Math.round(innerHeight*ratio)
  let ctx=this.flat.getContext('2d'),im=ctx.createImageData(w,h),pixels=new Uint32Array(im.data.buffer)
  const s=n/8.8,dx=cam.cy,dz=cam.sy
  let corners=[[-4.4,-4.4],[4.4,-4.4],[4.4,4.4],[-4.4,4.4]].map(([x,z])=>cam.project(x,0,z))
  let ymin=Math.max(0,Math.floor(Math.min(...corners.map(p=>p[1]))*ratio)),ymax=Math.min(h,Math.ceil(Math.max(...corners.map(p=>p[1]))*ratio))
  for(let j=ymin;j<ymax;j++){
   let sy=(j+.5)/ratio-cam.cy0,d=cam.a*cam.f+sy*cam.b
   if(d<=0)continue
   let z=sy*cam.D/d,r=(cam.D-z*cam.b)/cam.f
   let X=(cam.x+z*dz+4.4)*s-.5,Z=(cam.z+z*dx+4.4)*s-.5
   let ax=r*dx*s,az=-r*dz*s
   for(let i=0,k=j*w;i<w;i++,k++){
    const x=(i+.5)/ratio-cam.cx
    let u=X+ax*x,v=Z+az*x
    if(u<0||v<0||u>=n-1||v>=n-1)continue
    let a=u|0,f=v|0,q=f*n+a
    let m=((u-a)*256)|0,g=((v-f)*256)|0
    let c0=tex[q],c1=tex[q+1],c2=tex[q+n],c3=tex[q+n+1]
    let ab=(((c0&16711935)*(256-m)+(c1&16711935)*m)>>>8)&16711935
    let cd=(((c2&16711935)*(256-m)+(c3&16711935)*m)>>>8)&16711935
    let ag=(((c0&65280)*(256-m)+(c1&65280)*m)>>>8)&65280
    let cg=(((c2&65280)*(256-m)+(c3&65280)*m)>>>8)&65280
    pixels[k]=0xff000000|(((ab*(256-g)+cd*g)>>>8)&16711935)|(((ag*(256-g)+cg*g)>>>8)&65280)
   }
  }
  ctx.putImageData(im,0,0)
  this.flat.hidden=false
  $('floor').classList.add('cached')
 }
 // On software-only browsers, sample the ground directly in screen space.
 // Reuse the graded texture and frame buffer throughout a shot. A perspective
 // transform of the full-size board through CSS can cover millions of offscreen pixels.
 filmFloor(cam){
  const n=this.stage.width
  if(!this.filmTexture){
   const b=this.stage.getContext('2d',{willReadFrequently:true})
   b.drawImage($('table'),0,0,n,n)
   b.fillStyle='#0a11284a';b.fillRect(0,0,n,n)
   this.filmTexture=new Uint32Array(b.getImageData(0,0,n,n).data.buffer)
  }
  const ratio=Math.min(.9,1200/Math.max(innerWidth,innerHeight))
  const w=Math.round(innerWidth*ratio),h=Math.round(innerHeight*ratio)
  const ctx=this.flat.getContext('2d')
  if(!this.filmBuffer||this.filmBuffer.width!==w||this.filmBuffer.height!==h){
   this.filmBuffer=ctx.createImageData(w,h)
   this.filmPixels=new Uint32Array(this.filmBuffer.data.buffer)
  }
  if(this.flat.width!==w||this.flat.height!==h){
   this.flat.width=w;this.flat.height=h
  }
  const pixels=this.filmPixels,tex=this.filmTexture,s=n/edge
  const sx=innerWidth/w,sy=innerHeight/h
  pixels.fill(0)
  for(let j=0;j<h;j++){
   const dy=(j+.5)*sy-cam.cy0,d=cam.a*cam.f+dy*cam.b
   if(d<=0)continue
   const z=dy*cam.D/d
   if(Math.abs(z)>13)continue
   const r=(cam.D-z*cam.b)/cam.f*s
   const u=(sx*.5-cam.cx)*r,du=cam.cy*r*sx,dv=-cam.sy*r*sx
   let x=(cam.x+z*cam.sy+band)*s+u*cam.cy,v=(cam.z+z*cam.cy+band)*s-u*cam.sy
   for(let k=j*w,end=k+w;k<end;k++,x+=du,v+=dv)
    if(x>=0&&v>=0&&x<n&&v<n)pixels[k]=tex[(v|0)*n+(x|0)]
  }
  ctx.putImageData(this.filmBuffer,0,0)
  this.flat.hidden=false
 }
 move(cam,orbit){
  this.dirty=true
  if(this.flat&&cam.directed){
   this.cam=cam
   this.filmFloor(cam)
   return
  }
  if(this.flat&&orbit){
   this.flat.hidden=true
   $('floor').classList.remove('cached')
  }
  for(let el of [$('table'),this.shadow,this.mark]){
   let s=edge/el.width
   el.style.transform=cam.plane([-band,0,-band],[s,0,0],[0,0,s])
  }
  this.cam=cam
  if(this.flat&&this.state)this.marks(this.state)
  for(let i=0;i<4;i++){
   let f=Math.cos(i*PI/2),r=Math.sin(i*PI/2),el=this.sides[i]
   let front=cam.D*cam.b*(cam.cy*f+cam.sy*r)+cam.x*r+cam.z*f>band
   el.style.visibility=front?'visible':'hidden'
   if(front)el.style.transform=cam.plane([band*(r-f),0,band*(r+f)],[f/240,0,-r/240],[0,-1/240,0])
  }
  $('sky').style.transform='translate3d('+(-Math.sin(cam.yaw)*2.8-cam.x*.7)+'%, '+((cam.elev-.78)*-4-cam.z*.8)+'%,0) scale('+(1.123+.021*(cam.zoom-1))+')'
 }
 dynamicShadows(tokens){
  tokens.forEach((p,i)=>{
   if(!p)return
   let el=this.projected[i]
   if(!el){
    el=this.projected[i]=canvas(260)
    $('floor').append(el)
   }
   let key=p.c+p.k+p.home
   if(el.dataset.key!==key){
    let c=el.getContext('2d');c.clearRect(0,0,260,260)
    c.drawImage(silhouette({...p,yaw:p.home}),0,0)
    el.dataset.key=key
   }
   el.hidden=false
   el.style.opacity=clamp(.62*(p.size??1)/(1+Math.abs(p.y||0)))
   el.style.transform=this.cam.plane([p.x-.96,0,p.z-1],[1/99,0,0],[0,0,1/99])
  })
 }
 shadows(pieces){
  this.projected.forEach(e=>e.hidden=true)
  this.dirty=true
  let c=this.shadow.getContext('2d')
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1260,1260);let unit=1260/edge;c.setTransform(unit,0,0,unit,630,630)
  for(let p of pieces){
   let img=silhouette({...p,yaw:p.home||0})
   c.globalAlpha=clamp(.52*(p.size??1)/(1+Math.abs(p.y||0)))
   c.drawImage(img,p.x-.96,p.z-1,2.626,2.626)
   let v=c.createRadialGradient(p.x,p.z,0,p.x,p.z,.49)
   v.addColorStop(0,'#120a07fa');v.addColorStop(.56,'#120a07f5');v.addColorStop(.76,'#140e0b66');v.addColorStop(1,'#120a0700')
   c.fillStyle=v;c.fillRect(p.x-.5,p.z-.5,1,1)
  }
 }
 marks({from,moves,last,check,hover,hints}){
  this.state={from,moves,last,check,hover,hints}
  let c=(this.flat?this.highlight:this.mark).getContext('2d'),s=1600/edge
  if(this.flat&&this.cam){
   if(this.highlight.width!==innerWidth||this.highlight.height!==innerHeight){this.highlight.width=innerWidth;this.highlight.height=innerHeight}
   c.clearRect(0,0,innerWidth,innerHeight)
   let trace=(x,z,r,circle=false)=>{
    c.beginPath()
    for(let i=0;i<(circle?32:4);i++){
     let [a,b]=this.cam.project(x+r*(circle?Math.cos(i*PI/16):[-1,1,1,-1][i]),0,z+r*(circle?Math.sin(i*PI/16):[-1,-1,1,1][i]))
     if(i)c.lineTo(a,b);else c.moveTo(a,b)
    }
    c.closePath()
   }
   let rect=(sq,fill,border)=>{
    if(!sq)return
    let [x,z]=square(sq)
    trace(x,z,.487);c.fillStyle=fill;c.fill()
    if(border){c.strokeStyle=border;c.lineWidth=.026*this.cam.S;c.stroke()}
   }
   if(last){rect(last.from,'#ffcc5c42');rect(last.to,'#ffcc5c59','#ffe292a1')}
   if(check)rect(check,'#ea222990','#ff8d70')
   rect(hover,'#fff2d01d','#fff0b5a1')
   rect(from,'#efb32e7c','#ffdf7b')
   if(from&&hints)for(let m of moves){
    if(m.captured)rect(m.to,'#c84a184f','#ff8032')
    let [x,z]=square(m.to)
    trace(x,z,m.captured?.42:.124,true)
    c.fillStyle=m.captured?'#fa44161a':'#112b34bd';c.fill()
    c.strokeStyle=m.captured?'#ffb77b':'#fce3a0';c.lineWidth=(m.captured?.038:.017)*this.cam.S;c.stroke()
   }
   return
  }
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,1600,1600)
  c.setTransform(s,0,0,s,800,800)
  function cell(sq,fill,border){
   if(!sq)return
   let [x,z]=square(sq);c.fillStyle=fill;c.fillRect(x-.495,z-.495,.99,.99)
   if(border){c.strokeStyle=border;c.lineWidth=.035;c.strokeRect(x-.467,z-.467,.934,.934)}
  }
  if(last){cell(last.from,'#ffd46242');cell(last.to,'#ffce5459','#ffe292a0')}
  if(check)cell(check,'#e32428b0','#ff8d70')
  if(hover)cell(hover,'#fff7cf27','#ffe7aca1')
  if(!from)return
  cell(from,'#efb32e8c','#ffdf7b')
  if(!hints)return
  for(const m of moves){
   let [x,z]=square(m.to)
   if(m.captured)cell(m.to,'#c84a184f','#ff8032')
   c.beginPath();c.arc(x,z,m.captured?.42:.124,0,PI*2)
   c.fillStyle=m.captured?'#ff44161a':'#112b34bd';c.fill()
   c.strokeStyle=m.captured?'#ffb77b':'#fce3a0';c.lineWidth=m.captured?.04:.018;c.stroke()
  }
 }
}
