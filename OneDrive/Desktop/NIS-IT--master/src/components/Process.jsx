import { motion } from 'framer-motion'
import { processSteps } from '../data/content'

export default function Process() {
  return (
    <section id="process" className="section-pad bg-surface">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow">Our Process</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-ink">How We Deliver HR Excellence</h2>
        </div>

        <div className="mt-16 relative">
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-[2px] bg-deep/10" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}
                className="relative"
              >
                <div className="w-16 h-16 rounded-full bg-deep text-primary flex items-center justify-center text-xl font-bold shadow-premium relative z-10 mx-auto lg:mx-0">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="mt-5 font-semibold text-lg text-ink text-center lg:text-left">{step.title}</h3>
                <p className="mt-2 text-sm text-muted text-center lg:text-left leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
