from pathlib import Path
import re
root=Path(__file__).resolve().parent
html=(root/'index.html').read_text()
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(root/'style.css').read_text()+'</style>').replace('<link rel="manifest" href="manifest.webmanifest">','')
code='\n'.join((root/'src'/f).read_text() for f in ['carnival.js','engine.js','premium-art.js','art.js','audio.js','deluxe.js','controls.js','main.js'])
code=re.sub(r'import\s*\{[^}]+\}\s*from\s*[\'\"][^\'\"]+[\'\"];?','',code).replace('export ','')
html=html.replace('<script type="module" src="src/main.js"></script>','<script>'+code+'</script>')
(root/'JUGAR.html').write_text(html)
