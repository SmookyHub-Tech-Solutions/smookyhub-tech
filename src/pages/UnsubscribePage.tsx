import {useState, type FormEvent} from 'react'
import {contactEmail} from '../config/site'

export default function UnsubscribePage() {
  const token=new URLSearchParams(window.location.search).get('token')||''
  const valid=/^[a-f0-9]{64}$/.test(token)
  const [busy,setBusy]=useState(false)
  const [done,setDone]=useState(false)
  const [message,setMessage]=useState('')

  async function withdraw(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if(busy||done||!valid)return
    setBusy(true)
    try {
      const response=await fetch('/api/unsubscribe',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({token}),signal:AbortSignal.timeout(20000),
      })
      const result=await response.json()
      setDone(response.ok&&result.unsubscribed===true)
      setMessage(result.message||'We couldn’t update your preference. Please try again.')
    } catch {setMessage('We couldn’t connect. Please check your connection and try again.')}
    finally {setBusy(false)}
  }

  return <main id="main-content" className="utility-page page-width">
    <span className="eyebrow">YOUR ENQUIRY PREFERENCE</span>
    <h1>{done?'Your preference, saved.':'Withdraw your enquiry?'}</h1>
    <p>{valid?'Confirm below to leave this product’s follow-up list.':'Please use the private link in your confirmation email.'}</p>
    {valid&&!done&&<form onSubmit={withdraw}><button className="button" disabled={busy}>{busy?'Updating…':'Unsubscribe / withdraw enquiry'}</button></form>}
    <p role="status" aria-live="polite">{message}</p>
    <p>Need help? Email <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
    <a className="text-link" href="/">Back to Smookyhub</a>
  </main>
}
