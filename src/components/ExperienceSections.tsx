import {useRef,useState,type KeyboardEvent} from 'react'
import {AnimatePresence,motion,useMotionValueEvent,useScroll,useTransform,type MotionValue} from 'framer-motion'
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion'
import SectionLabel from './SectionLabel'

export const processStages=[
  {name:'Discover',label:'First, the right questions.',title:'Understand the people. Understand the problem.',description:'We start with your business: who uses it, what gets in the way, and what a better working day should look like.',deliverables:['Your goals & users','The workflows that matter','A shared starting point'],symbol:'✧'},
  {name:'Define',label:'A little clarity goes a long way.',title:'Give the idea a clear direction.',description:'We turn the conversation into a focused scope, a useful structure and a design direction you can see and discuss.',deliverables:['Agreed scope','Structure & screen direction','A practical plan'],symbol:'◇'},
  {name:'Build',label:'This is where it takes shape.',title:'Bring the details together, thoughtfully.',description:'Design and development move together. We make room for feedback, review the important workflows, and keep the real use in view.',deliverables:['Working software','Review & refinement','Checks around key journeys'],symbol:'⌘'},
  {name:'Launch',label:'The beginning of what’s next.',title:'Put it into the hands that need it.',description:'We prepare the release, walk through how it works, and agree the support your team needs after handover.',deliverables:['Release preparation','A useful handover','Next steps & support scope'],symbol:'☀'},
]

