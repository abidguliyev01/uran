(()=>{
const fmt=n=>String(n).padStart(2,'0')
function summary(){
 document.querySelector('.footgrid>div:nth-child(3) em').textContent=mine()?'Your tools':'Demo tools'
 document.querySelector('.footgrid>div:nth-child(3) a[href="#report"]').textContent=mine()?'Reports':'Sample report'
 document.querySelector('.footgrid .btn').textContent=mine()?'My findings':'Explore demo'
 const rows=space.records,total=rows.length,pending=rows.filter(f=>!f.reviewed).length
 const max=Math.max(0,...rows.map(f=>Number(f.score)||0))
 $('summary').innerHTML='<div><em>'+ (mine()?'Personal workspace':'Interactive demo')+'</em><strong>'+title()+'</strong></div>'+[['Findings',fmt(total)],['Awaiting review',fmt(pending)],['Highest CVSS',rows.some(f=>f.score)?max.toFixed(1):'—']].map(([label,v])=>'<div><em>'+label+'</em><strong>'+v+'</strong></div>').join('')+'<svg viewBox="0 0 165 44" aria-label="Severity scores in record order" role="img">'+rows.slice(0,30).map((f,i)=>'<rect x="'+(i*165/Math.min(total,30))+'" y="'+(42-Number(f.score)*4)+'" width="'+(140/Math.min(total,30))+'" height="'+(Number(f.score)*4+2)+'" fill="'+(f.reviewed?'#73736b':'#fa501e')+'"/>').join('')+'</svg>'
}
window.addEventListener('uran-render',summary);summary()
const stages=[
 ['Define the scope','Keep authorized assets, exclusions and reporting requirements beside your notes.','Program rules','Atlas Cloud','Sample records only'],
 ['Connect the evidence','Link observations to a record. Separate what the log shows from what remains uncertain.','Evidence · M-12','Access after removal','09:00 removed  /  09:15 viewed'],
 ['Check for gaps','Ask the reporting guide to identify missing fields. Review the impact yourself.','Guide · UR-106','Review pending','Check impact before sign-off'],
 ['Prepare the report','Edit the disclosure and export Markdown for private delivery. You decide when to share it.','Report · UR-106','Disclosure draft','Markdown  /  Private export']
]
const coords=[[74,148],[198,76],[332,155],[466,96]]
const paths=['M0 148H74','M74 148H126V76H198','M198 76H264V155H332','M332 155H404V96H466']
let step=0,running=!motion.matches,view=false,started=0,raf
$('stages').innerHTML=stages.map(([label,desc],i)=>'<button data-stage="'+i+'"><em>'+fmt(i+1)+'</em><span>'+label+'<small>'+desc+'</small></span><b>+</b><progress value="0" max="1"></progress></button>').join('')
function stage(n){
 step=n
 document.querySelectorAll('[data-stage]').forEach((el,i)=>{
 el.setAttribute('aria-expanded',i===step)
 el.querySelector('b').textContent=i===step?'−':'+'
 el.querySelector('progress').value=0
 })
 $('stageCount').textContent=fmt(n+1)+' / 04'
 const [,,label,head,note]=stages[n]
 $('readout').innerHTML='<em>'+label+'</em><strong>'+head+'</strong><span>'+note+'</span>'
 const [x,y]=coords[n]
 const link='M'+x+' '+y+' V228 H270 V290'
 const active=paths.slice(0,n+1).join(' ')+link
 $('circuit').innerHTML='<path class="wire" d="'+paths.join(' ')+'H540"/><path class="wire faint" d="M126 148 V205H55 M264 76V30H383 M404 155V195H504"/><path class="beam halo" d="'+active+'"/><path class="beam" d="'+active+'"/><path class="pulse" pathLength="100" d="'+active+'"/>'+coords.map(([a,b],i)=>'<g transform="translate('+a+' '+b+')" class="'+(i===n?'on':'')+'"><rect x="-19" y="-19" width="38" height="38"/><text y="5" text-anchor="middle">'+fmt(i+1)+'</text></g>').join('')
 cycle()
}
function cycle(){
 cancelAnimationFrame(raf)
 $('autoplay').textContent=running?'Pause sequence':'Play sequence'
 $('workflow').classList.toggle('frozen',!running||!view)
 if(!view||!running)return
 const progress=document.querySelector('[aria-expanded=true][data-stage] progress')
 started=performance.now()-progress.value*6500
 function tick(now){progress.value=Math.max(0,(now-started)/6500);if(progress.value>=1)stage((step+1)%4);else raf=requestAnimationFrame(tick)}
 raf=requestAnimationFrame(tick)
}
$('stages').onclick=e=>{let b=e.target.closest('button');if(b){running=false;stage(+b.dataset.stage)}}
$('autoplay').onclick=()=>{running=!running;cycle()}
stage(0)
new IntersectionObserver(([e])=>{view=e.isIntersecting;cycle()},{threshold:.1}).observe($('workflow'))
let byStatus=false
function rank(){
 const rows=demo.records.filter(f=>f.score).slice().sort((a,b)=>(byStatus?Number(a.reviewed)-Number(b.reviewed):0)||b.score-a.score)
 $('ranking').innerHTML=rows.map(f=>'<button data-row="'+esc(f.id)+'"><span>'+esc(f.title)+'<small>'+esc(f.id.slice(0,11))+' · '+(f.reviewed?'Reviewed':'Pending')+'</small></span><svg aria-hidden="true" viewBox="0 0 200 15">'+Array.from({length:40},(_,i)=>'<rect x="'+i*5+'" width="3.6" height="15" fill="'+(i<Math.round(f.score*4)?'#ff7444':'#363631')+'"/>').join('')+'</svg><b>'+esc(f.score)+'</b></button>').join('')||'<p>No scored records in the demo.</p>'
 $('order').textContent=byStatus?'Sort by score':'Sort by status'
}
$('order').onclick=()=>{byStatus=!byStatus;rank()}
$('ranking').onclick=e=>{const el=e.target.closest('button');if(!el||mine())return;current=demo.records.find(f=>f.id===el.dataset.row);inspect()}
$('scores').onclick=()=>pop('Reading the scores','<p>CVSS is a severity scale from 0 to 10. The demo uses fictional values. Each orange bar represents the score entered for one finding. Review status is tracked separately.</p><a class="control" href="https://www.first.org/cvss/" target="_blank" rel="noopener noreferrer">CVSS reference</a>')
rank()
window.addEventListener('uran-render',()=>{if(!mine())rank()})
const peers={
 uran:['Organize existing evidence, flag missing details and prepare a disclosure for human review.','#demo','Try the demo'],
 Trident:['Trident presents application testing, pull request review and cloud security in one platform. uran focuses on documenting findings after review.','https://trident.security/','Visit Trident'],
 XBOW:['XBOW emphasizes validating vulnerabilities and retesting fixes. uran helps researchers turn their own observations into a report.','https://xbow.com/','Visit XBOW'],
 Parameter:['Parameter describes AI testing for software releases. uran organizes evidence and disclosure drafts for researchers.','https://www.parameter.ai/','Visit Parameter']
}
function peer(name){
 const [desc,url,label]=peers[name]
 document.querySelectorAll('[data-peer]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.peer===name))
 $('peerText').innerHTML='<p>'+desc+'</p><a href="'+url+'" '+(url[0]==='#'?'':'target="_blank" rel="noopener noreferrer"')+'>'+label+'</a>'
}
document.querySelector('.peers').onclick=e=>{const b=e.target.closest('button');if(b)peer(b.dataset.peer)}
peer('uran')
const info={
 privacy:['Privacy','Your workspace stays in this tab. Reloading clears all changes. Use only redacted notes.','You can export a Markdown report before leaving. No account is needed.'],
 terms:['Terms of use','Use uran only for work you have permission to document. Using this site grants no permission to test third-party systems. Keep credentials, personal information and confidential material out of this public beta.','Review drafts and generated summaries yourself. Keep your own export of important records. Demo scores and examples are fictional.'],
 licenses:['Open-source credits','Geist and Geist Mono are distributed under the SIL Open Font License. Social and AI service icons come from Simple Icons. All trademarks belong to their owners. No endorsement is implied.','<a href="geist-license.txt">Geist license</a> · <a href="geist-mono-license.txt">Geist Mono license</a> · <a href="https://simpleicons.org/">Simple Icons</a>']
}
const publicURL=new URL('.',location.href).href
document.querySelector('.end').addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.id==='trust')security()
 if(b.dataset.info){const [label,a,c]=info[b.dataset.info];pop(label,'<p>'+a+'</p><p>'+c+'</p>')}
 if(b.id==='share'){try{await navigator.clipboard.writeText(publicURL);notify('Public link copied')}catch{pop('Share uran','<p>'+esc(publicURL)+'</p>')}}

})
function theme(){document.querySelector('header').classList.toggle('pinned',scrollY>45)}
window.addEventListener('scroll',theme,{passive:true});theme()
const ascii=$('ascii'),ink=ascii.getContext('2d')
let pixels=[],stamp=0,show=false,anim
function buildLetters(){
 const source=document.createElement('canvas'),pen=source.getContext('2d')
 source.width=200;source.height=48
 pen.font='bold 80px Geist, Arial';pen.textBaseline='alphabetic'
 pen.scale(196/pen.measureText('uran').width,1);pen.fillText('uran',0,46)
 const bits=pen.getImageData(0,0,200,48).data
 pixels=[]
 for(let i=0;i<9600;i++)if(bits[4*i+3]>100)pixels.push([i%200,Math.floor(i/200)])
 ascii.width=2000;ascii.height=480;ink.font='bold 12px monospace';paint(0)
}
function paint(now){
 if(!pixels.length)return
 ink.clearRect(0,0,2000,480)
 for(let [x,y] of pixels){
 const v=Math.sin(x*.045-y*.09-now*.0014),w=(v+1)*.5
 ink.fillStyle=w>.83?'#ff8b59':'#ff602b'
 ink.globalAlpha=(.64+.36*w)*(1-.5*y/48)
 ink.fillText(':+*#%@'[Math.min(5,Math.floor(w*6))],x*10,y*10+10)
 }
}
function loop(t){if(t-stamp>95){paint(t);stamp=t}if(show&&!motion.matches)anim=requestAnimationFrame(loop)}
document.fonts.ready.then(buildLetters)
new IntersectionObserver(([e])=>{show=e.isIntersecting;cancelAnimationFrame(anim);if(show)loop(performance.now())}).observe(ascii)
motion.addEventListener('change',()=>{if(motion.matches){running=false;cycle();paint(0)}})
})()

