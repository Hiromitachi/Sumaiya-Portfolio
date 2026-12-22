from boot import *
for w,h,reduced in [(390,844,False),(1280,800,True),(320,568,True)]:
 a=new(w,h,reduced)
 a.set_default_timeout(20000)
 a.wait_for_selector('.ice-frozen')
 assert not a.locator('.linkPrize:visible,nav .classic').count()
 a.click('#skip')
 for _ in range(200):
  if a.evaluate("entered"):break
  a.wait_for_timeout(80)
 assert a.evaluate('entered'),errors
 a.wait_for_timeout(1500)
 if 'snap' in sys.argv:a.screenshot(path=f'../playprize{w}.jpg')
 urls=[]
 def intercept(route):
  urls.append(route.request.url)
  route.abort()
 a.context.route('https://**',intercept)
 for selector in ['#prizeCV','#prizeSimple']:
  el=a.locator(selector+' a')
  def center():
   r=el.bounding_box()
   return r['x']+r['width']/2,r['y']+r['height']/2
  x,y=center()
  print(w,selector,x,y,errors,flush=True)
  assert 0<x<w and 0<y<h
  a.mouse.move(x,y)
  a.mouse.down()
  for step in range(1,14):
   a.mouse.move(x+(w*.5-x)*step/13,y-200*step/13)
   a.wait_for_timeout(27)
  print('dragged',center(),a.evaluate('physics.draggedIndex'),flush=True)
  assert center()[1]<y-40
  a.mouse.up()
  a.wait_for_timeout(1600)
  assert not urls and len(a.context.pages)==1
  assert center()[1]>h*.32
  assert not errors,errors
 a.close()
done()
