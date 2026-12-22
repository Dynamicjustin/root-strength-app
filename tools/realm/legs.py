# seated poses: each shin, knee end -> ankle end (percent of the picture): left leg / right leg
Z={}
def T(st,w,txt):
    for l in txt.strip().split('\n'):
        n,r=l.split(':');a,b=[[float(x) for x in q.split()] for q in r.split('/')];Z[f'{n}_{st}_a1']=[a+w,b+w]
T('sapling',[13.5,8.5],'''oak:39 77 52 84/81 76 67 82
poplar:39.5 80 54 87.5/77 80 62 87
cedar:38 80 54 86.5/79 80 63 86.5
ash:40 79 55 87/75.5 79 61 87
spruce:41 80 56 88/76 80 62 87.5
birch:38.5 77 53 86/79 77 63 86
willow:39.5 80.5 54 87.5/75 80.5 61 87
maple:40 78 54.5 86/77 77 62.5 86''')
T('seedling',[11.5,7.5],'''cedar:42.5 83 55 88/74 83 61.5 88
ash:49 85 60 91.5/76 85 65 91
spruce:40.5 83 53.5 89/73.5 82 61.5 88.5
birch:39 81 54 88/74 81 60 88
willow:41 79 54.5 86.5/74 79 60 87
maple:45 81 56.5 88.5/75 81 63 88.5''')
T('ancient',[15,9.5],'''oak:35 72 50 78/75 72 60 79
poplar:37 74 52 81/76 74 62 81
cedar:36 73 52 81/75 73 60 80
ash:38 75 54 84/74 75 61 82
spruce:37 72 52 80/74 72 61 79
birch:34 71 49 79/73 70 58 79
willow:35.5 71 50 79/73 70 59 78
maple:32 64 47 73/71 64 56 73''')
T('mystic',[15.5,9.5],'''oak:31 64 46 73/72 63.5 57 73
poplar:32.5 64 48 73.5/73 64 58 74
cedar:32 65 47.5 74.5/73 65 58 74.5
ash:32 63 47 73/71.5 63 57 73
spruce:32 62.5 47.5 73/72 62.5 58 72.5
birch:31.5 63 47 73/72 63 57.5 73
willow:31 63.5 46.5 73.5/72 63.5 57 73.5
maple:32.5 62 48 72.5/73 62 58.5 72''')
def apply(A):
    for n,(l,r) in Z.items():A[n]['L1']=l;A[n]['L2']=r;A[n].pop('F1',None);A[n].pop('F2',None)
