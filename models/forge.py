# Run in Blender: blender -b -t 6 -P models/forge.py
import bpy, os, struct, json, random, math
from math import sin,cos,pi,sqrt
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from collections import defaultdict
V=Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out=open(root+'/dist/army.bin','wb')
armies={}
TAU=2*pi
# Work in game space. Blender scene is Z up.
def B(p): return (p[0],-p[2],p[1])
def G(p): return (p[0],p[2],-p[1])
colors=['f9ffff','aecfee','efbd6d','0262c2','364869','081b37','35e6ff','e9bf83','fffbde','604331','d7f8ff','67caff']
other=['231e2a','504651','d66338','de1135','1b101f','0a060e','ff4c12','643836','bea795','492b29','e28e71','890821']
names=['Enamel','Steel','Gilt','Velvet','Mail','Void','Crystal','Leather','Ivory','Chestnut','Blade','Silk']
pal=[]
for side in [colors,other]:
 a=[]
 for i,c in enumerate(side):
  m=bpy.data.materials.new(('Dawn ' if side==colors else 'Ember ')+names[i]);m.diffuse_color=tuple((int(c[k:k+2],16)/255)**2.2 for k in [0,2,4])+(1,)
  m.metallic=0.82 if i in [2,1,10] else .4 if i in [0,4] else .1
  m.roughness=.26 if i in [1,10,2] else .44
  a.append(m)
 pal.append(a)
def joint(name,parent='root',pivot=(0,0,0)):
 global cur
 cur=name
 if name not in piv: piv[name]=(parent,V(pivot))
def part(verts,faces,mat):
 src[cur].append(([V(v) for v in verts],faces,mat))
def loft(rows,m,n=12,phase=0,flute=0):
 pts=[]; f=[]
 for j,row in enumerate(rows):
  h,r,d,x,z=(list(row)+[row[1] if len(row)==2 else 0,0,0])[:5] if len(row)!=4 else (*row,0)
  for i in range(n):
   a=TAU*i/n+phase; b=(1+flute*cos(6*a))
   pts.append((x+r*cos(a)*b,h,z+d*sin(a)*b))
   if j:
    p=(j-1)*n+i;q=(j-1)*n+(i+1)%n
    f.append((p,p+n,q+n,q))
 f+=[tuple(range(n)),tuple(range(len(pts)-1,len(pts)-n-1,-1))]
 part(pts,f,m)
def ball(p,r,m,n=10,k=6):
 if type(r) in (int,float):r=(r,r,r)
 x,h,z=p;a,b,c=r
 loft([(h-b*cos(pi*i/k),a*max(.035,sin(pi*i/k)),c*max(.035,sin(pi*i/k)),x,z) for i in range(k+1)],m,n)
def rod(a,b,r,m,e=None,n=8):
 a,b=V(a),V(b);axis=(b-a).normalized();u=axis.orthogonal().normalized();v=axis.cross(u)
 e=r if e is None else e
 p=[pt+rr*(u*cos(i*TAU/n)+v*sin(i*TAU/n)) for rr,pt in [(r,a),(e,b)] for i in range(n)]
 part(p,[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]+[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))],m)
def box(p,size,m,rot=0,b=.008):
 x,h,z=p;w,t,d=[v/2 for v in size];b=min(w*.6,t*.6,d*.6,b);pts=[];f=[]
 for j,(y,cut) in enumerate([(-t,b),(-t+b,0),(t-b,0),(t,b)]):
  a=w-cut;c=d-cut
  for i,(u,v) in enumerate([(-a,-c),(a,-c),(a,c),(-a,c)]):
   pts.append((x+cos(rot)*u+sin(rot)*v,h+y,z-sin(rot)*u+cos(rot)*v))
   if j:
    l=(j-1)*4+i;r=(j-1)*4+(i+1)%4
    f.append((l,l+4,r+4,r))
 part(pts,f+[(0,1,2,3),(15,14,13,12)],m)
def line(ps,r,m,n=6):
 for a,b in zip(ps,ps[1:]):rod(a,b,r,m,n=n)
