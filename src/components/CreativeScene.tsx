import {useEffect,useRef,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion'

const captions=['An idea worth exploring.','A design with direction.','Software taking shape.','Ready for the real world.']

/** A lightweight projected sphere. It pauses when off-screen or motion is reduced. */
export default function CreativeScene(){
  const canvas=useRef<HTMLCanvasElement>(null)
  const scene=useRef<HTMLDivElement>(null)
  const reduced=usePrefersReducedMotion()
  const [chapter,setChapter]=useState(0)
  useEffect(()=>{
    if(reduced)return
    const timer=window.setInterval(()=>setChapter(value=>(value+1)%captions.length),3600)
    return ()=>clearInterval(timer)
  },[reduced])
  useEffect(()=>{
    const element=canvas.current,container=scene.current
    if(!element||!container)return
    const context=element.getContext('2d')
    if(!context)return
    let width=0,height=0,frame=0,visible=true,last=0,phase=.25
    let pointer={x:0,y:0},smooth={x:0,y:0}
    const points=Array.from({length:78},(_,i)=>{
      const y=1-(i/77)*2,radius=Math.sqrt(1-y*y),angle=i*Math.PI*(3-Math.sqrt(5))
      return {x:Math.cos(angle)*radius,y,z:Math.sin(angle)*radius}
    })
    let colors={sage:'',peach:'',ink:''}
    const palette=()=>{const css=getComputedStyle(document.documentElement);colors={sage:css.getPropertyValue('--color-amber').trim(),peach:css.getPropertyValue('--peach').trim(),ink:css.getPropertyValue('--color-text').trim()}}
    palette()
    const themeObserver=new MutationObserver(()=>{palette();paint()});themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['class']})
    const paint=()=>{
      context.clearRect(0,0,width,height)
      const radius=Math.min(width,height)*.355,cx=width*.5,cy=height*.47
      const ay=phase+smooth.x*.45,ax=.38+smooth.y*.25
      const projected=points.map(point=>{
        const x=point.x*Math.cos(ay)+point.z*Math.sin(ay),z=-point.x*Math.sin(ay)+point.z*Math.cos(ay)
        const y=point.y*Math.cos(ax)-z*Math.sin(ax),depth=point.y*Math.sin(ax)+z*Math.cos(ax),scale=1/(1-depth*.23)
        return {x:cx+x*radius*scale,y:cy+y*radius*scale,depth,scale}
      })
      for(let i=0;i<projected.length;i++){
        const p=projected[i]
        for(let j=i+1;j<projected.length;j++){
          const a=points[i],b=points[j],distance=Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)
          if(distance>.49)continue
          const q=projected[j]
          context.globalAlpha=.07+((p.depth+q.depth+2)/4)*.22
          context.strokeStyle=colors.sage;context.lineWidth=.75
          context.beginPath();context.moveTo(p.x,p.y);context.lineTo(q.x,q.y);context.stroke()
        }
      }
      for(let i=0;i<projected.length;i++){
        const p=projected[i]
        context.globalAlpha=.25+(p.depth+1)*.3
        context.fillStyle=i%9===0?colors.peach:colors.sage
        context.beginPath();context.arc(p.x,p.y,(i%9===0?3:1.8)*p.scale,0,Math.PI*2);context.fill()
      }
      context.globalAlpha=1
      // Orbiting sparks make the movement legible without a heavy 3D library.
      for(let i=0;i<3;i++){
        const angle=-phase*(1+i*.16)+i*2.1
        const x=cx+Math.cos(angle)*radius*1.22,y=cy+Math.sin(angle)*radius*.61
        context.fillStyle=i===1?colors.peach:colors.sage
        context.beginPath();context.arc(x,y,i===1?5:3,0,Math.PI*2);context.fill()
      }
    }
    const resize=()=>{const box=container.getBoundingClientRect();width=box.width;height=box.height;const ratio=Math.min(devicePixelRatio||1,2);element.width=Math.round(width*ratio);element.height=Math.round(height*ratio);context.setTransform(ratio,0,0,ratio,0,0);paint()}
    const observer=new ResizeObserver(resize);observer.observe(container)
    const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting});visibility.observe(container)
    const move=(event:PointerEvent)=>{if(event.pointerType!=='mouse')return;const box=container.getBoundingClientRect();pointer={x:(event.clientX-box.left)/box.width-.5,y:(event.clientY-box.top)/box.height-.5}}
    const leave=()=>{pointer={x:0,y:0}}
    container.addEventListener('pointermove',move);container.addEventListener('pointerleave',leave)
    const tick=(time:number)=>{const elapsed=Math.min((time-last)/1000,.04);last=time;if(visible&&!document.hidden){if(!reduced)phase+=elapsed*.23;smooth.x+=(pointer.x-smooth.x)*.055;smooth.y+=(pointer.y-smooth.y)*.055;paint()}if(!reduced)frame=requestAnimationFrame(tick)}
    resize();if(!reduced)frame=requestAnimationFrame(tick)
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();visibility.disconnect();themeObserver.disconnect();container.removeEventListener('pointermove',move);container.removeEventListener('pointerleave',leave)}
  },[reduced])
  return <div className="creative-scene" ref={scene}>
    <div className="creative-halo" aria-hidden="true"/>
    <canvas ref={canvas} aria-hidden="true" className="creative-canvas"/>
    <div className="creative-orbit orbit-a" aria-hidden="true"/><div className="creative-orbit orbit-b" aria-hidden="true"/>
    <span className="scene-coordinate">A LITTLE IMAGINATION. A LOT OF POSSIBILITY.</span>
    <div className="scene-core"><span className="scene-core-icon" aria-hidden="true">✳</span><strong>Ideas into<br/><em>possibilities.</em></strong><span>DESIGN · BUILD · BRING TO LIFE</span></div>
    <div className="scene-chip chip-idea"><span>✧</span><div><strong>It starts with a spark.</strong><small>Your idea, our next conversation.</small></div></div>
    <div className="scene-chip chip-build"><span>⌘</span><div><strong>Made to do more.</strong><small>Thoughtful software, real purpose.</small></div></div>
    <div className="scene-caption" aria-hidden="true"><span className="scene-caption-dot"/><AnimatePresence mode="wait"><motion.span key={reduced?0:chapter} initial={{opacity:0,y:reduced?0:9}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-9}} transition={{duration:.3}}>{captions[reduced?0:chapter]}</motion.span></AnimatePresence></div>
    <span className="scene-hint">{reduced?'BUILT WITH CARE':'MOVE YOUR POINTER. WATCH IT RESPOND.'}</span>
  </div>
}
