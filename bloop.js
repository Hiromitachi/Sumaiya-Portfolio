function createBloop(){
const host=document.querySelector('#friend'), reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let x=0,y=0,born=0,poke=-10,now=0,render;
let releaseGPU=()=>{};
const note=document.querySelector('#portfolio-note'),paper=note.firstElementChild;
function followPointer(e){
 x=e.clientX/innerWidth*2-1;y=1-e.clientY/innerHeight*2;
 if(!note.inert)paper.style.setProperty('--look',((x+1)*23)+'%');if(!reduce&&!note.inert&&!e.target.closest("#note-start-btn"))paper.style.transform='rotateY('+x*7+'deg) rotateX('+(-y*6)+'deg)';
}
addEventListener('pointermove',followPointer);
host.onpointerdown=()=>poke=now;
try{
const probe=document.createElement('canvas').getContext('webgl2');
if(!probe)throw Error("Still mode");
const mobile=isMobile() || matchMedia('(pointer:coarse)').matches;
const slow=/swiftshader|llvmpipe|software rasterizer/i.test(probe.getParameter(probe.getExtension("WEBGL_debug_renderer_info")?.UNMASKED_RENDERER_WEBGL||7937));
probe.getExtension('WEBGL_lose_context')?.loseContext();
const T=THREE,scene=new T.Scene(),camera=new T.OrthographicCamera(-2,2,2,-2,.1,30),gl=new T.WebGLRenderer({alpha:true,antialias:!slow});
camera.position.z=7;const size=slow?520:mobile?600:820;gl.setSize(size,size,false);host.append(gl.domElement);
const group=parent=>{let g=new T.Group();parent.add(g);return g},body=group(scene);
function light(c,i,x,y,z){let l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)}
scene.add(new T.HemisphereLight(0xfffaff,0xffbbac,1.65));light(0xfff8ed,2,-4,6,4);light(0xffede8,3,2,3,-3);
const ball=new T.SphereGeometry(1,slow?21:48,slow?16:36);
function oval(parent,color,a,b,c,w,h,d){
 const obj=new T.Mesh(ball,new T.MeshPhongMaterial({color,shininess:48,specular:0x222222}));
 obj.position.set(a,b,c);obj.scale.set(w,h,d);parent.add(obj);return obj
}
const red=0xf33737;
// Tileable strands of curled underfur, shared by all the meshes.
function fleece(){
 const tile=document.createElement('canvas');tile.width=tile.height=256;
 const c=tile.getContext('2d');c.fillStyle='#888';c.fillRect(0,0,256,256);
 let seed=43;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 c.lineCap='round';
 for(let i=0;i<11500;i++){
   let x=rand()*256,y=rand()*256;
   const angle=1.4+Math.sin(y*.147+x*.098)*.76+Math.cos(x*.22-y*.098)*.53+1.9*(rand()-.5);
   const l=rand()*9+3,dx=l*Math.cos(angle),dy=l*Math.sin(angle),curl=rand()-.5;
   c.strokeStyle=rand()>.49?'rgba(255,255,255,.265)':'rgba(2,2,2,.25)';
   c.lineWidth=.55+rand()*.8;c.beginPath();
   for(const a of x<15?[0,256]:x>241?[0,-256]:[0])for(const b of y<15?[0,256]:y>241?[0,-256]:[0]){
     c.moveTo(x+a,y+b);c.quadraticCurveTo(x+a+dx*.4+dy*curl,y+b+dy*.4-dx*curl,x+a+dx,y+b+dy)
   }
   c.stroke()
 }
 const tex=new T.CanvasTexture(tile);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=2;return tex
}
const wool=fleece(),leftPad=new T.Vector3(),rightPad=new T.Vector3();
function fluff(obj,count,shape=false){
 function deform(v){
   const u=v.x,f=Math.max(0,v.y),peak=(c,r)=>Math.exp(-(((u-c)/r)**2));
   v.x*=1+.265*v.y*v.y-.05*v.y;
   v.y+=f**1.48*(.63*peak(.404,.335)+.49*peak(-.59,.242)+.85*peak(.816,.147));
   v.x+=.055*f**3;return v
 }
 if(shape){
   const geo=obj.geometry=new T.SphereGeometry(1,slow||mobile?80:160,slow||mobile?52:100),p=geo.attributes.position;
   for(let i=0;i<p.count;i++){let v=deform(new T.Vector3().fromBufferAttribute(p,i));p.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals()
 }
 obj.material=new T.ShaderMaterial({
   uniforms:{leftPad:{value:leftPad},rightPad:{value:rightPad},wool:{value:wool},scale:{value:shape?1.18:.42},bodyMesh:{value:shape?1:0}},
   vertexShader:`varying vec3 p,n;
   void main(){p=position;n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform vec3 leftPad,rightPad;uniform sampler2D wool;uniform float scale,bodyMesh;
   varying vec3 p,n;
   void main(){
    vec3 N=normalize(n);
    vec2 uv=scale*(p.xy+vec2(.37,.29)*p.z);
    float nap=texture2D(wool,uv).r-.5;
    float tuft=texture2D(wool,uv*.51+vec2(.31,.17)).r-.5;
    float micro=texture2D(wool,uv*2.13).r-.5;
    float light=dot(N,normalize(vec3(-.62,.85,.65)));
    float rim=pow(1.-abs(N.z),2.);
    float fiber=.76*nap+.32*tuft+.39*micro;
    float occlusion=bodyMesh*smoothstep(.3,.65,p.z)*exp(-12.*pow(length(vec2(abs(p.x)-.21,p.y-.33)),2.));
    float k=light*.48+.45+fiber-.38*occlusion;
    vec3 rgb=mix(vec3(.41,.006,.012),vec3(1.,.117,.105),clamp(k,0.,1.));
    rgb+=vec3(.15,.10,.085)*max(0.,k-.65)+vec3(.21,.095,.086)*rim+vec3(.31,.11,.104)*fiber;
    vec3 gapA=p-leftPad,gapB=p-rightPad;
    float contact=exp(-9.*min(dot(gapA,gapA),dot(gapB,gapB)));
    rgb*=1.-bodyMesh*.77*contact;
    gl_FragColor=vec4(rgb,1.);
    #include <colorspace_fragment>
   }`
 });
 const total=Math.round(count*(slow ? .19 : mobile ? .52 : .82)),positions=new Float32Array(total*6),colors=new Float32Array(total*8);
 let seed=count+52;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=0;i<total;i++){
   const h=rand()*2-1,r=Math.sqrt(1-h*h),a=rand()*6.283;
   const v=new T.Vector3(r*Math.sin(a),h,r*Math.cos(a)),q=v.clone();
   if(shape)deform(q);
   const len=(.014+rand()*.037+rand()**9*.028)*(shape?1:2.7);
   const comb=Math.sin(q.x*24+q.y*21+q.z*7)*.53+Math.cos(q.x*37-q.y*34)*.32;
   const dx=len*(v.x*.68+comb*.57+(rand()-.5)*.85);
   const dy=len*(v.y*.72-.31+Math.sin(q.x*28-q.z*9)*.21+(rand()-.5)*.73);
   positions.set([q.x,q.y,q.z,q.x+dx,q.y+dy,q.z+len*(v.z*.68+(rand()-.5)*.54)],i*6);
   const k=Math.max(0,.45+.36*v.y-.23*v.x+.14*v.z+.32*(rand()-.5)),rim=(1-Math.abs(v.z))**2;
   const tint=.018+k*.116+rim*.11;
   colors.set([.48+k*.47,tint*.68,tint*.64,.52,.77+k*.49,tint+.068,tint+.052,.13+rand()*.24],i*8)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(positions,3));g.setAttribute('color',new T.BufferAttribute(colors,4));
 obj.add(new T.LineSegments(g,new T.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false})))
}
fluff(oval(body,red,0,-.16,0,1.06,.98,.84),100000,true);
const eyes=[],hands=[];
// Render the paws separately while they pass in front of the paper.
const front=document.createElement('canvas'),surface=front.getContext('2d');
front.id='fingers';front.width=front.height=gl.domElement.width;host.after(front);
scene.children.filter(o=>o.isLight).forEach(l=>l.layers.enable(1));
for(let sign of [-1,1]){
 let eye=group(body);eye.position.set(sign*.224,.16,.79);
 oval(eye,0xfffaf5,0,0,0,.225,.263,.19);
 let pupil=group(eye);oval(pupil,0x110d10,0,0,.145,.149,.194,.09);
 oval(pupil,0xffffff,-.055,.088,.222,.031,.041,.016);
 oval(pupil,0xffffff,.042,.053,.235,.012,.013,.01);eyes.push({eye,pupil,sign});
 oval(body,0xe42928,sign*.36,-1.18,.04,.249,.285,.32);
 let shoulder=group(body);shoulder.position.set(sign*.8,-.33,.14);
 let arm=oval(shoulder,red,sign*.11,0,.29,.192,.193,.359);fluff(arm,4200);
 let paw=oval(shoulder,red,sign*.13,0,.63,.252,.233,.242);fluff(paw,4500);paw.traverse(o=>o.layers.enable(1));hands.push({shoulder,sign,paw,arm})
}
const mouth=oval(body,0x390a11,0,-.213,.929,.174,.113,.033);
const tongue=oval(body,0xff6262,0,-.265,.955,.104,.048,.014);
let tx=0,ty=0,last=-1;
render=(t,age)=>{
 if(slow&&t-last<.057)return;last=t;tx+=(x-tx)*.15;ty+=(y-ty)*.15;
 const pulse=(a,w)=>Math.exp(-(((age-a)/w)**2)),reach=pulse(1.62,.30),slam=pulse(2.34,.14),jump=Math.max(0,1-(t-poke)*2.1),idle=!born;
 const wave=pulse(.91,.36);
 mouth.scale.y=.085+.09*wave*(1+Math.sin(age*18))*.5;tongue.position.y=-.213-mouth.scale.y*.49;
 body.rotation.set(-ty*.12+reach*.16,tx*.21+reach*1.15+slam*.25,.045*Math.sin(t*2)-reach*.19+jump*.31+wave*.13);
 body.position.y=.035*Math.sin(t*3)+.28*Math.sin(jump*Math.PI)-reach*.12;
 body.scale.setScalar(1+slam*.13);
 for(let {eye,pupil,sign} of eyes){
 eye.scale.y=1-.92*pulse(1.438,.058);
 pupil.position.set(tx*.075-sign*.028,ty*.047,0)
 }
 const gripping=note.classList.contains("arc")&&!host.classList.contains('bye')&&!host.classList.contains('released');
 const clamp=n=>Math.max(0,Math.min(1,n));
 const mix=gripping?clamp((age-1.89)*6.8)*clamp((2.495-age)*7):0;
 let bounds,rect;
 if(mix>0){
   bounds=host.getBoundingClientRect();rect=note.getBoundingClientRect();
   Object.assign(front.style,{display:'block',left:bounds.x+'px',top:bounds.y+'px',width:bounds.width+'px',height:bounds.height+'px'});
 }else front.style.display='none';
 for(let {shoulder:s,sign,paw,arm} of hands){
 s.rotation.y=sign*(idle?-.75:sign===1?-.57+reach*2.95+wave*.91:-.24);
 s.position.y=idle?-.39:-.36+slam*.35+reach*.21+wave*.26;
 s.rotation.z=sign===1?wave*Math.sin(age*18)*.45:0;
 s.rotation.x=idle?.09:sign===1?-.24*slam-wave*1.3:-.35-.52*Math.sin(t*5)*jump-.94*pulse(.46,.27);
   paw.position.set(sign*.13,0,.63);
   if(mix>0){
     const cx=rect.x+rect.width*(sign<0?.042:.958),cy=rect.y+rect.height*(sign<0?.64:.60);
     const target=new T.Vector3((cx-bounds.left)/bounds.width*4-2,2-(cy-bounds.top)/bounds.height*4,1.09);
     let loc=s.worldToLocal(target);
     loc.clampLength(0,1.68);
     paw.position.lerp(loc,mix*clamp((age-(sign<0?2.055:1.89))*12));
   }
   const pad=sign<0?leftPad:rightPad;
   pad.copy(paw.position).applyQuaternion(s.quaternion).add(s.position);
   pad.x/=1.06;pad.y=(pad.y+.225)/.98;pad.z/=.84;
   arm.position.copy(paw.position).multiplyScalar(.49);
   arm.scale.z=paw.position.length()*.55;
   arm.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),paw.position.clone().normalize());
   paw.scale.set(.281+.026*mix,.216+.026*mix,.245+.026*mix)
 }
 if(mix>0&&age>1.97){
   camera.layers.set(1);gl.render(scene,camera);camera.layers.set(0);
   surface.clearRect(0,0,front.width,front.height);surface.drawImage(gl.domElement,0,0);
   front.style.opacity=clamp((age-1.97)*18)*clamp((2.45-age)*12)
 }else front.style.opacity=0;
 gl.render(scene,camera)
}
releaseGPU=()=>{
 scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});
 wool.dispose();gl.dispose();gl.forceContextLoss();gl.domElement.remove();render=null;releaseGPU=null
};
render(.1,-1);
}catch(e){host.classList.add('still')}
function frame(ms){
 if(host.hidden||!born||!host.isConnected)return;
 now=ms/1000;if(render)render(reduce?.1:now,now-born);
 if(!reduce)requestAnimationFrame(frame)
}
return {finish(){born=0;host.hidden=true;removeEventListener('pointermove',followPointer);host.onpointerdown=null;releaseGPU?.()},enter(){born=performance.now()/1000;requestAnimationFrame(frame);document.querySelector('#mascot-stage').prepend(host);host.classList.add('live');setTimeout(()=>host.classList.add('delivered'),1980)},exit(){document.getElementById('fingers')?.remove();host.classList.add('bye');setTimeout(()=>host.hidden=true,510)}}
}