def fin(a,b,w,m,thick=.012):
 # Fluted blade with four facets on each side
 a,b=V(a),V(b)
 vec=(b-a).normalized()
 right=vec.cross(V((0,0,1)))
 if right.length<.01:right=vec.cross(V((1,0,0)))
 right.normalize()
 ridge=vec.cross(right)*thick
 mid=a.lerp(b,.34)
 part([a,mid+right*w,b,mid-right*w,mid+ridge,mid-ridge],[(i,(i+1)%4,4) for i in range(4)]+[((i+1)%4,i,5) for i in range(4)],m)
def insignia(x,y,z,size,front=False):
 def pt(u,v,t):return (x+u*size,y+v*size,z+t*size*(-1 if front else 1))
 for sign in (-1,1):
  if dark:
   fin(pt(.024*sign,-.036,0),pt(.108*sign,.121,-.006),.024*size,2)
   fin(pt(.043*sign,.019,.003),pt(.069*sign,-.116,0),.018*size,6)
  else:
   for j in range(3):
    fin(pt(.011*sign,.014-.023*j,.005),pt(sign*(.144-.027*j),.094-.052*j,-.013),.019*size,8)
 fin(pt(0,-.134,.008),pt(0,.11,.008),.043*size,2)
 fin(pt(0,-.059,.024),pt(0,.072,.024),.025*size,6)
def badge(x,y,z,s=1,a=2):
 for sign in [-1,1]:
  rod((x,y,z),(x,y+.109*sign*s,z),.039*s,a,.002,4)
  rod((x,y+.015*s,z),(x+.081*sign*s,y+.015*s,z),.027*s,a,.002,4)
 ball((x,y+.014*s,z),.024*s,6,7,4)
def foot():
 joint('base')
 r={'p':.317,'q':.38,'k':.395,'r':.393,'b':.356,'n':.38}[kind]
 loft([(0,r-.018),(.014,r),(.045,r),(.066,r-.012),(.072,r-.024),(.094,r-.043),(.11,r-.048),(.12,r-.07)],0,32)
 loft([(.025,r+.003),(.033,r+.009),(.048,r+.008),(.052,r+.003)],2,32)
 loft([(.058,r),(.067,r-.004),(.08,r-.026)],5,32)
 loft([(.09,r-.028),(.098,r-.026),(.106,r-.044)],2,32)
 loft([(.115,r-.059),(.121,r-.064)],0 if not dark else 5,32)
 loft([(.049,r+.002),(.061,r+.001)],6,32)
 for i in range(12):
  a=i*TAU/12
  x,z=sin(a),cos(a)
  box((x*(r-.04),.106,z*(r-.04)),(.029,.019,.037),3 if i%3 else 6,a,.004)

def cape(scale,ht,bottom,clr):
 joint('cape','torso',(0,ht,.07))
 p=[];f=[];grid=[]
 for j in range(9):
  v=j/8;linepts=[]
  for i in range(21):
   u=i/10-1;fold=cos(pi*u*5+.38*v);w=scale*(.16+.05*v+.046*v*v);a=u*1.05
   h=ht-(ht-bottom)*v+.055*abs(u)**2*v**3+.006*fold+(.044*abs(sin(3*pi*u)) if dark else 0)*v**5
   z=.033+(.11+v*.08+.091*v**3)*cos(a)+fold*.016*v
   linepts.append((w*sin(a),h,z))
   p.append(linepts[-1])
   if j*i:
    k=j*21+i;f.append((k-22,k-1,k,k-21))
  grid.append(linepts)
 for i in [0,1]:
  part(p,[face for face in f if int(abs(face[2]%21-10.5)>6)==i],(3 if not dark else 11) if i else (11 if not dark else 3))
 for k in [4,16]:
  line([g[k] for g in grid],.006,2,4)
 line(grid[-1],.009,2)
 for k in [0,20]: line([g[k] for g in grid],.007,2)
 mid=(ht+bottom)*.5
 insignia(0,mid+.027,.218,.93 if kind=='p' else 1.24)
 if kind!='p':
  for s in [-1,1]:line([(0,mid-.204,.277),(.129*s,mid-.035,.226),(.169*s,mid+.04,.18)],.009,2)
