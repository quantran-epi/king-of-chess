import {PI,clamp,mix,smooth,phase,wave,square,angle,facing,heading,rig} from './geometry'
import {Matrix4,Vector3,Euler,Quaternion} from 'three'
const I=new Matrix4(),sin=Math.sin,cos=Math.cos
const pulse=(t,a,b,c)=>phase(t,a,b)*(1-phase(t,b,c))
const blendYaw=(a,b,k)=>a+angle(b-a)*k
function march(p,dist,running,plant){
 const pose=p.pose,cycle=dist*PI/(p.k==='p'?.32:.41),s=sin(cycle),w=cos(cycle),step=running
 // Hips settle as the leading foot takes the load. Counter-rotation at the chest and neck.
 pose.body=[0,s*.113*step,w*.05*step,w*.018*step,-(.015+.016*s*s)*step-.025*plant,0]
 pose.torso=[-.105*step+.084*plant,-s*.21*step,0]
 pose.head=[.078*step-w*.04*step,s*.1*step]
 pose.cape=[-.29*step+sin(cycle-.9)*.069*step,.094*w*step,.05*s*step]
 for(const [suffix,sign] of [['L',-1],['R',1]]){
  // Two-link sagittal IK. A planted foot stays behind while the hips advance.
  const stride=p.k==='p'?.32:.41
  const h=p.k==='p'?.461:.555,k=(h+.12)*.5
  const thigh=h-k,shin=k-.163
  const A=Math.hypot(thigh,.026),B=Math.hypot(shin,.026)
  const phase=((dist/stride)+(sign>0?1:0))%2
  let lift=phase>1?Math.sin(PI*(phase-1))**2:0,swing=s*sign
  const offset=(phase<1?phase-.5:.5+(phase-1)-2*smooth(phase-1))*stride
  let advance=-offset*step,down=thigh+shin+pose.body[4]-lift*.096*step
  let reach=clamp(Math.hypot(down,advance),.02,A+B-.00001)
  let theta=Math.atan2(advance,down)+Math.acos(clamp((reach*reach+A*A-B*B)/(2*reach*A),-1,1))
  let bend=Math.acos(clamp((reach*reach-A*A-B*B)/(2*A*B),-1,1))
  let hip=theta-Math.atan2(.026,thigh),knee=-bend+Math.atan2(.026,thigh)+Math.atan2(.026,shin)
  pose['leg'+suffix]=[hip,-s*.08*step,sign*.025*step]
  pose['knee'+suffix]=[knee]
  pose['boot'+suffix]=[-hip-knee-.36*lift*step]
  pose['arm'+suffix]=[-swing*.29*step+step*.068,0,sign*.081*step]
  pose['elbow'+suffix]=[.14*step+.065*w*step]
 }
 pose.weapon=[-.19*step+.095*step*sin(cycle-.8),0,-.11*step]
}
function gallop(p,u,reach,land){
 const pose=p.pose,beat=u*PI*4,up=wave(u,0,1),rear=pulse(u,0,.26,.55)
 pose.horse=[rear*.31-.245*pulse(u,.41,.72,1)+.095*land,0,.062*sin(PI*u)*reach,0,-.077*land+.016*sin(beat)*reach]
 pose.neck=[-.226*rear+.18*up-.133*land]
 pose.torso=[-.24*up-.16*rear+.113*land,0,-.046*reach]
 pose.cape=[-.61*up-.1*reach,.072*sin(beat)*up]
 pose.tail=[-.89*up+.152*sin(beat-.6)*reach,.17*sin(beat)*reach]
 pose.weapon=[-.725*up+.093*land,0,-.091*reach]
 pose.armR=[.199*up]
 for(let row of ['F','B'])for(let pair of ['L','R']){
  const fore=row==='F',delay=(pair==='R'?.55:0)+(fore?0:PI)
  let swing=sin(beat+delay)*.30*reach
  pose['leg'+row+pair]=[(fore?.91:-.71)*up+swing+.41*land]
  pose['knee'+row+pair]=[(fore?-1.14:.837)*up-.32*swing-.84*land]
 }
}
function wheels(p,d,v){
 for(let s of ['-1','1'])for(let t of ['-1','1'])p.pose['wheel'+s+t]=[-d/.126]
 p.pose.tower=[.013*sin(18*d)*v,0,0,0,.007*Math.abs(sin(17*d))*v]
}
// Slow through contact and ease back up to speed for the recovery.
export function combatTime(t){
 const keys=[[0,0,.78],[.23,.244,1.1],[.365,.424,.98],[.466,.496,.19],[.566,.516,.29],[.73,.718,1.32],[1,1,.69]]
 t=clamp(t)
 for(let i=1;i<keys.length;i++){
  let [a,u,left]=keys[i-1],[b,v,right]=keys[i]
  if(t<=b){
   let x=(t-a)/(b-a)
   return mix(u,v,smooth(x))+(b-a)*x*(1-x)*(left*(1-x)-right*x)
  }
 }
 return 1
}
function strike(p,u){
 let pose=p.pose
 let backswing=pulse(u,.032,.32,.495),attack=pulse(u,.312,.521,.95),cut=pulse(u,.401,.59,.953),reset=pulse(u,.632,.83,1)
 if(p.k==='r'){
  let kick=pulse(u,.313,.389,.74)
  pose.cannon=[.2*backswing-.45*attack,0,0,0,.018*backswing,.163*kick]
  pose.tower=[.13*kick,0,0,0,-.026*kick,.047*kick]
 }else if(p.k==='n'){
  pose.horse=[.315*backswing-.103*cut,0,0,0,.041*backswing]
  pose.neck=[-.206*backswing+.22*attack]
  pose.torso=[.137*backswing-.399*attack,.293*attack,.069*attack]
  pose.armR=[-.593*backswing+.533*attack,.175*cut,.17*backswing]
  pose.elbowR=[.19*backswing-.46*attack,.23*attack]
  pose.weapon=[-.4*backswing-1.42*attack,.18*attack,.21*backswing]
  pose.cape=[-.441*cut]
  for(let s of ['L','R']){
   pose['legF'+s]=[.93*backswing+.15*attack];pose['kneeF'+s]=[-1.1*backswing-.23*cut]
  }
 }else if(p.k==='b'||p.k==='q'){
  pose.torso=[.104*backswing-.146*attack,-.234*backswing+.33*attack,0]
  pose.armL=[.63*backswing+.93*attack,-.23*attack,-.492*backswing]
  pose.armR=[.42*backswing+.26*attack,.24*attack,.42*backswing]
  pose.elbowR=[.23*backswing-.32*attack]
  pose.weapon=[-.21*backswing-.88*attack,.178*attack,-.18*backswing]
  pose.head=[-.089*backswing,.12*backswing-.11*attack]
  pose.cape=[-.34*attack,.15*backswing]
 }else{
  const power=p.k==='k'?1.17:1
  pose.body=[-.073*attack,-.245*backswing+.261*attack,0,0,-.042*attack-.011*backswing,-.083*attack]
  pose.torso=[.105*backswing-.195*cut,-.512*backswing+.442*attack,.083*backswing-.175*attack]
  pose.head=[-.07*backswing+.159*attack,.46*backswing-.372*attack]
  pose.armR=[1.06*backswing+.931*attack,.49*cut,.937*backswing+.14*attack]
  pose.elbowR=[.5*backswing-.649*attack,.31*cut,.2*backswing]
  pose.weapon=[-.62*backswing-1.875*attack-.36*cut+.225*reset,-.475*backswing+.12*cut,-.382*backswing+.32*attack*power]
  pose.armL=[.469*backswing-.172*attack,.29*backswing,-.343*attack]
  pose.elbowL=[.147*backswing]
  pose.legL=[.43*attack];pose.kneeL=[-.646*attack]
  pose.legR=[-.21*attack];pose.kneeR=[-.31*attack]
  pose.cape=[-.314*cut,.068*attack,.092*attack]
 }
}

