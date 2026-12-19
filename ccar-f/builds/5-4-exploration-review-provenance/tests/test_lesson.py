import unittest
from review.queue import Queue
from review.route import route
from review.sample import sample
from provenance.synthesis import merge,outlook,review
from provenance.temporal import compare
from exploration.scratchpad import append
class TestLesson(unittest.TestCase):
 def test_priority(self):
  q=Queue();q.add({},.6);q.add({'ambiguous':True},.99);self.assertTrue(q.next()['ambiguous'])
 def test_override(self):self.assertEqual(route({'contradictory':True},{}),'REVIEW FIRST')
 def test_minimum(self):self.assertEqual(len(next(iter(sample([dict(kind='scan',field='date',confidence=.99)]*100).values()))),30)
 def test_links(self):
  rows=outlook()+review();self.assertTrue(all(x['sourceUrl'] in merge(rows) for x in rows))
  with self.assertRaises(ValueError):merge([{}])
 def test_time(self):
  a=dict(value=8,method='A',period=2023);self.assertEqual(compare(a,dict(a,value=12)),'CONFLICT');self.assertEqual(compare(a,dict(a,period=2024)),'TREND')
 def test_notes(self):
  with self.assertRaises(AssertionError):append('Finding',{'filePaths':[]})