def head(ht,style='p',z=0,small=1):
 joint('head','torso',(0,ht-.08,z))
 s=small
 def helmet(rows,m,n=14):loft([(ht+y*s,r*s,d*s,0,z+dz*s) for y,r,d,dz in rows],m,n)
 helmet([(-.125,.075,.082,0),(-.086,.107,.116,0),(-.02,.122,.125,0),(.046,.124,.129,0),(.095,.093,.104,0),(.119,.039,.064,0),(.125,.009,.01,0)],0)
 helmet([(-.042,.124,.145,-.012),(.021,.124,.143,-.013)],5)
 helmet([(-.119,.081,.104,-.013),(-.087,.108,.133,-.018),(-.034,.125,.149,-.013)],1)
 helmet([(.01,.128,.15,-.009),(.023,.139,.158,-.009),(.038,.132,.151,-.008)],2)
 box((0,ht-.042*s,z-.156*s),(.023*s,.142*s,.022*s),2)
 for side in [-1,1]:
  ball((.129*s*side,ht-.01*s,z),(.019*s,.047*s,.048*s),2,8,4)
  rod((side*.017*s,ht-.018*s,z-.161*s),(side*.092*s,ht-.007*s,z-.122*s),.008,6,.004,6)
  ball((.146*s*side,ht-.01*s,z),(.009*s,.025*s,.027*s),6,7,4)
  if style in 'np':
   if dark:
    loft([(ht+.009*s,.041*s,.047*s,side*.122*s,z+.002),(ht+.053*s,.047*s,.045*s,side*.164*s,z+.024),(ht+.111*s,.026*s,.03*s,side*.188*s,z+.047),(ht+.195*s,.002,.002,side*.171*s,z+.083)],1,8)
    rod((side*.138*s,ht+.031*s,z+.008),(side*.153*s,ht+.053*s,z+.022),.05*s,2,.049*s,8)
   else:
    for j in range(3):
     fin((side*.125*s,ht+.007*s,z+.012),(side*(.172-.009*j)*s,ht+(.14-.029*j)*s,z+(.088+.024*j)*s),.019*s,8,.016)
  for i in [1,2,3]:
   box((side*.022*i*s,ht-.072*s,z-(.166-.006*i)*s),(.009,.043*s,.01),5)
 if style in ['p','n']:
  helmet([(.096,.064,.061,0),(.146,.036,.038,0),(.154,.024,.024,0)],2,10)
  # swept horsehair crest
  top=(.26 if style=='n' else .195) if not dark else (.203 if style=='n' else .16)
  helmet([(.089,.044,.057,.15),(.127,.042,.12,.084),(top-.028,.042,.11,.071),(top,.018,.055,.033)],3,10)
  rod((0,ht+.135*s,z+.156*s),(0,ht+.032*s,z+.244*s),.045*s,3,.005,7)
 elif style=='b':
  helmet([(.022,.131,.139,0),(.135,.152,.128,0),(.201,.112,.093,0),(.315,.01,.02,0)],0)
  for side in [-1,1]:
   line([(side*.124,ht+.067,z),(side*.128,ht+.14,z),(0,ht+.319,z)],.014,2)
  line([(0,ht+.03,z-.136),(0,ht+.137,z-.13),(0,ht+.311,z-.012)],.019,2)
  badge(0,ht+.124,z+.128,.8)
  for d in [-1,1]:
   fin((.091*d,ht+.047,z),(.192*d,ht+.22,z+.066),.037,2 if dark else 8)
  ball((0,ht+.142,z-.144),.027,6,8,4)
 else:
  q=style=='q'
  helmet([(.015,.13,.141,0),(.045,.153,.152,0),(.096,.148,.147,0),(.13,.156,.156,0)],2,20)
  helmet([(.059,.154,.154,0),(.083,.151,.151,0)],3,20)
  for i in range(10 if q else 8):
   a=TAU*i/(10 if q else 8);x,d=sin(a),cos(a)
   p=(x*.145,ht+.105,z+d*.145);t=(x*.194,ht+(.235 if q else .19)+.05*(i%2),z+d*.194)
   if dark:
    t=(x*.202,t[1]+.039,z+d*.202)
    rod(p,t,.052,1,.002,5)
    rod((x*.166,ht+.1,z+d*.166),t,.023,2,.001,4)
   else:rod(p,t,.053,2,.006,5)
   ball((x*.15,ht+.073,z+d*.15),.022,6,6,4)
   ball(t,.011 if dark else .019,6 if dark else 2,6,4)
  if not q:
   ball((0,ht+.141,z),(.115,.081,.115),3)
   rod((0,ht+.17,z),(0,ht+.376,z),.028,2,n=6)
   rod((-.077,ht+.297,z),(.077,ht+.297,z),.021,2,n=6)
   ball((0,ht+.297,z),.041,2,8,4)
  else:
   for side in [-1,1]:
    rod((side*.099,ht+.025,.051),(side*.08,ht-.298,.152),.067,7,.013,9)
