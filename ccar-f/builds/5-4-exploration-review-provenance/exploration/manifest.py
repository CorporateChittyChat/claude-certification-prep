from pathlib import Path
import json
file=Path('state/manifest.json')
def save(state):
 file.parent.mkdir(exist_ok=True)
 file.write_text(json.dumps(state,indent=2))
def load():return json.loads(file.read_text())
