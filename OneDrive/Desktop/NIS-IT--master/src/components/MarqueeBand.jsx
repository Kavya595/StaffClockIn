import { Sparkle } from 'lucide-react'
import { marqueeItems } from '../data/content'

export default function MarqueeBand() {
  const loop = [...marqueeItems, ...marqueeItems]
  return (
    <div className="relative bg-primary overflow-hidden py-4 border-y border-deep/10">
      <div className="flex w-max animate-marquee">
        {loop.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-3 mx-6 shrink-0">
            <Sparkle size={16} className="text-deep shrink-0" />
            <span className="text-deep font-display font-semibold text-base md:text-lg whitespace-nowrap">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
