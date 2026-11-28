import {useEffect,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion'
import {CAC_NUMBER} from '../data/content'
import CreativeScene from './CreativeScene'

const headlines=['Thoughtfully built.','Made to move you.','Ready for real life.']
export default function Hero(){
  const reduced=usePrefersReducedMotion()
  const [headline,setHeadline]=useState(0)
  useEffect(()=>{if(reduced)return;const timer=setInterval(()=>setHeadline(value=>(value+1)%headlines.length),4600);return ()=>clearInterval(timer)},[reduced])
  return <section id="top" className="hero-section hero-expanded">
    <div className="hero-layout page-width"><div className="hero-copy">
      <motion.div initial={{opacity:0,y:reduced?0:15}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="eyebrow"><span className="accent-dot"/> GOOD IDEAS DESERVE A GREAT BUILD</motion.div>
      <h1 aria-label="Your next chapter. Thoughtfully built."><span className="headline-mask"><motion.span initial={{y:reduced?0:'105%'}} animate={{y:0}} transition={{duration:.85,ease:[.16,1,.3,1]}}>Your next chapter.</motion.span></span><span className="headline-cycle" aria-hidden="true"><AnimatePresence mode="wait"><motion.span key={reduced?0:headline} initial={{y:reduced?0:55,opacity:0,rotateX:reduced?0:35}} animate={{y:0,opacity:1,rotateX:0}} exit={{y:reduced?0:-45,opacity:0,rotateX:reduced?0:-30}} transition={{duration:.55,ease:[.16,1,.3,1]}}>{headlines[reduced?0:headline]}</motion.span></AnimatePresence></span></h1>
      <motion.p initial={{opacity:0,y:reduced?0:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.2}} className="hero-description">Business websites and custom software, built around you. We turn your ideas into useful, reliable digital experiences — from the first conversation to launch.</motion.p>
      <motion.div initial={{opacity:0,y:reduced?0:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.3}} className="hero-actions"><a className="button magnetic-link" href="/contact/">Let’s build something <span aria-hidden="true">+</span></a><a className="text-link" href="/work/">Explore our work <span aria-hidden="true">+</span></a></motion.div>
      <div className="hero-footnote"><span className="footnote-icon" aria-hidden="true">✧</span><div><strong>Big on care. Clear on the details.</strong><span>Registered in Nigeria · CAC {CAC_NUMBER}</span></div></div>
    </div><motion.div initial={{opacity:0,scale:reduced?1:.92}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.1}} className="creative-scene-wrap"><CreativeScene/></motion.div></div>
    <div className="hero-principles page-width"><p>Built for your business.<br/><strong>Made for what’s next.</strong></p><div><span aria-hidden="true">✧</span><span>A clear plan, from day one</span></div><div><span aria-hidden="true">⌘</span><span>Thoughtful design & development</span></div><div><span aria-hidden="true">☀</span><span>Support beyond the launch</span></div></div>
  </section>
}
