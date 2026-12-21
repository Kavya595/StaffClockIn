import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { stats } from '../data/content'

export default function Stats() {
  return (
    <section className="py-16 bg-primary relative overflow-hidden">
      <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="text-center"
          >
            <p className="text-4xl md:text-5xl font-bold text-deep">
              <CountUp end={s.end} duration={2.2} enableScrollSpy scrollSpyOnce />
              {s.suffix}
            </p>
            <p className="mt-2 text-sm md:text-base font-medium text-deep/80">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
