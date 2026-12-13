import os
d=os.path.dirname(os.path.abspath(__file__))
open(os.path.join(d,'..','..','core','revision.js'),'w',encoding='utf-8').write(''.join(open(os.path.join(d,f),encoding='utf-8').read() for f in ['rev_head.js','fsrs_core.js','rev_tail.js']))
print('core/revision.js reconstruit')
