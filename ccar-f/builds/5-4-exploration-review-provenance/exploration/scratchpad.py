from pathlib import Path
pad=Path('SCRATCHPAD.md')
def read():return pad.read_text(encoding='utf8') if pad.exists() else ''
def append(section,result):
 assert result['filePaths'] and all(p.startswith('src/') and p.endswith('.ts') for p in result['filePaths'])
 with pad.open('a',encoding='utf8') as f:print('##',section,file=f);print(result['keyFindings'],*result['filePaths'],*result['classNames'],file=f)
