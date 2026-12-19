from boot import *
a=new(390,844)
def open_card():
 a.wait_for_selector('.ice-frozen')
 a.click('#iceOverlay')
 a.wait_for_selector('#note-start-btn')
 a.click('#note-start-btn')
 for _ in range(120):
  if a.evaluate('entered'):break
  a.wait_for_timeout(60)
 a.evaluate('pick(0)')
 a.click('.aboutGuide')
 a.wait_for_timeout(350)
 return a.locator('.pullCaption')
hint=open_card()
assert hint.is_visible()
hint.wait_for(state='hidden',timeout=5500)
a.reload()
assert not open_card().is_visible()
card=a.locator('#idCard')
rect=card.bounding_box()
x,y=rect['x']+rect['width']/2,rect['y']+rect['height']/2
a.mouse.move(x,y);a.mouse.down();a.mouse.move(x+33,y+36,steps=5)
assert a.evaluate("!!document.querySelector('.caught .badgeLoad').style.transform")
a.mouse.up()
card.click()
assert card.get_attribute('aria-pressed')=='true'
card.press('Enter')
assert card.get_attribute('aria-pressed')=='false'
assert not errors,errors
print('Auto-hide, reload, pull, flip, keyboard OK',flush=True)
a.close()
a=new(390,844)
a.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('Unavailable')}})")
a.reload()
assert open_card().is_visible()
a.locator('#idCard').press('Space')
assert not a.locator('.pullCaption').is_visible()
a.evaluate('pick(1)');a.evaluate('pick(0)');a.click('.aboutGuide')
assert not a.locator('.pullCaption').is_visible()
assert not errors,errors
print('Storage denied, keyboard dismissal and reopen OK')
done()
