const captions=[
 ['Toby','Phoebe'],['Toby','Phoebe'],['Actually faraway'],
 ["It's the thought that counts"],['Last Christmas','Another Year'],['31','29']
]
const jokes=$('#jokes')
const tips=[]
let layout
function setupCaptions(n){
 const labels=captions[n]
 jokes.innerHTML=labels.map((label,i)=>'<b class="sticker s'+i+'"><span>'+label+'</span></b>').join('')+
 '<svg aria-hidden="true">'+many(2,()=>'<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#fff9e5" stroke-width="7"/><path stroke="#382738" stroke-width="3"/></g>')+'</svg>'
 tips.length=0
 jokes.querySelectorAll('g').forEach(el=>tips.push([...el.children]))
 measureCaptions()
}
function measureCaptions(){
 const w=jokes.clientWidth,h=jokes.clientHeight
 const shared=captions[page].length===1
 const actors=puppets.map(p=>p.root.getBoundingClientRect())
 const stage=duet.isConnected?duet.getBoundingClientRect():null
 const refs=[...jokes.querySelectorAll('b')]
 const top=stage?stage.top:actors[0].top
 const unit=stage?stage.width/900:actors[0].width/300
 const gap=Math.min(46,Math.max(24,h*.046))
 const short=h<480&&w>h
 const row=top-(stage?0:18*unit)-(short?33:gap+(stage?0:10))
 layout={w,shared,refs,stage,actors,unit,row,short}
}
function trackCaptions(t){
 const {w,shared,refs,stage,actors,unit,row,short}=layout
 for(let i=0;i<2;i++){
  const dir=i?-1:1
  const p=puppets[i],a=actors[i]
  const x=stage?stage.left+(Number(p.root.getAttribute('x'))+150)*unit:a.left+a.width/2
  const y=stage?stage.top+(Number(p.root.getAttribute('y'))+14)*unit:a.top+(-Math.abs(Math.sin(t*4.6+(i?1.45:0)))*36+12)*unit
  const tag=refs[shared?0:i]
  const offset=short?47:Math.min(65,w*.092)
  const tx=shared?w/2:Math.max(w*.16,Math.min(w*.84,x-dir*(stage?offset:0)))
  if(!shared||!i)tag.style.transform='translate('+tx+'px,'+row+'px) translate(-50%,-50%)'
  const sx=shared?w/2-dir*Math.min(w*.115,70):tx-dir*8
  const sy=row+8
  const ex=x-dir*unit*(shared? -39:stage?42:0),ey=y
  const dx=ex-sx,dy=ey-sy
  const cx=ex-dx*.32-dir*3,cy=ey-Math.max(10,dy*.58)
  const theta=Math.atan2(ey-cy,ex-cx)
  const size=short?6:Math.min(10,Math.max(7,dy*.33))
  const wing=angle=>'L'+(ex-size*Math.cos(theta+angle))+' '+(ey-size*Math.sin(theta+angle))
  const d='M'+sx+' '+sy+'Q'+cx+' '+cy+' '+ex+' '+ey+wing(.58)+'M'+ex+' '+ey+wing(-.58)
  for(const el of tips[i])el.setAttribute('d',d)
 }
}
function resizeCaptions(){if(layout){measureCaptions();trackCaptions(elapsed)}}
window.addEventListener('resize',resizeCaptions)
new ResizeObserver(resizeCaptions).observe(jokes)
