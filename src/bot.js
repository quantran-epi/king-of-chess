// Internal move generation from the pinned chess.js 1.4.0, isolated in this worker.
// The UI validates each reply again against the current position using the public API.
import {Chess} from 'chess.js'
const value={p:100,n:317,b:331,r:504,q:930,k:20000},files='abcdefgh'
const sq=i=>files[i&7]+(8-(i>>4))
const key=m=>sq(m.from)+sq(m.to)+(m.promotion||'')
const rank=m=>(m.captured?12*value[m.captured]-value[m.piece]:0)+(m.promotion?value[m.promotion]:0)
function material(g){
 let sum=0,bishops={b:0,w:0},open=g.moveNumber()<17
 for(let i=0;i<120;i++){
  if(i&8){i+=7;continue}
  const p=g._board[i];if(!p)continue
  let file=i&7,r=p.color==='w'?7-(i>>4):i>>4,c=7-Math.abs(file-3.5)-Math.abs(r-3.5),v=value[p.type]
  switch(p.type){
   case 'p':v+=r*6+c*3+(r===6?62:r===5?22:0)+(file===3||file===4?Math.min(3,r)*5:0);break
   case 'n':v+=c*8-(r===0?14:0);break
   case 'b':v+=c*4+(r===0?-8:3);bishops[p.color]++;break
   case 'r':v+=r===6?21:0;break
   case 'q':v+=open&&r>2?-19:2*c;break
   case 'k':v+=open?(r===0&&(file===2||file===6)?43:-r*18-c*3):c*4;break
  }
  sum+=p.color==='w'?v:-v
 }
 sum+=26*((bishops.w>1)-(bishops.b>1))
 return g.turn()==='w'?sum:-sum
}
export function choose(fen,level){
 let g=new Chess(fen),start=performance.now(),timeout=[135,409,970][level],budget=[1,3,5][level],visited=0
 let candidates=g._moves()
 if(!candidates.length)return null
 if(g.moveNumber()<=2){
  let openings=['e2e4','d2d4','g1f3','c2c4','e7e5','d7d5','c7c5','g8f6','b8c6','e7e6']
  let basic=candidates.filter(m=>openings.includes(key(m)))
  if(basic.length&&g.moveNumber()===1)return key(basic[Math.floor(Math.random()*basic.length)])
 }
 let best=candidates[0],abort={}
 function search(depth,alpha,beta,ply){
  if((++visited&255)===0&&performance.now()-start>timeout)throw abort
  let check=g.inCheck()
  if(g.isInsufficientMaterial()||g.isDrawByFiftyMoves())return 0
  if(depth<=0&&!check){
   let stand=material(g)
   if(depth< -2||stand>=beta)return stand
   alpha=Math.max(alpha,stand)
  }
  if(depth< -3)return material(g)
  let list=g._moves()
  if(!list.length)return check?-50000+ply:0
  if(depth<=0&&!check)list=list.filter(m=>m.captured||m.promotion)
  list.sort((a,b)=>rank(b)-rank(a))
  for(let m of list){
   g._makeMove(m)
   const val=-search(depth-1,-beta,-alpha,ply+1)
   g._undoMove()
   alpha=Math.max(alpha,val)
   if(alpha>=beta)break
  }
  return alpha
 }
 if(level===0&&Math.random()<.52)return key(candidates[Math.floor(Math.random()*candidates.length)])
 for(let depth=1;depth<=budget;depth++){
  let round=[]
  try{
   for(let m of candidates){
    g._makeMove(m)
    let score=-search(depth-1,-60000,60000,1)+Math.random()*[80,15,5][level]
    g._undoMove()
    round.push({m,score})
   }
  }catch(e){if(e===abort)break;throw e}
  round.sort((a,b)=>b.score-a.score);best=round[0].m
  candidates=round.map(x=>x.m)
  if(round[0].score>49000)break
 }
 return key(best)
}
if(typeof self!=='undefined')self.onmessage=({data})=>self.postMessage(choose(data.fen,data.level))
