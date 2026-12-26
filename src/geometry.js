import {Matrix4, Euler, Vector3, Quaternion} from 'three'
import joints from './rig.json'
export const PI=Math.PI,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,t)=>a+(b-a)*t
export const smooth=t=>(t=clamp(t),t*t*(3-2*t)), phase=(t,a,b)=>smooth((t-a)/(b-a)), wave=(t,a,b)=>Math.sin(PI*clamp((t-a)/(b-a)))
export const $=id=>document.getElementById(id)
export const square=s=>[s.charCodeAt(0)-100.5,4.5-Number(s[1])]
export const squareName=(x,z)=>'abcdefgh'[Math.floor(x+4)]+(8-Math.floor(z+4))
export const angle=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const heading=(dx,dz)=>Math.atan2(-dx,-dz)
export const facing=(k,c,x)=>(c==='w'?0:PI)+(k==='n'?(x>0?.85:-.85)*(c==='w'?1:-1):k==='p'?-.1:0)
export const canvas=(w,h=w)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c}
export const models={}
export async function geometry(){
 let file=await (await fetch('army.bin')).arrayBuffer(),v=new DataView(file)
 for(const [type,list] of Object.entries(joints)){
  let index=[],pos=[],normal=[],paint=[],ao=[],bone=[],names={}
  list.forEach(([name,parent,p,offset,count,len],b)=>{
   let start=pos.length/3;names[name]=b
   for(let i=0;i<count;i++,offset+=20){
    for(let k=0;k<3;k++){pos.push(v.getFloat32(offset+4*k,true));normal.push(v.getInt8(offset+12+k)/127)}
    paint.push(v.getUint8(offset+15));ao.push(v.getFloat32(offset+16,true));bone.push(b)
   }
   for(let i=0;i<len;i++)index.push(start+v.getUint16(offset+2*i,true))
  })
  models[type]={bones:list.map(([name,parent,p])=>({name,parent:names[parent],p,mat:new Matrix4()})),palette:new Float32Array(list.length*16),index:new Uint16Array(index),pos:new Float32Array(pos),norm:new Float32Array(normal),bone:new Float32Array(bone),paint:new Float32Array(paint),ao:new Float32Array(ao)}
 }
}
const q=new Quaternion(),e=new Euler(),loc=new Vector3(),scale=new Vector3(),local=new Matrix4()
export function rig(piece,view){
 const model=models[piece.c==='b'?piece.k.toUpperCase():piece.k],pose=piece.pose
 for(let i=0;i<model.bones.length;i++){
  const {mat,p,name,parent}=model.bones[i],r=pose?.[name]
  if(!i){
   q.setFromEuler(e.set(piece.roll||0,piece.yaw,piece.tilt||0,'YXZ'))
   local.compose(loc.set(piece.x,piece.y||0,piece.z),q,scale.setScalar(piece.size??1))
   mat.multiplyMatrices(view,local)
  }else{
   q.setFromEuler(e.set((r?.[0]||0),(r?.[1]||0),(r?.[2]||0),'YXZ'))
   local.compose(loc.set(p[0]+(r?.[3]||0),p[1]+(r?.[4]||0),p[2]+(r?.[5]||0)),q,scale.setScalar(r?.[6]??1))
   mat.multiplyMatrices(model.bones[parent].mat,local)
  }
  mat.toArray(model.palette,16*i)
 }
 return model
}
// A small lighting table evaluated in camera space. The same values feed both backends.
const metals=[
 ['f9ffff','bcdfff','f9c061','006edb','3b638f','041c3c','35e9ff','efc686','fff8d8','734934','ccf7ff','53c7ff'],
 ['231c2a','594250','f16737','fa1037','211324','06050b','ff4b09','673223','e4ba95','4c282b','fb8964','8d062f']
]
let lightTable
export function lut(){
 if(lightTable)return lightTable
 let lut=lightTable=new Uint8Array(24*128*128*4)
 for(let side=0;side<2;side++)for(let m=0;m<12;m++){
  let col=metals[side][m].match(/../g).map(x=>parseInt(x,16)),metal=[.72,1,1,.17,.25,.04,.94,.36,.34,.13,1,.24][m]
  let dark=side===1&&(m===0||m===1)
  for(let j=0;j<128;j++)for(let i=0;i<128;i++){
   let x=i/63.5-1,y=j/63.5-1,z=Math.sqrt(Math.max(0,1-x*x-y*y)),v=1/Math.max(1,Math.hypot(x,y));x*=v;y*=v
   const sun=Math.max(0,-.61*x+.76*y+.19*z),spec=Math.max(0,-.396*x+.493*y+.774*z),rim=Math.max(0,.83*x+.455*y+.321*z)
   const sky=y*z*2,horizon=.55+.45*Math.tanh((sky+.09)*10)
   const shine=(spec**34*155+spec**6*46+rim**16*121+Math.max(0,-y)**8*38+Math.pow(1-z,3)*56+Math.max(0,-x*.89+y*.34-z*.14)**7*55)*metal
   let val=.37+.53*sun+.20*(y*.5+.5)+metal*(.16*horizon-.065)+.10*z
   if(!side && (m===0||m===8||m===11))val+=.163
   if(m===6)val=1.48
   if(m===3)val+=.115
   if(dark)val-=.031
   let l=4*((side*12+m)*16384+j*128+i)
   for(let k=0;k<3;k++){
    const tint=side?(m===2?[1,.72,.34]:[1,.77,.71]):m===2?[1,.86,.53]:[.86,.97,1.12]
    let b=col[k]*val+shine*tint[k]+(dark?13:6)*(horizon-.45)+((k===2?1:k===0?-1:0)*(y+.18)*10)-metal*6
    if(dark)b+=([65,2,5][k]*Math.pow(Math.max(x*.9+.22*y+.19*z,0),4)+[13,17,34][k]*Math.pow(1-z,2))
    if(!side&&m===0)b+=[-15,6,18][k]*(1-sun)
    lut[l+k]=clamp(b,1,255)
   }
   lut[l+3]=255
  }
 }
 return lut
}
export class Camera{
 constructor(){
  this.target={yaw:0,elev:.825,zoom:1,x:0,z:0}
  Object.assign(this,this.target)
  this.view=new Matrix4()
  this.update()
 }
 update(){
  let W=innerWidth,H=innerHeight
  let s=this.sy=Math.sin(this.yaw),c=this.cy=Math.cos(this.yaw),a=this.a=Math.sin(this.elev),b=this.b=Math.cos(this.elev)
  let dist=this.D=15
  let side=4.41,rz=side*(Math.abs(c)+Math.abs(s)),near=(a*rz+.38*b)/(1-(b*rz-.38*a)/dist),far=(a*(rz-.85)+1.65*b)/(1+(b*(rz-.85)-1.65*a)/dist)
  let half=0
  for(let i of [-side,side])for(let j of [-side,side])half=Math.max(half,Math.abs(c*i-s*j)/(1-(s*i+c*j)*b/dist))
  let widthFactor=W/H>1.38?.83:W/H>1.14?.87:.964
  let hSpace=H-Math.min(206,H*.235)
  let unit=Math.min(W*widthFactor/(2*half),hSpace/(near+far))
  this.S=unit*this.zoom
  this.f=dist*this.S
  this.cx=W/2;this.cy0=H*.494+(far-near)*unit*.5
  if(this.directed){
   const {size,focus,shiftX,shiftY,weight}=this.directed
   this.S=mix(this.S,size,weight)
   this.f=this.S*dist
   this.cy0=mix(this.cy0,H*.507+this.f*b*focus/(dist-a*focus),weight)+shiftY
   this.cx+=shiftX
  }
  let u=this.x,v=this.z
  this.view.set(c,0,-s,-c*u+s*v,-a*s,b,-a*c,a*(s*u+c*v),b*s,a,b*c,-b*(s*u+c*v),0,0,0,1)
 }
 tick(dt){
  let active=false
  for(const k in this.target){
   const diff=this.target[k]-this[k]
   if(Math.abs(diff)>.0001){this[k]+=diff*(1-Math.exp(-dt*17));active=true}else this[k]=this.target[k]
  }
  if(active)this.update()
  return active
 }
 project(x,y,z){
  let m=this.view.elements,d=m[2]*x+m[6]*y+m[10]*z+m[14],s=this.f/(this.D-d)
  return [this.cx+(m[0]*x+m[8]*z+m[12])*s,this.cy0-(m[1]*x+m[5]*y+m[9]*z+m[13])*s,s,d]
 }
 ground(x,y){
  let dy=y-this.cy0,u=dy*this.D/(this.a*this.f+dy*this.b),v=(x-this.cx)*(this.D-u*this.b)/this.f
  return [this.x+u*this.sy+v*this.cy,this.z+u*this.cy-v*this.sy]
 }
 // Map a physical plane in world coordinates to the exact CSS homography.
 plane(o,u,v){
  let m=this.view.elements
  const vec=([x,y,z],p=0)=>{
   let w=p-(m[2]*x+m[6]*y+m[10]*z+m[14]*p)/this.D
   return [this.S*(m[0]*x+m[4]*y+m[8]*z+m[12]*p)+this.cx*w,-this.S*(m[1]*x+m[5]*y+m[9]*z+m[13]*p)+this.cy0*w,0,w]
  }
  return 'matrix3d('+[...vec(u),...vec(v),0,0,1,0,...vec(o,1)].join(',')+')'
 }
}
