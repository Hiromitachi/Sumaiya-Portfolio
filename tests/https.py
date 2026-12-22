import subprocess as sp, tempfile, os, ssl, http.client, json,time
from pathlib import Path
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as name:
 d=Path(name)
 sp.run(['openssl','req','-x509','-newkey','rsa:2048','-nodes','-keyout',str(d/'privkey.pem'),'-out',str(d/'fullchain.pem'),'-days','1','-subj','/CN=localhost','-addext','subjectAltName=DNS:localhost'],check=True,stderr=sp.DEVNULL)
 nginx=os.getenv('NGINX_BIN','nginx')
 s=(root/'deploy/nginx.conf').read_text().replace('auto;','1;').replace('portfolio.example','localhost').replace('https://localhost/','https://localhost:9443/').replace('/run/',name+'/').replace('/var/log/nginx/',name+'/').replace('/srv/portfolio/public',str(root/'public')).replace('/etc/portfolio/policy.conf',str(root/'deploy/policy.conf')).replace('/etc/portfolio/',name+'/').replace('listen 80','listen 127.0.0.1:9088').replace('listen 443','listen 127.0.0.1:9443').replace('http {','http {\n'+''.join(f'{x}_temp_path {d}/{x};\n' for x in ['client_body','proxy','fastcgi','scgi','uwsgi']))
 (d/'test.conf').write_text(s)
 cmd=[nginx,'-p',name+'/','-c',str(d/'test.conf'),'-e','stderr']
 sp.run(cmd+['-t'],check=True)
 proc=sp.Popen(cmd+['-g','daemon off;'])
 try:
  time.sleep(.35)
  c=http.client.HTTPConnection('localhost',9088,timeout=4)
  c.request('GET','/?privacycheck');r=c.getresponse()
  assert r.status==308 and r.getheader('Location')=='https://localhost:9443/';c.close()
  c=http.client.HTTPSConnection('localhost',9443,timeout=4,context=ssl.create_default_context(cafile=d/'fullchain.pem'))
  for method,url,status in [('GET','/Sumaiya-Kalim-Resume.pdf',200),('POST','/Sumaiya-Kalim-Resume.pdf',405),('GET','/?privacycheck',200),('HEAD','/index.html',200),('POST','/',405),('GET','/build.py',404),('GET','/deploy/policy.conf',404),('GET','/missing',404)]:
   c.request(method,url,headers={'Origin':'https://example.org'});r=c.getresponse();data=r.read()
   print(method,url,r.status)
   assert r.status==status and not r.getheader('Access-Control-Allow-Origin')
   assert r.getheader('X-Frame-Options')=='DENY' and r.getheader('Strict-Transport-Security') and r.getheader('X-Content-Type-Options')=='nosniff'
   assert "frame-ancestors 'none'" in r.getheader('Content-Security-Policy')
   if method=='GET' and url.endswith('.pdf'):
    assert r.getheader('Content-Type')=='application/pdf' and data==(root/url[1:]).read_bytes()
   elif method=='GET' and status==200:assert data==(root/'public/index.html').read_bytes()
  for i in range(25):
   c.request('HEAD','/');r=c.getresponse();r.read()
   if r.status==429:break
  assert r.status==429;c.close()
  time.sleep(.35)
  logs=(d/'portfolio.jsonl').read_text()
  assert 'privacycheck' not in logs and any(json.loads(x)['status']==429 for x in logs.splitlines())
  print('HTTPS, policies, limits and minimal event logs passed')
  if os.getenv('BROWSER_CHECK'):
   sp.run(['python3',str(root/'tests/matrix.py'),'chromium','short'],env={**os.environ,'TEST_URL':'https://localhost:9443/'},check=True)
 finally:proc.terminate();proc.wait(timeout=5)
