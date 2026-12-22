from boot import *
context=b.new_context(viewport=dict(width=390,height=844),has_touch=True,reduced_motion='reduce')
a=context.new_page()
a.on('pageerror',lambda e:errors.append(str(e)))
a.goto(base)
a.set_default_timeout(18000)
a.tap('#skip')
a.wait_for_selector('#prizeCV a')
a.wait_for_timeout(800)
a.context.route('https://**/*',lambda route:route.fulfill(content_type='text/html',body='link test'))
client=a.context.new_cdp_session(a)
def touch(event,points):
 client.send('Input.dispatchTouchEvent',dict(type=event,touchPoints=points))
for selector in ['#prizeCV a','#prizeSimple a']:
 link=a.locator(selector)
 r=link.bounding_box()
 x,y=r['x']+r['width']/2,r['y']+r['height']/2
 touch('touchStart',[dict(x=x,y=y)])
 for i in range(1,10):
  touch('touchMove',[dict(x=x,y=y-i*17)])
  a.wait_for_timeout(35)
 assert link.bounding_box()['y']<r['y']-35
 touch('touchEnd',[])
 a.wait_for_timeout(1900)
 assert len(a.context.pages)==1 and a.url==base
 target=link.get_attribute('href')
 if 'Simple' in selector:
  link.tap()
  a.wait_for_url(target)
  assert a.url==target
 else:
  with a.expect_popup() as event:link.tap()
  print('popup',event.value.url,flush=True)
  event.value.wait_for_url(target,timeout=6000)
  assert event.value.url==target
  event.value.close()
  a.click('#chainWrap')
  a.wait_for_selector('body.dark')
  a.wait_for_timeout(1000)
  assert a.locator('.linkPrize:visible').count()==2
 print(selector,'ok',flush=True)
assert not errors,errors
done()
