import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function CTABand({
  title = 'Ready to build a stronger workforce?',
  desc = 'Tell us about your hiring or HR needs and we will get back to you within one business day.',
}) {
  return (
    <section className="container-x my-8">
      <div className="relative overflow-hidden rounded-3xl bg-deep px-8 py-14 md:px-16 md:py-16 text-center">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
        <div className="absolute -left-10 -bottom-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
        <div className="relative">
          <h2 className="text-3xl md:text-4xl font-bold text-white max-w-2xl mx-auto">{title}</h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">{desc}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact" className="btn-primary">
              Start hiring <ArrowUpRight size={18} />
            </Link>
            <Link to="/jobs" className="btn-white">
              View open jobs
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
