import { technologies } from '../data/content'

export default function Technologies() {
  const loop = [...technologies, ...technologies]
  return (
    <section id="services" className="py-16 bg-surface border-y border-black/5 overflow-hidden">
      <div className="container-x mb-10 text-center">
        <span className="eyebrow">Our Services</span>
        <h2 className="mt-4 text-2xl md:text-3xl font-bold text-ink">
          Comprehensive HR Solutions We Deliver
        </h2>
      </div>

      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee">
          {loop.map((t, i) => {
            const Icon = t.icon
            return (
              <div
                key={`${t.name}-${i}`}
                className="flex items-center gap-3 mx-4 px-10 py-7 bg-white rounded-2xl shadow-soft hover:shadow-premium hover:-translate-y-1 transition-all duration-300 shrink-0"
              >
                <Icon size={26} className="text-deep/70" />
                <span className="font-semibold text-ink whitespace-nowrap tracking-wide">
                  {t.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
