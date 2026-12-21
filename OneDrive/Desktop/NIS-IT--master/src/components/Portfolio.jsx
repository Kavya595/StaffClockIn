import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, ArrowUpDown } from 'lucide-react'
import { portfolio } from '../data/content'

const categories = ['All', ...new Set(portfolio.map((p) => p.category))]

const sortOptions = [
  { value: 'default', label: 'Featured Order' },
  { value: 'name-asc', label: 'Name (A – Z)' },
  { value: 'name-desc', label: 'Name (Z – A)' },
  { value: 'category', label: 'Category' },
]

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = active === 'All' ? portfolio : portfolio.filter((p) => p.category === active)

    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      )
    }

    list = [...list]
    if (sort === 'name-asc') list.sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'name-desc') list.sort((a, b) => b.title.localeCompare(a.title))
    if (sort === 'category') list.sort((a, b) => a.category.localeCompare(b.category))

    return list
  }, [active, query, sort])

  return (
    <section id="portfolio" className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow">Our Portfolios</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-ink">Driving Success Through HR Projects</h2>
        </div>

        {/* search + sort controls */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects by name or category…"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-surface text-sm text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary transition-shadow"
            />
          </div>
          <div className="relative sm:w-56">
            <ArrowUpDown size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort projects"
              className="w-full appearance-none pl-11 pr-4 py-3 rounded-full bg-surface text-sm text-ink outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === c ? 'bg-deep text-white' : 'bg-surface text-ink hover:bg-primary/30'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? 'project' : 'projects'} found
        </p>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-xl2 overflow-hidden shadow-soft"
              >
                <Link to={`/portfolio/${p.slug}`} className="block cursor-pointer">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <span className="text-primary text-xs font-semibold uppercase tracking-wide">{p.category}</span>
                    <h3 className="text-white text-lg font-semibold mt-1">{p.title}</h3>
                    {p.services && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {p.services.map((s) => (
                          <span
                            key={s}
                            className="text-[11px] font-medium text-white/85 bg-white/15 rounded-full px-2.5 py-1"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                    <Plus size={18} className="text-deep" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted">
            No projects match “{query}”. Try clearing the search or picking a different category.
          </p>
        )}
      </div>
    </section>
  )
}
