import { Cloud, Server, Cpu, Layers, Hexagon, Zap, Globe2, Boxes } from 'lucide-react'
import { companiesMarquee } from '../data/content'

// A distinct little glyph per brand so each card reads like its own
// wordmark rather than a repeated generic icon.
const glyphs = [Cloud, Server, Cpu, Layers, Hexagon, Zap, Globe2, Boxes]

export default function CompaniesMarquee() {
  const loop = [...companiesMarquee, ...companiesMarquee]

  return (
    <div className="relative bg-surface overflow-hidden py-20">
      <div className="container-x flex items-center gap-6 mb-12">
        <span className="hidden sm:block flex-1 h-px bg-black/10" />
        <p className="text-center text-lg md:text-xl font-medium text-ink shrink-0">
          More Than <span className="text-deep font-bold">100+</span> Brands Trust NIS IT
        </p>
        <span className="hidden sm:block flex-1 h-px bg-black/10" />
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-surface to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-surface to-transparent z-10" />
        <div className="flex w-max animate-marquee">
          {loop.map((name, i) => {
            const Glyph = glyphs[i % glyphs.length]
            return (
              <div
                key={`${name}-${i}`}
                className="group mx-4 shrink-0 w-64 h-28 rounded-2xl bg-white shadow-soft flex items-center justify-center gap-3 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:-translate-y-1 transition-all duration-300"
              >
                <Glyph size={30} className="text-deep shrink-0" strokeWidth={1.75} />
                <span className="font-display font-bold text-2xl text-ink whitespace-nowrap">
                  {name}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
