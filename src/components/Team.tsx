import { motion } from 'framer-motion'
import { team } from '../data/content'

export default function Team() {
  return (
    <section id="team" className="py-24 md:py-32 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-6">
            <span className="annotation text-[11px] text-amber border border-line px-2 py-1">
              03
            </span>
            <span className="annotation text-[11px] text-faint">Meet the team</span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-semibold text-text mb-14">
            The people behind the build.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 max-w-xl mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative w-full max-w-[260px] aspect-square border border-line bg-panel overflow-hidden">
                <img
                  src={new URL(`../assets/${member.image}`, import.meta.url).href}
                  alt={member.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="annotation absolute bottom-2 left-2 text-[10px] text-faint">
                  member.0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-lg font-medium text-text mt-4">
                {member.name}
              </h3>
              <div className="annotation text-[11px] text-amber mt-1 mb-2">{member.role}</div>
              <p className="text-muted text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
