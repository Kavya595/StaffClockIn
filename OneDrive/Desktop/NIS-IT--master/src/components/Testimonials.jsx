import { Star, Quote } from 'lucide-react'
import { testimonials } from '../data/content'

function ReviewCard({ t }) {
  return (
    <div className="relative bg-surface rounded-xl2 p-8 md:p-10 shadow-soft">
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={t.avatar}
            alt={t.name}
            className="w-14 h-14 rounded-full object-cover shrink-0"
          />
          <div>
            <p className="font-semibold text-ink">{t.name}</p>
            <p className="text-xs text-muted">{t.role}</p>
          </div>
        </div>
        <div className="flex gap-0.5 shrink-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={14} className="text-primary fill-primary" />
          ))}
        </div>
      </div>

      <p className="mt-6 text-ink/80 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>

      <Quote size={44} className="absolute right-6 bottom-4 text-deep/5" />
    </div>
  )
}

export default function Testimonials() {
  const loop = [...testimonials, ...testimonials]

  return (
    <section className="section-pad bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-[1fr_1.15fr] gap-14 lg:gap-20 items-start">
        {/* Left: sticky intro block */}
        <div className="lg:sticky lg:top-32">
          <span className="eyebrow">// Our Testimonials</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-ink leading-tight">
            Experiences from Our Clients
          </h2>

          <div className="mt-6 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18} className="text-primary fill-primary" />
            ))}
          </div>

          <p className="mt-5 text-muted leading-relaxed max-w-sm">
            We partner closely with every client, delivering measurable hiring outcomes and
            long-term workforce clarity.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              {testimonials.slice(0, 3).map((t) => (
                <img
                  key={t.name}
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-soft"
                />
              ))}
            </div>
            <div>
              <p className="text-2xl font-bold text-ink font-display">50+</p>
              <p className="text-sm text-muted">Satisfied clients</p>
            </div>
          </div>
        </div>

        {/* Right: auto-scrolling vertical marquee of review cards */}
        <div className="relative h-[640px] [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]">
          <div className="absolute inset-0 overflow-hidden">
            <div className="flex flex-col gap-6 animate-marquee-vertical hover:[animation-play-state:paused] w-full">
              {loop.map((t, i) => (
                <ReviewCard key={`${t.name}-${i}`} t={t} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
