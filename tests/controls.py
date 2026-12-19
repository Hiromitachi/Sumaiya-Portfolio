from boot import *
a=new(1280,800)
def wait(expr):
 for _ in range(180):
  if a.evaluate(expr):return
  a.wait_for_timeout(80)
 raise AssertionError(expr)
a.wait_for_selector('.ice-frozen')
a.locator('#iceOverlay').press('Enter')
a.wait_for_selector('#note-start-btn')
a.keyboard.press('Space');wait('entered')
a.click('#helper');assert a.inner_text('#hint')
a.locator('[data-nav="0"]').press('Enter')
wait('!busy&&currentIndex===0')
a.keyboard.press('Enter')
wait('!document.querySelector(".portfolioGroup").inert')
a.click('[data-project-jump]');wait('!busy&&currentIndex===6')
assert a.locator('.workItem').count()==9
assert a.evaluate("""Array.from(document.querySelectorAll('a[target="_blank"]')).every(x=>x.relList.contains('noreferrer')&&x.relList.contains('noopener'))""")
a.click('#logoPick');wait('!busy&&currentIndex===null')
a.evaluate('pick(3)')
a.wait_for_timeout(650)
box=a.locator('.pinkPack').bounding_box()
x,y=box['x']+box['width']/2,box['y']+box['height']/2
a.mouse.move(x,y);a.mouse.down();a.mouse.move(x+35,y+20,steps=4)
assert a.locator('.pinkPack.moving').count()==1
a.mouse.up()
assert not a.locator('.pinkPack.moving').count()
for j in range(9):
 a.locator('.skillSticker').nth(j).click()
 assert a.evaluate('skillInfo.innerText.length>30')
a.evaluate('pick(4)')
a.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('Denied')}}})")
a.click('#copyEmail');wait('copyStatus.innerText.includes("manually")')
a.keyboard.press('Escape');wait('!busy&&currentIndex===null')
assert not errors,errors
print('Keyboard, helper, project jump, logo, pack drag, nine stickers, denied copy and Escape OK')
done()
