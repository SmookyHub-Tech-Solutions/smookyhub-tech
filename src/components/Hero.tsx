import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 grid-blueprint opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_20%,black,transparent)]" />

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="annotation text-[11px] text-amber mb-6"
          >
            Smookyhub Tech Solutions — CAC No. 9330983
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-text"
          >
            We draft software the way engineers draft blueprints —{' '}
            <span className="text-amber">precise, before it's built.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-muted text-lg max-w-md"
          >
            Business websites and custom software for teams who want it planned right,
            built clean, and shipped on time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex items-center gap-4"
          >
            <a
              href="#contact"
              className="bg-amber text-ink font-medium px-6 py-3 hover:bg-amber-dim transition-colors"
            >
              Start a project
            </a>
            <a
              href="#services"
              className="annotation text-[12px] text-muted hover:text-text transition-colors"
            >
              See what we build →
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[4/3] border border-line bg-panel/60"
        >
          {/* Schematic browser window being drafted */}
          <div className="absolute inset-6 border border-dashed border-line-soft" />
          <div className="absolute top-6 left-6 right-6 h-8 border border-line-soft flex items-center gap-1.5 px-3">
            <span className="w-1.5 h-1.5 rounded-full border border-faint" />
            <span className="w-1.5 h-1.5 rounded-full border border-faint" />
            <span className="w-1.5 h-1.5 rounded-full border border-faint" />
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="absolute top-20 left-10 right-10 h-4 bg-amber-soft origin-left"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="absolute top-28 left-10 w-2/3 h-2.5 bg-line origin-left"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="absolute top-40 left-10 bottom-10 w-[30%] border border-dashed border-line-soft origin-top"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="absolute top-40 left-[42%] right-10 bottom-10 border border-line origin-top"
          />

          <span className="annotation absolute bottom-3 right-4 text-[10px] text-faint">
            fig. 01 — layout draft
          </span>
        </motion.div>
      </div>
    </section>
  )
}
