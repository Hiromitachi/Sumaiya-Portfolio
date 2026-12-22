"""Simulated touch and sensor events. Run against the local release with tests/boot.py."""
from boot import *

def wait(expr):
    for _ in range(300):
        if a.evaluate(expr): return
        a.wait_for_timeout(60)
    raise AssertionError((expr,errors))

def center():
    return a.evaluate('[physics.bodies,window.balls].map(list=>list.reduce((s,b)=>s+b.position.x,0)/list.length)')

def tilt(direction):
    a.evaluate("""s=>{
      const send=()=>dispatchEvent(new DeviceOrientationEvent('deviceorientation',{beta:60,gamma:s*20}));
      send();window.timer=setInterval(send,25)
    }""",direction)
    a.wait_for_timeout(1450)
    a.evaluate("clearInterval(timer)")
    assert a.evaluate('physics.backend.gravity.x')*direction > .7
    return center()

for mode in ['granted','denied','motion']:
    a=new(390,844,False)
    a.add_init_script("""window.calls=[];
    for(const name of ['DeviceMotionEvent','DeviceOrientationEvent']){
      Object.defineProperty(window[name],'requestPermission',{value:()=>{
        calls.push([name,navigator.userActivation.isActive]);
        return Promise.resolve(MODE==='granted'||(MODE==='motion'&&name==='DeviceMotionEvent')?'granted':'denied')
      }})
    }""".replace('MODE',json.dumps(mode)))
    a.reload()
    a.wait_for_selector('.ice-frozen')
    a.tap('#iceOverlay')
    wait("welcomeSeqCtrl.state==='NOTE_VISIBLE'")
    assert a.evaluate('calls.length')==0
    a.evaluate("""()=>{const update=Matter.Engine.update;Matter.Engine.update=function(e,...args){
      window.balls=e.world.bodies.filter(b=>b.circleRadius);return update(e,...args)
    }}""")
    a.tap('#note-start-btn');wait('entered')
    assert a.evaluate('calls.length===2&&calls.every(c=>c[1])')
    if mode=='granted':
        start=center();left=tilt(-1);right=tilt(1)
        print('Mean X in px, boxes and balls',start,left,right,flush=True)
        assert all(l<r-8 for l,r in zip(left,right))
        a.evaluate("""()=>{Object.defineProperty(screen.orientation,'angle',{value:90,configurable:true});
           dispatchEvent(new DeviceOrientationEvent('deviceorientation',{beta:-20,gamma:-65}))}""")
        assert a.evaluate('physics.backend.gravity.x')<0
        a.evaluate("delete screen.orientation.angle")
        a.tap('#chainWrap');wait("theme==='dark'&&!isWorldTransitioning()")
        tilt(-1)
        a.tap('#chainWrap');wait("theme==='light'&&!isWorldTransitioning()")
        tilt(1)
        a.emulate_media(reduced_motion='reduce')
        wait('!motionCtrl.isActive() && physics.backend.gravity.x===0')
    elif mode=='denied':
        assert not a.evaluate('motionCtrl.isActive()')
        a.tap('[data-nav="0"]');wait('currentIndex===0&&!busy')
    else:
        a.evaluate("""dispatchEvent(new DeviceMotionEvent('devicemotion',
            {accelerationIncludingGravity:{x:3,y:7,z:5}}))""")
        assert a.evaluate('physics.backend.gravity.x')<-.7
    assert not errors,errors
    print(mode,'OK',flush=True)
    a.close()
done()
