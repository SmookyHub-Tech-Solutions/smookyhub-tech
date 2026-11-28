import Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import Hero from './components/Hero'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Team from './components/Team'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Projects from './components/Projects'
import MotionEffects from './components/MotionEffects'
import {MovingRibbon,Manifesto,ProcessStory,WorkflowLab,StudioBridge} from './components/ExperienceSections'
import StudioPage,{studioPageMetadata,type StudioPageKey} from './pages/StudioPages'
import LegalPage,{legalDocuments,type LegalKey} from './pages/LegalPage'
import {ProjectRedirect,NotFound} from './pages/UtilityPage'
import UnsubscribePage from './pages/UnsubscribePage'

export default function App(){
  const path=window.location.pathname.replace(/\/+$/,'')||'/'
  const legalKey=path.slice(1) as LegalKey
  const isHome=path==='/'
  let content
  if(isHome)content=<main id="main-content"><Hero/><MovingRibbon/><Manifesto/><Services/><ProcessStory/><Projects/><WorkflowLab/><StudioBridge/><Testimonials/><Team/><FAQ/><Contact/></main>
  else if(Object.hasOwn(studioPageMetadata,path.slice(1)))content=<StudioPage page={path.slice(1) as StudioPageKey}/>
  else if(Object.hasOwn(legalDocuments,legalKey))content=<LegalPage page={legalKey}/>
  else if(path==='/projects/farm-pilot')content=<ProjectRedirect project="farm-pilot"/>
  else if(path==='/projects/vedora')content=<ProjectRedirect project="vedora"/>
  else if(path==='/unsubscribe')content=<UnsubscribePage/>
  else content=<NotFound/>
  return <div className="min-h-screen bg-base" id={isHome?undefined:'top'}><a href="#main-content" className="skip-to-content">Skip to content</a><MotionEffects/><Navbar/>{content}<Footer/><BackToTop/></div>
}
