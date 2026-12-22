const welcomeSeqCtrl=(()=>{
 const wrap=document.querySelector('#mascot-stage'),note=document.querySelector('#portfolio-note'),btn=document.querySelector('#note-start-btn');
 let state='WAITING',friend,skipped=false;
 async function begin(){
   if(state!=='WAITING')return;
   if (navigator.maxTouchPoints && !prefersReduced) note.querySelector('li:nth-child(3)').textContent='Tilt your phone to move the prizes.';
   else if (!navigator.maxTouchPoints) note.querySelector('li:nth-child(3)').textContent='Use the arrow keys to tilt the pile.';
   wrap.hidden=false;state='HELLO';
   if(!prefersReduced){
     friend=createBloop();friend.enter();sfx('jump');
     await wait(545);if(skipped)return;sfx('hi');
     await wait(1125);if(skipped)return;state='PRESENTING';note.classList.add('arc');
     await wait(405);if(skipped)return;sfx('whoosh');
     await wait(282);if(skipped)return;sfx('slam');wrap.classList.add('hit');
     await wait(155);if(skipped)return;friend.exit();
     await wait(410);if(skipped)return;
   }else{document.querySelector('#friend').hidden=true;note.classList.add('instant')}
   state='NOTE_VISIBLE';note.inert=false;btn.focus({preventScroll:true});
 }
 async function start(skip=false){
   if(skip){skipped=true;waterIceCtrl.stop()}else if(state!=='NOTE_VISIBLE')return;
   document.querySelector('#skip').remove();

   state='EXITING';sfx('click');note.inert=true;
   // Request access directly from the Start tap, before any animation awaits.
   motionCtrl.activateFromGesture();
   if(!skip){note.classList.add('peel');await wait(435)}
   wrap.hidden=true;friend?.finish();
   document.body.classList.add('stage-live');state='DROPPING';sfx('drop');
   physics.startAvalanche(prefersReduced,{onSettling:()=>{state='SETTLING'},onSettled:()=>{
     entered=true;motionCtrl.startPlay();state='GAME_READY';document.querySelector('[data-nav]')?.focus({preventScroll:true});centerClawIdle(true);showHint(0);
   }});
 }
 return {begin,start,init(){btn.onclick=()=>start();document.querySelector("#skip").onclick=()=>start(true)},get state(){return state}}
})();
function setupWelcome(){welcomeSeqCtrl.init()}
    const waterIceCtrl=(()=>{
      // One clock for the rise, a second for solidification. Never rewind the water.
      const counter=document.getElementById('fillLevel');
      const canvas=document.getElementById('waterIceCanvas'), ctx=canvas.getContext('2d',{willReadFrequently:true});
      let phase='loading',W,H,dpr,crackData,snapshot,epoch,brokenAt,ready=false,raf,freezeAt,liquidTime,progress=0;
      let solution,solidPixels,frost,front,frame,grain,letterMask;
      const {min,max,sin,cos,PI,abs,random}=Math,clip=n=>min(1,max(0,n)),ease=v=>clip(v)**2*(3-2*clip(v));
      function layer(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:true})}
      function discard(){solution=solidPixels=frost=front=frame=grain=letterMask=null}
      const compact=isMobile() || matchMedia('(pointer:coarse)').matches;
      const rise=compact ? 1.30 : 1.68;
      const freezeSeconds=compact ? .82 : 1.04;
      let worker,prepared;
      function precompute(){
        if(!window.Worker||!window.OffscreenCanvas||prefersReduced||phase!=='loading')return;
        const w=canvas.width,h=canvas.height;
        const wet=layer(w,h);wet.setTransform(w/W,0,0,h/H,0,0);water(1,rise,wet);
        const mask=typeMould(w,h),waterFrame=wet.getImageData(0,0,w,h);
        const code=`const {min,max,sin,cos,PI,abs,random}=Math,clip=n=>min(1,max(0,n)),ease=v=>clip(v)**2*(3-2*clip(v));
        let solution,frame,solidPixels,frost,front,grain,letterMask,ctx,canvas;
        function layer(w,h){return new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true})}
        ${noiseField}
        ${prepare}
        ${veins}
        onmessage=({data})=>{
          letterMask=data.mask;canvas=data.waterFrame;
          ctx={getImageData:()=>canvas,createImageData:(w,h)=>new ImageData(w,h)};
          prepare();postMessage({solidPixels,frost,front},[solidPixels.data.buffer,frost.buffer,front.buffer])
        }`;
        const url=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
        try{
          const job=worker=new Worker(url);
          job.onmessage=e=>{if(worker===job){prepared=e.data;job.terminate();worker=null}};
          job.onerror=()=>{job.terminate();if(worker===job)worker=null};
          job.postMessage({mask,waterFrame},[waterFrame.data.buffer,mask.edge.buffer,mask.rim.buffer,mask.bulge.buffer])
        }catch{worker=null}finally{URL.revokeObjectURL(url)}
      }
      function resize(){
        if(W===innerWidth&&H===innerHeight)return;
        if(phase==='breaking')return;
        W=innerWidth;H=innerHeight;dpr=min(devicePixelRatio,compact?1.4:2,Math.sqrt((compact?600000:1040000)/W/H))||1;
        canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
        ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
        worker?.terminate();worker=prepared=null;discard();
        if(ready)precompute();
        if(phase==='freezing'||phase==='frozen'){
          water(1,liquidTime);prepare();
          if(phase==='frozen')solid(1)
        }
      }
      function noiseField(w,h){
        const a=new Float32Array(w*h);
        let seed=9311;
        function sample(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296-.5}
        for(let scale=min(w,h)*.29,amp=1;scale>1;scale*=.5,amp*=.64){
          const cols=Math.ceil(w/scale)+1,arr=Float32Array.from({length:cols*(Math.ceil(h/scale)+1)},sample);
          for(let y=0,i=0;y<h;y++){
            const row=(y/scale|0)*cols,fy=ease(y/scale%1);
            for(let x=0;x<w;x++,i++){
              const j=row+(x/scale|0),fx=ease(x/scale%1);
              a[i]+=amp*((arr[j]*(1-fx)+arr[j+1]*fx)*(1-fy)+(arr[j+cols]*(1-fx)+arr[j+1+cols]*fx)*fy)
            }
          }
        }
        return a
      }
      function typeMould(w,h){
        let m=layer(w,h),rows=["SUMAIYA’S","PORTFOLIO"];
        m.textAlign='center';m.textBaseline='middle';m.lineJoin='round';
        const size=min(w*(w<h?.158:.133),h*.19);
        m.font=size+'px Titan, sans-serif';m.letterSpacing=-.014*size+'px';
        const fit=min(1,(w<h?.864:.688)*w/m.measureText(rows[1]).width);
        m.translate(w*.5,h*.467);m.scale(fit,1);
        for(let j=0;j<2;j++)m.fillText(rows[j],0,(j-.5)*size*.91);
        const map=layer(w,h);
        const blur=r=>{map.clearRect(0,0,w,h);map.filter='blur('+r+'px)';map.drawImage(m.canvas,0,0);return map.getImageData(0,0,w,h).data};
        return {edge:blur(max(.58,size*.006)),rim:blur(size*.036),bulge:blur(size*.105),size}
      }
      function prepare(){

        const w=canvas.width,h=canvas.height,n=w*h,side=min(w,h);
        solution=ctx.getImageData(0,0,w,h);frame=ctx.createImageData(w,h);
        solidPixels=ctx.createImageData(w,h);front=new Uint8Array(n);frost=new Uint8ClampedArray(n*4);
        const original=solution.data,pixels=solidPixels.data;
        const f=grain||noiseField(w,h),{edge,rim,bulge,size}=letterMask||typeMould(w,h);
        const d=max(1,Math.round(size*.012))*4,vert=d*w;
        const cs=side*.33,cols=Math.ceil(w/cs)+5,points=[];
        for(let k=0;k<cols*(Math.ceil(h/cs)+5);k++)points.push([(k%cols-2+.11+.78*random())*cs,((k/cols|0)-2+.11+.78*random())*cs,random()-.5]);
        const step=max(1,side*.0018|0);
        // Frost follows local water density. Two closest crystal nuclei determine each refractive seam.
        for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){
          const j=i*4,q=f[i],v=f[n-1-i],sx=(f[min(n-1,i+step)]-q)*28,sy=(f[min(n-1,i+w*step)]-q)*28;
          const X=x+side*(.045*q+.006*sx),Y=y+side*(.048*v+.005*sy);
          let near=1e12,next=1e12,slope=0,normal=0;
          const k=((Y/cs|0)+1)*cols+(X/cs|0)+1;
          for(let l=0;l<3;l++)for(let b=0;b<3;b++){
            const p=points[k+l*cols+b],dx=X-p[0],dy=Y-p[1],r=dx*dx+dy*dy;
            if(r<near){next=near;near=r;slope=p[2];normal=dx/cs}
            else if(r<next)next=r
          }
          let gap=(Math.sqrt(next)-Math.sqrt(near))*.5;
          let dist=min(x,y,w-1-x,h-1-y)/side;
          const wall=clip(1-dist*10+q*.63),fillet=abs(dist-.031-.013*v-.002*sy);
          gap=min(gap,fillet*side);
          const bevel=clip(1-gap/(side*.038)),hair=clip(1-gap/(side*.0021));
          const refraction=bevel*bevel*side*.038;
          const xx=max(0,min(w-1,Math.round(x+refraction*normal+sx*2.3+q*4))),yy=max(0,min(h-1,Math.round(y+refraction*slope+sy*2.6+v*4)));
          const a=(xx+yy*w)*4;
          const micro=(random()-.5),cloud=clip(.35+q*.8-v*.43+wall*.4);
          const reflection=clip((sx-sy)*.36+.15);
          const scatter=(q*22+v*10+micro*13)+(sx-sy)*(4+8*wall)+slope*35+cloud*48+wall*12;
          const glint=(bevel*(slope*54+normal*43+30*(sx-sy))+hair*(73+micro*75)+reflection**4*(64+bevel*80));
          // Retain the water's vertical color gradient and side reflections.
          const texture=(.38+.29*wall)*scatter+.52*glint;
          let R=original[a]*.91+6+texture,G=original[a+1]*.91+8+texture*.91,B=original[a+2]*.94+9+texture*.79;
          frost[j]=R;frost[j+1]=G;frost[j+2]=B;frost[j+3]=255;
          const r=4*(max(0,min(w-1,x+Math.round(1.05*sx+.7*refraction*normal+size*.018*q)))+w*max(0,min(h-1,y+Math.round(sy*1.02+refraction*slope*.48+size*.018*v))));
          const body=bulge[r+3]/255,shell=rim[r+3]/255,mass=edge[r+3]/255;
          if(body>.003){
            const run=clip(body*4),lip=clip(1-abs(shell-.46)*2.6);
            const dx=(bulge[r+3+d]-bulge[r+3-d]+.65*(rim[r+3+d]-rim[r+3-d]))/48;
            const dy=(bulge[r+3+vert]-bulge[r+3-vert]+.65*(rim[r+3+vert]-rim[r+3-vert]))/48;
            const key=.49*dx+.73*dy+.09*(sx-sy);
            const shine=clip((key-.34)*2.6)**3;
            const ice=glint*.48+run*(key*43+shine*59)+lip*43-31*run;
            R+=ice;G+=ice;B+=ice;
            const pigment=clip(mass*.82+shell*.34);
            const luster=shine*84+lip*24+key*20+q*13+glint*.36+micro*9;
            const top=clip(body*1.65-.4);
            R+=(4+luster-R)*pigment;G+=(49+40*top+luster-G)*pigment;B+=(126+61*top+luster-B)*pigment;
          }
          pixels[j]=R;pixels[j+1]=G;pixels[j+2]=B;pixels[j+3]=255;
          // Narrow ice crystals branch in from the colder edges first.
          const edgeTime=min(x*1.14,(w-x)*1.06,y*.92,(h-y)*1.1)/side;
          const dendrite=.13*q+.07*v+.012*(sx-sy)-.047*bevel;
          front[i]=Math.round(160*clip((edgeTime+dendrite+.012*micro)*1.87));
        }
        grain=letterMask=null;
        veins(w,h)
      }
      function veins(w,h){
        const m=layer(w,h),s=min(w,h);
        m.putImageData(solidPixels,0,0);
        // Slender, branching stress fractures between frozen pockets of air.
        function split(x,y,ang,len,sw,depth){
          const count=22,step=len/count;
          m.beginPath();m.moveTo(x,y);
          for(let i=0;i<count;i++){
            const heading=ang+(random()-.5)*.78;
            x+=step*cos(heading);y+=step*sin(heading);
            m.lineTo(x,y);
          }
          m.strokeStyle='rgba(18,53,96,.29)';m.lineWidth=sw*1.8;m.stroke();
          m.save();m.translate(sw,sw*.7);m.strokeStyle='rgba(238,252,255,.64)';m.lineWidth=sw;m.stroke();m.restore();
          if(depth>0){
            split(x,y,ang+.55,len*.57,sw*.65,depth-1);
            split(x,y,ang-.34,len*.8,sw*.62,depth-1)
          }
        }
        for(let i=0;i<16;i++){
          const angle=PI*.5*(i%4);
          split(i%2?w*random():i%4? w:0,i%2?i%4===1?0:h:h*random(),angle+(random()-.5),s*(.045+.12*random()),s*.0018,2)
        }
        for(let i=0;i<w*h/1250;i++){
          let x=random()*w,y=random()*h,sz=s*(.00065+.0039*random()**6);
          m.fillStyle='rgba(255,255,255,'+(.14+random()*.65)+')';m.beginPath();m.arc(x,y,sz*.48,0,PI*2);m.fill();
          if(sz>1.35){m.strokeStyle='#34588774';m.lineWidth=sz*.25;m.beginPath();m.arc(x,y,sz,0,PI*1.36);m.stroke();m.strokeStyle='#fffc';m.beginPath();m.arc(x,y,sz,PI,PI*2);m.stroke()}
        }
        solidPixels=m.getImageData(0,0,w,h)
      }
      function solid(t){
        if(t>=1){ctx.putImageData(solidPixels,0,0);discard();return}
        const here=t*324,wet=solution.data,now=frame.data;
        const view=new Uint32Array(now.buffer),start=new Uint32Array(wet.buffer),end=new Uint32Array(frost.buffer);
        if(here<234){
          for(let i=0;i<front.length;i++){
            const k=here-front[i];
            if(k<=0){view[i]=start[i];continue}
            if(k>=74){view[i]=end[i];continue}
            const q=k/74,f=q*q*(3-2*q),gleam=f*(1-f)*33,j=i*4;
            now[j]=wet[j]+(frost[j]-wet[j])*f+gleam;
            now[j+1]=wet[j+1]+(frost[j+1]-wet[j+1])*f+gleam;
            now[j+2]=wet[j+2]+(frost[j+2]-wet[j+2])*f+gleam;
            now[j+3]=255
          }
        }else{
          // Resolve the lettering together once the surface is solid.
          const mix=ease((here-234)/90),ice=solidPixels.data;
          for(let j=0;j<now.length;j+=4){
            now[j]=frost[j]+(ice[j]-frost[j])*mix;
            now[j+1]=frost[j+1]+(ice[j+1]-frost[j+1])*mix;
            now[j+2]=frost[j+2]+(ice[j+2]-frost[j+2])*mix;
            now[j+3]=255
          }
        }
        ctx.putImageData(frame,0,0)
      }
      // Side view of clear water. Each column samples the near and far
      // surface with slightly different phases, like a moving glass meniscus.
      function water(p,t,brush=ctx){
        const unit=min(1.35,max(.65,W/970)),depth=24*unit;
        const level=H+depth-p*(H+depth*2);
        brush.clearRect(0,0,W,H);
        const body=brush.createLinearGradient(0,level,0,level+H+depth);
        body.addColorStop(0,'#d8e9ec');body.addColorStop(.13,'#cbdfe5');
        body.addColorStop(.58,'#b1cdd7');body.addColorStop(1,'#99bac9');
        brush.fillStyle=body;brush.fillRect(0,level-depth,W,H+2*depth+4);
        const light=brush.createLinearGradient(0,0,W,0);
        for(const [a,c] of [[0,'#42617826'],[.08,'#b6d6df12'],[.34,'#ffffff44'],[.72,'#daedf210'],[.94,'#a1c1cb0c'],[1,'#284a602b']])light.addColorStop(a,c);
        brush.fillStyle=light;brush.fillRect(0,level-depth,W,H+2*depth+4);
        if(level+depth<0)return;
        const width=brush.canvas.width,scale=width/W,rows=Math.ceil(depth*2*scale)+2;
        const y0=Math.floor((level-depth)*scale);
        const strip=brush.getImageData(0,y0,width,rows),pixels=strip.data;
        for(let i=0;i<width;i++){
          const x=i/scale/unit;
          const a=sin(x*.016-t*4.2),b=cos(x*.033+t*5.8),c=sin(x*.072-t*8.4);
          const grain=sin(x*.156+t*10+.8*b)+.4*sin(x*.29-14*t);
          const near=5.4*a+2.5*b+1.08*c+.45*grain+2.3*sin(x*.009+t*3)
                    -6*Math.exp(-min(i,width-1-i)/(scale*unit*4));
          const far=near-4.4+2.6*sin(x*.038-t*5)+1.8*c+.76*grain;
          const top=min(near,far),base=max(near,far),span=base-top;
          const glint=.5+.5*sin(x*.055+t*4+3*c+.6*grain);
          const edgeShade=18*Math.exp(-min(i,width-i)/(.04*width));
          const shade=215+5*sin(x*.006)-edgeShade;
          for(let j=0;j<rows;j++){
            const v=((j+y0)/scale-level)/unit,dist=v-top,h=v-base;
            const offset=4*(j*width+i);
            if(dist<=-1){pixels[offset+3]=0;continue}
            let l=shade;
            if(dist<.9)l=105+56*glint+19*b;
            else if(h<0){
              const f=dist/(span+.01);
              l=194+43*sin(f*6.3+c*.8)+20*glint;
              if(abs(f-.57-.1*b)<.09)l=255;
            }else if(h<1.35)l=78+49*glint+22*c;
            else if(h<2.6)l=248;
            else l+=(glint*60-30+12*grain)*Math.exp(-h*.19);
            const fade=ease((v-8)/15);
            pixels[offset]=l*(1-fade)+pixels[offset]*fade;
            pixels[offset+1]=(l+16)*(1-fade)+pixels[offset+1]*fade;
            pixels[offset+2]=(l+21)*(1-fade)+pixels[offset+2]*fade;
            pixels[offset+3]=255*clip(dist*unit*scale+1)
          }
        }
        brush.putImageData(strip,0,y0);
      }
      // Cut the sheet into convex regions first. Split T-junctions, then roughen
      // each shared boundary once so the fracture and both pieces fit together.
      const RELEASE=.155;
      function generateFractureGeometry(ix,iy){
        const U=min(W,H), D=Math.hypot(W,H),area=W*H;
        const side=max(.72,min(1.7,U/730)), tau=2*PI, R=()=>random()-.5;
        const cut=(poly,nx,ny,c)=>{
          let list=[],a=poly.at(-1),d=a[0]*nx+a[1]*ny-c;
          for(let b of poly){
            const z=b[0]*nx+b[1]*ny-c;
            if(z*d<0)list.push([a[0]+(b[0]-a[0])*d/(d-z),a[1]+(b[1]-a[1])*d/(d-z)]);
            if(z>=0)list.push(b);
            a=b;d=z
          }
          return list
        };
        let cells=[],origin=[ix,iy],dirs=[],vertices=new Map(),edges=new Map();
        const id=p=>Math.round(p[0]*1000)+'_'+Math.round(p[1]*1000);
        function mid(p){
          let c=[0,0];for(const v of p){c[0]+=v[0]/p.length;c[1]+=v[1]/p.length}return c
        }
        function measure(p){
          return abs(p.reduce((s,v,i)=>s+v[0]*p[(i+1)%p.length][1]-v[1]*p[(i+1)%p.length][0],0))*.5
        }
        function crack(poly,depth){
          const a=measure(poly);if(a<.7)return;
          let [x,y]=mid(poly),dist=Math.hypot(x-ix,y-iy);
          // Long tension fractures in the outer sheet. Much finer crushing
          // near the point of contact, with cross fractures on oblique planes.
          let limit=area*(.019+random()*.029)*(.15+.85*clip(dist/(U*.31)));
          if(a>limit&&depth<7){
            const longest=poly.reduce((v,p)=>Math.hypot(v[0]-x,v[1]-y)>Math.hypot(p[0]-x,p[1]-y)?v:p);
            let theta=Math.atan2(longest[1]-y,longest[0]-x)+R()*1.18;
            const u=cos(theta),v=sin(theta),k=(x+(longest[0]-x)*(.045+R()*.39))*u+(y+(longest[1]-y)*(.045+R()*.39))*v;
            crack(cut(poly,u,v,k),depth+1);crack(cut(poly,-u,-v,-k),depth+1);return
          }
          poly=poly.filter((p,i)=>id(p)!==id(poly[(i+1)%poly.length]));
          if(poly.length<3)return;
          cells.push({poly,x,y,a,dist});for(let v of poly)vertices.set(id(v),v)
        }
        const n=6+Math.floor(random()*3),start=random()*tau;
        for(let i=0;i<n;i++)dirs.push(start+(i+.72*R())*tau/n);
        for(let i=0;i<n;i++){
          const a=dirs[i],b=dirs[(i+1)%n],m=(a+b+(i===n-1?tau:0))*.5;
          let p=cut([[0,0],[W,0],[W,H],[0,H]],-sin(a),cos(a),iy*cos(a)-ix*sin(a));
          if(!p.length)continue;
          p=cut(p,sin(b),-cos(b),ix*sin(b)-iy*cos(b));
          let radius=U*(.014+random()*.038);
          for(let k=0;k<4&&p.length&&radius<U*.49;k++){
            const d=m+.87*R(),nx=cos(d),ny=sin(d),s=ix*nx+iy*ny+radius;
            crack(cut(p,-nx,-ny,-s),0);p=cut(p,nx,ny,s);
            radius*=1.95+random()*1.72
          }
          crack(p,0)
        }
        function rough(a,b,r,stop,out){
          let dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
          if(l<=stop){out.push(b);return}
          let u=.37+random()*.26,z=R()*r;
          const m=[a[0]+dx*u-dy*z,a[1]+dy*u+dx*z];
          rough(a,m,r*.95,stop,out);rough(m,b,r*.95,stop,out)
        }
        function edge(a,b){
          const ia=id(a),ib=id(b);
          if(ia>ib)return edge(b,a).slice().reverse();
          const key=ia+'-'+ib;if(edges.has(key))return edges.get(key).path;
          let w=b[0]-a[0],h=b[1]-a[1],len=Math.hypot(w,h);
          let path=[a],rim=(abs(w)<.001&&(a[0]<.001||a[0]>W-.001))||(abs(h)<.001&&(a[1]<.001||a[1]>H-.001));
          const main=abs(w*(iy-a[1])-h*(ix-a[0]))<.03*len;
          if(rim)path.push(b);else rough(a,b,main?.16:.12,max(5,side*10),path);
          const dist=Math.hypot((a[0]+b[0])*.5-ix,(a[1]+b[1])*.5-iy);
          const onVein=p=>dirs.some(a=>abs((p[0]-ix)*sin(a)-(p[1]-iy)*cos(a))<.02);
          const bold=main||((onVein(a)||onVein(b))&&random()<(dist<U*.15?.57:.28));
          let width=side*(bold?1.04+random()*1.34:.41+random()*.78);
          edges.set(key,{path,main,bold,rim,width,dist,len});return path
        }
        const shards=[];
        for(let {poly,x,y,a,dist} of cells){
          let verts=[];
          for(let j=0;j<poly.length;j++){
            let A=poly[j],B=poly[(j+1)%poly.length],w=B[0]-A[0],h=B[1]-A[1],l=w*w+h*h;
            let cuts=[[0,A],[l,B]];
            for(const p of vertices.values()){
              let dx=p[0]-A[0],dy=p[1]-A[1],q=w*dx+h*dy;
              if(abs(w*dy-h*dx)<.00001*max(1,Math.sqrt(l))&&q>.001&&q<l-.001&&id(A)!==id(p)&&id(B)!==id(p))cuts.push([q,p])
            }
            cuts.sort((i,j)=>i[0]-j[0]);
            for(let i=1;i<cuts.length;i++)verts.push(...edge(cuts[i-1][1],cuts[i][1]).slice(0,-1))
          }
          const path=new Path2D(),local=verts.map(([u,v])=>[u-x,v-y]);
          local.forEach(([u,v],k)=>k?path.lineTo(u,v):path.moveTo(u,v));path.closePath();
          const phi=Math.atan2(y-iy,x-ix),power=1/(1+dist/U*4.3),spall=1/(1+Math.sqrt(a)/U*15);
          const impulse=(.12+.76*power)*U*(.52+random()*.93),z=(.28+.6*spall)*(random()-.22);
          const axis=random()*tau,omega=(.9+random()*3.9)*(1+1.9*spall);
          shards.push({x,y,path,local,dist,a,
            delay:dist/D*.105+.018*random(),r:max(...local.map(p=>Math.hypot(...p))),
            vx:impulse*(cos(phi)+R()*.65),vy:impulse*(sin(phi)*.68-.48+R()*.71)-H*.065,
            vz:z,spin:R()*(1.5+4.5*spall),axis,omega,thick:min(13*side,Math.sqrt(a)*.29)*(.66+.34*random()),
            tint:random(),cutPath:poly})
        }
        const fault=layer(canvas.width,canvas.height),groups=[new Path2D()];
        fault.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
        fault.lineCap='round';fault.lineJoin='round';
        function trace(pts){
          let path=new Path2D();path.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)path.lineTo(...pts[i]);return path
        }
        function stroke(path,c,w){
          fault.strokeStyle=c;fault.lineWidth=w;fault.stroke(path)
        }
        // The bright line is the air interface. Offset contours catch the light
        // at a second depth, and tapering splinters escape the main fracture.
        for(let {path,main,rim,bold,width:w,len} of edges.values()){
          if(rim||len<1)continue;
          const track=trace(path);
          stroke(track,'#063d6488',w*2.4);
          if(bold){
            stroke(track,'#9bdfff44',w*6);
            fault.save();fault.translate(-w*.8,w);stroke(track,'#ebffffbf',w);fault.restore();
            const [x,y]=path[path.length>>1];
            let hair=[[x,y]];rough([x,y],[x+R()*112,y+R()*104],.22,4,hair);
            stroke(trace(hair),'#f7ffffab',.82*side)
          }
          stroke(track,bold?'#ffffff':'#e4faffaa',w)
        }
        let shock=fault.createRadialGradient(ix,iy,0,ix,iy,U*.127);shock.addColorStop(0,'#ffffffed');shock.addColorStop(.24,'#e3fbff63');shock.addColorStop(1,'#c4f5ff00');
        fault.fillStyle=shock;fault.fillRect(0,0,W,H);
        const glass=layer(canvas.width,canvas.height);
        glass.drawImage(snapshot,0,0);glass.globalCompositeOperation='multiply';
        const shade=glass.createRadialGradient(ix*dpr,iy*dpr,0,ix*dpr,iy*dpr,D*dpr*.76);
        shade.addColorStop(0,'#8ac3de');shade.addColorStop(.55,'#599ab6');shade.addColorStop(1,'#3f799d');
        glass.fillStyle=shade;glass.fillRect(0,0,canvas.width,canvas.height);glass.globalCompositeOperation='source-over';
        glass.drawImage(fault.canvas,0,0);
        const splinters=Array.from({length:compact?62:92},(_,i)=>{
          const angle=random()*tau,pick=shards[Math.floor(random()*shards.length)],base=i<98?origin:pick.cutPath[0],speed=U*(.185+random()*1.28)*(i<98?1:.42);
          return {x:base[0],y:base[1],vx:speed*cos(angle),vy:speed*sin(angle)-.35*U,delay:i<98?random()*.044:pick.delay,phi:angle,spin:25*R(),r:side*(.45+random()**2*5),t:random()}
        });
        return {ix,iy,D,U,shards,splinters,glass:glass.canvas,side}
      }
      function bake(s,glass){
        // Clip once per shard, then animate only the cached, tightly bounded texture.
        const xs=s.local.map(p=>p[0]),ys=s.local.map(p=>p[1]);
        const l=Math.floor(min(...xs))-1,t=Math.floor(min(...ys))-1;
        const w=Math.ceil(max(...xs))-l+1,h=Math.ceil(max(...ys))-t+1;
        const scale=min(compact?1:1.3,dpr),m=layer(Math.ceil(w*scale),Math.ceil(h*scale));
        m.scale(scale,scale);m.translate(-l,-t);
        m.save();m.clip(s.path);
        m.drawImage(glass,-s.x,-s.y,W,H);m.restore();
        m.strokeStyle='#ecffffdc';m.lineWidth=1.15;m.stroke(s.path);
        s.faceImage=m.canvas;s.l=l;s.t=t;s.w=m.canvas.width/scale;s.h=m.canvas.height/scale
      }
      function fracture(t){
        const {ix,iy,U,D,glass,shards,side,splinters}=crackData;
        const elapsed=(t-RELEASE)*1.52;
        ctx.clearRect(0,0,W,H);
        if(elapsed<0){
          ctx.save();
          // The stress wave runs ahead of the slower separation of the slab.
          const knock=sin(t*138)*Math.exp(-23*t)*3.2,zoom=1+.008*sin(PI*clip(t/.15));
          ctx.translate(ix+knock,iy-knock*.67);ctx.scale(zoom,zoom);ctx.translate(-ix,-iy);
          ctx.drawImage(snapshot,0,0,W,H);
          ctx.globalAlpha=.24*ease(t/.25);
          ctx.drawImage(glass,0,0,W,H);ctx.globalAlpha=1;
          const radius=D*(1-(1-clip(t/.13))**2);
          if(t<.13){
            ctx.beginPath();ctx.arc(ix,iy,max(0,radius),0,PI*2);ctx.clip()
          }
          ctx.drawImage(glass,0,0,W,H);
          const wave=ctx.createRadialGradient(ix,iy,0,ix,iy,max(1,radius));
          wave.addColorStop(0,'#efffff');wave.addColorStop(.4,'#b8f5ff60');wave.addColorStop(.79,'#b0e7ff10');wave.addColorStop(.965,'#edffff88');wave.addColorStop(1,'#d7ffff00');
          ctx.globalAlpha=.84*(1-ease(t/.145));ctx.fillStyle=wave;ctx.fillRect(0,0,W,H);ctx.restore();return
        }
        // Each piece rotates as a rigid slab. Rotate its local u,v and normal
        // around an in-plane axis, then apply spin and depth magnification.
        const g=2.92*H+.26*U,dx=canvas.width/W,dy=canvas.height/H;
        for(let s of shards){
          s.u=max(0,elapsed-s.delay);s.z=s.u*s.vz;
          const u=s.u,k=1/(1-min(.6,s.z)),cx=W*.5+(s.x-W*.5+s.vx*u)*k,cy=H*.5+(s.y-H*.5+s.vy*u+g*u*u)*k;
          s.gone=cy-s.r*k>H+20||cx-s.r*k>W+20||cx+s.r*k<-20;if(s.gone)continue;
          const phi=s.spin*u,j=cos(phi),l=sin(phi),a=cos(s.axis),b=sin(s.axis),c=cos(u*s.omega),f=sin(u*s.omega);
          const xx=c+a*a*(1-c),yy=c+b*b*(1-c),xy=a*b*(1-c);
          const m0=k*(j*xx-l*xy),m1=k*(l*xx+j*xy),m2=k*(j*xy-l*yy),m3=k*(l*xy+j*yy);
          const nx=(j*b+l*a)*f,ny=(l*b-j*a)*f,face=c<0?-1:1;
          const ex=nx*k*s.thick*face,ey=ny*k*s.thick*face;
          s.pose={m0,m1,m2,m3,nx,ny,c,face,f,k,cx,cy,ex,ey};
        }
        shards.sort((a,b)=>a.z-b.z);
        if(elapsed<.59){
          ctx.fillStyle='rgba(148,192,225,'+(1-ease(elapsed/.59))+')';ctx.fillRect(0,0,W,H)
        }
        for(const s of shards){
          if(s.gone)continue;
          if(!s.faceImage)bake(s,glass);
          const {m0,m1,m2,m3,nx,ny,c,cx,cy,ex,ey}=s.pose;
          ctx.save();ctx.translate(cx,cy);
          if(abs(ex)+abs(ey)>1.1){
            ctx.save();ctx.transform(m0,m1,m2,m3,-ex*.52,-ey*.52);
            ctx.fillStyle=ny<0?'#d0f6ff':'#5281a4';ctx.fill(s.path);ctx.restore()
          }
          ctx.transform(m0,m1,m2,m3,ex*.5,ey*.5);
          ctx.drawImage(s.faceImage,s.l,s.t,s.w,s.h);
          const light=.62*(1-abs(c))+.5*abs(.47*nx-.72*ny+.43*c)**12;
          if(light>.09){ctx.globalAlpha=min(1,light);ctx.fillStyle='#ecffff';ctx.fill(s.path)}
          ctx.restore()
        }
        for(let p of splinters){
          const u=elapsed-p.delay;if(u<0)continue;
          const x=p.x+u*p.vx,y=p.y+u*p.vy+g*u*u*.81;
          if(y>H+14||x<-14||x>W+14)continue;
          const r=p.r,rot=p.phi+p.spin*u;
          ctx.save();ctx.translate(x,y);ctx.rotate(rot);
          ctx.fillStyle=cos(rot*2)>.2?'#e8fdff':'#699bbecf';ctx.beginPath();ctx.moveTo(-r,r*.2);ctx.lineTo(-r*.3,-r*.69);ctx.lineTo(1.4*r,-r*.5);ctx.lineTo(r*.18,r*(.47+p.t));ctx.fill();
          ctx.beginPath();ctx.moveTo(-r,r*.2);ctx.lineTo(r*1.4,-r*.5);ctx.lineTo(r*.18,r*.55);ctx.fillStyle='#fff9';ctx.fill();ctx.restore()
        }
      }
      function loop(ms){
        epoch??=ms;
        const elapsed=max(0,(ms-epoch)/1000);
        if(phase==='breaking'){
          const sec=max(0,(ms-brokenAt)/1000);
          if(sec>=RELEASE-.025&&!crackData.clatter){sfx('splinter');crackData.clatter=true}
          fracture(sec);
          if(sec<RELEASE){
            const end=performance.now()+4;
            for(const s of crackData.shards){
              if(!s.faceImage)bake(s,crackData.glass);
              if(performance.now()>end)break
            }
          }
          if(sec>.93||(sec>.65&&crackData.shards.every(piece=>piece.gone))){complete();return}
        }else if(phase==='loading'){
          progress=max(progress,ready?(prefersReduced?1:min(1,elapsed/rise)):min(.96,elapsed/rise));
          const label=Math.floor(progress*100)+'%';
          if(counter.textContent!==label) counter.textContent=label;
          water(progress,min(rise,elapsed));
          if(progress>=1){
            phase='freezing';liquidTime=rise;
            // Paint the final 100% frame before processing the ice.
          }
        }else if(phase==='freezing'){
          if(!solution){
            if(prepared){
              ({solidPixels,frost,front}=prepared);prepared=null;
              solution=ctx.getImageData(0,0,canvas.width,canvas.height);
              frame=ctx.createImageData(canvas.width,canvas.height)
            }else if(worker&&elapsed<rise+1.1){raf=requestAnimationFrame(loop);return}
            else{worker?.terminate();worker=null;prepare()}
          }
          freezeAt??=performance.now();
          const t=max(0,(ms-freezeAt)/1000);
          counter.style.opacity=1-ease((t-.07)/.18);
          const amount=prefersReduced?1:clip(t/freezeSeconds);
          solid(amount);
          if(amount===1){
            counter.hidden=true;phase='frozen';if(document.activeElement===document.body)iceOverlay.focus({preventScroll:true});
            requestAnimationFrame(()=>{if(phase==='frozen'&&!audio)sfx('warm')});iceOverlay.classList.add('ice-frozen');
            document.querySelector('#skip').hidden=false;
            iceOverlay.setAttribute('aria-label',"SUMAIYA’S PORTFOLIO. Tap to break the ice.");return
          }
        }
        raf=requestAnimationFrame(loop)
      }
      function complete(){
        cancelAnimationFrame(raf);removeEventListener('resize',resize);phase='done';
        iceOverlay.remove();welcomeSeqCtrl.begin();snapshot=crackData=null;discard();canvas.width=1
      }
      function breakAt(x,y){
        if(phase!=='frozen'||![x,y].every(Number.isFinite))return;
        x=max(0,min(W,x));y=max(0,min(H,y));
        document.querySelector('#skip').hidden=true;
        brokenAt=performance.now();sfx('glass');iceOverlay.classList.add('ice-breaking');
        if(prefersReduced){sfx('splinter');complete();return}
        phase='breaking';snapshot=layer(canvas.width,canvas.height).canvas;
        snapshot.getContext('2d').drawImage(canvas,0,0);
        const flash=ctx.createRadialGradient(x,y,0,x,y,88);
        flash.addColorStop(0,'white');flash.addColorStop(.14,'#ecffffec');flash.addColorStop(1,'#c1faff00');
        ctx.fillStyle=flash;ctx.fillRect(x-88,y-88,176,176);
        ctx.strokeStyle='#fff';ctx.lineWidth=1.4;ctx.beginPath();
        for(let j=0;j<8;j++){
          const angle=j*PI/4+random()*.48,r=28+random()*52;
          ctx.moveTo(x,y);ctx.lineTo(x+r*.45*cos(angle+.16),y+r*.45*sin(angle+.16));ctx.lineTo(x+r*cos(angle),y+r*sin(angle))
        }
        ctx.stroke();
        raf=requestAnimationFrame(()=>{crackData=generateFractureGeometry(x,y);loop(performance.now())})
      }
      function init(){
        resize();addEventListener('resize',resize);
        Promise.race([Promise.allSettled([document.fonts.load('90px Titan'),document.fonts.load('italic 80px "Instrument Serif"'),document.fonts.load('700 80px Inter'),document.fonts.load('500 20px "Pixelify Sans"')]),new Promise(r=>setTimeout(r,4200))]).then(()=>{ready=true;precompute()});
        raf=requestAnimationFrame(loop)
      }
      function stop(){
        phase='done';cancelAnimationFrame(raf);removeEventListener('resize',resize);
        worker?.terminate();worker=prepared=snapshot=crackData=null;discard();canvas.width=1;iceOverlay.remove()
      }
      return {init,breakAt,stop,get state(){return {phase,progress}}}
    })();

    function shatterIce(x, y) {
      waterIceCtrl.breakAt(x, y);
    }
    function setupIce() {
      waterIceCtrl.init();
      iceOverlay.addEventListener('pointerup',()=>{if(audio?.state==='suspended')sfx('prime')});
      iceOverlay.addEventListener('pointerdown',e=>{if(e.button===0&&waterIceCtrl.state.phase==='frozen'){motionCtrl.activateOnReady();shatterIce(e.clientX,e.clientY)}},{passive:true});
      iceOverlay.addEventListener('click', e => {
        if (waterIceCtrl.state.phase !== 'frozen') return;
        motionCtrl.activateOnReady();
        const ix = Number.isFinite(e.clientX) ? e.clientX : innerWidth / 2;
        const iy = Number.isFinite(e.clientY) ? e.clientY : innerHeight / 2;
        shatterIce(ix, iy);
      });
      iceOverlay.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (waterIceCtrl.state.phase !== 'frozen') return;
          motionCtrl.activateOnReady();
          shatterIce(innerWidth / 2, innerHeight / 2);
        }
      });
    }
