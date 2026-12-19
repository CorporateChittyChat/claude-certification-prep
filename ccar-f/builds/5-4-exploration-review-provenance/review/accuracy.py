from collections import defaultdict
def accuracy(rows,bands=False):
 g=defaultdict(lambda:[0,0])
 for row in rows:
  for kind in [row['kind'],'all']:
   key=(kind,row['field'],row['confidence'] if bands else None)
   g[key][0]+=row['correct'];g[key][1]+=1
 return {k:a/b for k,(a,b) in g.items()}
