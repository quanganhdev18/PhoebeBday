const scenes=[
 ['Happy Birthday,','Phoebe!'],
 ['Make a wish!', 'Close your eyes and think of something you really want. I hope this is the year you get to say, “I did it!”'],
 ['Our little chats','I love how a quick “hello” can turn into a long talk about absolutely nothing. Thanks for making ordinary days so much fun.'],
 ['A little reminder','On the days when things feel hard, just send me a message. I’ll listen, cheer you on, or tell you a terrible joke. Your choice!'],
 ['Merry Christmas!', 'I hope your Christmas is full of warm drinks, good food and people who make you laugh until your cheeks hurt.'],
 ['Happy New Year!', 'Here’s to new adventures in 2027, more walks in the sunshine and another year of being good friends. Happy birthday, Phoebe!']
]
const audio=$('audio'),sound=$('#sound'),article=$('article'),nav=$('nav')
const musicVolume=.15
let fadeTimer
// Some mobile browsers keep the element volume fixed. Use a gain node there.
let context,gain
try{audio.volume=0}catch{}
function setLevel(value){
 if(gain)gain.gain.value=value
 else try{audio.volume=value}catch{}
}
function prepareMusic(){
 if(!gain&&audio.volume!==0&&(window.AudioContext||window.webkitAudioContext)){
  try{
   context=new (window.AudioContext||window.webkitAudioContext)()
   gain=context.createGain()
   gain.gain.value=0
   gain.connect(context.destination)
   context.createMediaElementSource(audio).connect(gain)
  }catch{gain=null}
 }
 if(context&&context.state!=='running')context.resume().catch(()=>{})
}
audio.addEventListener('playing',()=>{
 clearInterval(fadeTimer)
 const start=performance.now()
 const initial=gain?gain.gain.value:audio.volume
 fadeTimer=setInterval(()=>{
  const progress=Math.min(1,(performance.now()-start)/2000)
  setLevel(initial+(musicVolume-initial)*progress)
  if(progress===1)clearInterval(fadeTimer)
 },40)
})
audio.addEventListener('pause',()=>{
 clearInterval(fadeTimer)
 setLevel(0)
})
let page=0,chosen=false,timer
function status(){
 sound.lastElementChild.textContent=audio.paused?'Music off':'Music on'
 sound.setAttribute('aria-label',(audio.paused?'Play':'Pause')+' The Show by Lenka')
}
function play(){prepareMusic();audio.play().catch(()=>sound.lastElementChild.textContent='Retry music')}
audio.onplay=audio.onpause=status
sound.onclick=()=>{chosen=true;audio.paused?play():audio.pause()}
function confetti(){
 const holder=$('#flakes')
 holder.replaceChildren()
 for(let i=0;i<(innerWidth<600?29:65);i++){
  const dot=document.createElement('i'), snow=page===4
  dot.style.cssText=`left:${Math.random()*98}%;width:8px;height:${snow?8:15}px;background:${snow?'white':[red,gold,ivory,green,'#f698bc'][i%5]};border-radius:${snow?'50%':'1px'};animation-duration:${3+Math.random()*4}s;animation-delay:${Math.random()*2}s`
  holder.append(dot)
 }
}
const icon=d=>`<svg width="18" height="18" viewBox="0 0 20 20">${d}</svg>`
function scene(n){
 page=n
 elapsed=0
 $('main').dataset.act=n
 const prop=$('.prop')
 prop.innerHTML=paper(props[n])
 setupAction(n)
 prop.classList.remove('arrive')
 void prop.getBoundingClientRect()
 prop.classList.add('arrive')
 clearInterval(timer)
 $('#flakes').replaceChildren()
 $('main').classList.toggle('playing',!!page)
 const [title,wish]=scenes[n]
 article.innerHTML=n?`<small>ACT 0${page} / 05</small><h2>${title}</h2><p>${wish}</p>`:`<h1>${title}<strong>${wish}</strong></h1>`
 article.classList.remove('enter')
 void article.offsetWidth
 article.classList.add('enter')
 nav.innerHTML=(n?`<button class="back" aria-label="Previous scene">${icon(line('M16 10H3L9 4M3 10L9 16',ivory,2.5))}</button>`:'')+
 `<button class="next">${n===0?icon(path('M4 2L18 10 4 18Z',ivory))+' Start the show':n===5?'Replay show':'Next '+icon(line('M3 10H17L11 4M17 10L11 16',ivory,2.5))}</button>`
 if(n) $('.back').onclick=()=>scene(n-1)
 $('.next').onclick=()=>{
  if(!n){setRunning(true);if(!chosen)play()}
  scene(n===5?1:n+1)
 }
 setupCaptions(n)
 renderCast(0)
 if(n)confetti()
 if(n===4)timer=setInterval(()=>{if(running)confetti()},9000)
}


