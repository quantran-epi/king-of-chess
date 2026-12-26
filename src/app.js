import {Chess} from 'chess.js'
import {$,Camera,geometry,square,facing,PI,clamp,squareName,angle,mix} from './geometry'
import {Board} from './board'
import {renderer} from './render'
import {panels,places,names,levels,clocks,icon,title,show,close,toast,options,bind} from './ui'
const game=new Chess(),camera=new Camera(),board=new Board()
let visual,pieces=[],selected=null,hover=null,moves=[],anim=null,record=[],time={w:0,b:0},opts={level:1,mode:'bot',human:'w',speed:1,hints:true,sound:true,coords:true,auto:true,scene:Math.floor(Math.random()*places.length),fps:false,quality:1}
function sync(){
 pieces=game.board().flat().filter(Boolean).map(s=>{
  let [x,z]=square(s.square),yaw=facing(s.type,s.color,x)
  return {x,z,k:s.type,c:s.color,id:s.square,home:yaw,yaw}
 })
 board.shadows(pieces)
}
function mark(){
 board.marks({from:selected,last:record.at(-1),check:game.inCheck()?pieces.find(p=>p.k==='k'&&p.c===game.turn())?.id:null,moves,hover,hints:opts.hints})
}
function hud(){
 $('preview').disabled=!!anim;title(game,opts,record,!!anim);clocks(time);$('sound').innerHTML=icon(opts.sound?'Volume2':'VolumeX');$('arena').textContent=places[opts.scene];mark()
}
function resize(){
 camera.update()
 if(focus?.live)filmFrame(camera,anim)
 board.move(camera,!!focus?.live)
 visual.resize([1,Math.min(2,Math.max(devicePixelRatio,visual.gl?1.35:1.28)),Math.min(3,Math.max(devicePixelRatio,2))][opts.quality])
 visual.draw(camera,focus?.live?[anim.p,anim.victim]:pieces,!!focus?.live)
}
import {Motion} from './motion'
import {Effects} from './effects'
const fx=new Effects(opts),world=$('world'),dialog=$('modal')
let active=false,over=false,bot=null,botDelay=0,ready=null,dirty=true,focus=null,orbiting=false
const auto=()=>opts.mode==='bot'&&game.turn()!==opts.human
const storage='vuongky-v1'
function save(){
 try{localStorage.setItem(storage,JSON.stringify({opts,record:record.map(m=>[m.lan,m.beforeTime]),time}))}catch{}
}
function read(){
 try{
  let saved=JSON.parse(localStorage.getItem(storage))
  if(!saved)return
  for(let [s,stamp] of saved.record){
   let m=game.move(s);m.beforeTime=stamp;record.push(m)
  }
  Object.assign(opts,saved.opts)
  time=saved.time
 }catch{game.reset();record=[]}
}
function setSky(i){
 opts.scene=i;$('sky').style.backgroundImage='url('+i+'.webp)';$('arena').textContent=places[i]
}
function clearChoice(){selected=null;hover=null;moves=[];mark()}
function stopBot(){
 if(bot)bot.terminate()
 clearTimeout(botDelay);ready=null;bot=null
}
function think(){
 stopBot()
 if(!auto()||over||anim)return
 const fen=game.fen(),at=performance.now()
 const answer=lan=>{
  if(fen!==game.fen()||!auto()||anim||over)return
  if(bot)bot.terminate()
  bot=null
  const legal=game.moves({verbose:true})
  let reply=legal.find(m=>m.lan===lan)||legal[Math.floor(Math.random()*legal.length)]
  clearTimeout(botDelay)
  botDelay=setTimeout(()=>{if(fen===game.fen()&&auto()&&!anim&&!over)ready=reply},Math.max(0,470-(performance.now()-at)))
 }
 try{
  bot=new Worker('bot.js')
  bot.onmessage=e=>answer(e.data)
  bot.onerror=e=>{e.preventDefault();answer(null)}
  bot.postMessage({fen,level:opts.level})
  botDelay=setTimeout(()=>answer(null),3500)
 }catch{answer(null)}
}
function play(m){
 if(anim||over||!m||game.turn()!==m.color)return
 const made=game.move({from:m.from,to:m.to,promotion:m.promotion})
 made.beforeTime={...time};record.push(made)
 anim=new Motion(made,pieces,[.68,1,1.75][opts.speed],fx)
 if(opts.auto&&anim.victim)startShot()
 selected=null;hover=null;moves=[]
 board.shadows(pieces.filter(a=>a!==anim.p&&a!==anim.victim&&a!==anim.rook))
 if(!visual.gl)visual.prev=null
 board.marks({last:made})
 $('undo').disabled=true
 $('preview').disabled=true
 $('status').textContent=made.captured?'Giao chiến':made.flags.match(/[qk]/)?'Nhập thành':names[m.piece]+'  ·  '+made.from+' – '+made.to
 save()
}
function finish(){
 const wasDemo=demo
 restoreView();demo=false;anim=null;over=game.isGameOver()
 sync();hud();dirty=true
 if(wasDemo){fx.reset();fx.draw(camera,0,0);think();gallery();return}
 if(game.inCheck())fx.sound('check')
 if(over)result()
 else think()
}
function result(){
 let winner=game.turn()==='b'?'Trắng':'Đen'
 let text=game.isCheckmate()?winner+' thắng bằng chiếu hết.':game.isStalemate()?'Bên đến lượt không bị chiếu và không còn nước đi hợp lệ.':game.isInsufficientMaterial()?'Hai bên không còn đủ lực lượng để chiếu hết.':game.isThreefoldRepetition()?'Thế cờ đã lặp lại ba lần.':'Đã qua 50 nước mỗi bên không có nước đi tốt hay bắt quân.'
 show(game.isCheckmate()?'Chiếu hết':'Hòa cờ','<p class="center">'+text+'</p><button id="again" class="gold">'+icon('Swords')+'Ván mới</button><button class="submit" id="review">Xem bàn cờ</button>')
 $('again').onclick=newGameMenu;$('review').onclick=close
}
function undo(){
 if(!record.length||anim||$('undo').disabled)return
 stopBot();clearChoice()
 do{
  let last=record.pop()
  game.undo();time={...last.beforeTime}
 }while(auto()&&record.length)
 fx.reset();fx.sound('click');over=false
 sync();hud();save();dirty=true
}
function pick(mx,my){
 let [u,v]=camera.ground(mx,my)
 let at=Math.max(Math.abs(u),Math.abs(v))<4?squareName(u,v):null
 if(moves.some(m=>m.to===at))return at
 let lowest=1,hit=null
 for(let p of pieces){
  const h={p:1.03,r:1.18,k:1.57,n:1.41,q:1.46,b:1.39}[p.k]
  let [x,y,s]=camera.project(p.x,.08,p.z),[a,b]=camera.project(p.x,h*.93,p.z)
  let t=clamp(((mx-x)*(a-x)+(my-y)*(b-y))/((a-x)**2+(b-y)**2+.0001))
  let delta=Math.hypot(mx-mix(x,a,t),my-mix(y,b,t))/s
  let score=delta/(.29-.058*t)+.39*t+.07*(p.id!==at)
  if(score<lowest){lowest=score;hit=p.id}
 }
 if(hit&&moves.some(m=>m.to===hit))return hit
 if(at&&game.get(at)&&at!==hit){
  const [x,z]=square(at)
  if(Math.hypot(u-x,v-z)<.29)return at
 }
 return hit||at
}
function click(s){
 if(anim||auto()||!active)return
 if(over){result();return}
 if(s&&selected){
  let legal=moves.filter(m=>m.to===s)
  if(legal[0]?.promotion){
   show('Phong cấp','<div class="row">'+legal.map(m=>'<button class="promote" data-p="'+m.promotion+'">'+icon(m.promotion)+names[m.promotion]+'</button>').join('')+'</div>')
   document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{close();play(legal.find(m=>m.promotion===b.dataset.p))})
   return
  }
  if(legal.length){play(legal[0]);return}
 }
 if(!s||s===selected||game.get(s)?.color!==game.turn()){clearChoice();return}
 selected=s;moves=game.moves({verbose:true,square:s});fx.sound('click')
 if(!moves.length)toast(names[game.get(s).type]+' ở '+s+' không có nước đi hợp lệ')
 mark()
}
import {filmFrame} from './cinematic'
let demo=false,pausedShot=false
function startShot(){
 drag=null;pointers.clear();world.style.cursor='grab'
 focus={base:{...camera.target},live:false}
 pausedShot=false
 $('hold').innerHTML=icon('Pause')
 $('hold').setAttribute('aria-label','Tạm dừng')
 const m=anim.m
 $('shot-title').innerHTML='<b class="team-'+m.color+'">'+icon(m.piece)+names[m.piece]+'</b>'+icon('Swords')+'<b class="team-'+(m.color==='w'?'b':'w')+'">'+icon(m.captured)+names[m.captured]+'</b>'
 $('shot-square').textContent=demo?'Diễn tập':m.from.toUpperCase()+' × '+(m.flags.includes('e')?anim.victim.id:m.to).toUpperCase()
 document.body.classList.add('film')
}
function restoreView(){
 if(!focus)return
 Object.assign(camera.target,focus.base);Object.assign(camera,focus.base)
 camera.directed=null;camera.update();board.move(camera,false);dirty=true
 document.body.classList.remove('film','onscreen')
 $('wipe').style.opacity='0'
 focus=null;pausedShot=false
}
function shotTick(){
 const start=demo?0:Math.min(anim.travel*.355,.425),end=anim.duration-(demo?0:.26)
 let t=anim.elapsed
 let isLive=t>=start&&t<end
 let fade=Math.min(Math.abs(t-start),Math.abs(t-end))/.155
 $('wipe').style.opacity=String(.84*(1-clamp(fade))**2)
 if(focus.live!==isLive){
  focus.live=isLive
  document.body.classList.toggle('onscreen',isLive)
  if(isLive){board.shadows([]);if(!visual.gl)visual.prev=null}
  else{
   Object.assign(camera,focus.base);camera.directed=null;camera.update()
   board.shadows(pieces.filter(p=>p!==anim.p&&p!==anim.victim))
   board.move(camera,true)
  }
  dirty=true
 }
 if(isLive)filmFrame(camera,anim)
}
$('hold').onclick=()=>{
 if(!anim||!focus)return
 pausedShot=!pausedShot
 if(camera.directed)camera.directed.still=pausedShot
 dirty=true
 $('hold').innerHTML=icon(pausedShot?'Play':'Pause')
 $('hold').setAttribute('aria-label',pausedShot?'Tiếp tục':'Tạm dừng')
}
$('skip').onclick=()=>{
 if(!anim||!focus)return
 fx.reset();fx.needsClear=true
 motionFrames=motionTime=0
 finish()
}
let demoUnit='n',demoSide='w'
function gallery(){
 if(anim||!active)return
 const order='pnrbqk'.split('')
 show('Xem giao chiến','<div class="label">Chọn phe tấn công</div>'+options('army',demoSide==='w'?0:1,['Trắng','Đen'])+
 '<div class="label">Quân tấn công</div>'+options('fighter',order.indexOf(demoUnit),order.map(k=>icon(k)+names[k]))+
 '<p class="center">Xem đòn đánh cận cảnh mà vẫn giữ nguyên ván cờ.</p><button class="gold" id="watch">'+icon('Play')+'Xem thử</button>')
 bind('army',i=>demoSide=i?'b':'w')
 bind('fighter',i=>demoUnit=order[i])
 $('watch').onclick=()=>{
  close()
  if(anim)return
  stopBot();fx.reset();clearChoice();demo=true
  const k=demoUnit,c=demoSide
  const starts={p:'e4',r:'d2',n:'e3',b:'g2',q:'d2',k:'e4'}
  const flip=s=>c==='w'?s:s[0]+(9-Number(s[1]))
  let from=flip(starts[k]),to=flip('d5'),captured={p:'p',k:'q',r:'b',n:'p',b:'n',q:'r'}[k]
  const unit=(k,c,id)=>{
   let [x,z]=square(id),home=facing(k,c,x)
   return {x,z,k,c,id,home,yaw:home}
  }
  pieces=[unit(k,c,from),unit(captured,c==='w'?'b':'w',to)]
  anim=new Motion({piece:k,captured,color:c,from,to,flags:'c'},pieces,[.58,.84,1.4][opts.speed],fx)
  board.marks({});startShot();shotTick()
  dirty=true
 }
}
$('preview').onclick=gallery
function home(snap=false){
 focus=null
 const yaw=opts.human==='w'?0:PI
 Object.assign(camera.target,{x:0,z:0,zoom:1,elev:.825,yaw:camera.yaw+angle(yaw-camera.yaw)})
 if(snap){Object.assign(camera,camera.target);camera.update();board.move(camera);dirty=true}
}
function zoom(f,x=innerWidth/2,y=camera.cy0){
 focus=null
 let t=camera.target,old=t.zoom,next=clamp(old*f,.62,3.65),[a,b]=camera.ground(x,y)
 if(next>1){
  let k=clamp(1-old/next,-.38,.37)
  t.x=clamp(t.x+(a-camera.x)*k,-3.9,3.9);t.z=clamp(t.z+(b-camera.z)*k,-3.9,3.9)
 }else t.x=t.z=0
 t.zoom=next
}
function pan(dx,dy){
 let t=camera.target
 let u=dx/camera.S,v=dy/(camera.S*Math.max(.4,camera.a))
 t.x=clamp(t.x-u*camera.cy-v*camera.sy,-4.3,4.3)
 t.z=clamp(t.z-v*camera.cy+u*camera.sy,-4.3,4.3)
}
let pointers=new Map(),drag=null
const pinch=()=>{
 let [a,b]=[...pointers.values()]
 return [Math.hypot(a[0]-b[0],a[1]-b[1]),(a[0]+b[0])/2,(a[1]+b[1])/2]
}
document.addEventListener('pointerdown',()=>{if(opts.sound)fx.audio.enable()},{passive:true})
world.oncontextmenu=e=>e.preventDefault()
world.addEventListener('pointerdown',e=>{
 if(!active||focus)return
 world.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,[e.clientX,e.clientY])
 if(pointers.size===1)drag={x:e.clientX,y:e.clientY,pan:e.button!==0||e.shiftKey,moved:false}
 else if(pointers.size===2){drag.moved=true;drag.pinch=pinch()}
})
world.onpointermove=e=>{
 if(pointers.has(e.pointerId)){
  let last=pointers.get(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])
  if(pointers.size===2){
   let [d,x,y]=pinch(),[d0,x0,y0]=drag.pinch
   if(d0>0)zoom(d/d0,x,y)
   pan(x-x0,y-y0);drag.pinch=[d,x,y];return
  }
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return
  let dx=e.clientX-last[0],dy=e.clientY-last[1];drag.moved=true;focus=null
  if(drag.pan)pan(dx,dy)
  else{camera.target.yaw-=dx*.0067;camera.target.elev=clamp(camera.target.elev+dy*.005,.245,1.564)}
  world.style.cursor='grabbing'
  if(hover){hover=null;mark()}
 }else if(active&&!anim&&!auto()){
  const s=pick(e.clientX,e.clientY)
  world.style.cursor=game.get(s||'')?.color===game.turn()||moves.some(m=>m.to===s)?'pointer':'grab'
  if(s!==hover){hover=s;mark()}
 }
}
world.onpointerleave=()=>{if(active&&!anim&&hover){hover=null;mark()}}
world.onpointerup=e=>{
 if(!pointers.has(e.pointerId))return
 if(drag&&!drag.moved&&!drag.pan)click(pick(e.clientX,e.clientY))
 pointers.delete(e.pointerId);world.style.cursor='grab'
 if(!pointers.size)drag=null
}
world.onpointercancel=()=>{drag=null;pointers.clear();world.style.cursor='grab'}
world.addEventListener('wheel',e=>{
 e.preventDefault();if(focus)return;zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1)*.00138,-.39,.39)),e.clientX,e.clientY)
},{passive:false})
$('plus').onclick=()=>zoom(1.24)
$('minus').onclick=()=>zoom(1/1.24)
$('flip').onclick=()=>{focus=null;camera.target.yaw+=PI}
$('home').onclick=()=>home()
$('undo').onclick=undo
$('sound').onclick=()=>{
 opts.sound=!opts.sound
 if(opts.sound){fx.audio.enable();fx.sound('click')}
 soundUI();save()
}
function soundUI(){
 $('sound').setAttribute('aria-label',opts.sound?'Tắt âm thanh':'Bật âm thanh')
 $('sound').innerHTML=icon(opts.sound?'Volume2':'VolumeX')
}
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{toast('Trình duyệt chưa hỗ trợ toàn màn hình')}
}
document.onfullscreenchange=()=>{
 $('full').innerHTML=icon(document.fullscreenElement?'Minimize':'Maximize')
 $('full').setAttribute('aria-label',document.fullscreenElement?'Thoát toàn màn hình':'Toàn màn hình')
}
if(!document.fullscreenEnabled)$('full').hidden=true
window.addEventListener('keydown',e=>{
 if(!active||dialog.open||e.altKey||e.ctrlKey||e.metaKey)return
 if(focus){
  if(e.key==='Escape')$('skip').click()
  if(e.code==='Space'){e.preventDefault();if(!e.repeat)$('hold').click()}
  return
 }
 let t=camera.target
 switch(e.key.toLowerCase()){
 case 'arrowleft':focus=null;t.yaw+=.15;break
 case 'arrowright':focus=null;t.yaw-=.15;break
 case 'arrowup':focus=null;t.elev=clamp(t.elev+.09,.245,1.564);break
 case 'arrowdown':focus=null;t.elev=clamp(t.elev-.09,.245,1.564);break
 case 'escape':clearChoice();break
 case 'r':home();break
 case 'f':$('flip').click();break
 case '+':case '=':zoom(1.19);break
 case '-':zoom(.84);break
 case 'h':historyMenu();break
 case 'u':undo();break
 case 'w':case 'a':case 's':case 'd':
  focus=null;pan(({a:36,d:-36})[e.key.toLowerCase()]||0,({w:36,s:-36})[e.key.toLowerCase()]||0);break
 default:return
 }
 e.preventDefault()
})
function newGameMenu(){
 let mode=opts.mode==='bot'?0:1,level=opts.level,side=opts.human==='w'?0:1
 show('Ván mới','<div class="label">Chế độ chơi</div>'+options('mode',mode,[icon('Monitor')+'Đấu máy',icon('Users')+'Hai người'])+
 '<div id="ai-options"><div class="label">Độ khó</div>'+options('level',level,levels)+'<div class="label">Bạn cầm quân</div>'+options('side',side,['Trắng','Đen','Ngẫu nhiên'])+'</div><p id="shared">Hai người lần lượt đi trên cùng thiết bị. Bấm F để đổi phía bàn cờ.</p><p class="center" style="font-size:.82rem;color:#e1caa3">'+(record.length?'Ván đang chơi sẽ được thay thế. ':'')+'Cảnh quan được chọn ngẫu nhiên mỗi ván.</p><button id="begin" class="gold">'+icon('Swords')+'Bắt đầu</button>')
 const update=()=>{$('ai-options').hidden=mode===1;$('shared').hidden=mode===0}
 update()
 bind('mode',v=>{mode=v;update()});bind('level',v=>level=v);bind('side',v=>side=v)
 $('begin').onclick=()=>{
  stopBot();close();fx.reset();anim=null;motionTime=motionFrames=0;lastMotion="";selected=hover=null;moves=[]
  game.reset();record=[];over=false;time={w:0,b:0}
  opts.mode=mode?'local':'bot';opts.level=level;opts.human=mode?'w':side===2?(Math.random()<.5?'w':'b'):side?'b':'w'
  setSky((opts.scene+1+Math.floor(Math.random()*(places.length-1)))%places.length)
  home(true);sync();hud();save();think();fx.sound('land')
 }
}
$('new').onclick=newGameMenu
function historyMenu(){
 let html=''
 for(let i=0;i<record.length;i+=2){
  html+='<tr><td>'+(i/2+1)+'</td><td>'+record[i].san+'</td><td>'+(record[i+1]?.san||'—')+'</td></tr>'
 }
 show('Lịch sử nước đi',html?'<table class="score"><thead><tr><th>Lượt</th><th>Trắng</th><th>Đen</th></tr></thead><tbody>'+html+'</tbody></table><button class="submit" id="log">Lưu biên bản PGN</button>':'<p class="center">Chưa có nước đi nào trong ván này.</p>')
 if(html)$('log').onclick=()=>{
  let link=document.createElement('a')
  game.header('Event','Vương Kỳ','White',panels.w.querySelector('.name').textContent,'Black',panels.b.querySelector('.name').textContent,'Result',over?game.isCheckmate()?(game.turn()==='w'?'0-1':'1-0'):'1/2-1/2':'*')
  link.href=URL.createObjectURL(new Blob([game.pgn()],{type:'application/x-chess-pgn'}));link.download='VuongKy.pgn';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
}
$('history').onclick=historyMenu
$('landscape').onclick=()=>{
 show('Cảnh quan',places.map((s,i)=>'<button data-scenery="'+i+'" class="scene '+(opts.scene===i?'selected':'')+'" style="background-image:linear-gradient(90deg,#080f1ddc,transparent),url('+i+'.webp);background-size:cover;background-position:center 36%">'+(opts.scene===i?icon('Check'):'')+s+'</button>').join('')+'<button id="shuffle" class="submit">'+icon('Shuffle')+'Đổi ngẫu nhiên</button>')
 document.querySelectorAll('[data-scenery]').forEach(b=>b.onclick=()=>{setSky(+b.dataset.scenery);close();save()})
 $('shuffle').onclick=()=>{setSky((opts.scene+1+Math.floor(Math.random()*(places.length-1)))%places.length);close();save()}
}
$('settings').onclick=()=>{
 const toggle=(key,label)=>'<label class="setting">'+label+'<input type="checkbox" data-setting="'+key+'" '+(opts[key]?'checked':'')+'></label>'
 show('Cài đặt','<div class="label">Chất lượng hình ảnh</div>'+options('quality',opts.quality,['Nhẹ','Cân bằng','Sắc nét'])+
 '<div class="label">Tốc độ hoạt ảnh</div>'+options('speed',opts.speed,['Chậm','Chuẩn','Nhanh'])+'<div style="height:13px"></div>'+toggle('auto','Cận cảnh khi giao chiến')+toggle('hints','Đánh dấu nước đi hợp lệ')+toggle('coords','Tọa độ bàn cờ')+toggle('fps','Hiển thị FPS')+
 '<p id="stats" style="font-size:.77rem;color:#bfc6ca;text-align:center"></p><button class="gold" id="ok">Hoàn tất</button>')
 bind('quality',n=>{opts.quality=n;resize();save()})
 bind('speed',n=>{opts.speed=n;save()})
 $('ok').onclick=close
 document.querySelectorAll('[data-setting]').forEach(input=>input.onchange=()=>{
  let k=input.dataset.setting;opts[k]=input.checked
  if(k==='coords')board.skin(opts.coords)
  if(k==='hints')mark()
  if(k==='fps')$('fps').hidden=!opts.fps
  if(k==='auto'&&!opts.auto)restoreView()
  save()
 })
 metrics()
}
$('help').onclick=()=>{
 show('Hướng dẫn','<div class="guide">'+[
  ['MousePointer2','Chọn quân rồi chọn ô đích. Chấm tròn là ô có thể đi, vòng đỏ là quân có thể bắt.'],
  ['Rotate3D','Kéo chuột trái hoặc vuốt một ngón để xoay và đổi góc nhìn.'],
  ['Mouse','Cuộn chuột hoặc chụm hai ngón để thu phóng. Kéo chuột phải hoặc dùng hai ngón để dịch bàn cờ.'],
  ['Scan','Nhấn R để về góc mặc định, F để đổi phía. Dùng các phím mũi tên để xoay và W A S D để dịch chuyển.'],
  ['Clock3','Đồng hồ đếm thời gian suy nghĩ của mỗi bên, không giới hạn thời gian. Ván được lưu trên trình duyệt này.'],
  ['Clapperboard','Xem thử đòn đánh của từng quân bằng nút bảng phim. Trong cảnh chiến đấu, nhấn phím cách để tạm dừng hoặc Esc để bỏ qua.'],
  ['Swords','Vào Ván mới để chọn độ khó, màu quân hoặc chơi hai người. Cảnh quan tự đổi mỗi ván.']
 ].map(([i,s])=>icon(i)+'<div>'+s+'</div>').join('')+'</div><button class="gold" id="gotit">Đã hiểu</button>')
 $('gotit').onclick=close
}
let before=0,period=0,count=0,latest=0,fxFrame=-1000,motionFrames=0,motionTime=0,lastMotion='',turnTime=0
function metrics(){
 let info=(visual.gl?'WebGL 2':'CPU')+' · '+$('men').width+' × '+$('men').height
 if($('stats'))$('stats').textContent=info+(lastMotion?' · '+lastMotion:'')
 if(opts.fps)$('fps').textContent=(latest||'…')+' FPS · '+(visual.gl?'GPU':'CPU')
}
function frame(t){
 let raw=before?Math.max(0,t-before):0;before=t
 let dt=Math.min(.106,raw*.001)
 if(!period)period=t
 count++
 if(t-period>=960){latest=Math.round(count*1000/(t-period));period=t;count=0;metrics()}
 let paused=dialog.open||document.hidden||pausedShot
 if(!paused&&!over&&!anim&&(record.length||selected||auto())){
  time[game.turn()]+=Math.min(raw,2000)
  if(turnTime<t){clocks(time);turnTime=t+100}
 }
 if(!paused&&ready&&!anim){let reply=ready;ready=null;play(reply)}
 if(!paused&&anim){
  motionTime+=raw;motionFrames++
  // Keep collisions and one-shot effects in order even after a delayed frame.
  let budget=Math.min(.22,raw*.001),finished=false
  do{
   let tick=Math.min(budget,.038/anim.speed)
   finished=anim.step(tick)
   budget-=tick
  }while(!finished&&budget>1e-6)
  if(finished){
   if(motionTime>0)lastMotion=(demo?'Diễn tập ':'Nước vừa rồi ')+Math.round(1000*motionFrames/motionTime)+' FPS'
   motionFrames=0;motionTime=0;finish()
  }
  else {
   if(focus)shotTick()
   if(visual.gl)board.dynamicShadows([anim.p,anim.victim,anim.rook])
  }
  dirty=true
 }

 const orbit=focus?.live?!paused:camera.tick(dt)
 if(orbit||orbiting)board.move(camera,orbit||!!focus?.live)
 if(orbit||orbiting||dirty){
  visual.draw(camera,focus?.live?[anim.p,anim.victim]:pieces,orbit||!!focus?.live);dirty=false
 }
 orbiting=orbit
 if(!paused&&(fx.sparks.length||fx.rings.length||fx.history.length||fx.beam||fx.needsClear||visual.gl&&t-fxFrame>32)){fx.draw(camera,t/1000,dt);fxFrame=t}
 if(!orbit&&!focus?.live)board.flatten(camera)

 requestAnimationFrame(frame)
}
async function start(){
 read()
 
 setSky(opts.scene)
 await Promise.all([geometry(),board.init(opts.coords)])
 visual=renderer();if(!visual.gl){document.body.classList.add("cpu");board.enableCache()}
 home(true);sync();over=game.isGameOver();hud();resize();soundUI()
 $('fps').hidden=!opts.fps
 window.addEventListener('resize',()=>{fx.resize();resize();dirty=true})
 window.addEventListener('pagehide',save)
 document.addEventListener('visibilitychange',()=>{before=0;if(document.hidden)save()})
 $('load').className='done';$('load').setAttribute('aria-hidden','true')
 board.flatten(camera);active=true;think();requestAnimationFrame(frame)
}

start().catch(e=>{$('load').querySelector('span').textContent='Không thể tải bàn cờ. '+e.message;console.error(e)})
