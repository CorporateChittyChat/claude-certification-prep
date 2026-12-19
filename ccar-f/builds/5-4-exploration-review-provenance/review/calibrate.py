from .accuracy import accuracy
def calibrate(rows,target=.95):
 observed=accuracy(rows,True);cut={}
 for kind,field,b in observed:
  if kind=='all':continue
  if min(v for (k,f,c),v in observed.items() if (k,f)==(kind,field) and c>=b)>=target:cut[kind,field]=min(cut.get((kind,field),1),b)
 return observed,cut