def shield(x,h,z,s=1):
 # gold rim, domed center and enamel crest
 outline=[(-.16,.16),(0,.206),(.16,.16),(.145,-.033),(.11,-.118),(0,-.223),(-.11,-.118),(-.145,-.033)]
 if dark:
  outline=[(-.172,.229),(0,.135),(.172,.229),(.164,-.039),(.102,-.119),(0,-.248),(-.102,-.119),(-.164,-.039)]
 for sc,dep,material in [(1,.0,2),(.875,.016,3)]:
  p=[(x+u*s*sc,h+v*s*sc,z+abs(u)*.24-dep) for u,v in outline]+[(x,h,z-.052-dep)]
  part(p,[(i,(i+1)%8,8) for i in range(8)],material)
  line(p[:-1]+[p[0]],.011,2)
 insignia(x,h,z-.079,s*.952,True)
 for d in [-1,1]:
  for v in [-.042,.125]:
   ball((x+d*.113*s,h+v*s,z-.013),.011*s,2,6,3)
def weapon(x,y,z,style):
 joint('weapon','elbowR',(x,y,z))
 if style in ['p','k']:
  rod((x,y-.145,z),(x,y+.095,z),.019,9)
  ball((x,y-.155,z),.036,2,8,4)
  rod((x-.103,y+.079,z),(x+.103,y+.079,z),.019,2,n=6)
  ball((x,y+.079,z),.034,2,8,4)
  h=.535 if style=='p' else .728
  loft([(y+.092,.035,.015,x,z),(y+.156,.044,.021,x,z),(y+h-.105,.028,.014,x,z),(y+h,.001,.002,x,z)],10,4)
  for sign in [-1,1]:
   rod((x,y+.115,z+.019*sign),(x,y+h-.09,z+.014*sign),.009,6,.002,4)
   fin((x+sign*.034,y+.082,z),(x+sign*.138,y+(.163 if dark else .128),z),.026,2)
  ball((x,y+.078,z-.031),.019,6,7,4)
  if dark:
   for j in range(3):
    fin((x,y+.21+.074*j,z),(x+.082-j*.014,y+.158+.074*j,z),.016,1)
  elif style=='k':
   for j in [-1,1]:fin((x+j*.03,y+.22,z),(x+j*.07,y+.12,z),.019,2)
 elif style=='n':
  rod((x,y-.275,z),(x,y+.527,z),.016,2,n=8)
  rod((x,y+.49,z),(x,y+.722,z),.048,10,.001,6)
  rod((x,y+.052,z),(x,y+.141,z),.053,2,.019,9)
  for d in [-1,1]:
   fin((x,y+.499,z),(x+d*.062,y+.603,z),.019,6)
  part([(x,y+.48,z),(x,y+.339,z),(x,y+.319,z+.31),(x,y+.407,z+.181),(x,y+.465,z+.287)],[(0,1,2,3),(0,3,4)],3)
  rod((x,y+.48,z),(x,y+.465,z+.287),.006,2)
 else:
  rod((x,.14,z),(x,1.456,z),.021,2,n=10)
  for a in [.151,1.225,1.37]:ball((x,a,z),.042,2,8,4)
  for d in [-1,1]:
   line([(x,1.372,z),(x+.1*d,1.51,z),(x+.058*d,1.625,z)],.017,2)
  ball((x,1.509,z),(.063,.103,.063),6,10,6)
  if style=='b':badge(x,1.656,z,.7)
  else:
   for j in range(8):
    a=j*TAU/8
    fin((x+.05*sin(a),1.505+.053*cos(a),z),(x+.145*sin(a),1.505+.171*cos(a),z),.018,2)
