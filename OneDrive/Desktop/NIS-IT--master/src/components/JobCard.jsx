import { motion } from 'framer-motion'
import { Briefcase, MapPin, Clock, IndianRupee } from 'lucide-react'
import { company } from '../data/content'

export default function JobCard({ job, index = 0 }) {
  const applyHref = `mailto:${company.email}?subject=${encodeURIComponent(
    `Application: ${job.title}`
  )}&body=${encodeURIComponent(`Hi NIS IT Consultants team,\n\nI'd like to apply for the ${job.title} role.\n\n`)}`

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      className="group relative overflow-hidden rounded-xl2 bg-white shadow-soft p-7 flex flex-col h-full cursor-hover transition-colors duration-500 hover:bg-deep hover:shadow-premium hover:-translate-y-2"
      style={{ transitionProperty: 'background-color, box-shadow, transform' }}
    >
      {/* soft glow that fades in with the dark-green hover state */}
      <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="w-12 h-12 rounded-2xl bg-primary/20 group-hover:bg-primary flex items-center justify-center shrink-0 transition-colors duration-500">
          <Briefcase size={22} className="text-deep" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full bg-surface text-muted group-hover:bg-white/10 group-hover:text-white shrink-0 transition-colors duration-500">
          {job.type}
        </span>
      </div>

      <h3 className="relative mt-5 text-lg font-semibold text-ink group-hover:text-white leading-snug transition-colors duration-500">
        {job.title}
      </h3>
      <p className="relative mt-1 text-sm text-muted group-hover:text-primary transition-colors duration-500">
        {job.department}
      </p>

      <div className="relative mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted group-hover:text-white/70 transition-colors duration-500">
        <span className="flex items-center gap-1.5">
          <MapPin size={13} className="text-primary shrink-0" /> {job.location}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock size={13} className="text-primary shrink-0" /> {job.experience}
        </span>
        <span className="flex items-center gap-1.5">
          <IndianRupee size={13} className="text-primary shrink-0" /> {job.salary}
        </span>
      </div>

      <p className="relative mt-4 text-sm text-muted group-hover:text-white/70 leading-relaxed transition-colors duration-500">
        {job.description}
      </p>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {job.technologies.map((t) => (
          <span
            key={t}
            className="text-xs font-medium px-3 py-1.5 rounded-full bg-deep/5 text-deep group-hover:bg-white/10 group-hover:text-white transition-colors duration-500"
          >
            {t}
          </span>
        ))}
      </div>

      <a
        href={applyHref}
        className="relative btn-primary mt-6 w-full justify-center !py-3 group-hover:scale-[1.02]"
      >
        Apply Now
      </a>
    </motion.div>
  )
}
