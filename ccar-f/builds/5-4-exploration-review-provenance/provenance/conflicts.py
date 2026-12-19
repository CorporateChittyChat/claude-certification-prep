def annotate(measure,a,b):
 return dict(measure=measure,values=[a,b],possibleExplanation='Check reporting periods, methods and audit status.',decisionOwner='coordinator')
annualRevenue=annotate('annualRevenue',dict(value='$4.2M',source='Annual report',basis='audited, fiscal year ending December'),dict(value='$3.8M',source='Quarterly filing',basis='preliminary, calendar year'))
