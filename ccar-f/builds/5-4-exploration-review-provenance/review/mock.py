import random
fields=['date','amount','vendorName']
rates={'standard':[.995,.982,.978],'handwritten':[.601,.553,.712],'scan':[.724,.698,.801],'international':[.452,.521,.634]}
def make_documents(n,seed=17):
 r=random.Random(seed)
 docs=[k for k,w in zip(rates,[.94,.025,.015,.02]) for i in range(round(n*w))]
 docs=(docs+['standard']*n)[:n];r.shuffle(docs);return docs
def mock_extraction(doc,r):
 result=[]
 for name,p in zip(fields,rates[doc]):
  ok=r.random()<p
  result.append(dict(kind=doc,field=name,value='label' if ok else 'error',confidence=r.choice([.90,.95,.99]),correct=ok))
 return result
def batch(n,seed=17):
 r=random.Random(seed)
 return [x for d in make_documents(n,seed) for x in mock_extraction(d,r)]
