import { ArrowUp } from 'lucide-react'

const SIZE = 56
const STROKE = 3
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function ScrollProgressRing({ progress = 0, onClick, className = '' }) {
  const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE

  return (
    <button
      onClick={onClick}
      aria-label={`Back to top, ${Math.round(progress)}% scrolled`}
      className={`group relative flex items-center justify-center ${className}`}
      style={{ width: SIZE, height: SIZE }}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="absolute inset-0 -rotate-90"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="rgba(6,59,58,0.15)"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#C7DF39"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 100ms linear' }}
        />
      </svg>
      <span className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-deep transition-colors">
        <ArrowUp size={16} />
      </span>
    </button>
  )
}
