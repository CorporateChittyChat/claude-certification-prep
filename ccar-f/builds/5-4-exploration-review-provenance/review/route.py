def route(x,cut):
 if x.get('ambiguous') or x.get('contradictory'):return 'REVIEW FIRST'
 return 'AUTOMATE' if x['confidence']>=cut.get((x['kind'],x['field']),2) else 'REVIEW'
