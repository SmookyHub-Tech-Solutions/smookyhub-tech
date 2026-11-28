import {useEffect} from 'react'
import {projectLink,type ProjectId} from '../config/site'

export function ProjectRedirect({project}:{project:ProjectId}){
  const url=projectLink(project)
  useEffect(()=>{window.location.replace(url)},[url])
  return <main id="main-content" className="utility-page page-width"><span className="eyebrow">EXPLORE OUR WORK</span><h1>Let’s take you there.</h1><p><a href={url}>Continue to {project==='farm-pilot'?'Farm Pilot':'Vedora'}</a></p></main>
}
export function NotFound(){return <main id="main-content" className="utility-page page-width"><span className="eyebrow">PAGE NOT FOUND</span><h1>A little off the path.</h1><p>This page isn’t available. You can return to our services, projects and contact options.</p><a href="/" className="button">Back to Smookyhub</a></main>}
