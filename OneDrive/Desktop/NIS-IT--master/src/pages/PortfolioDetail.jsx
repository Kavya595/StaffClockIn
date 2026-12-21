import { useParams, Link, Navigate } from 'react-router-dom'
import { CheckCircle2, User, Tag, Calendar, Link2, ArrowRight, ArrowLeft } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTABand from '../components/CTABand'
import { portfolio, pageHeaderImages } from '../data/content'

export default function PortfolioDetail() {
  const { slug } = useParams()
  const project = portfolio.find((p) => p.slug === slug)

  if (!project) return <Navigate to="/portfolio" replace />

  const related = portfolio.filter((p) => p.slug !== slug).slice(0, 3)

  const info = [
    { icon: User, label: 'Client', value: project.client },
    { icon: Tag, label: 'Category', value: project.category },
    { icon: Calendar, label: 'Start Date', value: project.startDate },
    { icon: Link2, label: 'Project URL', value: project.projectUrl, isLink: true },
  ]

  return (
    <>
      <PageHeader
        crumb={project.title}
        eyebrow="// Case Study"
        title={project.title}
        image={project.img || pageHeaderImages.portfolio}
      />

      <section className="section-pad bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-12">
          {/* main content */}
          <div className="lg:col-span-2">
            <span className="eyebrow">Project Overview</span>
            <p className="mt-5 text-sm md:text-base text-muted leading-relaxed">
              {project.description}
            </p>

            <ul className="mt-8 space-y-4">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm md:text-base text-ink">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/portfolio" className="btn-outline text-sm !px-6 !py-3">
                <ArrowLeft size={16} />
                Back to Portfolio
              </Link>
              <Link to="/contact" className="btn-primary text-sm !px-6 !py-3">
                Start a Similar Engagement
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* sidebar */}
          <div>
  <div className="rounded-xl2 bg-surface p-7 lg:sticky lg:top-28">
    <h3 className="text-lg font-semibold text-ink mb-6">Project Info</h3>

    <ul className="space-y-5">
      {info
        .filter((item) => item.label !== "Project URL")
        .map(({ icon: Icon, label, value }) => (
          <li key={label} className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <Icon size={15} className="text-deep" />
            </span>

            <span className="text-sm">
              <span className="block text-xs uppercase tracking-wide text-muted">
                {label}
              </span>
              <span className="font-medium text-ink">{value}</span>
            </span>
          </li>
        ))}
    </ul>
  
              {project.services && (
                <div className="mt-7 pt-6 border-t border-black/5">
                  <span className="block text-xs uppercase tracking-wide text-muted mb-3">Services Provided</span>
                  <div className="flex flex-wrap gap-2">
                    {project.services.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-semibold text-deep bg-primary/20 rounded-full px-3 py-1.5"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-surface">
          <div className="container-x">
            <span className="eyebrow">More Work</span>
            <h2 className="mt-5 text-2xl md:text-3xl font-bold text-ink">Explore other projects</h2>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/portfolio/${p.slug}`}
                  className="group relative rounded-xl2 overflow-hidden shadow-soft block"
                >
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/10 to-transparent flex flex-col justify-end p-5">
                    <span className="text-primary text-xs font-semibold uppercase tracking-wide">{p.category}</span>
                    <h3 className="text-white text-base font-semibold mt-1">{p.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTABand />
    </>
  )
}
