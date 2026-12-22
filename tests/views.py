from boot import *
def wait(expr):
 for _ in range(250):
  if a.evaluate(expr):return
  a.wait_for_timeout(60)
 raise AssertionError((expr,errors))
def view_resume():
 link=a.locator('.resumeLink:visible').first
 assert link.get_attribute('href')=='https://drive.google.com/drive/folders/1wEruKlx72TgQBf14PEBupUVGm5sBk78V?usp=sharing'
 assert link.get_attribute('target')=='_blank'
 assert 'noopener' in link.get_attribute('rel')
 assert link.get_attribute('download') is None
for w,h in [(320,640),(390,844),(768,1024),(1280,800)]:
 a=new(w,h,False)
 assert not a.locator('.resumeLink:visible,.classic:visible').count()
 a.goto(base+'?view=simple')
 a.wait_for_selector('#reader')
 view_resume()
 print(a.title(),errors,flush=True)
 assert a.locator('.coverArt').count()==9
 assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
 if 'snap' in sys.argv:a.screenshot(path=f'../plain{w}.jpg')
 a.click('[href="#contact"]')
 assert a.evaluate('scrollY>0')
 assert not errors,errors
 a.close()
for phase in ['frozen','NOTE_VISIBLE']:
 a=new(390,844,False)
 a.wait_for_selector('.ice-frozen',timeout=25000)
 if phase=='frozen':
  a.click('#skip')
 else:
  a.click('.ice-frozen')
  assert not a.is_visible('#skip')
  wait("welcomeSeqCtrl.state==='NOTE_VISIBLE'")
  a.click('#note-start-btn')
 wait("entered")
 assert a.get_attribute('.classic','href')=='https://myportfolio-sumaiya.netlify.app/'
 a.wait_for_timeout(1500)
 view_resume()
 if "snap" in sys.argv:a.wait_for_timeout(1700);a.screenshot(path="../playing.jpg")
 assert a.locator('.box').count()==7
 a.click('[data-nav="6"]');wait('currentIndex===6&&!busy')
 assert a.locator('.coverArt').count()==9
 if 'snap' in sys.argv:a.screenshot(path='../arcprojects.jpg')
 assert not errors,errors
 print(phase,'ok',flush=True)
 a.close()
done()
