# Apply samples to the editable model collection after running pose.mjs.
import bpy,math,json,sys
from mathutils import Vector,Quaternion
from math import pi
s=bpy.context.scene
s.render.fps=30
s.frame_start=1
s.frame_end=125
s.render.resolution_x=1920;s.render.resolution_y=1080
s.render.resolution_percentage=100
s.render.engine='CYCLES'
s.cycles.samples=64
s.cycles.use_denoising=False
s.world=bpy.data.worlds.new('Blue hour')
s.world.color=(.075,.102,.16)
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.timeline_markers.new('At rest',frame=1)
s.timeline_markers.new('Advance',frame=14)
s.timeline_markers.new('Combat',frame=65)
s.timeline_markers.new('Settle',frame=108)
clips=json.load(open('/tmp/vk-poses.json'))
for key,clip in clips.items():
 for name in clip[0]:
  ob=bpy.data.objects[key+' '+name]
  rest=clip[0][name]
  ob.rotation_mode='QUATERNION'
  changed=[max(abs(row[name][k]-rest[k]) for row in clip)>.00001 for k in range(8)]
  prev=None
  for frame,i in [(1,0)]+[(j+14,j) for j in range(95)]+[(125,94)]:
   a=clip[i][name]
   ob.location=a[:3]
   q=Quaternion(a[3:7])
   if prev and prev.dot(q)<0:q.negate()
   prev=q.copy()
   ob.rotation_quaternion=q
   ob.scale=(a[-1],)*3
   for attr,active in [('location',any(changed[:3])),('rotation_quaternion',any(changed[3:7])),('scale',changed[7])]:
    if active:ob.keyframe_insert(data_path=attr,frame=frame)
  if ob.animation_data and ob.animation_data.action:
   ob.animation_data.action.name=ob.name+' | March & strike'
   for curve in ob.animation_data.action.fcurves:
    for p in curve.keyframe_points:p.interpolation='LINEAR'
s.frame_set(1)
# Separate stage. Toggle its collection to inspect a single model.
stage=bpy.data.collections.new('Studio')
s.collection.children.link(stage)
def put(n,data):
 o=bpy.data.objects.new(n,data);stage.objects.link(o);return o
def aim(obj,at):obj.rotation_euler=(Vector(at)-obj.location).to_track_quat('-Z','Y').to_euler()
cam=put('Army showcase',bpy.data.cameras.new('Showcase lens'))
s.camera=cam
cam.location=(3.2,-15.9,12.43)
cam.data.type='ORTHO';cam.data.ortho_scale=12.25
aim(cam,(0,0,.58))
for x,y,z,e,size,color in [(-5,-2,10,1350,6,(1,.9,.76)),(5,4,8,1650,5,(.69,.83,1)),(0,-9,4,600,7,(.65,.78,1))]:
 data=bpy.data.lights.new('Softbox','AREA');data.energy=e;data.shape='DISK';data.size=size;data.color=color
 light=put('Softbox',data);light.location=(x,y,z);aim(light,(0,0,0))
m=bpy.data.materials.new('Studio slate');m.diffuse_color=(.026,.037,.059,1);m.roughness=.54
mesh=bpy.data.meshes.new('Floor')
mesh.from_pydata([(-35,-35,-.006),(35,-35,-.006),(35,35,-.006),(-35,35,-.006)],[],[(0,1,2,3)])
put('Slate',mesh);mesh.materials.append(m)
for screen in bpy.data.screens:
 for area in screen.areas:
  if area.type=='VIEW_3D':
   sp=area.spaces.active
   sp.region_3d.view_perspective='CAMERA'
   sp.region_3d.view_camera_zoom=10
   sp.shading.color_type='MATERIAL';sp.shading.light='STUDIO'
   sp.shading.show_shadows=True
   sp.shading.show_cavity=True
   sp.shading.cavity_type='BOTH'
   sp.shading.cavity_ridge_factor=.45
   sp.shading.cavity_valley_factor=.95
   sp.overlay.show_overlays=False
bpy.ops.wm.save_as_mainfile(filepath=sys.argv[-1],compress=True)
