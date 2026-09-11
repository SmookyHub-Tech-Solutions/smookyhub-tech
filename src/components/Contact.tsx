import { useState, type FormEvent } from 'react'
import SectionLabel from './SectionLabel'
import { WHATSAPP_NUMBER } from '../data/content'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  // NOTE: this currently opens WhatsApp with the message pre-filled, ready for
  // the visitor to hit send themselves. Swap this handler for a Formspree
  // <form action="..."> submit whenever you're ready to upgrade.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const text = [
      `New enquiry from smookyhub.com`,
      `Name: ${name}`,
      `Email: ${email}`,
      ``,
      message,
    ].join('\n')

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-3xl mx-auto px-6">
        <SectionLabel index="05" label="Get in touch" />

        <h2 className="font-display text-3xl md:text-4xl font-semibold text-text mb-4">
          Tell us what you're building.
        </h2>
        <p className="text-muted mb-12 max-w-md">
          Fill this in and we'll open WhatsApp with your message ready to send —
          one tap and it's on its way to us.
        </p>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <div className="grid md:grid-cols-2 gap-6">
            <label className="block">
              <span className="annotation text-[11px] text-faint block mb-2">Name</span>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-panel border border-line px-4 py-3 text-text placeholder:text-faint focus:outline-none focus:border-amber transition-colors"
                placeholder="Your name"
              />
            </label>
            <label className="block">
              <span className="annotation text-[11px] text-faint block mb-2">Email</span>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-panel border border-line px-4 py-3 text-text placeholder:text-faint focus:outline-none focus:border-amber transition-colors"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="block">
            <span className="annotation text-[11px] text-faint block mb-2">
              What do you need built?
            </span>
            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-panel border border-line px-4 py-3 text-text placeholder:text-faint focus:outline-none focus:border-amber transition-colors resize-none"
              placeholder="A short description of your project..."
            />
          </label>

          <button
            type="submit"
            className="justify-self-start bg-amber text-ink font-medium px-7 py-3 hover:bg-amber-dim transition-colors"
          >
            Send to WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
