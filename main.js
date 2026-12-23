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

function theme(dark){
 root.classList.toggle('dark',dark)
 $('#theme svg').innerHTML=dark?'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z"/>'
}
theme(localStorage.theme==='dark')
$('#theme').onclick=()=>{theme(!root.classList.contains('dark'));localStorage.theme=root.className}
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit'})
function tick(){$('time').textContent=clock.format(new Date())}
tick()
setInterval(tick,1000)
