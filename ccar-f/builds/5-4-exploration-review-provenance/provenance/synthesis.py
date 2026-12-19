from .subagents import outlook,review
from .conflicts import annotate,annualRevenue
from .render import section
import json
from pathlib import Path
def merge(rows):
 required=json.loads(Path(__file__).with_name('schema.json').read_text())['required']
 body=[];refs=[]
 for i,x in enumerate(rows,1):
  if not all(x.get(k) for k in required):raise ValueError('Incomplete mapping')
  status='WELL-ESTABLISHED' if len({a['sourceUrl'] for a in rows if a['claim']==x['claim']})>1 else 'CONTESTED / SINGLE SOURCE'
  body.append(f"{status} • {x['claim']} [{i}]")
  refs.append(f"[{i}] {x['documentName']} • {x['publicationDate']} • {x['sourceUrl']} • {x['relevantExcerpt']}")
 return '\n'.join(body+['## References']+refs)
if __name__=='__main__':
 data=outlook()+review();print(merge(data));print(annotate('growth',*data[1:]),annualRevenue)
 print(section('financial',[(2021,366),(2022,423),(2023,495)]))
 print(section('news',['A policy change slowed new projects.']))
 print(section('technical',['model','max_tokens']))
