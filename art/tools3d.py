import os,sys
sys.path.insert(0,os.path.join(os.getcwd(),'art'))
import studio as st
from studio import *
random.seed(77)
r=random.random
def tilt(x=0,y=0,z=0):st.root=st.root@Euler((x,y,z)).to_matrix().to_4x4()
def off(x,y,z=0):st.root=st.root@Matrix.Translation((x,y,z))
def ring(h,x,y,z,radius,tube):
    vs=[];fs=[];a,b=64,14
    for i in range(a):
        u=i*pi*2/a
        for j in range(b):
            v=j*pi*2/b
            vs.append(((radius+tube*cos(v))*cos(u),(radius+tube*cos(v))*sin(u),tube*sin(v)))
            k=i*b+j;n=((i+1)%a)*b+j;m=(j+1)%b
            fs.append((k,n,((i+1)%a)*b+m,i*b+m))
    mesh=bpy.data.meshes.new('Ring');mesh.from_pydata(vs,[],fs);mesh.materials.append(material(h))
    for face in mesh.polygons:face.use_smooth=True
    place(mesh,x,y,z,0)
def skin(h,profile):
    vs=[];fs=[];n=64
    for j,(rad,z) in enumerate(profile):
        for k in range(n):
            a=k*pi*2/n
            vs.append((rad*cos(a),rad*sin(a),z))
            u=j*n+k;v=j*n+(k+1)%n
            if j:fs.append((u-n,v-n,v,u))
    m=bpy.data.meshes.new('Torno');m.from_pydata(vs,[],fs);m.materials.append(material(h))
    for f in m.polygons:f.use_smooth=True
    place(m,0,0,0,0)
ink='172735';metal='d6e6ee!';dark='4f6774!';cream='fff2c9';gold='ffb52a!';jade='009379'
def plate(inner='fff8eb',edge='18a4aa'):
    can('b3ab9e',0,0,.16,2.04,.225,r=.109)
    can(inner,0,0,.276,2.173,.253,r=.123)
    ring(inner,0,0,.419,1.99,.188)
    ring(edge,0,0,.56,2.036,.062)
    ring(edge,0,0,.431,1.682,.032)
def leaf(h,x,y,z,size,rot):
    a=st.root;off(x,y,z);tilt(-.09,.067,rot)
    ball(h,0,.61*size,0,.431*size,.761*size,.125*size)
    bar('b4d547',(0,-.1*size,.115*size),(0,1.184*size,.109*size),.021*size)
    for k in range(3):
        for s in [-1,1]:bar('98c842',(0,(.148+.26*k)*size,.12*size),(s*(.26-.002*k)*size,(.41+.24*k)*size,.101*size),.012*size)
    st.root=a
