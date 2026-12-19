import heapq,itertools
class Queue:
 def __init__(self,even=False):self.items=[];self.ids=itertools.count();self.even=even
 def add(self,x,accuracy):
  p=0 if self.even else -1 if x.get('ambiguous') or x.get('contradictory') else accuracy
  heapq.heappush(self.items,(p,next(self.ids),x))
 def next(self):return heapq.heappop(self.items)[2]