def warrior():
 pawn=kind=='p'; q=kind=='q'; robe=kind in 'qb'
 hip=.461 if pawn else .555
 height={'p':.884,'k':1.273,'b':1.103,'q':1.202}[kind]
 shoulder=height-.168
 joint('body','root',(0,hip,0))
 for d,t in [(-1,'L'),(1,'R')]:
  x=d*(.09 if pawn else .104);z=d*.038
  kn=(hip+.12)*.5; joint('leg'+t,'body',(x,hip,z))
  rod((x,hip+.02,z),(x,kn,z-.026),.081,4,.064,9)
  joint('knee'+t,'leg'+t,(x,kn,z-.026))
  rod((x,kn,z-.026),(x,.172,z),.071,1,.049,10)
  ball((x,kn,z-.052),(.072,.065,.056),0)
  rod((x,kn-.042,z-.021),(x,kn-.056,z-.021),.076,2,n=10)
  joint('boot'+t,'knee'+t,(x,.163,z))
  ball((x,.166,z-.03),(.066,.057,.105),4,10,5)
  box((x,.14,z-.035),(.126,.039,.197),5)
  ball((x,.168,z-.094),(.067,.039,.073),1,8,4)
 joint('torso','body',(0,hip,0))
 w=.169 if pawn else .168 if q else .205
 loft([(hip-.028,w,.116),(hip+.078,w*.81,.105),(shoulder-.113,w*1.05,.138),(shoulder-.021,w*1.13,.146),(shoulder+.034,w*.94,.13),(shoulder+.083,.079,.085)],0,14)
 loft([(hip-.103,w*1.19,.144),(hip-.066,w*1.17,.141),(hip+.05,w*.89,.123)],1,14)
 if robe:
  loft([(.16,.25,.19),(.232,.238,.175),(hip+.041,w*.9,.127)],0,24,0,.068)
  loft([(.174,.261,.201),(.2,.252,.194)],2,24,0,.068)
 for h,r,d in [(hip+.028,w,.135),(hip-.089,w*1.2,.15),(shoulder+.034,w,.146)]:
  loft([(h-.016,r,d),(h+.007,r+.003,d+.002),(h+.013,r,d)],2,16)
 badge(0,shoulder-.068,-.15,1 if pawn else 1.37)
 cape(1.08 if pawn else 1.5,shoulder+.05,hip-.143 if pawn else .17,3 if kind!='b' else 11)
 head(height,kind)
 for d,t in [(-1,'L'),(1,'R')]:
  x=d*(w+.045)
  joint('arm'+t,'torso',(x,shoulder,0))
  low=shoulder-(.165 if pawn else .23)
  rod((x,shoulder,0),(x*1.18,low,.014),.082,4,.072,10)
  ball((x,shoulder,0),(.111,.106,.144),0,12,6)
  loft([(shoulder-.052,.119,.149,x,0),(shoulder-.027,.122,.15,x,0),(shoulder+.006,.11,.141,x,0)],2,12)
  # Overlapping spaulders and enamel boss.
  loft([(shoulder+.014,.11,.136,x,0),(shoulder+.053,.109,.131,x,0),(shoulder+.108,.051,.067,x+d*.029,.001)],0,12)
  line([(x,shoulder+.019,-.142),(x+d*.056,shoulder+.085,-.065),(x+d*.062,shoulder+.096,0),(x+d*.055,shoulder+.089,.071),(x,shoulder+.019,.142)],.008,2,5)
  for j in [-1,1]:
   if dark:
    fin((x+d*.026,shoulder+.056,j*.054),(x+d*.125,shoulder+(.156 if pawn else .199),j*.091),.031,1,.03)
   elif not pawn:
    fin((x+d*.033,shoulder+.064,.007),(x+d*.124,shoulder+.099+j*.029,.108+j*.014),.024,8,.017)
  ball((x+d*.07,shoulder+.087,0),.024,6,8,4)
  joint('elbow'+t,'arm'+t,(x*1.18,low,.014))
  hand=(x*1.085,low+.037,-.182 if pawn else -.227)
  rod((x*1.18,low,.014),hand,.077,1,.059,10)
  ball((x*1.18,low,.014),.078,0,8,5)
  ball(hand,.068,4,9,5)
  if d>0:weapon(*hand,kind)
  elif kind in 'pk':shield(hand[0]*.9,hand[1]+.02,hand[2]-.083,1 if pawn else 1.21)
  else:ball((hand[0],hand[1]+.097,hand[2]),.073,6,10,6)
