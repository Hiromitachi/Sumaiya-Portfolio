from boot import *
def wait(expr):
 for _ in range(250):
  if a.evaluate(expr):return
  a.wait_for_timeout(60)
 raise AssertionError((expr,errors))
def download():
 with a.expect_download() as event:a.locator(".resumeLink:visible").first.click(timeout=18000)
 assert event.value.path().read_bytes()==Path("Sumaiya-Kalim-Resume.pdf").read_bytes()
for w,h in [(320,640),(390,844),(768,1024),(1280,800)]:
 a=new(w,h,False)
 assert not a.locator('.resumeLink:visible,.classic:visible').count()
 a.goto(base+'?view=simple')
 a.wait_for_selector('#reader')
 download()
 print(a.title(),errors,flush=True)
 assert a.locator('.coverArt').count()==9
 assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
 if 'snap' in sys.argv:a.screenshot(path=f'../plain{w}.jpg')
 a.click('[href="#contact"]')
 assert a.evaluate('scrollY>0')
 assert not errors,errors
 a.close()
for phase in ['loading','HELLO','NOTE_VISIBLE']:
 a=new(390,844,False)
 if phase!='loading':
  a.click('.ice-frozen');wait(f"welcomeSeqCtrl.state==='{phase}'")
 a.click('#skip')
 wait("entered")
 assert a.get_attribute('.classic','href')=='https://myportfolio-sumaiya.netlify.app/'
 a.wait_for_timeout(1500)
 download()
 if "snap" in sys.argv:a.wait_for_timeout(1700);a.screenshot(path="../playing.jpg")
 assert a.locator('.box').count()==7
 a.click('[data-nav="6"]');wait('currentIndex===6&&!busy')
 assert a.locator('.coverArt').count()==9
 if 'snap' in sys.argv:a.screenshot(path='../arcprojects.jpg')
 assert not errors,errors
 print(phase,'ok',flush=True)
 a.close()
done()
