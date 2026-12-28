(()=>{
const menu=$('platformMenu'),dropdown=$('destinations'),holder=menu.parentElement
function open(v){menu.setAttribute('aria-expanded',v);dropdown.hidden=!v}
holder.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>800)open(true)}
holder.onpointerleave=()=>{if(!holder.contains(document.activeElement)||document.activeElement===menu)open(false)}
menu.onclick=e=>open(e.detail&&matchMedia('(hover:hover)').matches&&innerWidth>800?true:dropdown.hidden)
holder.onfocusout=e=>{if(!holder.contains(e.relatedTarget))open(false)}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!dropdown.hidden){open(false);menu.focus()}else{$('menu').classList.remove('open');$('burger').setAttribute('aria-expanded','false')}}})
document.addEventListener('click',e=>{if(!menu.contains(e.target))open(false)})
const tasks=[...document.querySelectorAll('[data-task]')]
let playing=!motion.matches,seen=false,index=0,elapsed=0,raf,previousTime,record=demo.records[0]
const screen=$('stagePreview')
const replay=$('replay')
function gauge(score){
 return '<svg class="dial" viewBox="0 0 84 78" role="img" aria-label="CVSS '+esc(score)+'"><circle cx="42" cy="42" r="34" pathLength="100"/><circle cx="42" cy="42" r="34" pathLength="100" stroke-dasharray="'+(Number(score)*7.5)+' 100"/><text x="42" y="46">'+esc(score||'—')+'</text><text x="42" y="65">CVSS</text></svg>'
}
function show(task){
 index=task;elapsed=0
 tasks.forEach((b,i)=>{b.setAttribute('aria-pressed',i===task);b.querySelector('progress').value=0})
 const f=record
 if(!f){screen.innerHTML='<p>Add a finding to start a review.</p><a href="#demo">Open demo</a>';return}
 const head='<div class="recordTop"><div><em>'+esc(f.id.slice(0,10))+' &nbsp; / &nbsp; '+esc(f.severity)+'</em><h3>'+esc(f.title)+'</h3></div>'+gauge(f.score)+'</div>'
 const mini=demo.records.slice(0,3).map((r,i)=>'<button data-example="'+i+'" aria-pressed="'+(f===r)+'">'+esc(r.id.slice(0,9))+'</button>').join('')
 const pages=[
 '<div class="cardPaper"><em>Evidence</em><p>'+esc(f.note)+'</p><div class="proofline"><b></b><b></b><b></b></div></div>',
 '<div class="cardPaper"><em>Report guide · What’s missing?</em><p>'+esc(guide('what is missing',f))+'</p></div>',
 '<div class="cardPaper"><em>Disclosure draft</em><p>'+esc(f.draft||f.impact||'Impact needs evidence')+'</p></div>'
 ]
 screen.innerHTML='<div class="present">'+head+pages[task]+'</div><div class="choose"><div>'+mini+'</div><a href="'+['#demo','#chat','#report'][task]+'">'+['Inspect evidence','Ask the guide','Edit draft'][task]+'</a></div>'
}
function loop(t){
 elapsed+=Math.min(90,t-previousTime);previousTime=t
 if(elapsed>=6700)show((index+1)%3)
 tasks[index].querySelector('progress').value=elapsed/6700
 raf=requestAnimationFrame(loop)
}
function update(){
 cancelAnimationFrame(raf)
 replay.textContent=playing?'Ⅱ  Pause':'▷  Play'
 replay.setAttribute('aria-label',playing?'Pause preview':'Play preview')
 if(playing&&seen&&!document.hidden){previousTime=performance.now();raf=requestAnimationFrame(loop)}
}
function choose(n){playing=false;update();show(n)}
tasks.forEach((b,i)=>b.onclick=()=>choose(i))
screen.onclick=e=>{
 const b=e.target.closest('[data-example]')
 if(b){record=demo.records[+b.dataset.example];choose(index);screen.querySelector('[data-example="'+b.dataset.example+'"]').focus({preventScroll:true})}
 if(e.target.closest('a')&&record&&!mine()){
 current=record
 if(index===0){e.preventDefault();choose(0);inspect()}
 }
}
replay.onclick=()=>{playing=!playing;update()}
new IntersectionObserver(([e])=>{seen=e.isIntersecting;update()},{threshold:.15}).observe(screen)
motion.addEventListener('change',()=>{playing=!motion.matches;update()})
document.addEventListener('visibilitychange',update)
document.querySelector('.studio').onfocusin=e=>{if(e.target!==replay&&e.target.matches(':focus-visible')){playing=false;update()}}
const paths={
 demo:'M4 5h16v14H4zM4 10h16M9 10v9',program:'M12 3l8 3v6q0 6-8 9-8-3-8-9V6zM9 12l2 2 4-5',activity:'M2 12h5l3-7 4 14 3-7h5',report:'M5 3h10l4 4v14H5zM9 11h6M9 15h6',chat:'M3 4h18v13H9l-5 4v-4H3zM7 9h10M7 12h6',usage:'M5 20v-6m7 6V4m7 16V9'}
function enrich(){
 record=demo.records.find(f=>f.id===record?.id)||demo.records[0]
 show(index)
 if(!document.body.classList.contains('full'))return
 document.querySelectorAll('[data-tab]').forEach(b=>b.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[b.dataset.tab]+'"/></svg>'))
 panel.dataset.view=tab
 if(tab==='demo'){
 const totals=[['All findings',space.records.length],['Needs review',space.records.filter(f=>!f.reviewed).length],['Reviewed',space.records.filter(f=>f.reviewed).length]]
 const filters=document.createElement('div')
 filters.className='quickFilters'
 filters.innerHTML=totals.map(([label,value],i)=>'<button aria-pressed="'+(i===0)+'" data-quick="'+i+'"><span>'+label+'</span><strong>'+String(value).padStart(2,'0')+'</strong></button>').join('')
 panel.querySelector('table').before(filters)
 const sync=()=>filters.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===$('review').selectedIndex))
 filters.onclick=e=>{const b=e.target.closest('button');if(!b)return;$('review').selectedIndex=Number(b.dataset.quick);if(!+$('review').selectedIndex){$('severity').selectedIndex=0;$('search').value=''}sync();filter()}
 $('review').addEventListener('input',sync)
 }
 if(tab==='report'&&current){
 const area=$('draft'),split=document.createElement('div')
 split.className='reportSplit';area.before(split);split.append(area)
 const notes=document.createElement('section')
 notes.innerHTML='<em>Source evidence</em><p>'+esc(current.note)+'</p><em>Impact</em><p>'+esc(current.impact||'Needs evidence')+'</p><em>Remediation</em><p>'+esc(current.fix||'Pending')+'</p>'
 split.append(notes)
 const hint=panel.querySelector('label[for=draft]')
 const initial=hint.textContent
 area.addEventListener('input',()=>{hint.textContent=initial+' · Unsaved'})
 }
}
window.addEventListener('uran-render',enrich)
enrich()
})()
