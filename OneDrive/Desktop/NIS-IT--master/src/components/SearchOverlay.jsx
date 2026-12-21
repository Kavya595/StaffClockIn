import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, ArrowUpRight } from 'lucide-react'
import { searchIndex } from '../data/content'

const typeColors = {
  Job: 'bg-primary/20 text-deep',
  Portfolio: 'bg-blue-100 text-blue-700',
  Team: 'bg-purple-100 text-purple-700',
  Blog: 'bg-amber-100 text-amber-700',
  FAQ: 'bg-rose-100 text-rose-700',
  Page: 'bg-surface text-ink',
}

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) {
      setQuery('')
      // wait for the mount animation before focusing
      const t = setTimeout(() => inputRef.current?.focus(), 150)
      return () => clearTimeout(t)
    }
  }, [open])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
      )
      .slice(0, 8)
  }, [query])

  const goTo = (url) => {
    onClose()
    navigate(url)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-ink/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.65, 0, 0.35, 1] }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] w-[92vw] max-w-xl"
          >
            <div className="bg-white rounded-2xl shadow-premium overflow-hidden">
              <div className="flex items-center gap-3 px-5 py-4 border-b border-black/5">
                <Search size={20} className="text-muted shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search jobs, portfolio, team, blog…"
                  className="flex-1 bg-transparent outline-none text-base text-ink placeholder:text-muted"
                />
                <button
                  onClick={onClose}
                  aria-label="Close search"
                  className="w-8 h-8 rounded-full bg-surface flex items-center justify-center text-ink hover:bg-primary hover:text-deep transition-colors shrink-0"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto">
                {query.trim() === '' && (
                  <p className="px-5 py-8 text-sm text-muted text-center">
                    Start typing to search across jobs, portfolio, team members, and blog posts.
                  </p>
                )}

                {query.trim() !== '' && results.length === 0 && (
                  <p className="px-5 py-8 text-sm text-muted text-center">
                    No results for “{query}”. Try a different term.
                  </p>
                )}

                {results.map((item, i) => (
                  <button
                    key={`${item.type}-${item.title}-${i}`}
                    onClick={() => goTo(item.url)}
                    className="w-full flex items-start gap-3 px-5 py-4 text-left hover:bg-surface transition-colors border-b border-black/5 last:border-b-0"
                  >
                    <span
                      className={`shrink-0 mt-0.5 text-[10px] font-semibold uppercase tracking-wide px-2.5 py-1 rounded-full ${typeColors[item.type] || 'bg-surface text-ink'}`}
                    >
                      {item.type}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-semibold text-ink truncate">{item.title}</span>
                      <span className="block text-xs text-muted mt-0.5 line-clamp-1">{item.desc}</span>
                    </span>
                    <ArrowUpRight size={15} className="text-muted shrink-0 mt-1" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
