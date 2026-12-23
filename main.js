const $=s=>document.querySelector(s),root=document.documentElement
for(const [repo,zh,en,course] of [
 ['Parallel-Computing','并行计算','Parallel Computing','CMU 15-418 / 15-618'],
 ['CS231N','计算机视觉','Computer Vision','Stanford CS231n'],
 ['2026-UCAS-DM-note-zjt','离散数学及其应用','Discrete Mathematics','UCAS'],
 ['Probability-Theory-and-Mathematical-Statistics-Note','概率论与数理统计','Probability and Statistics','UCAS']
]) $('#list').insertAdjacentHTML('beforeend',`<a href="https://github.com/flowingchar/${repo}"><span data-en="${en}">${zh}</span><small>${course}</small><svg><use href="#out"/></svg></a>`)
function language(en){
 root.lang=en?'en':'zh-CN'
 document.querySelectorAll('[data-en]').forEach(e=>{
  e.dataset.zh??=e.textContent
  e.textContent=en?e.dataset.en:e.dataset.zh
 })
 $('#lang').textContent=en?'中':'EN'
 $('#theme').ariaLabel=en?'Toggle theme':'切换主题'
}
language(localStorage.lang==='en')
$('#lang').onclick=()=>{language(root.lang!=='en'); localStorage.lang=root.lang}

const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function art(id,markup){
 $(id).innerHTML='<svg aria-hidden="true" viewBox="-180 -80 360 160">'+markup+'</svg>'
}
art('#layers',repeat(3,i=>`<g transform="translate(0 ${30-i*28})"><path fill="var(--tint)" d="M-74 0 0-34 74 0v6L0 40-74 6Z"/><path d="M-74 0 0 34 74 0M0 34v6"/>${repeat(13,j=>`<path opacity=".72" d="M${-74+j*5.29} ${-j*2.43}l74 34"/>`)}<path d="M-60 9v2m6 1v2m6 1v2"/></g>`))
let edges='',nodes=''
for(let i=0;i<4;i++){
 const x=i*52-78,n=[2,4,4,2][i]
 for(let j=0;j<n;j++){
  const y=(j-(n-1)/2)*32
  if(i<3){const m=i===2?2:4
   edges+=repeat(m,k=>`<path opacity=".65" d="M${x} ${y}L${x+52} ${(k-(m-1)/2)*32}"/>`)}
  nodes+=`<circle cx="${x}" cy="${y}" r="6" fill="${(i+j)%3?'var(--tint)':'currentColor'}"/>`
 }
}
art('#graph',edges+nodes)
art('#chaos',repeat(32,i=>`<ellipse transform="rotate(${i*5.625})" rx="70" ry="32" opacity=".67" stroke-width=".95"/>`)+'<path d="M0 0 27-27 52 27" stroke-width="2"/><g fill="currentColor"><circle r="4"/><circle cx="27" cy="-27" r="5"/><circle cx="52" cy="27" r="6"/></g>')

// Rings perpendicular to the tangent of a trefoil curve.
const canvas=$('canvas'),ctx=canvas.getContext('2d'),{sin,cos,PI,hypot}=Math
const rings=[]
for(let i=0;i<270;i++){
 const t=i*2*PI/270,x=sin(t)+2*sin(2*t),y=cos(t)-2*cos(2*t),z=-sin(3*t)
 const dx=cos(t)+4*cos(2*t),dy=-sin(t)+4*sin(2*t),dz=-3*cos(3*t)
 const h=hypot(dx,dy),l=hypot(h,dz),points=[]
 for(let j=0;j<56;j++){
  const a=j*PI/28,u=.72*cos(a),v=.72*sin(a)
  points.push([x-u*dy/h-v*dx*dz/h/l,y+u*dx/h-v*dy*dz/h/l,z+v*h/l])
 }
 rings.push(points)
}
let angle=.34,tilt=.45,drag=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
function draw(){
 const w=canvas.width,h=canvas.height
 ctx.clearRect(0,0,w,h)
 const scale=h/7.6
 ctx.setTransform(scale,0,0,scale,w/2,h*.48)
 ctx.lineWidth=.017
 ctx.strokeStyle=root.classList.contains('dark')?'#ff754bd9':'#ed461cdb'
 const c=cos(angle),s=sin(angle),a=cos(tilt),b=sin(tilt)
 for(const ring of rings){
  ctx.beginPath()
  for(const [x,y,z] of ring){
   const v=y*a-z*b
   ctx.lineTo(x*c-v*s,x*s+v*c)
  }
  ctx.closePath();ctx.stroke()
 }
 ctx.resetTransform()
}
new ResizeObserver(()=>{
 const d=Math.min(devicePixelRatio,2)
 canvas.width=canvas.clientWidth*d; canvas.height=canvas.clientHeight*d; draw()
}).observe(canvas)
function theme(dark){
 root.classList.toggle('dark',dark)
 $('#theme svg').innerHTML=dark?'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/>'
 draw()
}
theme(localStorage.theme==='dark')
$('#theme').onclick=()=>{theme(!root.classList.contains('dark'));localStorage.theme=root.className}
canvas.onpointerdown=e=>{drag=e;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{
 if(!drag)return
 angle+=(e.clientX-drag.clientX)*.01; tilt+=(e.clientY-drag.clientY)*.01;drag=e;draw()
}
canvas.onlostpointercapture=()=>drag=null
let visible=false,last=0
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas)
function frame(t){
 if(!playing)return
 if(t-last>=33){
  if(visible&&!drag){angle+=Math.min(t-last,60)*.000095;draw()}
  last=t
 }
 requestAnimationFrame(frame)
}
function playback(){
 $('#play').innerHTML='<svg viewBox="0 0 24 24">'+(playing?'<path d="M8 5v14m8-14v14"/>':'<path d="M7 5v14l11-7Z"/>')+'</svg>'
 $('#play').ariaLabel=playing?'暂停 / Pause':'播放 / Play'
 if(playing)requestAnimationFrame(frame)
}
$('#play').onclick=()=>{playing=!playing;playback()}
playback()
