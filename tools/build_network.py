"""Compile the real freeway waypoints (tools/wpt, from Travel Mapping / OpenStreetMap)
into src/data/network.json. Coordinates are kept as latitude/longitude; the game
projects them to metres at 1:1 scale."""
import json, re, os, math
H=os.path.dirname(os.path.abspath(__file__))
def wpt(f):
    out=[]
    for l in open(f'{H}/wpt/{f}.wpt'):
        m=re.search(r'lat=([-\d.]+)&lon=([-\d.]+)',l)
        if m: out.append((l.split()[0].lstrip('*+'),float(m[1]),float(m[2])))
    return out
def cut(p,a,b):
    i=next(k for k,x in enumerate(p) if x[0]==a); j=next(k for k,x in enumerate(p) if x[0]==b)
    return p[i:j+1]
names={};cur=None
for l in open(f'{H}/exits.txt'):
    l=l.strip()
    if l.startswith('#'): cur=names.setdefault(l[1:],{})
    elif l: a,b=l.split('|');cur[a]=b
T=wpt('ca.i010'); 
R=[ # id, ref, kind, name, lanes, concrete?, directions of travel (+,-), control cities (+,-), points
 ('5','5','i','Santa Ana Fwy',5,1,'North','South','Los Angeles','San Diego',cut(wpt('ca.i005'),'71','146B')),
 ('405','405','i','San Diego Fwy',6,1,'North','South','Long Beach','Irvine',cut(wpt('ca.i405'),'I-5(94A)','63A')),
 ('73','73','s','San Joaquin Hills Toll Road',4,0,'North','South','Long Beach','San Diego',wpt('ca.ca073')),
 ('55','55','s','Costa Mesa Fwy',4,1,'North','South','Anaheim','Newport Beach',cut(wpt('ca.ca055'),'19thSt','18')),
 ('57','57','s','Orange Fwy',5,1,'North','South','Pomona','Santa Ana',cut(wpt('ca.ca057'),'1A','21')),
 ('22','22','s','Garden Grove Fwy',4,1,'East','West','Orange','Long Beach',cut(wpt('ca.ca022'),'I-405(21)','17B')),
 ('91','91','s','Artesia / Riverside Fwy',5,1,'East','West','Riverside','Gardena',cut(wpt('ca.ca091'),'6','44')),
 ('133','133','s','Laguna Fwy',3,0,'North','South','Riverside','Laguna Beach',cut(wpt('ca.ca133'),'CA73','14')),
 ('241','241','s','Foothill Toll Road',3,0,'North','South','Riverside','Rancho Santa Margarita',wpt('ca.ca241')),
 ('605','605','i','San Gabriel River Fwy',4,1,'North','South','El Monte','Seal Beach',cut(wpt('ca.i605'),'1A','22')),
 ('710','710','i','Long Beach Fwy',4,1,'North','South','Pasadena','Long Beach',cut(wpt('ca.i710'),'1E','22')),
 ('110','110','i','Harbor Fwy / Arroyo Seco Pkwy',4,1,'North','South','Pasadena','San Pedro',cut(wpt('ca.i110'),'1A','20C')+wpt('ca.ca110')),
 ('105','105','i','Century Fwy',4,1,'East','West','Norwalk','LAX',cut(wpt('ca.i105'),'1D','18')),
 ('10W','10','i','Santa Monica Fwy',5,1,'East','West','Los Angeles','Santa Monica',cut(T,'1A','134C(5)')),
 ('10E','10','i','San Bernardino Fwy',5,1,'East','West','San Bernardino','Los Angeles',cut(T,'135C(5)','42A')),
 ('101','101','u','Hollywood Fwy',4,1,'North','South','Hollywood','Los Angeles',cut(wpt('ca.us101'),'1A','19A')),
]
roads=[];used=0
for id,ref,k,nm,ln,con,dp,dm,cp,cm,pts in R:
    n=names.get(ref,{});hit=set();P=[]
    for lab,la,lo in pts:
        nmx=n.get(lab)
        if nmx: hit.add(lab)
        P.append([round(la,6),round(lo,6)]+([lab,nmx] if nmx else []))
    if id not in('10W','10E'):
        miss=set(n)-hit
        if miss: print(id,'unmatched',miss)
    used+=len(hit)
    roads.append(dict(id=id,ref=ref,kind=k,name=nm,lanes=ln,concrete=con,dirs=[dp,dm],cities=[cp,cm],pts=P))
    d=sum(math.hypot((a[1]-b[1])*92.4,(a[0]-b[0])*110.9) for a,b in zip(P,P[1:])); print(id,len(P),round(d,1),'km')
os.makedirs(f'{H}/../src/data',exist_ok=True)
json.dump(roads,open(f'{H}/../src/data/network.json','w'),separators=(',',':'))
print(used,'named exits')
