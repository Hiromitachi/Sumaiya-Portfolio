from playwright.sync_api import sync_playwright
import os,sys,time,json
from pathlib import Path
engine=sys.argv[1] if len(sys.argv)>1 else 'chromium'
base=os.getenv('TEST_URL','http://localhost:5050/')
p=sync_playwright().start()
opts={'executable_path':os.getenv('CHROME','/usr/bin/chromium'),'args':['--enable-unsafe-swiftshader' if 'gl' in sys.argv else '--disable-webgl']} if engine=='chromium' else {}
b=getattr(p,engine).launch(**opts,timeout=35000)
print(engine,b.version,flush=True)
def new(w,h,reduce=True):
 global errors
 errors.clear()
 page=b.new_page(viewport={'width':w,'height':h},has_touch=w<=1024,reduced_motion="reduce" if reduce else "no-preference",ignore_https_errors=base.startswith('https://localhost:'))
 page.on('pageerror',lambda e:errors.append(str(e)[:160]))
 page.on('console',lambda m:errors.append(m.text[:140]) if m.type=='error' else None)
 page.on('requestfailed',lambda r:errors.append(r.failure[:120]))
 page.on('response',lambda r:errors.append(str(r.status)) if r.status>=400 else None)
 page.set_default_timeout(12000)
 page.goto(base)
 return page
errors=[]
def done():b.close();p.stop()
if __name__=='__main__':
 a=new(390,844);print(a.title());done()
