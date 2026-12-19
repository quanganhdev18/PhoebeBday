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
function puppet(girl){
 const shirt=girl?'#166688':'#dc3643'
 const hair=girl?path('M-95 10Q-105 -109 0 -106Q111 -107 94 18Q68 -2 46 -56Q10 -16 -79 -11L-85 25Z',ink):
 path('M-95 19Q-116 -27 -97 -64L-114 -61Q-99 -81 -69 -90L-80 -99Q-47 -100 -24 -110Q46 -136 88 -83L98 -88L95 -68Q118 -44 93 14L78 -20Q49 -23 19 -61L31 -30Q-3 -34 -27 -54L-22 -35Q-62 -23 -78 -25Z',ink)
 const eye=g('',oval(0,1,6,9,ink)+oval(2,-3,2.4,2.4,'white'),'pupil')+line('M-14 -22Q0 -30 12 -23',ink,4)+oval(0,24,16,8,'#f98976')+
 path('M-32 -10Q-32 -17 -24 -17H24Q34 -17 32 -9L30 9Q29 21 13 21H-10Q-30 21 -31 7Z','#ffffff23','stroke="#312838" stroke-width="5"')+line('M-24 -3L-17 -10','#ffffffac',3)
 const head=oval(0,-6,100,99,ink)+oval(-87,14,17,19,skin)+oval(87,14,17,19,skin)+oval(0,3,87,84,skin)+hair+
 line(girl?'M-70 -52Q-49 -86 -6 -87':'M-67 -63Q-46 -84 -6 -87','#4b4150',7)+
 at(-39,6,1,eye)+at(39,6,1,eye)+line('M-7 2Q0 -3 7 2M-71 0L-90 -5M71 0L90 -5',ink,5)+
 path('M-17 41Q0 47 17 41Q14 60 0 60Q-14 60 -17 41','#822e35')+path('M-11 55Q0 48 11 55Q0 65 -11 55','#ff7976')+
 (girl?at(76,-47,.57,flower(ivory,6)): '')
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



