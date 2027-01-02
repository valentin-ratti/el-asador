import sys,os; sys.path.insert(0,os.path.join(os.getcwd(),"art"))
from tools3d import *
random.seed(823)
def path(h,pts,w,cyclic=False):
    d=bpy.data.curves.new('Trazo','CURVE')
    d.dimensions='3D';d.resolution_u=14;d.bevel_depth=w;d.bevel_resolution=4;d.use_fill_caps=True
    s=d.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for p,co in zip(s.bezier_points,pts):
        p.co=co;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
    s.use_cyclic_u=cyclic
    d.materials.append(material(h));place(d,0,0,0,0)
    if not cyclic:
        for p in [pts[0],pts[-1]]:ball(h,*p,w)
def rounded(h,pts,z,d,b):
    o=poly(h,pts,z,d);m=o.modifiers.new('Suave','BEVEL');m.width=b;m.segments=5
    m.use_clamp_overlap=False
    m=o.modifiers.new('Brillo','WEIGHTED_NORMAL');m.keep_sharp=True
def smooth(pts):
    p=pts[:]
    for k in range(2):p=[(a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t)for a,b in zip(p,p[1:]+[p[0]])for t in [.25,.75]]
    return p
def bone(x,y,s,z,a=0):
    org=st.root;off(x,y,z);tilt(z=a)
    ball(bonecolor,0,0,0,.346*s,.425*s,.125)
    ball(marrow,0,-.015,.063,.215*s,.282*s,.086)
    ball(fat,.02,-.035,.095,.14*s,.167*s,.062)
    st.root=org
def seasoning(x,y,z,k=1):
    for i in range(k):
        t=.023+r()*.026
        c=random.choice(['ffedbc','fff6d1','613116','633017','ffcd78','723311'])
        if stage==3:c='332025'
        box(c,x+(r()-.5)*.28,y+(r()-.5)*.21,z,t*1.67,t*1.41,t,.016,(r()*.54,r()*.64,r()*4))
def steak():
    shape=smooth([(-2,.23),(-1.82,-.72),(-1.28,-1.24),(-.45,-1.39),(.59,-1.04),(1.6,-1.09),(2.07,-.43),(1.77,.69),(.86,1.42),(-.04,1.28),(-.98,1.52),(-1.8,1.12)])
    rounded(outer,shape,.05,.73,.225)
    rounded(fat,shape,.49,.36,.159)
    rounded(meat,[(x*.905,y*.842+.04) for x,y in shape],.68,.27,.116)
    path(fat,[(-1.41,-.701,.958),(-1.01,-.732,.961),(-.26,-.39,.962),(.08,-.04,.961),(.34,.62,.957),(.75,1.08,.934)],.063)
    path(fat,[(.043,-.09,.963),(.513,-.238,.963),(.868,-.59,.963),(1.34,-.803,.933)],.039)
    path(fat,[(-.98,.88,.952),(-.66,.69,.958),(-.28,.78,.954)],.032)
    path(fat,[(-1.5,.104,.946),(-1.11,.18,.96),(-.753,.09,.954)],.031)
    bone(-.96,.36,1.18,.99,.84)
    if stage>0:
        for x,y,d in [(-1.468,-.15,.46),(-.874,-.50,.57),(-.307,-.01,.995),(.281,.022,1.01),(.894,.14,.762),(1.443,.03,.572)]:
            path(sear,[(x-.303*d,y-d,.96),(x+.013,y,.964),(x+.303*d,y+d,.958)],.075)
            path(glaze,[(x-.303*d-.09,y-d+.042,.963),(x-.077,y,.965),(x+.303*d-.088,y+d-.044,.952)],.018)
    for i in range(29):
        a=r()*2*pi;d=math.sqrt(r());x,y=1.43*d*cos(a),.95*d*sin(a)
        seasoning(x,y,.968)
    path(shine,[(-1.757,-.234,.845),(-1.69,.56,.858),(-1.23,1.067,.855),(-.77,1.223,.85)],.036)