def cavalry():
 joint('horse','root',(0,.58,0))
 ball((0,.615,0),(.187,.194,.356),0,14,8)
 ball((0,.596,.205),(.173,.179,.18),0,12,6)
 ball((0,.617,-.202),(.171,.194,.155),0)
 loft([(.471,.197,.29),(.551,.206,.295),(.744,.175,.235)],3,16)
 loft([(.467,.2,.293),(.488,.211,.301)],2,16)
 for s in [-1,1]:
  ball((s*.196,.579,.139),(.021,.058,.055),2,9,4)
  for j in [1,-1]:
   suf=('F' if j<0 else 'B')+('L' if s<0 else 'R')
   x=.109*s;z=.205*j;u=z-.05*j
   joint('leg'+suf,'horse',(x,.575,z))
   rod((x,.583,z),(x,.351,u),.079,0,.043,9)
   ball((x,.51,z),(.077,.124,.099),0)
   joint('knee'+suf,'leg'+suf,(x,.351,u))
   ball((x,.351,u),.052,1,8,4)
   rod((x,.351,u),(x,.177,z-.019),.039,0,.026,8)
   rod((x,.239,z*.92),(x,.209,z),.047,2,.045,9)
   loft([(.12,.056,.062,x,z-.039),(.142,.056,.063,x,z-.039),(.192,.036,.042,x,z-.02)],5,9)
 joint('neck','horse',(0,.686,-.221))
 loft([(.607,.157,.16,0,-.193),(.751,.149,.165,0,-.239),(.982,.105,.135,0,-.347),(1.094,.055,.091,0,-.378)],0,14)
 for i in range(7):
  t=i/6
  rod((0,.79+t*.301,-.135-t*.236),(0,.748+t*.335,.002-t*.241),.081-t*.026,3,.012,7)
 # horse head, bridle and chamfron
 rod((0,1.014,-.374),(0,.858,-.604),.125,0,.068,12)
 ball((0,.864,-.597),(.087,.083,.092),1)
 rod((0,.914,-.533),(0,.891,-.564),.102,2,.094,12)
 rod((0,1.023,-.382),(0,1.003,-.415),.131,2,.124,12)
 for d in [-1,1]:
  rod((d*.066,1.042,-.375),(d*.09,1.19,-.339),.043,0,.003,6)
  ball((d*.108,1.01,-.466),(.021,.025,.03),5,8,4)
  line([(d*.078,.88,-.57),(d*.119,1.03,-.407),(d*.142,.791,-.251)],.015,2)
  line([(d*.086,.896,-.54),(d*.162,.811,-.288),(d*.135,.985,-.128)],.009,9)
  ball((d*.116,1.017,-.47),(.015,.016,.021),6,6,4)
  fin((d*.051,1.065,-.422),(d*.128,1.247,-.45),.035,2 if dark else 8)
  for j in range(3):
   fin((d*.126,.728+j*.054,-.253-j*.038),(d*.14,.606+j*.067,-.229-j*.049),.038,2 if j==0 else 1,.023)
 fin((0,.913,-.6),(0,1.129,-.445),.045,2)
 ball((0,1.046,-.506),.029,6,7,4)
 joint('tail','horse',(0,.726,.302))
 loft([(.214,.024,.034,0,.464),(.405,.081,.074,0,.446),(.639,.076,.066,0,.391),(.724,.039,.052,0,.313)],3,12,0,.12)
 joint('torso','horse',(0,.761,.042))
 loft([(.704,.151,.156,0,.056),(.851,.116,.083,0,.053),(1.044,.168,.118,0,.041),(1.105,.092,.087,0,.05)],0)
 loft([(.822,.14,.108,0,.06),(.862,.14,.108,0,.055)],2)
 for d,t in [(-1,'L'),(1,'R')]:
  rod((d*.09,.831,.068),(d*.2,.691,-.101),.076,4,.057)
  rod((d*.2,.698,-.102),(d*.194,.487,-.035),.061,1,.039)
  ball((d*.193,.488,-.091),(.051,.039,.085),4)
  x=.182*d
  joint('arm'+t,'torso',(x,1.028,.047))
  ball((x,1.027,.047),(.102,.087,.11),1)
  rod((x,1.034,.048),(x*1.23,.882,.046),.074,0,.058)
  joint('elbow'+t,'arm'+t,(x*1.23,.882,.046))
  hand=(x*1.49 if d>0 else x,.954,-.137)
  rod((x*1.23,.882,.046),hand,.056,1,.041)
  ball(hand,.05,4)
  if d>0:weapon(*hand,'n')
  else:shield(-.244,.929,-.18,.82)
 head(1.196,'n',.054,.887)
 cape(1.26,1.088,.611,3)
