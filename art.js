// A layered field of projected contour lines. One loop only while the hero is visible.
const motion=matchMedia('(prefers-reduced-motion: reduce)')
;(()=>{
 const canvas=document.getElementById('terrain'),ctx=canvas.getContext('2d')
 const toggle=document.getElementById('pause')
 let w,h,active=false,playing=!motion.matches,raf,phase=0,last=0,mx=0,my=0,tx=0,ty=0
 const {sin,cos,exp,pow,abs}=Math
 function paint(){
 if(!w||!h)return
 ctx.clearRect(0,0,w,h)
 const compact=w<700
 const count=compact?43:75
 const points=Math.ceil(w/5)
 for(let layer=0;layer<2;layer++){
 for(let j=0;j<count;j++){
 let t=j/count
 ctx.beginPath()
 const z=phase*(layer?-.8:1)
 for(let k=0;k<=points;k++){
 let x=k/points,u=x+mx*.028*t
 const side=pow(abs(2*u-1),2.3)
 const envelope=exp(-pow((u-.074-.045*sin(z*.6+t*3))/.145,2))*.78+exp(-pow((u-.955+.046*sin(z*.7+t*2))/.15,2))
 const wave=.5*sin(12*u+z+t*5)+.22*cos(19*u-z*.3+t*4)+.17*sin(27*u+z+t*3)
 const amp=compact?.39:1
 let y=.84+t*.34-amp*(envelope*(layer?.38:.52)*(1-t*.54)+side*(layer?.24:.22)*wave+side*.11*(1-t)+my*.08*side)
 if(layer)y+=.03+.10*sin(u*13+t*3.1+phase*.6)
 ctx.lineTo(x*w,h*y)
 }
 ctx.strokeStyle=layer?'#181812':'#f3460c'
 ctx.lineWidth=layer?.78:1.04
 ctx.globalAlpha=layer?.22+.39*t:.3+.68*t
 ctx.stroke()
 }
 }
 ctx.globalAlpha=1
 }
 function run(now){
 if(now-last>32){phase+=Math.min(65,now-last)*.0004;last=now;mx+=(tx-mx)*.075;my+=(ty-my)*.075;paint()}
 raf=requestAnimationFrame(run)
 }
 function sync(){
 cancelAnimationFrame(raf)
 toggle.textContent=playing?'Ⅱ':'▶'
 toggle.setAttribute('aria-label',playing?'Pause animation':'Play animation')
 if(playing&&active&&!document.hidden)raf=requestAnimationFrame(run)
 }
 canvas.parentElement.addEventListener('pointermove',e=>{let b=canvas.getBoundingClientRect();tx=(e.clientX-b.left)/w-.5;ty=(e.clientY-b.top)/h-.5})
 canvas.parentElement.onpointerleave=()=>{tx=ty=0}
 toggle.onclick=()=>{playing=!playing;sync()}
 new ResizeObserver(()=>{w=canvas.clientWidth;h=canvas.clientHeight;let r=Math.min(2,devicePixelRatio);canvas.width=w*r;canvas.height=h*r;ctx.setTransform(r,0,0,r,0,0);paint()}).observe(canvas)
 new IntersectionObserver(([e])=>{active=e.isIntersecting;sync()}).observe(canvas)
 motion.addEventListener('change',()=>{playing=!motion.matches;sync()})
 document.addEventListener('visibilitychange',sync)
})()
