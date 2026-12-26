import {silhouette} from './board'
import {canvas,rig,models,lut,clamp,$,PI} from './geometry.js'
const glVert=`#version 300 es
precision highp float;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in float bone;
layout(location=3) in float paint;
layout(location=4) in float ao;
uniform mat4 joints[32];
uniform sampler2D lighting;
uniform vec4 camera;
uniform vec3 tint;
out vec3 shade;
void main(){
 mat4 m=joints[int(bone)];
 vec3 p=(m*vec4(pos,1.)).xyz;
 float w=15.-p.z;
 gl_Position=vec4(camera.x*p.x+camera.z*w,camera.y*p.y+camera.w*w,w*1.04-1.02,w);
 vec3 N=normalize(mat3(m)*normal);
 vec2 coord=(N.xy*63.5+64.);
 coord.y+=128.*(paint+tint.x);
 vec3 c=texture(lighting,coord/vec2(128.,3072.)).rgb*(paint==6.?1.:ao);
 shade=mix(c,vec3(1.,.78,.36),tint.y);
}`
const glFrag=`#version 300 es
precision highp float;
in vec3 shade;
out vec4 frag;
void main(){ frag=vec4(shade,1.); }`
class GPU{
 constructor(gl){
  this.gl=gl
  let pg=this.program=gl.createProgram()
  for(let [type,src] of [[gl.VERTEX_SHADER,glVert],[gl.FRAGMENT_SHADER,glFrag]]){
   let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(pg,s)
  }
  gl.linkProgram(pg)
  if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg))
  gl.useProgram(pg)
  for(let name of ['tint','camera','joints'])this[name]=gl.getUniformLocation(pg,name)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,128,3072,0,gl.RGBA,gl.UNSIGNED_BYTE,lut())
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  for(let p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE)
  gl.enable(gl.DEPTH_TEST)
  for(let model of Object.values(models)){
   let vao=model.vao=gl.createVertexArray()
   gl.bindVertexArray(vao)
   const upload=(target,array)=>{let b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,array,gl.STATIC_DRAW)}
   ;['pos','norm','bone','paint','ao'].forEach((k,i)=>{
    upload(gl.ARRAY_BUFFER,model[k]);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i<=1?3:1,gl.FLOAT,false,0,0)
   })
   upload(gl.ELEMENT_ARRAY_BUFFER,model.index)
  }
 }
 resize(r){
  let gl=this.gl
  gl.canvas.width=Math.round(innerWidth*r);gl.canvas.height=Math.round(innerHeight*r);gl.viewport(0,0,gl.canvas.width,gl.canvas.height)
 }
 draw(camera,pieces){
  const gl=this.gl
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
  gl.uniform4f(this.camera,camera.f*2/innerWidth,camera.f*2/innerHeight,camera.cx*2/innerWidth-1,1-camera.cy0*2/innerHeight)
  for(let p of pieces){
   if(p.size<.008)continue
   let model=rig(p,camera.view)
   gl.bindVertexArray(model.vao);gl.uniformMatrix4fv(this.joints,false,model.palette)
   gl.uniform3f(this.tint,p.c==='b'?12:0,p.flash||0,0)
   gl.drawElements(gl.TRIANGLES,model.index.length,gl.UNSIGNED_SHORT,0)
  }
 }
}
// CPU z-buffer for browsers without WebGL2. Pixels are only recomputed for
// figures whose skeleton or projection has changed. Each tile is supersampled.
// Only cull closed, consistently wound solids. Leave cloth, banners and
// open trim two-sided, and correct the winding of any inside-out solids.
function softwareFaces(model){
 const {index,pos,bone}=model
 const parents=Int32Array.from(bone,(_,i)=>i)
 const root=i=>{while(i!==parents[i])i=parents[i]=parents[parents[i]];return i}
 for(let i=0;i<index.length;i+=3){
  const a=root(index[i])
  parents[root(index[i+1])]=a
  parents[root(index[i+2])]=a
 }
 const groups=new Map()
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2],key=root(a)
  if(!groups.has(key))groups.set(key,{edges:new Set(),faces:[],v:0})
  const block=groups.get(key)
  block.faces.push(a,b,c)
  for(const [u,v] of [[a,b],[b,c],[c,a]]){
   if(!block.edges.delete(v*65536+u))block.edges.add(u*65536+v)
  }
  const A=3*a,B=3*b,C=3*c
  block.v+=pos[A]*(pos[B+1]*pos[C+2]-pos[B+2]*pos[C+1])
          +pos[A+1]*(pos[B+2]*pos[C]-pos[B]*pos[C+2])
          +pos[A+2]*(pos[B]*pos[C+1]-pos[B+1]*pos[C])
 }
 let closed=[],open=[]
 for(const {edges,faces,v} of groups.values()){
  if(edges.size||Math.abs(v)<1e-11)open.push(...faces)
  else if(v>0)closed.push(...faces)
  else for(let i=0;i<faces.length;i+=3)closed.push(faces[i],faces[i+2],faces[i+1])
 }
 model.frontEnd=closed.length
 model.faces=Uint16Array.from(closed.concat(open))
}
let points=new Float32Array(6*9000),depth=new Float32Array(0)
function raster(indices,rgba,w,h,frontEnd){
 const P=points
 if(depth.length<w*h)depth=new Float32Array(w*h)
 depth.fill(-100,0,w*h)
 for(let i=0;i<indices.length;i+=3){
  let a=indices[i]*6,b=indices[i+1]*6,c=indices[i+2]*6
  let xa=P[a],ya=P[a+1],xb=P[b],yb=P[b+1],xc=P[c],yc=P[c+1]
  let dx1=xb-xa,dy1=yb-ya,dx2=xc-xa,dy2=yc-ya,det=dx1*dy2-dy1*dx2
  if((i<frontEnd&&det>=0)||Math.abs(det)<.0001)continue
  let left=Math.max(0,Math.ceil(Math.min(xa,xb,xc))),right=Math.min(w-1,Math.floor(Math.max(xa,xb,xc)))
  if(left>right)continue
  let top=Math.max(0,Math.ceil(Math.min(ya,yb,yc))),bottom=Math.min(h-1,Math.floor(Math.max(ya,yb,yc)))
  if(top>bottom)continue
  let inv=1/det,ux=dy2*inv,uy=-dx2*inv,vx=-dy1*inv,vy=dx1*inv
  let z0=P[a+2],zu=P[b+2]-z0,zv=P[c+2]-z0
  for(let y=top;y<=bottom;y++){
   let u=(left-xa)*ux+(y-ya)*uy,v=(left-xa)*vx+(y-ya)*vy
   for(let x=left,l=y*w+x;x<=right;x++,l++,u+=ux,v+=vx){
    if(u<-.00001||v<-.00001||u+v>1.00001)continue
    let z=z0+u*zu+v*zv
    if(z<depth[l])continue
    depth[l]=z
    let g=1-u-v
    rgba[l]=0xff000000 | (g*P[a+3]+u*P[b+3]+v*P[c+3]) | ((g*P[a+4]+u*P[b+4]+v*P[c+4])<<8) | ((g*P[a+5]+u*P[b+5]+v*P[c+5])<<16)
   }
  }
 }
}
function makeTile(p,cam,unit,fast,tile){
 let {pos,norm,paint,ao,bone,faces,frontEnd,palette:m}=rig(p,cam.view),table=lut(),color=p.c==='w'?0:12,flash=p.flash||0
 let l=1e4,r=-l,top=l,bottom=-l
 let ox=m[12],oy=m[13],oz=m[14],di=1/(15-oz),inv=1/(p.size||1)
 for(let i=0,a=0,b=0;i<bone.length;i++,a+=3,b+=6){
  let j=16*bone[i]
  let x=pos[a],y=pos[a+1],z=pos[a+2]
  let vx=m[j]*x+m[j+4]*y+m[j+8]*z+m[j+12]-ox,vy=m[j+1]*x+m[j+5]*y+m[j+9]*z+m[j+13]-oy,vz=m[j+2]*x+m[j+6]*y+m[j+10]*z+m[j+14]-oz
  if(!fast){let k=1/(1-vz*di);vx=(vx+ox*vz*di)*k;vy=(vy+oy*vz*di)*k}
  vx*=unit;vy*=-unit
  points[b]=vx;points[b+1]=vy;points[b+2]=vz
  if(vx<l)l=vx;if(vx>r)r=vx;if(vy<top)top=vy;if(vy>bottom)bottom=vy
  x=norm[a];y=norm[a+1];z=norm[a+2]
  let nx=(m[j]*x+m[j+4]*y+m[j+8]*z)*inv,ny=(m[j+1]*x+m[j+5]*y+m[j+9]*z)*inv
  let o=4*((color+paint[i])*16384+clamp((64+63.5*ny)|0,0,127)*128+clamp((64+63.5*nx)|0,0,127)),intensity=(paint[i]===6?1:ao[i])*(1-flash)
  points[b+3]=table[o]*intensity+flash*255;points[b+4]=table[o+1]*intensity+flash*196;points[b+5]=table[o+2]*intensity+flash*92
 }
 l=Math.floor(l)-1;top=Math.floor(top)-1
 let w=Math.ceil(r-l)+2,h=Math.ceil(bottom-top)+2
 for(let i=0;i<bone.length*6;i+=6){points[i]-=l;points[i+1]-=top}
 if(!tile)tile={img:canvas(w,h)}
 const im=tile.img
 if(im.width<w||im.width>w+196)im.width=w+48
 if(im.height<h||im.height>h+196)im.height=h+48
 let ctx=im.getContext('2d')
 if(!tile.data||tile.data.width!==im.width||tile.data.height!==im.height){
  tile.data=ctx.createImageData(im.width,im.height)
  tile.pixels=new Uint32Array(tile.data.data.buffer)
 }
 tile.pixels.fill(0)
 raster(faces,tile.pixels,im.width,h,frontEnd)
 ctx.putImageData(tile.data,0,0,0,0,w,h)
 tile.w=w;tile.h=h;tile.l=l;tile.t=top;tile.unit=unit
 return tile
}
class CPU{
 constructor(el){Object.values(models).forEach(softwareFaces);this.el=el;this.ctx=el.getContext('2d');this.cache=new Map();this.live=new Map()}
 resize(r){
  this.r=Math.min(r,2)
  this.el.width=Math.round(innerWidth*this.r);this.el.height=Math.round(innerHeight*this.r)
  this.ctx.scale(this.r,this.r);this.cache.clear();this.prev=null
 }
 draw(cam,pieces,orbit){
  const ctx=this.ctx

  const key=orbit?[Math.round(cam.yaw*42),Math.round(cam.elev*43),"fast"].join():[cam.yaw,cam.elev,cam.zoom,cam.x,cam.z].join()
  const full=orbit||key!==this.key||!this.prev
  if(key!==this.key){this.cache.clear();this.key=key}
  let rect=null
  if(!full){
   for(let p of pieces)if(p.pose){
    let [x,y,s]=cam.project(p.x,p.y||0,p.z),[a,b]=cam.project(p.x,0,p.z)
    let left=Math.floor(x-1.4*s),top=Math.floor(y-2.14*s),right=Math.ceil(x+1.7*s),bottom=Math.ceil(Math.max(y,b)+s*1.21)
    if(!rect)rect=[left,top,right,bottom]
    else rect=[Math.min(left,rect[0]),Math.min(top,rect[1]),Math.max(right,rect[2]),Math.max(bottom,rect[3])]
   }
  }
  let clip=rect&&this.prev?.length?[Math.min(rect[0],this.prev[0]),Math.min(rect[1],this.prev[1]),Math.max(rect[2],this.prev[2]),Math.max(rect[3],this.prev[3])]:rect
  this.prev=rect||[]
  if(clip){
   ctx.save()
   ctx.beginPath();ctx.rect(clip[0],clip[1],clip[2]-clip[0],clip[3]-clip[1]);ctx.clip()
   ctx.clearRect(clip[0],clip[1],clip[2]-clip[0],clip[3]-clip[1])
  }else ctx.clearRect(0,0,innerWidth,innerHeight)
  for(let p of pieces)if(p.pose||cam.directed){
   let [a,b,s]=cam.project(p.x,0,p.z)
   ctx.save();ctx.translate(a,b)
   ctx.transform(s*cam.cy,s*cam.sy*cam.a,-s*cam.sy,s*cam.cy*cam.a,0,0)
   ctx.globalAlpha=.59*(p.size??1)/(1+Math.abs(p.y||0))
   ctx.drawImage(silhouette({...p,yaw:p.home}),-.96,-1,2.626,2.626)
   ctx.restore()
  }
  let order=pieces.map(p=>[p,...cam.project(p.x,p.y||0,p.z)]).sort((a,b)=>a[4]-b[4])
  for(let [p,x,y,s] of order){
   if(clip&&(x+s*1.75<clip[0]||y+s<clip[1]||x-s*1.75>clip[2]||y-s*2.2>clip[3]))continue
   if(p.size<.008||x< -1.8*s||x>innerWidth+1.8*s||y< -s||y>innerHeight+2.3*s)continue
   let k=orbit?p.k+p.c+p.yaw:p.k+p.c+[p.x,p.z,p.yaw].join()
   const film=cam.directed
   const cap=film?(film.still||this.r>=2?620:this.r===1?249:365):orbit?148:515
   const scale=film?(film.still?1.8:this.r>=2?1.55:1.1):orbit?1.78:p.pose?Math.max(this.r,1.85):Math.max(this.r,2.6)
   let unit=Math.min(cap,Math.ceil((orbit?cam.S:s)*scale))
   let tile
   if(!p.pose&&!film){
    if(!this.cache.has(k))this.cache.set(k,makeTile(p,cam,unit,orbit))
    tile=this.cache.get(k)
   }else{
    tile=makeTile(p,cam,unit,false,this.live.get(p.id))
    this.live.set(p.id,tile)
   }
   let q=s/tile.unit
   ctx.drawImage(tile.img,0,0,tile.w,tile.h,x+tile.l*q,y+tile.t*q,tile.w*q,tile.h*q)
  }
  if(clip)ctx.restore()
  if(this.live.size>10)this.live.clear()
  if(this.cache.size>85)this.cache.clear()
 }
}
export function renderer(){
 let elem=$('men')
 let gl=elem.getContext('webgl2',{antialias:true,powerPreference:'high-performance',alpha:true,depth:true})
 if(gl)try{
  let gpu=new GPU(gl)
  elem.addEventListener('webglcontextlost',event=>{event.preventDefault();location.reload()},{once:true})
  return gpu
 }catch(err){console.warn(err);let c=elem.cloneNode();elem.replaceWith(c);elem=c}
 return new CPU(elem)
}
