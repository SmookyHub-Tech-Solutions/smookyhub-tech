import {CAC_NUMBER,WHATSAPP_NUMBER} from '../data/content'
import {contactEmail,projectLink} from '../config/site'
import {Brand} from './Navbar'

const legalLinks=[
  {href:'/privacy/',label:'Privacy policy'},
  {href:'/terms/',label:'Terms of use'},
  {href:'/cookies/',label:'Cookie information'},
  {href:'/accessibility/',label:'Accessibility'},
]

export default function Footer(){
  return <footer className="site-footer">
    <div className="page-width">
      <div className="footer-invitation"><div><span className="eyebrow">GOOD THINGS START WITH A CONVERSATION</span><h2>Your next chapter.<br/><span>Let’s build it together.</span></h2></div><a href="/contact/" className="button">Start a conversation <span aria-hidden="true">+</span></a></div>
      <div className="footer-main">
        <div className="footer-identity"><Brand/><p>Thoughtful websites and software.<br/>Built around your business.</p><span className="footer-registration">Smookyhub Tech Solutions<br/>CAC No. {CAC_NUMBER} · Nigeria</span></div>
        <nav className="footer-column" aria-label="Explore Smookyhub"><h3>Explore</h3><a href="/services/">Our services</a><a href="/work/">Our projects</a><a href="/about/">Our people</a><a href="/process/">Our process</a><a href="/contact/">Contact</a></nav>
        <nav className="footer-column" aria-label="Our products"><h3>Our products</h3><a href={projectLink('farm-pilot')}>Farm Pilot</a><a href={projectLink('vedora')}>Vedora</a><p>Software built for<br/>real-world operations.</p></nav>
        <div className="footer-column footer-contact"><h3>Let’s talk</h3><a href={`mailto:${contactEmail}`}>{contactEmail}</a><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a><span>Business websites.<br/>Custom software.<br/>A clearer way forward.</span></div>
      </div>
      <div className="footer-bottom"><p>© {new Date().getFullYear()} Smookyhub Tech Solutions.</p><nav aria-label="Legal and accessibility">{legalLinks.map(link=><a key={link.href} href={link.href}>{link.label}</a>)}</nav><a href="#top" className="back-to-top">Back to top <span aria-hidden="true">+</span></a></div>
    </div>
  </footer>
}
