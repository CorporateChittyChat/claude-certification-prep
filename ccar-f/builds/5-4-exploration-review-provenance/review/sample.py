import random,collections
def sample(rows,minimum=30):
 r=random.Random(17);groups=collections.defaultdict(list)
 for x in rows:groups[x['kind'],x['field'],x['confidence']].append(x)
 return {k:r.sample(v,min(len(v),max(minimum,round(len(v)*.02)))) for k,v in groups.items()}
