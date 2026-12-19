from boot import *
def wait(js):
 for _ in range(240):
  if a.evaluate(js):return
  a.wait_for_timeout(50)
 raise AssertionError((js,errors))
def start():
 a.wait_for_selector('.ice-frozen')
 assert not a.evaluate("document.body.classList.contains('stage-live')")
 a.click('#iceOverlay')
 wait("welcomeSeqCtrl.state==='NOTE_VISIBLE'")
 assert not a.evaluate("document.body.classList.contains('stage-live')")
 a.click('#note-start-btn');wait('entered')
def section(i):
 a.locator(f'[data-nav="{i}"]').click()
 wait(f"currentIndex==={i}&&!busy")
 a.wait_for_selector('.reveal.show',state='attached')
 if i==0:a.click('.aboutGuide')
 a.wait_for_timeout(180)
def inspect():
 return a.evaluate("""()=>{const r=document.querySelector('.reveal'),n=document.querySelector('[aria-current]').getBoundingClientRect(),v=navScroll.getBoundingClientRect(),c=r.getBoundingClientRect();
 return [r.innerText.trim().length>60,n.left>=v.left-1&&n.right<=v.right+1,c.left>=-1&&c.right<=innerWidth+1,document.documentElement.scrollWidth<=innerWidth,r.scrollWidth-r.clientWidth<=2]}""")
sizes=[(320,568),(375,667),(390,844),(414,896),(768,1024),(1024,768),(1280,800),(1440,900),(1920,1080),(700,720),(701,720),(900,720),(901,720),(667,375),(844,390)]
if 'short' in sys.argv:sizes=[sizes[2],sizes[6],sizes[-1]]
fail=[]
for w,h in sizes:
 a=new(w,h)
 try:
  start()
  assert a.evaluate("""async()=>{for(const j of [-1,7,null,1.5,"1"])await pick(j);
  return currentIndex===null&&!projectURL('http://github.com/')&&!projectURL('https://example.org/')&&!projectURL(null)&&!htmlText('<b>&').includes('<')}""")
  for i in range(7):
   section(i)
   check=inspect()
   if not all(check):fail.append((w,i,check))
   if i==0:
    hint=a.locator('.pullCaption')
    hint.scroll_into_view_if_needed()
    wait("localStorage.getItem('sumaiya.badgeHint.v1')==='1'")
    assert hint.is_visible()
    a.click('#idCard')
    assert not hint.is_visible() and a.get_attribute('#idCard','aria-pressed')=='true'
  section(0)
  assert not a.locator('.pullCaption').is_visible()
  assert not errors,errors[:2]
  print(w,h,'complete',[x for x in fail if x[0]==w],flush=True)
 except Exception as e:
  import traceback;traceback.print_exc(limit=2)
  fail.append((w,str(e)[:140],errors[:2]));print(fail[-1],flush=True)
 finally:a.close()
done()
assert not fail,fail
