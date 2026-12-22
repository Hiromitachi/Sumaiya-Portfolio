"""Rebuild standalone site and pin its inline scripts. No third-party build packages."""
from pathlib import Path
from base64 import b64encode
import re,hashlib
root=Path(__file__).resolve().parent
out=root/'public'
out.mkdir(exist_ok=True)
src=root
s=(src/'index.html').read_text()
s=re.sub(r'<script src="([a-z]+\.js)"></script>',lambda m:'<script>\n'+(src/m[1]).read_text().replace('</script>','<\\/script>')+'\n</script>',s)
s=re.sub(r'<link rel="stylesheet" href="([a-z]+\.css)">',lambda m:'<style>\n'+(src/m[1]).read_text()+'\n</style>',s)
def uri(name):
 f=src/name
 typ={'.woff':'font/woff','.ttf':'font/ttf','.webp':'image/webp'}[f.suffix]
 return 'data:'+typ+';base64,'+b64encode(f.read_bytes()).decode()
for name in ['still.png','portrait.png','sumaiya.png','inter.woff','pixel.woff','serif.woff','titan.woff']:
 s=s.replace(name,uri(name.replace('.png','.webp')))
resume=root/'Sumaiya-Kalim-Resume.pdf'
if resume.exists():
 if not resume.read_bytes().startswith(b'%PDF-'): raise ValueError('Expected a PDF')
 (out/resume.name).write_bytes(resume.read_bytes())
link='<a class="resumeLink" href="https://drive.google.com/drive/folders/1wEruKlx72TgQBf14PEBupUVGm5sBk78V?usp=sharing" target="_blank" rel="noopener noreferrer">View résumé ↗</a>'
s=s.replace('<!--resume-->',link)
scripts=re.findall(r'<script>(.*?)</script>',s,re.S)
assert len(scripts)==10
hashes=' '.join("'sha256-"+b64encode(hashlib.sha256(js.encode()).digest()).decode()+"'" for js in scripts)
policy="default-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'; connect-src 'none'; script-src "+hashes+"; script-src-attr 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; worker-src blob:"
s=re.sub(r'(<meta http-equiv="Content-Security-Policy" content=")[^"]+',lambda m:m[1]+policy,s)
s+='\n<!--\n'+'\n'.join(f.name+'\n'+f.read_text().replace('-->','- ->') for f in sorted(src.glob('*.license')))+'\n-->'
(out/'index.html').write_bytes(s.encode())
(root/'deploy'/'policy.conf').write_text('add_header Content-Security-Policy "'+policy+"; frame-ancestors 'none'"+'" always;\n')
print(len(scripts),'script hashes;',len(s.encode()),'bytes')
