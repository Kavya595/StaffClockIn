import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Users, Building2, ShieldCheck } from 'lucide-react'

const highlights = [
  {
    icon: Users,
    title: 'Hire the Right Talent',
    desc: 'Build teams that grow with your business.',
  },
  {
    icon: Building2,
    title: 'Plan Your Workforce',
    desc: 'Scale headcount with confidence and clarity.',
  },
  {
    icon: ShieldCheck,
    title: 'Stay Fully Compliant',
    desc: 'Compliance built into every engagement we run.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative section-pad bg-deep overflow-hidden">
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />

      <div className="container-x relative grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow-tag">// About Us</span>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.12]">
            Helping Organizations Unlock People Potential
          </h2>
          <p className="mt-6 text-white/70 leading-relaxed max-w-lg">
            NIS IT Consultants Pvt. Ltd. helps businesses find, hire, and develop the people
            who move their organization forward — from recruitment and staffing to payroll,
            training, and workforce planning. We pair senior HR expertise with a consulting
            mindset, so every solution we deliver is built around your real business goals.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Link to="/contact" className="btn-primary">
              Get Started
            </Link>
            <Link to="/portfolio" aria-label="View our work" className="btn-circle">
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* image, desktop/tablet */}
          <div className="hidden md:block rounded-xl3 overflow-hidden shadow-premium h-[520px] lg:h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
              alt="NIS IT Consultants team at work"
              className="w-full h-full object-cover"
            />
          </div>

          {/* image, mobile only */}
          <div className="md:hidden rounded-xl3 overflow-hidden shadow-premium h-64">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
              alt="NIS IT Consultants team at work"
              className="w-full h-full object-cover"
            />
          </div>

          {/* overlapping highlight cards — desktop/tablet, bleeding onto the image's left edge */}
          <div className="hidden md:flex flex-col justify-between gap-6 absolute inset-y-6 -left-6 lg:-left-14 w-[280px] lg:w-[320px]">
            {highlights.map((h, i) => {
              const Icon = h.icon
              return (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                  className="bg-white rounded-2xl shadow-premium px-6 py-5 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-11 h-11 rounded-full bg-deep flex items-center justify-center shrink-0">
                    <Icon size={19} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-ink leading-snug">{h.title}</h4>
                    <p className="text-sm text-muted mt-1">{h.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* highlight cards — mobile, stacked normally below the image */}
          <div className="md:hidden mt-5 space-y-4">
            {highlights.map((h, i) => {
              const Icon = h.icon
              return (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white rounded-2xl shadow-premium px-5 py-4 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-deep flex items-center justify-center shrink-0">
                    <Icon size={17} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-ink text-sm leading-snug">{h.title}</h4>
                    <p className="text-xs text-muted mt-1">{h.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
