import useScrollProgress from '../hooks/useScrollProgress'
import ScrollProgressRing from './ScrollProgressRing'

export default function ScrollProgressFAB() {
  const progress = useScrollProgress()
  const visible = progress > 2

  return (
    <div
      className={`fixed bottom-6 right-5 md:right-8 z-40 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <ScrollProgressRing
        progress={progress}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="shadow-premium rounded-full bg-white/90 backdrop-blur-sm"
      />
    </div>
  )
}
