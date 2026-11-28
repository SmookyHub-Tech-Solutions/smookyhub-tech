import { motion } from 'framer-motion'
import { services } from '../data/content'
import SectionLabel from './SectionLabel'

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel index="01" label="What we build" />

        <h2 className="font-display text-3xl md:text-4xl font-semibold text-text max-w-xl mb-14">
          Software services, scoped to what your business actually needs.
        </h2>

        <div className="grid md:grid-cols-2 gap-px bg-line">
          {services.map((s, i) => (
            <motion.div
              key={s.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="service-card bg-panel p-8 transition-colors"
            >
              <span className="service-icon" aria-hidden="true">{['⌘', '◇', '⤧', '✳'][i]}</span>
              <h3 className="font-display text-xl font-medium text-text mt-3 mb-2">
                {s.title}
              </h3>
              <p className="text-muted text-[15px] leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
        <a className="text-link section-more-link" href="/services/">A closer look at our services <span aria-hidden="true">+</span></a>
      </div>
    </section>
  )
}
