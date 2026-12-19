const $=s=>document.querySelector(s)
const red='#e83c47',gold='#ffbf32',ivory='#fff8da',green='#107a65',ink='#272338',skin='#ffbd8b'
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const oval=(x,y,r,h,c,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" ${a}/>`
const path=(d,c,a='')=>`<path d="${d}" fill="${c}" ${a}/>`
const line=(d,c,w=2)=>path(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`)
const g=(t,s,cl='')=>`<g transform="${t}" class="${cl}">${s}</g>`
const at=(x,y,s,c,r=0)=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,c)
const paper=s=>`<g style="filter:drop-shadow(1px 4px 2px #45252438)">${s}</g>`
const svg=(w,h,s,cl='')=>`<svg aria-hidden="true" viewBox="0 0 ${w} ${h}" class="${cl}" preserveAspectRatio="none">${s}</svg>`
const star=path('M0 -25L7 -8 25 -7 11 5 15 23 0 13 -16 23 -12 5 -25 -7 -7 -9Z',gold)+path('M0 -25L0 0 -25 -7 -7 -9Z M0 0L15 23 11 5 25 -7Z','#ffe276')
const sparkle=path('M0 -16Q2 -2 12 0Q2 2 0 16Q-2 2 -12 0Q-2 -2 0 -16',ivory)
const cloud=path('M0 0Q-9 -34 34 -35C33 -85 96 -94 113 -52C149 -79 182 -55 182 -28Q224 -32 230 0Z','#fffbe7')
const both=s=>s+g('translate(1400 0) scale(-1 1)',s)
const curtain=path('M0 0H192Q184 238 69 469Q133 577 153 820H0Z','#ae1c39')+
path('M0 0H157Q146 254 52 461Q100 577 113 820H0Z','#dd3044')+
path('M12 0H98Q113 204 32 444Q66 667 52 820H10Q36 623 9 459Q63 253 12 0','#fa5353')+
line('M192 0Q184 238 69 469Q133 577 153 820','#f1a638',9)+line('M184 0Q176 238 61 469Q125 577 145 820',ivory,3)+
path('M0 442L85 462 76 490 0 468Z',gold)+line('M76 477Q120 476 100 548',gold,6)+oval(100,542,10,11,gold)+path('M100 544L78 597Q101 607 120 599Z',gold)
const swag=path('M0 0H1400V85 Q1170 193 950 87 Q700 170 450 87 Q230 193 0 85Z','#a42037','stroke="#fabc43" stroke-width="9"')+
path('M0 0H1400V70 Q1170 180 950 73 Q700 155 450 73 Q230 180 0 70Z','#e43546')+
both(path('M0 0Q228 161 450 51Q223 201 0 50 M450 51Q561 105 700 84V105Q568 107 450 51','#bb203b')+path('M0 0Q216 110 437 25Q212 134 0 0','#ff6156'))+
path('M450 25Q700 83 950 25Q700 119 450 25','#fa504f')
function scenery(){
 const narrow=matchMedia('(max-aspect-ratio:6/5)').matches
 const k=narrow?0.69:1
 const hang=both([[245,218,1.22],[358,162,.7],[484,198,.85],[590,146,.48]].map(([x,y,s],i)=>at(x,0,1,g('',line('M0 0V'+y,'#92623e',1.6)+paper(at(0,y,s,star,i%2?12:-9)),'swing'))).join(''))
 $('#valance').innerHTML=svg(1400,800,g('scale(1 '+k+')',paper(swag)))
 $('#wings').innerHTML=svg(1400,800,paper(both(g('scale('+(narrow?.54:1)+' 1)',curtain))))
 $('#sky').innerHTML=svg(1400,800,
 paper(at(65,333,1.15,cloud)+at(1070,286,1.12,cloud)+at(320,540,.75,cloud)+at(924,522,.73,cloud)+at(570,705,1.6,cloud))+
 many(81,i=>at(80+i*337%1250,120+i*193%620,.4+i%4*.18,i%4?path('M-3 -8H3V7H-3Z',[red,gold,green,'#f28c9f',ivory][i%5]):g('',sparkle,'glint'),i*137))+
 g('scale(1 '+k+')',hang))
}
scenery()
window.addEventListener('resize',scenery)
const pin=oval(0,0,7,7,'#ba6c32')+oval(0,-1,5,5,'#ffdc84')+oval(-1,-2,2,2,ivory)
function flower(c,n=9,center=gold){
 return many(n,i=>g('rotate('+360*i/n+')',oval(0,-20,n<8?15:10,20,c)+path('M0 -37Q11 -15 0 0','#fff5d83d')))+oval(0,0,13,13,center)+many(7,i=>g('rotate('+i*51+')',oval(0,-8,1.7,2,ivory)))
}
const leaf=path('M0 0Q-38 -35 0 -85Q35 -39 0 0',green)+path('M0 0Q-38 -35 0 -85','#44a673')
const tulip=path('M0 0Q-34 -2 -25 -53L-10 -40 0 -59 12 -40 26 -52Q32 -5 0 0',red)+path('M0 0Q-28 -3 -25 -53Q9 -27 0 0','#ff7165')
function garden(reverse){
 const colors=reverse?['#ff928b',gold,ivory,'#ea426b','#b090ec']:['#ec5053',ivory,gold,'#fc86a7','#9390ee']
 return svg(600,255,paper(many(28,i=>at(i*21,246-i*37%64,1.1+i%4*.34,leaf,i*43%133-66))+
 many(6,i=>at(50+i*94,80+i*73%98,1.24,line('M0 0V128',green,5)+(i%3===1?tulip:flower(colors[i%5],i%2?7:12,'#e98025')),i%2?16:-12))+
 many(19,i=>at(i*32,262,1+i%3*.43,leaf,i*37%120-60))+
 many(9,i=>at(i*69+17,184+i*41%81,1.1+i%3*.33,flower(colors[(i+2)%5],i%3===0?6:11,i%3===0?'#9b4332':gold),i*63))), 'bed'+(reverse?' right':''))
}
$('#flowers').innerHTML=garden(false)+garden(true)
// Draw the two portraits in the same local frame as the neck joint.
function portrait(girl){
 const mirror=s=>s+g('scale(-1 1)',s)
 const pen='#251b32',peach=girl?'#ffdbbd':'#ffc18b'
 const contour=girl?'M-84 -12C-84 46 -50 65 -11 83Q0 88 11 83C56 62 83 42 84 -12L70 -73H-70Z':
 'M-85 -19L-76 27L-61 54L-17 84L13 85L59 55L77 27L84 -20L64 -76H-64Z'
 const base=path(girl?'M-88 47C-125 -38 -81 -111 -7 -110Q108 -113 99 12L86 72L44 66L-62 59Z':
 'M-91 22L-103 -19L-91 -65L-57 -90L71 -87L102 -43L88 26Z',pen)+
 mirror(oval(84,10,14,20,peach,'stroke="#452439" stroke-width="3"')+line('M87 3Q96 -1 88 16','#d57860',3))+
 path(contour,peach,'stroke="#412337" stroke-width="3.5"')
 const shade=girl?path('M-80 -15Q-79 48 -9 82Q-61 47 -60 -14Z','#ffb593')+
 path('M-68 -36Q-13 -19 53 -55L66 -9L44 -34Q10 -4 -68 -12Z','#f6a888'):
 path('M-82 -16L-74 26L-59 53L-16 82L10 83L-30 60L-52 32L-46 26L-67 16L-64 -17Z','#db7658')+
 path('M-60 53L-18 82L-42 56L-56 37Z M-74 21L-48 33L-67 32Z M-68 -18L-9 -6L-15 6L-55 -1Z','#904454')+
 path('M-69 -32L-20 -13L-24 -28L23 -12L18 -32L70 -6L65 -58L-70 -64Z','#e78b5e')+
 many(5,i=>line('M'+(-62+i*4)+' '+(36+2*i)+'l-4 7','#6f3342',1.6))+
 path('M57 29L74 19L60 41L34 61Z','#ffe1a3')
 const iris=girl?
 oval(0,0,14,19,pen)+oval(0,2,11.5,15,'#744877')+oval(0,8,10,8,'#c886af')+
 oval(0,-2,7.4,13,'#261a38')+oval(-5,-7,5.6,6.3,'white')+oval(6,1,2.7,3,'white')+
 at(-3,10,.4,sparkle)+oval(7,10,1.8,1.8,ivory):
 oval(0,0,11,13,pen)+oval(0,1,8.6,10,'#247574')+oval(0,6,7,4,'#86cba3')+
 oval(0,-1,5,9,pen)+oval(-4,-4,3.5,3.5,'white')
 const eyeShape=girl?'M-21 5C-20 -17 5 -25 19 -10Q22 14 4 17Q-13 18 -21 5Z':
 'M-21 2L-1 -7L22 -10Q18 10 3 11Q-11 11 -21 2Z'
 const lid=girl?
 path('M-22 5C-20 -14 1 -26 17 -16L25 -21L22 -14L29 -16L22 -8L29 -8L19 0Q17 -15 4 -14Q-13 -15 -22 5Z',pen)+
 line('M-14 13Q5 23 19 7M15 12L19 15M11 15L14 18',pen,1.7):
 path('M-22 4L-18 -3L0 -11L25 -13L20 -6L-2 -4Z',pen)+
 line('M-14 7Q6 17 19 4M10 13L21 9',pen,2)
 function eye(side){
  const id=(girl?'violet':'jade')+(side>0?'R':'L')
  const shape=path(eyeShape,'#fffdf4','transform="scale('+side+' 1)"')
  return at(side*37,4,1,g('','<clipPath id="'+id+'">'+shape+'</clipPath>'+shape+
    '<g clip-path="url(#'+id+')">'+g('',iris,'iris')+'</g>'+g('scale('+side+' 1)',lid),'pupil'))
 }
 const brows=mirror(girl?
  path('M12 -23Q38 -44 62 -31Q42 -39 15 -19Z','#543045'):
  path('M8 -9L13 -21L49 -36L67 -32L47 -28L22 -12Z M26 -12L58 -29L40 -15Z',pen))
 const blush=mirror(girl?oval(49,32,18,7,'#ff9c91')+oval(58,30,4,2,'#ffe4ca')+
  many(3,i=>line('M'+(38+i*7)+' 28l-4 7','#df6d76',1.5)):
  many(3,i=>line('M'+(47+i*5)+' 27l-5 6','#ad5859',1.5)))
 const glasses=mirror(path(girl?'M5 -7Q6 -16 19 -17Q51 -21 71 -14L69 7Q67 27 41 27Q10 28 7 9Z':
  'M6 -8L69 -16L66 11L57 21L19 21L10 14Z','none','stroke="#2b2037" stroke-width="'+(girl?3.7:4.5)+'" stroke-linejoin="round"')+
  line('M70 -9L87 -12',pen,5)+line('M60 -8L65 -12','#fff9de',2))+
 line('M-6 0Q0 -4 6 0',pen,4)
 const features=girl?
 path('M0 15L-4 26L2 28Z','#ce796d')+line('M-2 26L1 27','#994558',1.5)+
 path('M-17 42Q-4 43 0 41Q6 42 18 40Q1 64 -17 42Z','#963454')+
 path('M-10 47Q2 43 12 46Q1 56 -10 47','#f57e88')+line('M-4 55L3 55','#fff7db',2):
 path('M-5 2L-14 27L1 32L10 26L0 26L-2 8Z','#c56148')+
 line('M-5 11L-12 26L-3 30M5 29L10 26M-24 42L-29 48',pen,2.3)+
 path('M-23 45Q-1 49 25 39Q3 72 -23 45Z','#50223a')+
 path('M-19 46Q-1 49 20 42Q9 54 -11 51Z',ivory)+line('M-5 61L7 60','#a24c49',2.5)
 const hair=girl?
 path('M-86 28C-116 -10 -94 -106 -16 -109Q24 -117 48 -96Q104 -83 91 8L82 50Q80 -9 45 -54Q31 -21 -15 -13Q16 -26 18 -48Q-9 -19 -60 -22L-39 -36Q-71 -27 -75 -7L-68 34L-85 6Z',pen)+
 path('M-85 -43Q-60 -106 27 -97Q-46 -83 -85 -43 M-66 -45Q-44 -78 11 -83Q-13 -58 -66 -45 M46 -86Q84 -74 86 -32Q71 -68 46 -86','#514269')+
 path('M-68 -60L-57 -74L-55 -68L-37 -83L-42 -74L-15 -87L-25 -77Q-50 -69 -68 -52Z','#9983a8')+
 line('M-79 32Q-98 -13 -64 -32M-45 -19Q-3 -26 21 -64M36 -76Q67 -51 77 -9','#573c58',1.9)+
 at(76,-52,.57,flower(ivory,6))+at(56,-65,.49,sparkle)+at(88,-21,.39,sparkle):
 path('M-87 22L-105 -18L-100 -42L-115 -49L-94 -64L-105 -81L-68 -81L-38 -107L-36 -96L8 -118L59 -109L48 -102Q94 -97 92 -65L109 -73L99 -42L108 -28L84 19L76 -23L53 -52L61 -31L23 -53L28 -29L-9 -48L-3 -29L-44 -45L-67 -29L-76 -36Z',pen)+
 path('M-97 -53L-61 -78L-65 -70L-27 -95L-40 -74L9 -105L45 -104L9 -91L25 -93L-23 -68L-17 -78L-56 -55L-51 -63Z M43 -90L78 -81L88 -54L67 -76Z','#37516a')+
 path('M-83 -53L-53 -72L-57 -64L-31 -76L-48 -61L-52 -65Z M-11 -85L17 -100L0 -86Z','#79a59b')+
 path('M-80 -28L-97 -23L-84 -14Z M55 -63L83 -44L71 -46Z','#624064')
 return base+shade+blush+brows+eye(-1)+eye(1)+glasses+features+hair
}

function puppet(girl){
 const shirt=girl?'#166688':'#dc3643'
 const head=portrait(girl)
 function limb(side){
 const sleeve=path('M-19 0Q-19 -19 0 -19Q19 -19 19 0L16 55Q15 72 0 72Q-15 72 -16 55Z',shirt)+line('M-15 46H15',ivory,5)+pin
 const forearm=path('M-13 0C-13 -17 13 -17 13 0Q13 23 9 49Q0 56 -9 49Q-13 26 -13 0',skin)+at(0,0,.72,pin)
 const palm=path('M-9 -2Q-8 -8 8 -2L11 6Q13 15 10 22Q7 28 -4 26Q-11 25 -12 16L-12 12Q-18 15 -18 10Q-17 4 -9 -2Z',skin)+
 line('M-5 21L-5 25M2 22L2 26M-12 12L-8 8','#e39269',1.5)
 const support=path('M-9 -4Q-10 -10 1 -9L13 -10Q17 -21 25 -20Q31 -18 24 -10L38 -10Q47 -10 46 -4Q45 4 31 7L6 10Q-8 11 -9 -4Z',skin)+line('M31 -4H44M29 1H41','#dc9065',1.5)
 const hand=g('translate(0 49)',g('scale('+side+' 1)',palm,'relaxed')+g('scale('+side+' 1) rotate(90)',support,'support'),'wrist')
 return g('translate('+side*51+' 258)',sleeve+g('translate(0 58)',forearm+hand,'elbow'),'arm')
 }
 const leg=path('M-21 0H21V98H-21Z',girl?ivory:'#26465b')+at(0,54,.85,pin)+path('M-21 91Q-6 86 21 92Q42 96 37 115H-21Z',girl?red:'#673538')+line('M-21 115H37',ivory,7)
 const torso=path('M-37 224Q-72 230 -60 278L-63 359Q0 376 63 359L60 278Q72 230 37 224Z',shirt)+
 path('M-34 223Q0 281 34 223',ivory)+path('M-24 222Q0 263 24 222',skin)+
 (girl?path('M-55 320L-89 388Q0 411 89 388L55 320Z','#124967')+many(5,i=>at(-62+31*i,375,.24,flower(ivory,6)))+at(28,279,.4,flower(ivory,6)):
 line('M-60 337Q0 348 60 337',ivory,8)+at(30,277,.53,star))
 const braid=girl?many(7,i=>oval(80+i%2*9,196+17*i,18-i,19,ink))+at(83,305,.42,flower(red,6)):''
 const ropes=[[-52,60],[52,60],[-116,girl?350:303],[116,girl?303:350]].map(([x,y])=>line('M'+(150+x)+' -700V'+y,'#79533e99',1.8)).join('')
 return svg(300,495,g('',ropes,'ropes')+paper(g('',g('translate(150 0)',
 [-1,1].map(i=>g('translate('+i*32+' 351) scale('+i+' 1) rotate(-6)',g('',leg,'leg'))).join('')+
 torso+limb(-1)+limb(1)+braid+at(0,136,1,g('',head,'face'),girl?-6:6)),'bob')),'actor '+(girl?'girl':'boy'))
}
const cake=oval(150,213,143,19,'#187c7d')+oval(150,206,143,18,ivory)+
 path('M37 98H263V194Q150 223 37 194Z','#ef777a')+line('M37 165Q150 191 263 165','#ffe5a6',17)+
 path('M37 97Q150 66 263 97V130Q248 158 229 133Q213 174 190 137Q168 162 149 137Q128 168 108 137Q82 171 69 132Q50 152 37 130Z',ivory)+
 many(5,i=>at(62+44*i,98-(i%2)*5,1,oval(0,0,15,15,red)+at(0,-13,.35,star)))+
 many(3,i=>at(103+i*47,82,1,line('M0 0V-43',[green,red,green][i],13)+many(3,j=>line('M-5 '+(-j*12)+'l10 -6',ivory,4))+g('',path('M0 -52Q-17 -54 0 -84Q17 -54 0 -52',gold)+oval(0,-61,4,8,ivory),'fire')))
$('#cast').innerHTML=puppet(false)+puppet(true)+svg(300,235,paper(cake),'prop')
const gift=path('M-62 0H62V-96H-62Z',red)+path('M-70 -75H70V-106H-70Z','#ff6253')+path('M-10 0V-105H10V0Z',gold)+line('M0 -105C-85 -110 -40 -180 0 -105C40 -180 85 -110 0 -105',gold,10)
const tree=path('M-14 0V-50H14V0Z','#95512f')+many(3,i=>at(0,-24-i*44,1-i*.15,path('M-83 0L0 -110 83 0Q0 20 -83 0',i%2?'#209768':'#09705c')+line('M-55 -28Q0 -3 47 -42',ivory,5)+oval(-39,-21,10,10,red)+oval(21,-26,10,10,gold)))+at(0,-191,.9,star)
const burst=many(14,i=>g('rotate('+i*360/14+')',line('M0 -25V-65',i%2?red:gold,7)+oval(0,-77,4,4,green)))
const props=[cake,'','','',at(137,224,1,tree)+at(225,228,.68,gift),at(80,100,.93,g('',burst,'glint'))+at(215,70,.84,g('',burst,'glint'))+'<text x="150" y="186" text-anchor="middle" font-family="Georgia" font-size="98" font-weight="bold" fill="#d33240" stroke="#fff8da" stroke-width="9" paint-order="stroke">2027</text>']



