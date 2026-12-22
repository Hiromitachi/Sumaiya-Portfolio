"""Regression checks for laptop keyboard focus and Chrome DevTools Sensors."""
from boot import *

a=new(1280,800,False)
def wait(expr):
    for _ in range(240):
        if a.evaluate(expr): return
        a.wait_for_timeout(60)
    raise AssertionError((expr, errors))

def centers():
    return a.evaluate("""[physics.bodies,window.balls].map(group=>
      group.reduce((sum,b)=>sum+b.position.x,0)/group.length)""")

a.wait_for_selector('.ice-frozen')
a.click('#iceOverlay')
wait("welcomeSeqCtrl.state==='NOTE_VISIBLE'")
a.evaluate("""()=>{const update=Matter.Engine.update;Matter.Engine.update=function(e,...args){
    window.balls=e.world.bodies.filter(b=>b.circleRadius);return update(e,...args)
}}""")
a.click('#note-start-btn')
wait('entered')
assert a.evaluate('document.activeElement.matches("nav button")')
for key,dx in [('ArrowLeft',-1),('d',1)]:
    a.keyboard.down(key)
    wait(f'physics.backend.gravity.x==={dx}')
    a.wait_for_timeout(850)
    a.keyboard.up(key)
    wait('physics.backend.gravity.x===0 && physics.backend.gravity.y===1')
    if dx<0: left=centers()
    else: right=centers()
print('keyboard',left,right,flush=True)
assert all(r>l+20 for l,r in zip(left,right))
a.keyboard.press('a')
wait('physics.backend.gravity.x===-1')
wait('physics.backend.gravity.x===0')
if engine=='chromium':
    c=a.context.new_cdp_session(a)
    for gamma in [-30,30,0]:
        c.send('DeviceOrientation.setDeviceOrientationOverride',dict(alpha=0,beta=60,gamma=gamma))
        wait(f'Math.sign(physics.backend.gravity.x)===Math.sign({gamma})')
        a.wait_for_timeout(1100)
        if gamma<0: left=centers()
        if gamma>0: right=centers()
    print('DevTools',left,right,flush=True)
    assert all(r>l+20 for l,r in zip(left,right))
assert not errors,errors
done()