def tower():
 joint('tower','root',(0,.25,0))
 box((0,.264,0),(.546,.139,.576),9)
 for d in [-1,1]:
  for t in [-1,1]:
   x,z=.269*d,.198*t
   joint('wheel'+str(d)+str(t),'tower',(x,.247,z))
   rod((x-.03,.247,z),(x+.03,.247,z),.13,4,n=16)
   rod((x,.247,z),(x+d*.04,.247,z),.115,2,n=16)
   rod((x+d*.04,.247,z),(x+d*.05,.247,z),.094,9,n=16)
   for j in range(4):
    a=j*pi/4;r=.099*cos(a);v=.099*sin(a)
    rod((x+d*.052,.247-r,z-v),(x+d*.052,.247+r,z+v),.009,2,n=5)
   ball((x+d*.059,.247,z),.035,2,8,4)
 joint('tower')
 loft([(.257,.318),(.396,.321),(.437,.282),(.472,.278),(.837,.229),(.871,.23),(.946,.34),(.983,.34),(1.034,.327)],0,16,pi/16)
 for h,r,m in [(.319,.332,1),(.418,.315,2),(.471,.284,1),(.79,.261,2),(.846,.259,1),(.954,.351,2),(1.01,.34,1)]:
  loft([(h-.018,r-.012),(h-.01,r),(h+.01,r),(h+.018,r-.012)],m,16,pi/16)
 for i in range(8):
  a=TAU*i/8;x,z=sin(a),cos(a)
  box((x*.282,1.102,z*.282),(.158,.166,.121),0,a,.018)
  box((x*.282,1.184,z*.282),(.17,.025,.139),2,a)
  if dark:
   rod((x*.284,1.18,z*.284),(x*.333,1.325,z*.333),.058,1,.003,6)
  else:
   box((x*.284,1.203,z*.284),(.112,.026,.093),0,a,.01)
  ball((x*.346,1.097,z*.346),(.023,.032,.023),6,7,4)
  if i%2:
   box((x*.252,.64,z*.252),(.042,.186,.02),5,a)
   box((x*.259,.671,z*.259),(.116,.039,.021),5,a)
  else:
   box((x*.267,.632,z*.267),(.165,.278,.025),3,a)
   rod((x*.286,.545,z*.286),(x*.286,.729,z*.286),.018,2)
   box((x*.286,.655,z*.286),(.113,.025,.018),2,a)
 loft([(1.03,.219),(1.047,.218)],5,24)
 loft([(1.043,.158),(1.054,.158)],3,24)
 joint('cannon','tower',(0,1.053,-.13))
 rod((0,1.081,.149),(0,1.106,-.358),.108,4,.063,12)
 rod((0,1.106,-.32),(0,1.11,-.381),.078,2,n=12)
 rod((0,1.11,-.38),(0,1.11,-.389),.052,5,n=12)
 for k,z in enumerate([.107,.03,-.16,-.26]):
  r=.109-.009*k
  rod((0,1.089,-.017+z),(0,1.089,z),r,6 if k==2 else 2,n=12)
