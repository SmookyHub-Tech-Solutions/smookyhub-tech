import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { faqs } from '../data/content'
import SectionLabel from './SectionLabel'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-3xl mx-auto px-6">
        <SectionLabel index="04" label="Questions" />

        <h2 className="font-display text-3xl md:text-4xl font-semibold text-text mb-14">
          Frequently asked questions.
        </h2>

        <div className="border-t border-line">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.question} className="border-b border-line">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-text text-base md:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`annotation text-amber text-lg shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-muted text-[15px] leading-relaxed pb-5 pr-8">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
