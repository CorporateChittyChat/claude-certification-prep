# Teaching stand-in, not the Claude API
from pathlib import Path
import re
root=Path(__file__).parent/'fixture_repo'
def inspect(task,brief='',explored=()):
 raw=[(str(p.relative_to(root).as_posix()),p.read_text()) for p in root.rglob('*.ts') if p.relative_to(root).as_posix() not in explored]
 terms=['tests/','refund','payment'][task]
 pairs=[(p,t) for p,t in raw if terms in p]
 return dict(keyFindings=['OrderService 87% vs RefundProcessor 12% (made-up teaching data)','RefundController → RefundProcessor → OrderService.getOrderWithItems() → OrderRepository → Postgres','PaymentGateway → Stripe API. Errors propagate without retries.'][task],filePaths=[p for p,t in pairs],classNames=sorted(set(re.findall(r'\b[A-Z]\w+',str(pairs)))))

