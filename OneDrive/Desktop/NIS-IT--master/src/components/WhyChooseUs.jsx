import { motion } from 'framer-motion'
import { Users, ShieldCheck, Clock, Award } from 'lucide-react'

const reasons = [
  { icon: Users, title: 'Dedicated HR Experts', desc: 'A team that knows your industry and your people.' },
  { icon: ShieldCheck, title: 'Compliance You Can Trust', desc: 'Best practices baked in from day one, not bolted on.' },
  { icon: Clock, title: 'On-Time, Every Time', desc: 'Transparent timelines with no surprise slippage.' },
  { icon: Award, title: 'Proven Track Record', desc: '15+ years delivering for clients across industries.' },
]

const bars = [
  { label: 'On-Time Hiring Delivery', value: 96 },
  { label: 'Client Retention', value: 92 },
  { label: 'Candidate Satisfaction Score', value: 90 },
]

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad bg-deep text-white relative overflow-hidden">
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-blobmove" />
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="rounded-xl3 overflow-hidden shadow-premium">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1100&auto=format&fit=crop"
              alt="HR team collaborating"
              className="w-full h-[440px] object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow bg-primary/15 text-primary">Why Choose Us</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold leading-tight">
            People-First Solutions Built for Long-Term Growth
          </h2>

          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            {reasons.map((r, i) => {
              const Icon = r.icon
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold">{r.title}</p>
                    <p className="text-sm text-white/60 mt-1">{r.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-10 space-y-5">
            {bars.map((b, i) => (
              <div key={b.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/80">{b.label}</span>
                  <span className="font-semibold text-primary">{b.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${b.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                    className="h-full rounded-full bg-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
