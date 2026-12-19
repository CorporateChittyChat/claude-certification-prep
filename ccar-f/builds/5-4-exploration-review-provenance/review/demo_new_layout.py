from .mock import batch
from .accuracy import accuracy
from .calibrate import calibrate
from .sample import sample
from .route import route
from .queue import Queue
validation=batch(30000);obs,cut=calibrate(validation)
print('Simulated validation',accuracy(validation),cut)
assert len(cut)==3 and all(k=='standard' for k,f in cut)
queue=Queue();auto=[]
for x in batch(1000,123):
 if x['kind']=='standard' and x['field']=='amount' and x['confidence']==.99:x.update(correct=False,value='new layout')
 if route(x,cut)=='AUTOMATE':auto.append(x)
 else:queue.add(x,obs[x['kind'],x['field'],x['confidence']])
print('Review next',queue.next())
groups=sample(auto)
for k,v in groups.items():print(k,'proportional',round(.02*sum((x['kind'],x['field'],x['confidence'])==k for x in auto)),'checked',len(v),'new layout errors',sum(x['value']=='new layout' for x in v))
assert any(x['value']=='new layout' for v in groups.values() for x in v)