// Keep the grip at the wrist, steering the blade through the opposing breastplate.
// The two endpoints define the incoming arc and its follow-through.
function reachTarget(p,impact,c){
 const t=phase(c,.336,.482)*(1-phase(c,.545,.711))
 if(t===0||!'pkn'.includes(p.k))return
 const model=rig(p,I),joint=model.bones.find(b=>b.name==='weapon')
 const hand=model.bones[joint.parent].mat.clone().invert()
 const aim=impact.clone(),a=(.505-c)*(p.k==='n'?1.1:3.6)
 aim.x+=Math.cos(p.yaw)*a
 aim.z-=Math.sin(p.yaw)*a
 aim.y+=(.505-c)*(p.k==='n'?1.2:3.12)
 const goal=aim.applyMatrix4(hand).sub(new Vector3(...joint.p)).normalize()
 const q=new Quaternion().setFromEuler(new Euler(...p.pose.weapon,'YXZ'))
 const diff=new Quaternion().setFromUnitVectors(new Vector3(0,1,0).applyQuaternion(q),goal)
 q.slerp(diff.multiply(q),t)
 const e=new Euler().setFromQuaternion(q,'YXZ')
 p.pose.weapon=[e.x,e.y,e.z]
}
function weaponPoint(p,dist){
 let model=rig(p,I),joint=model.bones.find(b=>b.name==='weapon'||b.name==='cannon')
 return new Vector3(0,p.k==='r'?.044:dist,p.k==='r'?-.264:0).applyMatrix4(joint.mat)
}
export class Motion{
 constructor(m,pieces,speed,fx){
  this.m=m;this.p=pieces.find(p=>p.id===m.from)
  this.victim=pieces.find(p=>p.id===(m.flags.includes('e')?m.to[0]+m.from[1]:m.to))
  this.x0=this.p.x;this.z0=this.p.z
  ;[this.x1,this.z1]=square(m.to)
  this.len=Math.hypot(this.x1-this.x0,this.z1-this.z0)
  this.dir=heading(this.x1-this.x0,this.z1-this.z0)
  this.castle=/[kq]/.test(m.flags)
  if(this.castle)this.rook=pieces.find(p=>p.id===(m.to[0]==='g'?'h':'a')+m.from[1])
  this.fx=fx;this.elapsed=0;this.lastStep=-1
  this.travel=(m.piece==='n'?1.05:m.piece==='r'?.71+.156*this.len:.47+.297*Math.sqrt(this.len)+.081*this.len)+(this.castle?.27:0)
  this.windup=this.travel*.76
  this.fight={p:1.88,n:2.03,k:2.06,r:1.96,q:2.09,b:1.98}[m.piece]
  this.duration=(this.victim?this.windup+this.fight+.46:this.travel)+(m.promotion?.36:0)
  this.contact=this.windup+this.fight*.515
  this.combat=0
  this.speed=speed
 }
 step(dt){
  this.elapsed+=dt*this.speed
  let {p,victim:v,m,len,dir,fx}=this,ts=this.elapsed,main=this.duration-(m.promotion?.36:0)
  let knight=p.k==='n',tower=p.k==='r',t=clamp(ts/main),walk=clamp(ts/(v?this.travel*.83:main))
  let u=phase(walk,.083,.91),run=phase(walk,.07,.27)*(1-phase(walk,.73,.93)),plant=pulse(walk,.81,.905,1)
  let combat=this.combat=v?combatTime((ts-this.windup)/this.fight):0
  let halt=knight?.987:tower?Math.min(1.91,len*.867):p.k==='p'?.862:'bq'.includes(p.k)?Math.min(1.47,len*.91):1.01
  let to=v?Math.max(.06,1-halt/len):1
  let close=v?phase(ts,this.windup+this.fight*.883,main-.052):0
  let d=mix(to*u,1,close)
  if(v&&!tower){
   const brace=pulse(combat,.027,.312,.453),thrust=pulse(combat,.322,.504,.799)
   d+=(-Math.min(to*len,.061)*brace+('bq'.includes(p.k)?.027:.076)*thrust)/len
  }
  let stride=d*len
  let f=facing(p.k,p.c,this.x1)
  p.pose={};p.y=0
  p.x=mix(this.x0,this.x1,d);p.z=mix(this.z0,this.z1,d)
  const attackTurn=m.flags.includes('e')?heading(v.x-p.x,v.z-p.z):dir
  p.yaw=blendYaw(p.home,dir,phase(walk,0,.257))
  p.yaw=blendYaw(p.yaw,attackTurn,phase(combat,.02,.32)*(1-phase(combat,.68,.88)))
  p.yaw=blendYaw(p.yaw,f,phase(t,v?.84:.719,1))
  if(knight){
   p.y=4*u*(1-u)*(v?1.29:1.19)
   gallop(p,u,run,plant)
   if(walk>.843&&!this.landed){fx.sound('hoof');this.landed=true}
  }else if(tower)wheels(p,stride,run)
  else march(p,stride,Math.max(run,wave(close,0,1)),plant)
  const foot=Math.floor(stride/(knight?.7:tower?.346:p.k==='p'?.32:.41))
  if(foot>this.lastStep&&walk>.1&&(!knight||u<.205||u>.816)){this.lastStep=foot;fx.sound(knight?'hoof':tower?'wheel':'step')}
  const stepping=phase(t,0,.137)*(1-phase(t,.85,1))
  p.pose.base=[0,0,0,0,.119*stepping-(knight?p.y:0),0,Math.max(.0001,1-stepping)]
  p.y-=.119*stepping
  if(this.rook){
   const r=this.rook,a=phase(t,.17,.951),s=this.x1>0?1:-1
   r.x=mix(3.5*s,this.x1-s,a)
   r.z=this.z1+Math.sign(this.z1)*.866*wave(a,0,1)
   r.y=.18*wave(a,0,1)
   r.yaw=r.home+angle(heading(-s,0)-r.home)*wave(t,.11,1)
   r.pose={};wheels(r,a*Math.abs(3.5*s-this.x1+s),wave(t,0,1))
  }
  if(v&&combat>0){
   let c=combat
   if(c<.966){
    strike(p,c)
    const recoil=pulse(c,.507,.562,.706),load=pulse(c,.018,.24,.434)
    if(p.k==='r'){
     p.pose.cannon[5]+=.044*recoil
    }else if(p.k==='n'){
     p.pose.neck[0]+=.097*recoil
     p.pose.cape[0]-=.175*load+.18*recoil
    }else{
     p.pose.body??=[0,0,0,0,0,0]
     p.pose.body[4]=(p.pose.body[4]||0)-.042*load-.015*recoil
     p.pose.torso[0]+=.091*recoil
     p.pose.cape[0]-=.096*load+.106*recoil
     p.pose.cape[1]=(p.pose.cape[1]||0)+.093*sin(c*PI*4)*sin(PI*c)
     if('pk'.includes(p.k)){
      p.pose.legR[0]+=.26*load;p.pose.kneeR[0]-=.61*load
      p.pose.armL[0]+=.356*load
      p.pose.weapon[2]-=.285*load
     }else{
      p.pose.armL[0]+=.37*pulse(c,.08,.248,.4)
      p.pose.weapon[2]-=.28*load
     }
    }
   }
   let [x,z]=square(v.id),impact=new Vector3(x,p.k==='p'?.565:.738,z)
   reachTarget(p,impact,c)
   v.pose={}
   const guard=pulse(c,.013,.242,.47),stagger=pulse(c,.505,.542,.712),crumple=phase(c,.54,.76)
   const anticip=phase(c,0,.24)
   v.pose.body=[.12*stagger,.13*guard,0,0,-.04*guard-.126*crumple,.05*stagger]
   v.pose.kneeL=[-.51*guard-.76*crumple];v.pose.legL=[.26*guard+.27*crumple]
   v.pose.kneeR=[-.41*guard-.95*crumple];v.pose.legR=[.15*guard+.62*crumple]
   v.pose.cape=[-.33*stagger,-.12*guard,.12*crumple]
   v.pose.horse=[.183*stagger-.26*crumple];v.pose.neck=[-.36*stagger-.19*crumple]
   v.pose.tower=[.132*stagger,0,-.125*crumple]
   v.pose.cannon=[.39*stagger]

   v.yaw=blendYaw(v.home,heading(p.x-x,p.z-z),phase(c,0,.23))
   let brace=pulse(c,.078,.421,.647),fall=phase(c,.515,.834)
   v.pose.armL=[.516*brace+.15*guard,-.156*guard,-.16*brace-.497*stagger]
   v.pose.elbowL=[.202*brace-.125*stagger,.131*guard]
   v.pose.torso=[.074*brace+.372*fall,-.147*brace+.336*fall]
   v.pose.head=[-.151*brace+.27*fall];v.pose.armR=[-.92*fall,0,.73*fall];v.pose.weapon=[.8*fall-.48*guard,.29*brace,-.21*guard-.85*stagger]
   let repel=(.26*fall+.057*stagger)/Math.max(.6,Math.hypot(x-p.x,z-p.z))
   v.x=x+repel*(x-p.x);v.z=z+repel*(z-p.z)
   v.flash=.69*pulse(c,.498,.516,.599)+.46*phase(c,.66,.811)
   v.pose.base=[0,0,0,0,.119*anticip,0,Math.max(.0001,1-anticip)];v.roll=.674*fall+.12*stagger;v.tilt=.49*fall;v.y=.097*wave(c,.5,.777)-.119*anticip*(1-fall)
   v.size=1-phase(c,.704,.863)
   if(c>.09&&!this.raise){fx.sound('bq'.includes(p.k)?'charge':'guard');this.raise=true}
   if(c>.329&&!this.swoosh){fx.sound(tower?'boom':'swing');this.swoosh=true}
   if(c>.14&&c<.715){
    if('bqr'.includes(p.k)){
     let pt=weaponPoint(p,p.k==='b'?.765:.65)
     const ray=phase(c,tower?.354:.31,.505)
     if(c<.527)fx.orb(pt,pt.clone().lerp(impact,ray),p.c,tower,p.k,c)

    }else fx.trail(weaponPoint(p,.105),weaponPoint(p,p.k==='p'?.53:.72),p.c,p.k,c)
   }
   if(c>=.681&&!this.shatter){fx.shatter?.(new Vector3(v.x,.42,v.z),v.c);this.shatter=true}
   if(c>=.503&&!this.hit){fx.burst(impact,p.c,tower?52:37,p.k);fx.sound(tower?'boom':'hit');this.hit=true}
  }
  if(m.promotion&&ts>=main){
   const v=clamp((ts-main)/.36)
   p.flash=sin(PI*v)
   if(v>=.5&&!this.crowned){p.k=m.promotion;p.yaw=facing(p.k,p.c,p.x);p.pose={};fx.burst(new Vector3(p.x,1,p.z),p.c,35);this.crowned=true}
  }
  if(ts>=this.duration){fx.sound('land');return true}
  return false
 }
}
