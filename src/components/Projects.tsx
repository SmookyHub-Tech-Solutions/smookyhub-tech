import {projectLink,projectUrls,type ProjectId} from '../config/site'
import {usePrefersReducedMotion} from '../hooks/usePrefersReducedMotion'
import {useState, type KeyboardEvent} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import SectionLabel from './SectionLabel'

const projects = [
  {id:'farm-pilot',name:'Farm Pilot',category:'Poultry operations',client:'Siddiqa Farms',headline:'A clearer picture of the whole farm.',description:'Daily production, flock history, feed, egg inventory, sales and payroll — connected in a workspace built for the people running the farm.',credit:'Developed in a 50–50 partnership between Smookyhub Tech Solutions and Thriving Tech Solutions. Licensed to Siddiqa Farms for use.',modules:['Production & flocks','Feed & inventory','Sales & payroll']},
  {id:'vedora',name:'Vedora',category:'POS & store operations',client:'Jay Group',headline:'Every counter. Every store. In view.',description:'A point of sale and operations workspace connecting checkout, inventory, receipts, cashier reconciliation and reporting across separate store workspaces.',credit:'Created by Smookyhub Tech Solutions and licensed to Jay Group for use, including Jay Shawarma and Jay Scoops.',modules:['Point of sale','Multi-store workspaces','Stock & reconciliation']},
]

function FarmPreview(){
  return <div className="project-demo project-demo-farm" aria-label="Farm Pilot illustrative dashboard">
    <div className="project-demo-sidebar"><strong>Farm Pilot</strong><span className="active">◫ &nbsp; Overview</span><span>◷ &nbsp; Daily entry</span><span>◇ &nbsp; Flocks</span><span>▧ &nbsp; Feed & stock</span><span>▤ &nbsp; Sales</span></div>
    <div className="project-demo-main"><div className="project-demo-top">FARM OVERVIEW <span>FP</span></div><h4>Good morning, farmer.</h4><p>Here’s how the day is taking shape.</p><div className="project-demo-metrics"><div><span>Eggs collected</span><strong>6,540</strong><small>Sample production</small></div><div><span>Feed issued</span><strong>38 <i>bags</i></strong><small>Sample allocation</small></div></div><div className="project-demo-chart"><div><strong>Production at a glance</strong><span>Sample week</span></div><div className="project-bars">{[48,61,56,74,65,85,79].map((height,i)=><i key={i} style={{height:`${height}%`}} />)}</div><div className="project-chart-days"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div><div className="project-demo-status">✓ &nbsp; One connected farm workspace</div></div>
  </div>
}
function VedoraPreview(){
  return <div className="project-demo project-demo-vedora" aria-label="Vedora illustrative point-of-sale screen">
    <div className="project-demo-sidebar"><strong>Vedora</strong><span className="active">▦ &nbsp; New sale</span><span>▤ &nbsp; Transactions</span><span>◇ &nbsp; Products</span><span>▧ &nbsp; Stock</span><span>◫ &nbsp; Reports</span></div><div className="project-demo-main"><div className="project-demo-top">DEMO STORE <span>V</span></div><h4>Good food. Smooth service.</h4><p>A point of sale that sees the whole picture.</p><div className="project-pos-layout"><div className="project-pos-products">{[{name:'Chicken shawarma',price:'₦4,500',symbol:'◒'},{name:'Beef shawarma',price:'₦4,000',symbol:'◒'},{name:'Fries',price:'₦2,500',symbol:'▥'},{name:'Soft drink',price:'₦1,000',symbol:'◡'}].map(item=><div key={item.name}><span className="project-food">{item.symbol}</span><strong>{item.name}</strong><small>{item.price} <b>+</b></small></div>)}</div><div className="project-receipt"><span>PREVIEW ORDER</span><div>1 × Chicken shawarma<strong>₦4,500</strong></div><div>1 × Soft drink<strong>₦1,000</strong></div><p>Total<strong>₦5,500</strong></p><small>Illustrative order.<br/>No sale recorded.</small></div></div></div>
  </div>
}
export default function Projects(){
  const [active,setActive]=useState(0)
  const reduced=usePrefersReducedMotion()
  const project=projects[active]
  function keyboard(event:KeyboardEvent<HTMLButtonElement>){
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return
    event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?1:1-active;setActive(next);document.getElementById(`project-tab-${projects[next].id}`)?.focus()
  }
  return <section id="projects" className="projects-section">
    <div className="page-width"><div className="projects-heading"><div><SectionLabel label="Built. Licensed. In production."/><h2>Good ideas.<br/><span>Out in the real world.</span></h2></div><p>Software we’ve created for real businesses, shaped around the work they do every day.</p></div>
      <div className="project-tabs" role="tablist" aria-label="Explore our projects">{projects.map((item,i)=><button key={item.id} role="tab" id={`project-tab-${item.id}`} aria-controls={`project-panel-${item.id}`} aria-selected={active===i} tabIndex={active===i?0:-1} onClick={()=>setActive(i)} onKeyDown={keyboard}><span className={`project-tab-icon ${item.id}`}><img src={`/project-icons/${item.id}.svg`} alt=""/></span><span>{item.name}<small>{item.category}</small></span><span className="project-tab-plus" aria-hidden="true">{active===i?'−':'+'}</span></button>)}</div>
      <AnimatePresence mode="wait" initial={false}><motion.div key={project.id} id={`project-panel-${project.id}`} role="tabpanel" aria-labelledby={`project-tab-${project.id}`} initial={{opacity:0,y:reduced?0:14}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-8}} transition={{duration:reduced?0:.25}} className={`project-showcase ${project.id}`}>
        <div className="project-info"><span className="project-client">LICENSED TO {project.client.toUpperCase()}</span><h3>{project.headline}</h3><p>{project.description}</p><div className="project-module-tags">{project.modules.map(module=><span key={module}>{module}</span>)}</div><a className="button" href={projectLink(project.id as ProjectId)}>{projectUrls[project.id as ProjectId]?'Explore':'Ask about'} {project.name}</a><a className="project-case-link" href={`/work/${project.id}/`}>Read the case study <span aria-hidden="true">+</span></a><p className="project-credit">{project.credit}</p></div>
        <div className="project-visual"><span className="project-preview-label">ILLUSTRATIVE PREVIEW · SAMPLE DATA</span>{active===0?<FarmPreview/>:<VedoraPreview/>}<a href={projectLink(project.id as ProjectId,true)} className="project-enquire">Want something similar for your business? <span>Let’s talk <b aria-hidden="true">+</b></span></a></div>
      </motion.div></AnimatePresence>
    </div>
  </section>
}