def asado():
    w=4.14
    box(outer,0,0,.54,w,2.04,.901,.38)
    box(fat,0,0,.75,w-.047,1.972,.602,.24)
    box(meat,0,-.306,.92,w-.198,1.151,.52,.212)
    path(meat,[(-1.761,.56,1.001),(-.8,.76,1.013),(.39,.737,1.018),(1.76,.652,1.013)],.157)
    for x in [-1.246,0,1.246]:
        bone(x,.36,1.395,1.12,1.43+r()*.27)
    for i in range(3):
        x=-1.17+i*1.09
        path(fat,[(x,-.836,1.086),(x+.22,-.4,1.187),(x+.32,-.204,1.179),(x+.68,.08,1.132)],.052)
    if stage:
        for i in range(7):
            x=-1.52+i*.499
            path(sear,[(x-.127,-.727,1.167),(x,-.365,1.187),(x+.13,-.047,1.184)],.065)
    for i in range(32):seasoning(3.35*r()-1.676,-.4+r()*.46,1.188)
def sausage():
    rad=.618
    pts=[(-1.526,-.382,.766),(-.97,-.045,.792),(0,.14,.805),(.97,-.045,.792),(1.526,-.382,.766)]
    path(casing,pts,rad)
    for dx in [-1,1]:
        ball(casing,dx*2.065,-.68,.766,.164,.179,.153)
        ball(sear if stage else outer,dx*2.164,-.755,.766,.062,.158,.157,-dx*.41)
    for j in [-2,-1,0,1,2]:
        x=j*.59
        y=.14-.195*x*x
        p=[(x-.156,y-.295,1.309-.015*abs(j)),(x,y,1.401-.012*abs(j)),(x+.148,y+.32,1.313-.012*abs(j))]
        path(sear if stage else outer,p,.083)
        path(inside,[(a,b,c+.066)for a,b,c in p],.036)
    path(shine,[(-1.71,-.022,1.241),(-1.17,.256,1.286),(-.613,.409,1.303),(0,.509,1.289)],.035)
    for i in range(76):
        x=3.42*r()-1.71;y=.524*r()-.262
        ball(glaze if i%3 else outer,x,y+.14-.19*x*x,1.425-.021*x*x-y*y*.74,.018+r()*.024,.026,.018)
def pollo():
    x=1.15
    bar(bonecolor,(.5,0,.72),(2.01,0,.72),.276)
    for i in [-1,1]:ball(bonecolor,1.946,.187*i,.722,.298,.253,.33)
    shape=smooth([(-2.095,.53),(-2.13,-.28),(-1.44,-1.139),(-.46,-1.093),(.295,-.72),(1.331,-.521),(1.528,.01),(1.249,.49),(.443,.673),(-.454,1.206),(-1.458,1.18)])
    rounded(outer,shape,.05,1.03,.382)
    rounded(skincol,[(x*.982,y*.979) for x,y in shape],.56,.76,.345)
    if stage:
        for x,d in [(-1.445,.46),(-.89,.766),(-.301,.625),(.274,.405),(.79,.241)]:
            path(sear,[(x-d*.283,-d,1.316),(x,0,1.326),(x+d*.283,d,1.32)],.071)
    for i in range(45):
        a=r()*2*pi;d=math.sqrt(r());x,y=-.456+1.246*d*cos(a),.578*d*sin(a)
        ball(skincol,x,y,1.314,.037+r()*.047,.043,.03)
        if i%2:seasoning(x,y,1.333)
    path(shine,[(-1.68,.319,1.286),(-1.316,.744,1.312),(-.849,.889,1.306)],.035)
for stage in range(4):
    outer,fat,meat,bonecolor,marrow,sear,glaze,casing,inside,skincol,shine=[
    ('af2828','ffe1b1','e54642!','fff0cf','bd5c40','9c1d24','ffd297','ee6443!','ff9b6b!','ffc38f','fff1db'),
    ('84301b','eea054','cc5627!','ffe4ab','a24819','68200e','f9993c','d84c15!','ffa244!','ee8325!','ffce78!'),
    ('572413','d28a43','a4471b!','ffdd9d','8e3a13','43190f','ec8629','bc3b0c!','f89640!','c76318!','fec072'),
    ('321a18','512c25','352121','ae7750','4f271e','1d1012','69352b','49251b','702f17','3e2a23','84533a')][stage]
    for k,func in enumerate([steak,sausage,asado,pollo]):
        at(stage*4+k,scale=[1.112,1.074,1.097,1.056][k])
        tilt(-.294 if k!=1 else -.117)
        off(0,-.29 if k!=1 else .098)
        func()
render('cortes',4,4,5,404,22)