export function MovingRibbon(){
  const reduced=usePrefersReducedMotion()
  const [paused,setPaused]=useState(false)
  const words=['Good ideas.','Thoughtful design.','Useful software.','Real possibilities.']
  return <section className={`possibility-ribbon ${paused||reduced?'is-paused':''}`} aria-label="Good ideas, thoughtful design, useful software, real possibilities">
    <div className="ribbon-window" aria-hidden="true"><div className="ribbon-track">{[0,1].map(copy=><div className="ribbon-group" key={copy}>{words.map(word=><span key={word}>{word}<i>✳</i></span>)}</div>)}</div></div>
    {!reduced&&<button className="ribbon-control" onClick={()=>setPaused(value=>!value)} aria-pressed={paused} aria-label={paused?'Play animated text ribbon':'Pause animated text ribbon'}>{paused?'Play':'Pause'} <span aria-hidden="true">{paused?'▷':'Ⅱ'}</span></button>}
  </section>
}
function RevealWord({word,index,total,progress}:{word:string;index:number;total:number;progress:MotionValue<number>}){
  const reduced=usePrefersReducedMotion()
  const opacity=useTransform(progress,[index/total*.7,index/total*.7+.2],[.17,1])
  return <motion.span style={{opacity:reduced?1:opacity}}>{word} </motion.span>
}
export function Manifesto(){
  const ref=useRef<HTMLElement>(null)
  const {scrollYProgress}=useScroll({target:ref,offset:['start .88','end .35']})
  const words='Your business isn’t ordinary. The software behind it shouldn’t be either. We build for the people, the everyday details, and the possibilities ahead.'.split(' ')
  return <section className="studio-manifesto page-width" ref={ref}><span className="eyebrow">A LITTLE MORE THOUGHT. A LOT MORE POSSIBILITY.</span><p className="manifesto-text">{words.map((word,i)=><RevealWord key={`${word}-${i}`} word={word} index={i} total={words.length} progress={scrollYProgress}/>)}</p><div className="manifesto-bottom"><p>From a first impression on the web to the systems that keep a business moving, the best work starts by paying attention.</p><a href="/about/" className="text-link">Meet the studio <span aria-hidden="true">+</span></a></div></section>
}
function ProcessVisual({stage}:{stage:number}){
  return <div className={`process-visual visual-stage-${stage}`} aria-hidden="true"><div className="process-visual-grid"/><div className="process-visual-orbit"/><div className="process-visual-orbit inner"/><div className="process-visual-symbol">{processStages[stage].symbol}</div><div className="process-note note-one"><span>{['THE CONVERSATION','THE DIRECTION','THE WORK IN PROGRESS','THE NEXT CHAPTER'][stage]}</span><strong>{['What if we could…','A place for every detail.','Good ideas, coming together.','Ready for the real world.'][stage]}</strong><div className="process-note-lines"><i/><i/><i/></div></div><div className="process-note note-two"><span className="process-note-check">✓</span><span>{['A shared understanding','A clear plan','A thoughtful build','A supported handover'][stage]}</span></div><span className="process-visual-label">SMOOKYHUB · {processStages[stage].name.toUpperCase()}</span></div>
}
export function ProcessStory({scrollDriven=true}:{scrollDriven?:boolean}){
  const ref=useRef<HTMLElement>(null)
  const reduced=usePrefersReducedMotion()
  const [active,setActive]=useState(0)
  const {scrollYProgress}=useScroll({target:ref,offset:['start start','end end']})
  useMotionValueEvent(scrollYProgress,'change',value=>{if(scrollDriven&&window.matchMedia('(min-width: 850px)').matches)setActive(Math.min(3,Math.floor(value*4)))})
  const select=(index:number)=>{
    setActive(index)
    if(scrollDriven&&ref.current&&window.matchMedia('(min-width: 850px)').matches){const element=ref.current;const start=element.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:start+(element.offsetHeight-window.innerHeight)*(index===3?.98:(index+.12)/4),behavior:reduced?'instant':'smooth'})}
  }
  const stage=processStages[active]
  return <section id="approach" ref={ref} className={`process-story ${scrollDriven?'is-scroll-story':'is-standalone-story'}`}><div className="process-sticky"><div className="page-width process-layout"><div className="process-copy"><SectionLabel label="From the first spark to the real world"/><h2>A good idea.<br/><span>A thoughtful journey.</span></h2><div className="process-step-controls" aria-label="Choose a project phase">{processStages.map((item,i)=><button key={item.name} aria-pressed={active===i} onClick={()=>select(i)}><span>{item.symbol}</span>{item.name}<i aria-hidden="true"/></button>)}</div><AnimatePresence mode="wait"><motion.div key={active} initial={{opacity:0,y:reduced?0:18}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-10}} transition={{duration:reduced?0:.25}} className="process-stage-copy"><span>{stage.label}</span><h3>{stage.title}</h3><p>{stage.description}</p><ul>{stage.deliverables.map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul></motion.div></AnimatePresence><a className="text-link" href="/process/">A closer look at our process <span aria-hidden="true">+</span></a></div><AnimatePresence mode="wait"><motion.div key={active} initial={{opacity:0,scale:reduced?1:.92,rotate:reduced?0:2}} animate={{opacity:1,scale:1,rotate:0}} exit={{opacity:0,scale:reduced?1:.96}} transition={{duration:reduced?0:.4}}><ProcessVisual stage={active}/></motion.div></AnimatePresence></div><span className="process-scroll-note">{scrollDriven?'SCROLL TO FOLLOW THE JOURNEY · OR CHOOSE A PHASE':'CHOOSE A PHASE TO EXPLORE'}</span></div></section>
}
const concepts=[
  {name:'Get discovered',label:'A website with a purpose.',title:'Make the first impression count.',description:'Give people a clear way to understand your business and start a conversation.',nodes:['Your business','A thoughtful website','New enquiries','A real conversation'],icon:'✧'},
  {name:'Run smoother',label:'Software around the work.',title:'Give the everyday a better flow.',description:'Connect the records, tasks and decisions your team works with each day.',nodes:['Daily entries','Connected records','Useful reports','Clearer decisions'],icon:'⌘'},
  {name:'Connect tools',label:'A little less going in circles.',title:'Bring your moving parts together.',description:'Explore a system that links the tools and information your business relies on.',nodes:['Your tools','One workflow','Shared updates','Less re-entry'],icon:'◇'},
]
export function WorkflowLab(){
  const [active,setActive]=useState(0)
  const reduced=usePrefersReducedMotion()
  const concept=concepts[active]
  const keyboard=(event:KeyboardEvent<HTMLButtonElement>,index:number)=>{let next:number|undefined;if(event.key==='ArrowRight')next=(index+1)%3;if(event.key==='ArrowLeft')next=(index+2)%3;if(next!==undefined){event.preventDefault();setActive(next);document.getElementById(`concept-${next}`)?.focus()}}
  return <section className="workflow-lab"><div className="page-width"><div className="lab-heading"><div><SectionLabel label="Play with the possibilities"/><h2>What could work<br/><span>better for you?</span></h2></div><p>Different businesses. Different moving parts.<br/>Choose a direction and explore the idea.</p></div><div className="lab-tabs" role="tablist" aria-label="Explore a business goal">{concepts.map((item,i)=><button role="tab" id={`concept-${i}`} aria-controls="concept-panel" aria-selected={active===i} tabIndex={active===i?0:-1} key={item.name} onKeyDown={event=>keyboard(event,i)} onClick={()=>setActive(i)}><span aria-hidden="true">{item.icon}</span>{item.name}</button>)}</div><AnimatePresence mode="wait"><motion.div key={active} id="concept-panel" role="tabpanel" aria-labelledby={`concept-${active}`} initial={{opacity:0,y:reduced?0:15}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.25}} className="lab-panel"><div className="lab-panel-copy"><span>{concept.label}</span><h3>{concept.title}</h3><p>{concept.description}</p><a className="button" href="/contact/">Let’s explore your idea <span aria-hidden="true">+</span></a><small>Illustrative workflow. Your project would be scoped around your actual needs.</small></div><div className="lab-diagram" aria-label={concept.nodes.join(', then ')}><svg viewBox="0 0 600 300" fill="none" aria-hidden="true"><path className="lab-path" d="M95 80 C180 80 155 150 290 150 S425 75 505 75M95 225 C180 225 155 150 290 150 S425 225 505 225"/>{!reduced&&<><circle r="5" className="lab-pulse"><animateMotion dur="4s" repeatCount="indefinite" path="M95 80 C180 80 155 150 290 150 S425 75 505 75"/></circle><circle r="4" className="lab-pulse secondary"><animateMotion dur="5s" repeatCount="indefinite" path="M95 225 C180 225 155 150 290 150 S425 225 505 225"/></circle></>}</svg><span className="lab-center">{concept.icon}</span>{concept.nodes.map((node,i)=><div className={`lab-node node-${i}`} key={node}><span>{['✧','◫','✳','✓'][i]}</span><strong>{node}</strong></div>)}<span className="lab-demo-label">A CONCEPT, NOT A LIVE INTEGRATION</span></div></motion.div></AnimatePresence></div></section>
}
export function StudioBridge(){
  return <section className="studio-bridge page-width"><div><SectionLabel label="A small studio. A considered approach."/><h2>People first.<br/><span>Details, always.</span></h2><p>We’re Smookyhub Tech Solutions. We care about how a business works, how a product feels, and the people who will use it.</p><a href="/about/" className="text-link">More about the people behind it <span aria-hidden="true">+</span></a></div><div className="studio-principles">{[{symbol:'✧',title:'Start with understanding.',text:'The useful questions come before the first screen.'},{symbol:'◇',title:'Keep the choices intentional.',text:'A clear purpose for the features, the design and the scope.'},{symbol:'☀',title:'Think beyond the release.',text:'Make room for handover, learning and the next conversation.'}].map((item,i)=><motion.article key={item.title} initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.4}} transition={{delay:i*.08,duration:.5}}><span aria-hidden="true">{item.symbol}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></motion.article>)}</div></section>
}