// Joint angles are in degrees. Compute string endpoints in the puppet's own viewBox.
const puppets=Array.from(document.querySelectorAll('.actor'),(root,index)=>{
 const all=s=>Array.from(root.querySelectorAll(s))
 return {root,dir:index?-1:1,body:root.querySelector('.bob'),head:root.querySelector('.face'),
  eyes:all('.pupil'),irises:all('.iris'),arms:all('.arm'),elbows:all('.elbow'),wrists:all('.wrist'),legs:all('.leg'),strings:all('.ropes path')}
})
const pose=(el,t)=>el.setAttribute('transform',t)
const rad=Math.PI/180
function perform(p,t){
 const d=p.dir,beat=t*4.6+(d<0?1.45:0),step=Math.sin(beat)
 const jump=Math.abs(step),dance=page===5||page===0
 const nod=step*5
 const shift=d*(Math.sin(beat*.5)*11)
 const lift=-(dance?36:15)*jump
 const tilt=step*4
 const faceAngle=nod
 pose(p.body,'translate('+shift+' '+lift+') rotate('+tilt+' 150 275)')
 pose(p.head,'rotate('+faceAngle+' 0 63)')
 for(const iris of p.irises)pose(iris,'translate('+d*1.6+' 0)')
 const blink=(t+.45+(d<0?.7:0))%3.2
 for(const eye of p.eyes)pose(eye,'scale(1 '+(blink<.16?.1+Math.abs(blink-.08)*11:1)+')')
 function string(i,x,y){
  const a=tilt*rad
  const endX=150+shift+x*Math.cos(a)-(y-275)*Math.sin(a)
  const endY=275+lift+x*Math.sin(a)+(y-275)*Math.cos(a)
  p.strings[i].setAttribute('d','M'+endX+' -750V'+endY)
 }
 for(let i=0;i<2;i++){
  const side=i?1:-1,inside=side===d
  const a=(faceAngle+d*6)*rad
  string(i,side*45*Math.cos(a)+120*Math.sin(a),199+side*45*Math.sin(a)-120*Math.cos(a))
  let shoulder=inside?62+step*9:21-step*10
  let elbow=inside?87+Math.sin(beat*2)*15:12+jump*8
  if(page===4){shoulder=60+step*side*31;elbow=66+step*side*21}
  if(page===5){shoulder=74+step*side*25;elbow=72+step*16}
  pose(p.arms[i],'translate('+side*51+' 258) rotate('+(-side*shoulder)+')')
  pose(p.elbows[i],'translate(0 58) rotate('+(-side*elbow)+')')
  p.wrists[i].firstElementChild.style.opacity=1
  p.wrists[i].lastElementChild.style.opacity=0
  pose(p.wrists[i],'translate(0 49) rotate('+(side*step*9)+')')
  pose(p.legs[i],'rotate('+(side*step*(dance?23:10)-6)+')')
  const b=shoulder*rad,c=(shoulder+elbow)*rad
  string(i+2,side*(51+58*Math.sin(b)+49*Math.sin(c)),258+58*Math.cos(b)+49*Math.cos(c))
 }
}
let elapsed=0,last=0,running=true
function setRunning(value){
 running=value
 $('main').classList.toggle('paused',!running)
 $('#motion').innerHTML=icon(path(running?'M4 3H8V17H4Z M12 3H16V17H12Z':'M4 2L18 10 4 18Z',ivory))
 $('#motion').title=running?'Pause animation':'Play animation'
 $('#motion').setAttribute('aria-label',$('#motion').title)
 last=performance.now()
}
$('#motion').onclick=()=>setRunning(!running)
function frame(now){
 if(running && now-last>=1000/61){
  elapsed+=Math.max(0,Math.min(100,now-last))/1000
  if(page>0&&page<5&&elapsed>=12)scene(page+1)
  renderCast(elapsed)
  last=now
 }
 requestAnimationFrame(frame)
}
setRunning(!matchMedia('(prefers-reduced-motion: reduce)').matches)
scene(0)
requestAnimationFrame(frame)

