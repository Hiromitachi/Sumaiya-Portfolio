let audio,master,noiseBuffer,muted=false;
function sfx(name){
 try{
 if(muted)return;
 if(!audio){
   audio=new (window.AudioContext||window.webkitAudioContext)();
   master=audio.createGain();master.gain.value=.42;
   const limiter=audio.createDynamicsCompressor();master.connect(limiter);limiter.connect(audio.destination);
   noiseBuffer=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);let d=noiseBuffer.getChannelData(0);
   for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 }
 if(name==='warm'){if(audio.state==='running')audio.suspend();return}
 if(audio.state==='suspended')audio.resume();
 if(name==='prime')return;
 const at=audio.currentTime,rand=Math.random;
 function sound(off,dur,f,end,vol,q=0,type='sine'){
   let t=at+off,node=q?audio.createBufferSource():audio.createOscillator(),gain=audio.createGain(),out=node;
   if(q){node.buffer=noiseBuffer;out=audio.createBiquadFilter();out.type='bandpass';out.Q.value=q;node.connect(out)}
   else node.type=type;
   out.frequency.setValueAtTime(f,t);out.frequency.exponentialRampToValueAtTime(end,t+dur);
   gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(vol,t+.004);
   gain.gain.exponentialRampToValueAtTime(.0001,t+dur);out.connect(gain);gain.connect(master);
   node.start(t);node.stop(t+dur+.01)
 }
 if(name==="keys"){
   for(let i=0;i<3;i++){
     const when=i*.042+rand()*.014, freq=(i===1?1770:2360)*(1+rand()*.11);
     sound(when,.037,6400,1900,.24,1.8);
     for(let [m,v,d] of [[1,.105,.43],[1.47,.082,.26],[2.41,.046,.18],[3.19,.03,.15]])sound(when,d,freq*m,freq*m*.997,v);
   }return
 }
 if(name==='glass'){
   sound(0,.27,272,47,.72);sound(0,.067,2590,560,.98,1.12);
   sound(.016,.24,380,100,.35,4);sound(.041,.26,880,370,.28,7.5);
   for(let i=0;i<18;i++){
     let t=.012+rand()**2*.43,f=1150+rand()*4550;
     sound(t,.026+rand()*.09,f,f*.42,.19+rand()*.2,1.24);
     if(i%4===0)sound(t,.145,f*.51,f*.375,.05)
   }
   sound(.255,.27,220,68,.29,5.6);sound(.36,.18,860,420,.11,6)
 }else if(name==='splinter'){
   sound(0,.43,206,34,.65);sound(0,.56,4470,740,.83,.85);sound(.31,.84,5480,2050,.49,1.4);
   for(let i=0;i<32;i++){
     let t=.017+rand()**1.25*.62,f=740+rand()*4800,v=(1.28-t)*(.048+rand()*.087);
     sound(t,.12+rand()*.53,f,f*.996,v);sound(t,.12+rand()*.31,f*1.63,f*1.62,v*.51);
     if(i<12)sound(t,.061+rand()*.053,5300,1240,.27,2)
   }
 }else if(name==='hi'){
   // A quick glide from an open vowel to a smile.
   const t=at+.006,src=audio.createOscillator();src.type='sawtooth';
   src.frequency.setValueAtTime(435,t);src.frequency.linearRampToValueAtTime(673,t+.14);src.frequency.exponentialRampToValueAtTime(504,t+.37);
   sound(0,.17,4200,1100,.21,2);
   for(const [a,b,v] of [[890,370,.54],[1340,2780,.29],[2760,3400,.14]]){
     const band=audio.createBiquadFilter(),g=audio.createGain();band.type='bandpass';band.Q.value=4;
     band.frequency.setValueAtTime(a,t+.15);band.frequency.linearRampToValueAtTime(b,t+.3);
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.078);g.gain.linearRampToValueAtTime(v*.86,t+.26);g.gain.exponentialRampToValueAtTime(.001,t+.4);
     src.connect(band);band.connect(g);g.connect(master)
   }
   src.start(t);src.stop(t+.42)
 }else if(name==='whoosh')sound(0,.65,640,4300,.45,.91);
 else if(name==='slam'){sound(0,.34,185,36,1.14);sound(0,.17,2900,520,.88,.51);sound(.073,.19,310,85,.23)}
 else if(name==='drop'){
   for(let i=0;i<18;i++){let f=265+rand()*700;sound(.43+rand()*1.32,.14,f,f*.56,.055+rand()*.14);if(i<6)sound(.51+.125*i,.19,154,52,.3)}
 }else if(name==='gear'){sound(0,.43,620,410,.18,6);sound(0,.35,182,209,.045,0,'triangle')}
 else if(name==='open'){sound(0,.22,1730,350,.35,2);sound(.06,.52,784,784,.16);sound(.142,.62,1175,1175,.14)}
 else if(name==='jump'){sound(0,.25,180,960,.45)}
 else{sound(0,.12,240,86,.43);sound(.012,.086,3280,850,.61,1.4)}
 }catch{}
}
const audioBtn=document.getElementById('sound');
audioBtn.onclick=()=>{muted=!muted;audioBtn.setAttribute('aria-pressed',String(!muted));audioBtn.setAttribute('aria-label',muted?'Enable sound':'Mute sound');if(master)master.gain.value=muted?0:.42;sfx('click')};
