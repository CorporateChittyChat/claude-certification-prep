# Optional paid API calls. Implemented, not verified against a paid endpoint.
import os,json,urllib.request,sys
from pathlib import Path
if __name__=='__main__':
 if '--accept-two-paid-calls' not in sys.argv:sys.exit('Set a spend limit before opting into two paid requests.')
 root=Path('exploration/fixture_repo/src')
 for note in ['', 'Scratchpad: OrderRepository caches in findById in src/repos/order.ts']:
  prompt='Identify the order repository file and cache method. '+note+'\n'+'\n'.join(str(f)+' '+f.read_text() for f in root.rglob('*.ts') if 'catalog' not in str(f))
  req=urllib.request.Request('https://api.anthropic.com/v1/messages',json.dumps(dict(model='claude-haiku-5-5',max_tokens=150,messages=[dict(role='user',content=prompt)])).encode(),headers={'x-api-key':os.environ['ANTHROPIC_API_KEY'],'anthropic-version':'2023-06-01','content-type':'application/json'})
  with urllib.request.urlopen(req,timeout=45) as r:print(json.load(r)['content'])
