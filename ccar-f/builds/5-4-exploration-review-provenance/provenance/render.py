def section(kind,items):
 if kind=='financial':return '|Year|Investment ($B)|\n|---|---|\n'+'\n'.join('|%s|%s|'%tuple(row) for row in items)
 return ' '.join(items) if kind=='news' else '\n'.join('- '+s for s in items)
