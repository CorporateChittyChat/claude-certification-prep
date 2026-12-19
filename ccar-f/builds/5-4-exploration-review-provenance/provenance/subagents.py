# Teaching stand-in, not the Claude API. Made-up teaching data.
def source(claim,excerpt,second=False):
 return dict(claim=claim,sourceUrl='https://example.com/'+('market-review-2024' if second else 'energy-outlook-2024'),documentName='Example Market Review' if second else 'Example Energy Outlook 2024',relevantExcerpt=excerpt,publicationDate='2024-03' if second else '2024-06-15')
def outlook():
 return [source('Global renewable energy investment reached $495 billion in 2023','Total investment in renewable energy technologies reached approximately $495 billion in calendar year 2023, representing a 17% increase over 2022.'),source('Growth of 12%','Calendar year 2023 growth reached 12%.')]
def review():return [source('Growth of 8%','Growth from July 2022 through June 2023 reached 8%.',True)]
