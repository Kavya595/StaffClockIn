import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Users, GraduationCap, ShieldCheck, Handshake, Briefcase } from 'lucide-react'
import { jobs } from '../data/content'

const iconByDepartment = {
  Recruitment: Users,
  'HR Operations': Briefcase,
  Compliance: ShieldCheck,
  'Learning & Development': GraduationCap,
  'Client Relations': Handshake,
}

const showcaseImages = [
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=900&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=900&auto=format&fit=crop',
]

export default function Jobs() {
  const featured = jobs.slice(0, 3)

  return (
    <section id="jobs" className="section-pad bg-white">
      <div className="container-x">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="eyebrow">We're Hiring</span>
            <h2 className="mt-5 text-3xl md:text-4xl font-bold text-ink leading-tight">
              Open Positions at NIS IT Consultants
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Join a team that delivers real hiring outcomes for real clients. Explore our
              current openings across recruitment, HR operations, and compliance.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="flex items-center gap-4 shrink-0"
          >
            <Link to="/jobs" className="btn-primary">
              View All Jobs
            </Link>
            <Link to="/jobs" aria-label="View all jobs" className="btn-circle !border-deep/20 !text-deep">
              <ArrowUpRight size={20} />
            </Link>
          </motion.div>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {featured.map((job, i) => {
            const Icon = iconByDepartment[job.department] || Briefcase
            return (
              <motion.div
                key={job.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group cursor-hover rounded-3xl p-8 flex flex-col bg-surface hover:bg-deep transition-colors duration-500"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold leading-snug text-ink group-hover:text-white transition-colors duration-500">
                    {job.title}
                  </h3>
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-primary/15 text-deep group-hover:bg-white/10 group-hover:text-primary transition-colors duration-500">
                    <Icon size={20} />
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted group-hover:text-white/75 transition-colors duration-500">
                  {job.description}
                </p>

                <Link
                  to="/jobs"
                  aria-label={`View ${job.title}`}
                  className="group/img relative mt-6 rounded-2xl overflow-hidden block h-48"
                >
                  <img
                    src={showcaseImages[i]}
                    alt={job.title}
                    className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-deep/20 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white flex items-center justify-center scale-75 opacity-0 group-hover/img:scale-100 group-hover/img:opacity-100 transition-all duration-300">
                      <ArrowUpRight size={20} className="text-deep" />
                    </span>
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
