import {phase,clamp,mix,square,heading} from './geometry.js'
const heights={p:1.07,n:1.61,r:1.32,b:1.68,q:1.53,k:1.68}
export function filmFrame(cam,m){
 const t=m.elapsed,c=m.combat,a=m.p,b=m.victim
 const [x,z]=square(b.id)
 const gap=Math.hypot(x-a.x,z-a.z),h=Math.max(heights[a.k]+Math.max(0,a.y??0),heights[b.k])
 const look=phase(c,.52,.92)
 const headingOfAttack=m.m.flags.includes('e')?heading(x-a.x,z-a.z):m.dir
 if(c<.12||m.frameYaw==null)m.frameYaw=headingOfAttack
 // Dolly to a low three-quarter profile. Give the weapon side room to sweep.
 const orbit=phase(t,m.travel*.18,m.contact+.71)
 const side=1.01+orbit*.768
 const hold=phase(t,m.contact-.51,m.contact-.08)*(1-phase(t,m.contact+.133,m.contact+.723))
 const impulse=clamp(1-Math.abs(t-m.contact-.036)/.198)**2
 const angle=m.frameYaw+side
 const focus=mix(.46,.31,look)
 cam.yaw=angle
 cam.elev=.304-.168*orbit+.037*look
 cam.x=mix(a.x,x,focus)
 cam.z=mix(a.z,z,focus)
 const unit=Math.min(innerHeight/(h+.99),innerWidth/(gap+(a.k==='n'?1.84:1.49)))
 const shake=Math.min(innerWidth,innerHeight)*.0095*impulse
 cam.directed={
  focus:h*(.495-.038*hold)+Math.max(0,a.y??0)*.18,
  shiftX:Math.sin(116*t)*shake,shiftY:Math.cos(139*t)*shake*.7,
  size:unit*(.942+.107*orbit+.092*hold-.071*look),weight:1
 }
 cam.update()
}
