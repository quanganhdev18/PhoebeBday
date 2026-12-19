// Both actors share one coordinate system during handoffs.
const duet=document.createElementNS('http://www.w3.org/2000/svg','svg')
duet.setAttribute('viewBox','0 0 900 510')
duet.setAttribute('class','duet')
duet.setAttribute('aria-hidden','true')
const ease=(t,a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
const mix=(a,b,u)=>a+(b-a)*u
const box=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
function handset(d){
 // The thumbs sit behind the case, with the fingers wrapped over its back.
 const pair=draw=>[-1,1].map(side=>g('scale('+side+' 1)',draw())).join('')
 const thumbs=pair(()=>g('translate(43 19)',g('',
  path('M-8 5Q-15 -9 -12 -23Q-10 -33 -3 -32Q5 -31 5 -21L9 3Z',skin)+
  line('M-7 -23L-7 -18','#ffdab3',4),'thumb')))
 const fingers=pair(()=>path('M55 34Q49 44 34 42L27 15Q30 8 40 7Q51 7 53 17Z',skin)+
  many(3,j=>{
   const y=10+j*10
   return line('M39 '+(y+2)+'L'+(13+j*4)+' '+(y-2),'#df9066',10)+
    line('M39 '+y+'L'+(13+j*4)+' '+(y-3),skin,10)
  })+line('M38 38L26 37',skin,8))
 const camera=box(-28,-46,23,34,8,ink)+many(2,j=>oval(-16.5,-37+j*16,6,6,'#566279')+
  oval(-16.5,-37+j*16,4,4,'#171f36')+oval(-18,-39+j*16,1.6,1.6,ivory))+oval(2,-36,3.6,3.6,ivory)
 const shell=box(-35,-53,70,108,11,ink)+box(-32,-50,64,101,9,d===1?'#39878a':'#ad83c7')+
  line('M-27 -3V-8M28 -39V-15','#ffffff80',2)+camera+
  (d===1?at(13,-13,.43,star):at(13,-13,.32,flower(ivory,6)))
 return g('',thumbs+shell+fingers,'mobile')
}
// Work from the two grip points back to the shoulders, elbows facing out.
function holdPhone(p,phone,x,px,py,angle,taps){
 const a=angle*rad
 phone.querySelectorAll('.thumb').forEach((thumb,i)=>{
  const side=i?1:-1
  const press=taps[i]
  pose(thumb,'rotate('+(3-36*press)+') translate(0 '+(3*press)+')')
  const dx=side*(px-x+side*46*Math.cos(a)-28*Math.sin(a))-51
  const dy=py+28*Math.cos(a)+side*46*Math.sin(a)-258
  const bend=-Math.acos(Math.max(-1,Math.min(1,(dx*dx+dy*dy-58*58-49*49)/(2*58*49))))
  const angleAtShoulder=Math.atan2(dx,dy)-Math.atan2(49*Math.sin(bend),58+49*Math.cos(bend))
  bendArm(p,i,angleAtShoulder/rad,bend/rad,0)
 })
 pose(phone,'translate('+px+' '+py+') rotate('+angle+')')
}
const bouquet=many(5,i=>g('rotate('+(i-2)*19+')',line('M0 0V-95',green,5)+at(0,-95,.69,flower([red,gold,ivory,'#ec5984','#a78ced'][i],8))))
const surprise=g('',g('',bouquet,'bouquet')+box(-65,-88,130,90,5,red)+box(-11,-88,22,90,1,gold)+
 g('',box(-71,-106,142,26,4,'#ff7660')+box(-12,-106,24,26,2,gold)+line('M0 -106C-85 -110 -40 -180 0 -106C40 -180 85 -110 0 -106',gold,10),'lid'),'parcel')
const lines=['Happy birthday!','Thank you!','Cake later?','Save me a slice!']
function setupAction(n){
 const active=n>=1&&n<=3
 $('main').classList.toggle('interaction',active)
 for(const p of puppets){
  $('#cast').prepend(p.root)
  p.root.removeAttribute('width');p.root.removeAttribute('height');p.root.removeAttribute('x')
  p.root.removeAttribute('y')
 }
 duet.remove()
 if(!active)return
 duet.innerHTML=''
 $('#cast').append(duet)
 for(const p of puppets){p.root.setAttribute('width',300);p.root.setAttribute('height',495);duet.append(p.root)}
 const item=n===1?at(-75,-114,.5,cake)+g('',many(3,i=>line('M'+(-24+i*24)+' -97q-14 -15 0 -30t0 -26','#fffdf2',5)),'steam'):surprise
 const chats=lines.map((s,i)=>g('',box(-125,-25,250,50,24,i%2?'#126a64':'#bd3546')+
 path(i%2?'M91 17L129 32 111 6Z':'M-91 17L-129 32 -111 6Z',i%2?'#126a64':'#bd3546')+
 `<text y="8" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="26" fill="white">${s}</text>`,'chat')).join('')
 duet.insertAdjacentHTML('beforeend',paper(n===2?handset(1)+handset(-1)+chats+
 g('',box(-44,-20,88,40,20,ivory)+many(3,i=>oval(i*22-22,0,6,6,green)),'typing'):g('',item,'carried')+(n===1?g('',many(3,i=>line('M0 '+(i*6)+'q-26 -6 -56 '+(i*7-8),ivory,3)),'breath'):'')+
 many(7,()=>g('',star,'reward'))))
}
// Angles are measured outwards from vertical in each shoulder's local frame.
function bendArm(p,i,upper,lower,wrist){
 const side=i?1:-1
 pose(p.arms[i],'translate('+side*51+' 258) rotate('+(-side*upper)+')')
 pose(p.elbows[i],'translate(0 58) rotate('+(-side*lower)+')')
 pose(p.wrists[i],'translate(0 49) rotate('+(-side*wrist)+')')
 const a=upper*rad,b=(upper+lower)*rad
 const x=150+side*(51+58*Math.sin(a)+49*Math.sin(b))
 const y=258+58*Math.cos(a)+49*Math.cos(b)
 p.strings[i+2].setAttribute('d','M'+x+' -950V'+y)
}
// Solve for the wrist, keeping the palm level under the plate or box.
// Interpolate joint angles so a released arm rests outside the torso.
function reach(p,i,x,y,weight,sway){
 const side=i?1:-1,dx=x*side-51,dy=y-258
 const bend=Math.acos(Math.max(-1,Math.min(1,(dx*dx+dy*dy-58*58-49*49)/(2*58*49))))
 const angle=Math.atan2(dx,dy)-Math.atan2(49*Math.sin(bend),58+49*Math.cos(bend))
 const upper=angle/rad,lower=bend/rad
 const wristGroup=p.wrists[i]
 const grip=ease(weight,.45,.93)
 wristGroup.firstElementChild.style.opacity=1-grip
 wristGroup.lastElementChild.style.opacity=grip
 const wrist=Math.max(-23,Math.min(23,90-upper-lower))
 bendArm(p,i,mix(14+sway,upper,weight),mix(13,lower,weight),weight*wrist)
}
function act(p,x,y,t,walk,lean,handX,handY,weight=1){
 const d=p.dir,s=Math.sin(t*9)
 p.root.setAttribute('x',x-150)
 p.root.setAttribute('y',y)
 pose(p.body,'translate(0 0)')
 pose(p.head,page===2?'translate(0 '+lean+') rotate('+(d*2+Math.sin(t*3)*1.4)+' 0 63)':'rotate('+(d*lean+Math.sin(t*4)*3)+' 0 63)')
 for(const iris of p.irises)pose(iris,'translate('+(page===2?Math.sin(t*5)*1.3:d*3)+' '+(page===2?4:1.5)+')')
 const blink=(t+.45+(d<0?.65:0))%3.1
 for(const eye of p.eyes)pose(eye,'scale(1 '+(blink<.16?.1+Math.abs(blink-.08)*11:1)+')')
 for(let i=0;i<2;i++){
  const side=i?1:-1
  p.strings[i].setAttribute('d','M'+(150+side*48)+' -950V65')
  pose(p.legs[i],'rotate('+(side*s*walk*25-5)+')')
  if(page===2)continue
  if(side===d)reach(p,i,handX-x,handY-y,weight,walk*s*7)
  else bendArm(p,i,13+walk*s*8,12+Math.sin(t*4)*4,4)
 }
}
function exchange(t){
 const isCake=page===1
 const approach=ease(t,.5,4),release=ease(t,5.1,6.35),retreat=ease(t,6.35,8.9)
 const walk=Math.sin(Math.PI*approach)+Math.sin(Math.PI*retreat)
 const bob=-Math.abs(Math.sin(t*9))*walk*12
 const left=170+108*approach-72*retreat,right=730-108*approach+48*retreat
 const blow=isCake?ease(t,7,7.9)-ease(t,8.6,9.4):0
 const cx=left+172+120*retreat-13*blow
 const cy=328-33*ease(t,0,1.4)+bob+13*ease(t,6,8)+Math.sin(t*3)*3
 const take=ease(t,2.65,4)
 const base=cy+(isCake?9:10)
 act(puppets[0],left,bob,t,walk,5,left+109,base,1-release)
 act(puppets[1],right,bob,t,walk,6+blow*10,right-109-13*blow,base,take)
 pose($('.carried'),'translate('+cx+' '+cy+')')
 if(isCake){
  duet.querySelectorAll('.fire').forEach((el,i)=>{
   const k=1-ease(t,7.9-i*.16,8.33-i*.16)
   pose(el,'translate(0 -52) rotate('+(-blow*42)+') scale('+k+') translate(0 52)')
   el.style.transformOrigin='0 0'
   el.style.transformBox='view-box'
  })
  const girl=puppets[1]
  if(blow>.1)for(const eye of girl.eyes)pose(eye,'scale(1 .1)')
  const breath=$('.breath')
  breath.style.opacity=blow
  pose(breath,'translate('+(cx+74)+' '+(cy-116)+')')
  for(const wind of breath.children)wind.setAttribute('stroke-dashoffset',t*110)
  const steam=$('.steam')
  steam.style.opacity=ease(t,8.15,8.48)-ease(t,8.6,9.7)
  pose(steam,'translate('+(-20*(t-8))+' '+(-25*(t-8))+')')
 }else{
  const open=ease(t,7.4,8.55)
  const fall=ease(t,8,9.2)
  pose($('.lid'),'translate('+(-72*open-25*fall)+' '+(-75*open+202*fall)+') rotate('+(-22*open-35*fall)+')')
  $('.lid').style.opacity=1-ease(t,8.35,9.15)
  const bloom=ease(t,8,9.35)
  pose($('.bouquet'),'translate(0 -70) scale('+bloom+')')
 }
 duet.querySelectorAll('.reward').forEach((el,i)=>{
  const u=ease(t,8.4+i*.13,10.8+i*.13)
  pose(el,'translate('+(cx-40-u*(70+i*31))+' '+(cy-102-145*Math.sin(u*Math.PI)+i*9)+') scale('+(Math.sin(u*Math.PI)*.61)+') rotate('+(u*300)+')')
 })
}
function texting(t){
 const turn=Math.min(3,Math.floor(t/2.9)),phase=t-turn*2.9
 const typing=phase<1.25
 const typingBubble=$('.typing')
 typingBubble.style.opacity=typing?1:0
 pose(typingBubble,'translate('+(turn%2?532:368)+' 320)')
 typingBubble.querySelectorAll('ellipse').forEach((dot,i)=>pose(dot,'translate(0 '+5*Math.sin(t*11+i*2)+')'))
 duet.querySelectorAll('.mobile').forEach((phone,i)=>{
  const d=i?-1:1,x=450-d*268,active=turn%2===i&&typing
  const lift=ease(t,0,.64)
  const receive=turn%2!==i?Math.sin(Math.PI*ease(phase,1.48,1.94)):0
  const ping=receive*Math.sin(phase*42)
  // A short burst, a reading pause and a final tap to send.
  const taps=[0,0]
  if(active){
   const beats=turn%2?[.07,.28,.47,.82,1.15]:[.06,.22,.42,.63,.93,1.16]
   beats.forEach((at,j)=>{
    const key=(j+turn)%2
    taps[key]=Math.max(taps[key],1-ease(Math.abs(phase-at),.01,.133))
   })
  }
  const balance=taps[0]-taps[1]
  const px=x+d*3+ping*1.6+balance*.9
  const py=304-16*lift+Math.sin(t*3+i)*1.8+receive*2+Math.max(...taps)*1.4
  const angle=d*2+Math.sin(t*2+i)+ping*2+balance*1.6
  const p=puppets[i]
  act(p,x,0,t,0,4+lift*3+receive*2+balance*.55)
  holdPhone(p,phone,x,px,py,angle,taps)
 })
 duet.querySelectorAll('.chat').forEach((bubble,i)=>{
  const u=ease(t,i*2.9+1.22,i*2.9+1.72)
  const up=ease(t,i*2.9+4.12,i*2.9+4.62)
  const gone=ease(t,i*2.9+7.02,i*2.9+7.52)
  const dir=i%2?1:-1
  pose(bubble,'translate('+(450+dir*mix(268,20,u))+' '+(mix(265,188,u)-76*(up+gone))+') scale('+(u*(1-gone))+')')
 })
}
function renderCast(t){
 if(page===2)texting(t)
 else if(page===1||page===3)exchange(t)
 else for(const p of puppets)perform(p,t)
 trackCaptions(t)
}

