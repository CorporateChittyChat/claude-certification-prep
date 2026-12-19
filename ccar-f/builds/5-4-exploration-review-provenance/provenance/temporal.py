def compare(a,b):
 if not all(x.get('period') for x in (a,b)):return 'REQUEST DATES'
 if a['period']!=b['period']:return 'TREND' if a['method']==b['method'] else 'CHECK METHODS'
 return 'CONFLICT' if a['value']!=b['value'] else 'AGREE'
