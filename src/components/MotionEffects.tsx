import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion'
import {useEffect} from 'react'
import {motion,useScroll,useSpring} from 'framer-motion'

export default function MotionEffects(){
  const reduced=usePrefersReducedMotion()
  const {scrollYProgress}=useScroll()
  const progress=useSpring(scrollYProgress,{stiffness:120,damping:30,restDelta:.001})
  useEffect(()=>{
    if(reduced||!('IntersectionObserver' in window))return
    const elements=[...document.querySelectorAll('main > section:not(.hero-section) h2, .hero-principles > div, .section-label')]
    elements.forEach(element=>element.classList.add('scene-reveal'))
    const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('scene-visible');observer.unobserve(entry.target)}},{threshold:.15})
    elements.forEach(element=>observer.observe(element))
    return ()=>{observer.disconnect();elements.forEach(element=>element.classList.remove('scene-reveal','scene-visible'))}
  },[reduced])
  return reduced?null:<motion.div className="reading-progress" style={{scaleX:progress}} aria-hidden="true"/>
}
