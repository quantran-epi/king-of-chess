import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {build} from 'esbuild'
import {Chess} from 'chess.js'
import {choose} from './src/bot.js'
const compile=await build({stdin:{contents:`export * from './src/motion'; export * from './src/geometry'; export * from './src/cinematic';`,resolveDir:process.cwd()},platform:'node',bundle:true,format:'esm',write:false})
const {Motion,filmFrame,geometry,square,Camera,facing,rig,models}=await import('data:text/javascript;base64,'+Buffer.from(compile.outputFiles[0].contents).toString('base64'))
const army=readFileSync('dist/army.bin')
globalThis.fetch=async()=>({arrayBuffer:()=>army.buffer.slice(army.byteOffset,army.byteOffset+army.length)})
await geometry()
assert.equal(Object.keys(models).length,12)
for(let k of 'pnrbqk'){
 assert(models[k] && models[k.toUpperCase()])
 assert.notDeepEqual(models[k].pos,models[k.toUpperCase()].pos)
}
for(let m of Object.values(models)){
 assert(m.index.every(i=>i<m.bone.length))
 assert(m.bones.length<=32)
 assert(m.pos.every(Number.isFinite))
}
console.log('12 meshes, bone palettes and triangle indices OK')
let n=0
for(let [w,h] of [[390,844],[800,400],[1363,936],[1440,900],[1920,1080],[2048,2048]]){
 globalThis.innerWidth=w;globalThis.innerHeight=h
 let cam=new Camera()
 for(let a=0;a<20;a++)for(let elev of [.245,.42,.825,1.564]){
  cam.elev=elev;cam.yaw=a*Math.PI/10;cam.zoom=a===3?3.5:1;cam.x=.41;cam.z=-.27;cam.update()
  for(let x=-3.5;x<4;x++)for(let z=-3.5;z<4;z++){
   let [u,v]=cam.project(x,0,z),[i,j]=cam.ground(u,v)
   assert(Math.abs(i-x)+Math.abs(j-z)<1e-7)
   let mat=cam.plane([-4.4,0,-4.4],[1/320,0,0],[0,0,1/320]).slice(9,-1).split(',').map(Number)
   const at=k=>mat[k]*(x+4.4)*320+mat[4+k]*(z+4.4)*320+mat[12+k]
   assert(Math.abs(at(0)/at(3)-u)+Math.abs(at(1)/at(3)-v)<.0001)
   n++
  }
 }
}
console.log(n,'camera projection and hit tests OK')
const initial=new Chess()
for(let [i,v] of [20,400,8902,197281].entries())assert.equal(initial.perft(i+1),v)
console.log('Start position perft 1–4 OK')
const kiwipete=new Chess('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1')
assert.equal(kiwipete.perft(3),97862)
console.log('Kiwipete perft 3 OK')
let steps=0,clips=0,frames=0
const fx={sound(){},burst(){},trail(a,b){assert([a.x,b.y].every(Number.isFinite))},orb(a,b){assert([a.z,b.x].every(Number.isFinite))}}
function check(g,m){
 let before=g.fen()
 let pieces=g.board().flat().filter(Boolean).map(({type:k,color:c,square:id})=>{
  let [x,z]=square(id),home=facing(k,c,x)
  return {k,c,x,z,home,id,yaw:home}
 })
 const move=g.move(m)
 let a=new Motion(move,pieces,1,fx)
 let camera=new Camera()
 if(move.captured){
  filmFrame(camera,a)
  assert(camera.project(a.p.x,.5,a.p.z).every(Number.isFinite),'invalid opening shot')
 }
 for(let i=0;i<500;i++){
  let done=a.step(1/60)
  if(move.captured&&a.combat>.1&&a.combat<.68){
   for(const [w,h] of [[390,844],[1363,936],[1920,1080]]){
    globalThis.innerWidth=w;globalThis.innerHeight=h
    filmFrame(camera,a)
    for(const p of [a.p,a.victim]){
     const [u,v]=camera.project(p.x,.7+(p.y||0),p.z)
     assert(u>0&&u<w&&v>.09*h&&v<.91*h,'cinematic framing '+move.lan)
    }
    frames++
   }
  }
  for(let p of pieces)if(p.pose){
   let mesh=rig(p,camera.view)
   assert(mesh.palette.every(Number.isFinite),'bad transform '+move.lan)
   steps++
  }
  if(done)break
 }
 let [x,z]=square(move.to)
 assert.equal(a.p.x,x);assert.equal(a.p.z,z)
 if(move.captured)assert.equal(a.victim.size,0)
 if(move.promotion)assert.equal(a.p.k,move.promotion)
 if(a.castle)assert.equal(a.rook.x,square(move.to[0]==='g'?'f1':'d1')[0])
 g.undo();assert.equal(before,g.fen())
 clips++
}
for(let fen of ['r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1','r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 0 1','4k3/P7/8/3pP3/8/8/8/4K3 w - d6 0 2','r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1','7k/8/8/8/3p4/4K3/8/8 w - - 0 2','1r5k/P7/8/8/8/8/8/7K w - - 0 1']){
 let g=new Chess(fen)
 for(let m of g.moves({verbose:true}))check(g,m)
}
console.log(clips,'full motion clips,',steps,'articulated poses at 60 Hz OK')
console.log(frames,'combat camera frames in landscape and portrait OK')
const g=new Chess()
assert.throws(()=>g.move('e2e5'))
for(let m of ['f3','e5','g4','Qh4#'])g.move(m)
assert(g.isCheckmate());assert(g.isGameOver())
g.reset()
for(let j=0;j<2;j++)for(let m of ['Nf3','Nf6','Ng1','Ng8'])g.move(m)
assert(g.isThreefoldRepetition())
assert(new Chess('4k3/8/8/8/8/8/8/4K3 w - - 0 1').isInsufficientMaterial())
assert(new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1').isStalemate())
assert(new Chess('7k/8/6K1/8/8/8/8/R7 b - - 100 51').isDrawByFiftyMoves())
console.log('Illegal move, mate and draw conditions OK')
for(let i=0;i<3;i++){
 g.reset()
 for(let j=0;j<5;j++){
  let answer=choose(g.fen(),i)
  assert(g.moves({verbose:true}).some(m=>m.lan===answer))
  g.move(answer)
 }
}
console.log('AI returned legal moves at all three levels')
