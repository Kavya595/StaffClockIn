import { useParams, Link, Navigate } from 'react-router-dom'
import { Calendar, Tag, Clock, ArrowRight, ArrowLeft } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import CTABand from '../components/CTABand'
import { blogPosts, pageHeaderImages } from '../data/content'
import { blogContent } from '../data/blogContent'

export default function BlogDetail() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)
  const body = blogContent[slug]

  if (!post || !body) return <Navigate to="/blog" replace />

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 3)

  const info = [
    { icon: Calendar, label: 'Published', value: post.date },
    { icon: Tag, label: 'Category', value: post.category },
    { icon: Clock, label: 'Read Time', value: body.readTime },
  ]

  return (
    <>
      <PageHeader
        crumb={post.title}
        eyebrow="// Insights"
        title={post.title}
        image={post.img || pageHeaderImages.blog}
      />

      <section className="section-pad bg-white">
        <div className="container-x grid lg:grid-cols-3 gap-12">
          {/* main article */}
          <article className="lg:col-span-2">
            <p className="text-base md:text-lg text-ink leading-relaxed font-medium">
              {body.intro}
            </p>

            {body.sections.map((s, i) => (
              <div key={s.heading} className="mt-10">
                <h2 className="text-xl md:text-2xl font-bold text-ink">
                  {i + 1}. {s.heading}
                </h2>
                {s.paras.map((para, j) =>
                  para.split('\n').map((line, k) => (
                    <p key={`${j}-${k}`} className="mt-4 text-sm md:text-base text-muted leading-relaxed">
                      {line}
                    </p>
                  ))
                )}
              </div>
            ))}

            <div className="mt-12 flex flex-wrap gap-4">
              <Link to="/blog" className="btn-outline text-sm !px-6 !py-3">
                <ArrowLeft size={16} />
                Back to Insights
              </Link>
              <Link to="/contact" className="btn-primary text-sm !px-6 !py-3">
                Talk to Our HR Team
                <ArrowRight size={16} />
              </Link>
            </div>
          </article>

          {/* sidebar */}
          <div>
            <div className="rounded-xl2 bg-surface p-7 lg:sticky lg:top-28">
              <h3 className="text-lg font-semibold text-ink mb-6">Article Info</h3>
              <ul className="space-y-5">
                {info.map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-start gap-3">
                    <span className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-deep" />
                    </span>
                    <span className="text-sm">
                      <span className="block text-xs uppercase tracking-wide text-muted">{label}</span>
                      <span className="font-medium text-ink">{value}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-surface">
          <div className="container-x">
            <span className="eyebrow">More Insights</span>
            <h2 className="mt-5 text-2xl md:text-3xl font-bold text-ink">Keep reading</h2>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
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
