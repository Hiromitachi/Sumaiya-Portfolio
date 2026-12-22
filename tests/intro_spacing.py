from boot import *
for w,h in [(390,844),(844,390),(1280,800),(320,568),(568,320),(768,1024),(1920,1080)]:
 a=new(w,h,False)
 a.wait_for_timeout(420)
 def rect(selector):
  return a.locator(selector).bounding_box()
 skip=rect('#skip')
 counter=rect('#fillLevel')
 gap=skip['y']-counter['y']-counter['height']
 assert gap>=11 and skip['height']>=44 and skip['y']+44<=h,(w,h,skip,counter)
 if 'snap' in sys.argv:a.screenshot(path=f'../water{w}.jpg')
 a.wait_for_selector('.ice-frozen',timeout=24000)
 cue=rect('#tapCue')
 ice_gap=rect('#skip')['y']-cue['y']-cue['height']
 assert ice_gap>=7 and not rect('#fillLevel'),(w,h,ice_gap)
 if 'snap' in sys.argv:a.screenshot(path=f'../frost{w}.jpg')
 assert not errors,errors
 print(w,h,round(gap),round(ice_gap),flush=True)
 a.close()
done()
