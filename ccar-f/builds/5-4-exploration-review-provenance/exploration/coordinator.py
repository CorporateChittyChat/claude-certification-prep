from . import manifest,scratchpad,subagents
import argparse
def run(resume=False,crash_after=None):
 state=manifest.load() if resume else dict(sessionId='bookshop',phase=1,exploredPaths=[],keyFindings=[],nextSteps=[0,1,2],pendingQuestions=['How are failed payments retried?'])
 while state['nextSteps']:
  task=state['nextSteps'].pop(0)
  brief='Phase 1 Summary: layered architecture. Investigate refund failures. '+str(state['keyFindings'])+str(state['exploredPaths'])+scratchpad.read()
  result=subagents.inspect(task,brief,state['exploredPaths'])
  scratchpad.append(['Key Classes','Dependency Chain','Critical Findings'][task],result)
  state['keyFindings'].append(result['keyFindings']);state['exploredPaths']+=result['filePaths'];state['phase']=2
  manifest.save(state)
  print(result)
  if crash_after==task+1:print('Simulated crash. Resume from manifest.');return state
 state['pendingQuestions']=[];manifest.save(state);return state
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--resume',action='store_true');p.add_argument('--crash-after',type=int);run(**vars(p.parse_args()))

