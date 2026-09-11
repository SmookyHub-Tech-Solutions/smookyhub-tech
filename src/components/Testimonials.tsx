import { motion } from 'framer-motion'
import { testimonials } from '../data/content'
import SectionLabel from './SectionLabel'

export default function Testimonials() {
  return (
    <section id="work" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel index="02" label="Client notes" />

        <h2 className="font-display text-3xl md:text-4xl font-semibold text-text max-w-xl mb-14">
          What it's like working with us.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border border-line p-7 flex flex-col"
            >
              <span className="text-amber text-2xl font-display leading-none mb-4">"</span>
              <blockquote className="text-text text-[15px] leading-relaxed flex-1">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-line-soft">
                <div className="text-text font-medium text-sm">{t.name}</div>
                <div className="annotation text-[11px] text-faint mt-1">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
