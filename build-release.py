from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import hashlib
root=Path(__file__).resolve().parent
dist=root/'dist'
dist.mkdir(exist_ok=True)
files=['JUGAR.html','index.html','style.css','manifest.webmanifest','sw.js','icon.svg','README.md','CHANGELOG.md','QA.md','SOUNDTRACK.md','RELEASE-CANDIDATE.md','ART-DIRECTION.md','CARNIVAL.md','FINAL-POLISH.md','RELEASE.md']+[p.relative_to(root).as_posix() for p in (root/'src').glob('*.js')]
files=sorted(files)
archive=dist/'COSMIC-CARNIVAL-404-1.0.0.zip'
with ZipFile(archive,'w',compression=ZIP_DEFLATED,compresslevel=9) as z:
    for name in files:
        info=ZipInfo(name,(2026,1,1,0,0,0))
        info.compress_type=ZIP_DEFLATED
        info.external_attr=0o644<<16
        z.writestr(info,(root/name).read_bytes(),compress_type=ZIP_DEFLATED,compresslevel=9)
with ZipFile(archive) as z:
    assert z.testzip() is None
    assert z.read('JUGAR.html')==(root/'JUGAR.html').read_bytes()
    assert sorted(z.namelist())==files
digest=hashlib.sha256(archive.read_bytes()).hexdigest()
(dist/'SHA256SUMS.txt').write_text(digest+'  '+archive.name+'\n',encoding='utf-8')
print('RELEASE '+archive.name+' '+str(archive.stat().st_size)+' bytes sha256='+digest)
