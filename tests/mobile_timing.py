"""Run with TEST_URL pointing to a local build. Timings depend on the host."""
from boot import *
page=b.new_page(viewport={'width':390,'height':844},has_touch=True,device_scale_factor=2)
page.on('pageerror',lambda e:errors.append(str(e)))
page.add_init_script("""window.frameTimes=[];
function logFrame(t){frameTimes.push(t);requestAnimationFrame(logFrame)}
requestAnimationFrame(logFrame)""")
page.goto(base)
page.wait_for_selector('.ice-frozen',state='attached')
freeze=page.evaluate('performance.now()')
page.tap('#skip')
drop=page.evaluate('performance.now()')
for i in range(240):
 if page.evaluate('entered'):break
 page.wait_for_timeout(75)
assert page.evaluate('entered'),errors
end=page.evaluate('performance.now()')
page.keyboard.down('ArrowLeft')
page.wait_for_timeout(1400)
page.keyboard.up('ArrowLeft')
page.wait_for_timeout(800)
frames=page.evaluate('frameTimes')
for name,start,stop in [('intro',0,freeze),('drop',drop,end),('tilt',end,frames[-1])]:
 fps=1000*sum(start<=x<stop for x in frames)/(stop-start)
 print(name,round(stop-start),'ms',round(fps,1),'frames/s')
assert not errors,errors
done()
