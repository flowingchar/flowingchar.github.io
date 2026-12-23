// An exploded isometric model. Coordinates on each plane are in board units.
const ink='var(--blue)', paper='var(--bg)'
function plane(r,y,h,content){
 return `<g transform="translate(285 ${y})">
 <path fill="url(#hatch)" d="M-${r} 0 0 ${r/2} ${r} 0v${h}L0 ${r/2+h} -${r} ${h}Z"/>
 <path d="M0 ${r/2}v${h}"/>
 <g transform="matrix(1 .5 -1 .5 0 ${-r/2})"><rect width="${r}" height="${r}" fill="${paper}"/>${content}</g></g>`
}
function square(x,y,w,h,fill=paper){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
}
function pins(count,size){
 return repeat(4,j=>`<g transform="rotate(${j*90} ${size/2} ${size/2})">`+
 repeat(count,i=>`<path d="M${size*.14+i*size*.72/(count-1)} 0v-10l7-7v-9" /><circle cx="${size*.14+7+i*size*.72/(count-1)}" cy="-26" r="1.7" fill="${ink}"/>`)+'</g>')
}
const device=plane(186,327,10,pins(18,186)+square(8,8,170,170)+
 repeat(4,j=>`<g transform="rotate(${j*90} 93 93)">`+repeat(9,i=>square(17+i*17,13,12,8,ink))+'</g>')+
 square(30,30,126,126,'url(#hatch)')+square(40,40,106,106)+repeat(64,i=>square(47+i%8*11.7,47+Math.floor(i/8)*11.7,9,9,ink)))
const kernel=plane(176,223,12,square(6,6,164,164)+
 repeat(4,j=>`<g transform="rotate(${j*90} 88 88)">`+repeat(13,i=>`<path d="M${15+i*9} 7v14l20 20v14"/>`)+'</g>')+
 square(39,39,98,98,ink)+square(44,44,88,88)+repeat(4,i=>square(49+i%2*41,49+Math.floor(i/2)*41,37,37,'url(#hatch)')))
const user=plane(150,110,7,square(6,6,138,138)+square(6,6,138,15,ink)+
 repeat(3,i=>`<circle cx="${14+i*8}" cy="13" r="2.4" fill="${paper}" stroke="none"/>`)+
 repeat(11,i=>square(16+(i%4)*5,32+9.5*i,[62,85,37,93,53,32,76,60,98,65,25][i],3,ink))+
 square(130,29,5,105)+square(130,30,5,25,ink))
const labels=[['USER',435,65,378,97],['KERNEL',16,185,146,214],['DEVICE',463,260,419,310]]
$('#stack').innerHTML=`<defs><pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="${paper}" stroke="none"/><path d="M0 0V4" stroke="${ink}" stroke-width="2.5"/></pattern></defs>
<g stroke-dasharray="4 5" opacity=".65">${repeat(5,i=>`<path d="M${135+i*75} 90v245"/>`)}</g>
${device}${kernel}${user}
${labels.map(([name,x,y,tx,ty],i)=>`<g class="label" id="l${i}"><path d="M${x+37} ${y+22}V${ty}H${tx}"/><circle cx="${tx}" cy="${ty}" r="4" fill="${ink}"/><rect x="${x}" y="${y}" width="74" height="23"/><text x="${x+37}" y="${y+16}" text-anchor="middle">${name}</text></g>`).join('')}`
const steps=[
 [0,'用户线程提交计算任务','A thread submits work'],
 [1,'内核通知设备，线程阻塞等待','The kernel dispatches work. The thread blocks.'],
 [2,'设备完成计算，触发中断','The device signals completion'],
 [1,'内核唤醒线程，等待调度','The thread wakes and waits for CPU time'],
 [0,'线程重新获得 CPU，读取结果','The thread runs again and reads the result']
]
const trace=[[183,134],[151,245],[121,339],[411,247],[383,136]]
const signal=document.createElementNS('http://www.w3.org/2000/svg','g')
signal.innerHTML='<circle class="signal" r="7"/><circle class="pulse" r="9"/>'
$('#stack').append(signal)
let index=0,timer
function moveSignal(){
 const [x,y]=trace[index]
 const target='translate('+x+'px,'+y+'px)'
 signal.style.transition=timer&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'transform .7s ease-in-out':'none'
 signal.style.transform=target
}
function step(n){
 index=(n+steps.length)%steps.length
 moveSignal()
 const [active,zh,en]=steps[index]
 document.querySelectorAll('.label').forEach((node,i)=>node.classList.toggle('active',i===active))
 $('#phase').textContent=(index+1)+'/5  '+(root.lang==='en'?en:zh)
}
function play(on){
 clearInterval(timer)
 timer=on?setInterval(()=>step(index+1),4200):null
 $('.pulse').style.animationPlayState=on?'running':'paused'
 if(!on)moveSignal()
 $('#play').innerHTML='<svg viewBox="0 0 24 24">'+(on?'<path d="M8 5v14m8-14v14"/>':'<path d="M7 5v14l11-7Z"/>')+'</svg>'
 $('#play').ariaLabel=on?'暂停 / Pause':'播放 / Play'
}
$('#play').onclick=()=>play(!timer)
$('#prev').onclick=()=>{play(false);step(index-1)}
$('#next').onclick=()=>{play(false);step(index+1)}
$('#lang').addEventListener('click',()=>step(index))
step(0)
play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