def make(k,xoff,faction):
 global src,cur,piv,kind,dark
 dark=bool(faction)
 kind=k; src=defaultdict(list); piv={}
 joint('root',None); foot()
 if k=='r':tower()
 elif k=='n':cavalry()
 else:warrior()
 data=[];oblist={};flat=[];tris=[]
 collection=bpy.data.collections.new(('Ember · ' if dark else 'Dawn · ')+dict(p='Vanguard',n='Chevalier',b='Archbishop',r='Citadel',q='Regent',k='Sovereign')[k])
 bpy.context.scene.collection.children.link(collection)
 for key,(par,center) in piv.items():
  vs=[];fs=[];mi=[];vm=[]
  for points,faces,material in src[key]:
   fs.extend([tuple(i+len(vs) for i in f) for f in faces]);vs.extend(points);mi.extend([material]*len(faces));vm.extend([material]*len(points))
  mesh=None
  if vs:
   mesh=bpy.data.meshes.new(k+' '+key)
   mesh.from_pydata([B(v-center) for v in vs],[],fs)
   for mat in pal[faction]:mesh.materials.append(mat)
   for face,m in zip(mesh.polygons,mi):face.material_index=m;face.use_smooth=True
   mesh.update();mesh.calc_loop_triangles()
   triangles=[tuple(f.vertices) for f in mesh.loop_triangles]
   tris.extend([tuple(i+len(flat) for i in f) for f in triangles])
   flat.extend(vs)
   data.append((key,par,center,vs,[V(G(v.normal)) for v in mesh.vertices],vm,triangles))
  else:data.append((key,par,center,[],[],[],[]))
  for side in [faction]:
   ob=bpy.data.objects.new(('Dawn ' if not side else 'Ember ')+k+' '+key,mesh)
   collection.objects.link(ob);oblist[side,key]=ob
   if mesh and side:
    for i,slot in enumerate(ob.material_slots):slot.link='OBJECT';slot.material=pal[1][i]
   if par:
    ob.parent=oblist[side,par];ob.location=B(center-piv[par][1])
   else:
    ob.location=(xoff*1.1-2.75,-1 if not side else 1,0)
    ob.empty_display_size=.1
   if not mesh:ob.empty_display_size=.078
 tree=BVHTree.FromPolygons(flat,tris,all_triangles=True)
 rng=random.Random(2);rays=[]
 for j in range(18):
  a=2.4*j;t=-1+2*(j+.5)/18;u=sqrt(1-t*t);rays.append(V((cos(a)*u,t,sin(a)*u)))
 info=[]
 for key,par,c,vs,ns,ms,ts in data:
  off=out.tell()
  for v,n,m in zip(vs,ns,ms):
   ao=0.
   if key!='base':
    for ray in rays:
     cosa=ray.dot(n)
     if cosa<.06:continue
     d=tree.ray_cast(v+.0013*n,ray,.31)[3]
     if d is not None:ao+=(1-d/.31)*cosa
   shade=max(.36,1-.154*ao)
   out.write(struct.pack('<3f3bBf',*(v-c),*[round(127*s) for s in n],m,shade))
  for f in ts:out.write(struct.pack('<HHH',*f))
  out.write(b'\0'*((-out.tell())%4))
  info.append([key,par,[round(u,5) for u in (c-piv[par][1] if par else c)],off,len(vs),len(ts)*3])
 armies[k.upper() if dark else k]=info;print(k,dark,len(flat),len(tris),flush=True)
for faction in (0,1):
 for i,k in enumerate('prnbqk'):make(k,i,faction)
json.dump(armies,open(root+'/src/rig.json','w'))
out.close()
# Pose the two model lines in material view for easy inspection.
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   space=area.spaces.active;space.shading.color_type='MATERIAL';space.shading.show_cavity=True
   space.overlay.show_overlays=False
   space.region_3d.view_distance=8
   space.region_3d.view_location=(0,0,.62)
bpy.ops.wm.save_as_mainfile(filepath=root+'/models/VuongKy.blend',compress=True)
