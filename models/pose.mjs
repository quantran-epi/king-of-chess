// Export the same hierarchical joint transforms as the Web game, for Blender timeline editing.
import {build} from 'esbuild'
import {writeFileSync,readFileSync} from 'node:fs'
const compiled=await build({stdin:{contents:"export * from './src/motion';export * from './src/geometry';export {Matrix4,Vector3,Quaternion} from 'three'",resolveDir:process.cwd()},platform:'node',bundle:true,format:'esm',write:false})
const {Motion,geometry,square,facing,rig,models,Matrix4,Vector3,Quaternion}=await import('data:text/javascript;base64,'+Buffer.from(compiled.outputFiles[0].contents).toString('base64'))
globalThis.fetch=async()=>({arrayBuffer:()=>readFileSync('dist/army.bin').buffer})
await geometry()
let clips={},quiet={sound(){},burst(){},orb(){},trail(){}}
for(let side of ['w','b'])for(let k of 'prnbqk'){
 let c=side,id=c==='w'?'d2':'d7',to=c==='w'?'d5':'d4',[x,z]=square(id),[tx,tz]=square(to)
 let home=facing(k,c,x),p={id,home,x,z,k,c,yaw:home},v={id:to,x:tx,z:tz,k:'p',c:c==='w'?'b':'w',home:home+Math.PI}
 let anim=new Motion({from:id,to,piece:k,flags:'c',captured:'p'},[p,v],1,quiet)
 let seq=[],real=anim.duration
 for(let i=0;i<=94;i++){
  anim.step((i>0?1:0)*real/94)
  const mesh=rig(p,new Matrix4()),pose={}
  mesh.bones.forEach(({name,mat,parent})=>{
   let local=mat.clone()
   if(parent!==undefined)local.premultiply(mesh.bones[parent].mat.clone().invert())
   const u=new Vector3(),q=new Quaternion(),s=new Vector3()
   local.decompose(u,q,s)
   if(!parent&&name==='root'){
    u.x=1.73*('prnbqk'.indexOf(k)-2.5)
    u.z=(c==='w'?1:-1)*Math.max(k==='n'?.76:.56,Math.max(0,(c==='w'?u.z:-u.z)+.25))
   }
   pose[name]=[u.x,-u.z,u.y,q.w,q.x,-q.z,q.y,s.x].map(n=>+n.toFixed(6))
  })
  seq.push(pose)
 }
 clips[(c==='w'?'Dawn ':'Ember ')+k]=seq
}
writeFileSync('/tmp/vk-poses.json',JSON.stringify(clips))
