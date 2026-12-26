import {Settings,Maximize,Minimize,Plus,Minus,Rotate3D,Scan,MountainSnow,ChevronUp,Undo2,Swords,ScrollText,CircleHelp,X,Volume2,VolumeX,Clock3,MousePointer2,Mouse,Hand,Users,Monitor,Move,Check,Shuffle,Camera,Eye,Play,Pause,Clapperboard} from 'lucide'
import ChessPawn from './icons/chess-pawn'
import ChessQueen from './icons/chess-queen'
import ChessKing from './icons/chess-king'
import ChessKnight from './icons/chess-knight'
import ChessBishop from './icons/chess-bishop'
import ChessRook from './icons/chess-rook'
import {$} from './geometry'
const icons={Settings,Maximize,Minimize,Plus,Minus,Rotate3D,Scan,MountainSnow,ChevronUp,Undo2,Swords,ScrollText,CircleHelp,X,Volume2,VolumeX,Clock3,MousePointer2,Mouse,Hand,Users,Monitor,Move,Check,Shuffle,Camera,Eye,Play,Pause,Clapperboard,ChessPawn,q:ChessQueen,k:ChessKing,n:ChessKnight,b:ChessBishop,r:ChessRook,p:ChessPawn}
export function icon(name){
 const inner=icons[name].map(([tag,args])=>'<'+tag+' '+Object.entries(args).map(([key,v])=>key+'="'+v+'"').join(' ')+'/>').join('')
 return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+inner+'</svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon))
export const panels={w:$('white'),b:$('black')},levels=['Dễ','Vừa','Khó'],places=['Thành Bình Minh','Đỉnh Băng Nguyệt','Cốc Lá Đỏ'],names={p:'Tốt',r:'Xe',n:'Mã',b:'Tượng',q:'Hậu',k:'Vua'}
export function clocks(time){
 for(let c of ['w','b']){
  let el=panels[c].querySelector('.clock'),t=Math.floor(time[c]/1000)
  if(el.dataset.sec!=t){
   el.dataset.sec=t
   el.innerHTML=icon('Clock3')+[Math.floor(t/60),t%60].map(x=>String(x).padStart(2,0)).join(':')
  }
 }
}
export function title(game,opts,record,animating){
 let {mode,human,level}=opts,ai=mode==='bot',ended=game.isGameOver(),turn=game.turn()
 for(let c of ['w','b']){
  let top=c!==human,el=panels[c]
  el.className='player '+(top?'top':'bottom')+(turn===c&&!ended?' active':'')
  el.querySelector('.name').innerHTML=ai?(top?'Máy <small>'+levels[level]+'</small>':'Bạn'):c==='w'?'Trắng':'Đen'
  el.querySelector('.kills').innerHTML=record.filter(m=>m.color===c&&m.captured).map(m=>icon(m.captured)).join('')
 }
 $('turn').className=(turn==='b'?'dark':'')+(game.inCheck()?' check':'')
 $('status').textContent=ended?(game.isCheckmate()?'Chiếu hết':'Hòa cờ'):game.inCheck()?'Chiếu vua':ai?(human===turn?'Lượt của bạn':'Máy đang nghĩ…'):turn==='w'?'Lượt Trắng':'Lượt Đen'
 $('undo').disabled=animating||!record.length||ai&&human==='b'&&record.length===1
}
let notice
export function toast(s){clearTimeout(notice);$('tip').textContent=s;$('tip').style.opacity=1;notice=setTimeout(()=>$('tip').style.opacity=0,2000)}
export function show(name,html){
 $('sheet').innerHTML='<h2>'+name+'</h2>'+html
 if(!$('modal').open)$('modal').showModal()
 $('modal').scrollTop=0
}
export const close=()=>$('modal').close()
$('close').onclick=close
$('modal').addEventListener('click',e=>{
 if(e.target!==$('modal'))return
 let a=$('modal').getBoundingClientRect()
 if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)close()
})
export function options(id,selected,list){
 return '<div class="row" id="'+id+'">'+list.map((v,i)=>'<button data-value="'+i+'" class="'+(selected===i?'selected':'')+'">'+v+'</button>').join('')+'</div>'
}
export function bind(id,change){
 $(id).querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
  $(id).querySelectorAll('button').forEach(item=>item.classList.toggle('selected',item===btn))
  change(Number(btn.dataset.value))
 })
}
