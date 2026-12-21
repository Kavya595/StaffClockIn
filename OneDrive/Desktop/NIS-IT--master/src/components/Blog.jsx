import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Calendar, Search, ArrowUpDown } from 'lucide-react'
import { blogPosts } from '../data/content'

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'title-asc', label: 'Title (A – Z)' },
]

export default function Blog() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('newest')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = blogPosts.filter(
      (p) =>
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )

    list = [...list]
    if (sort === 'newest') list.sort((a, b) => new Date(b.date) - new Date(a.date))
    if (sort === 'oldest') list.sort((a, b) => new Date(a.date) - new Date(b.date))
    if (sort === 'title-asc') list.sort((a, b) => a.title.localeCompare(b.title))

    return list
  }, [query, sort])

  return (
    <section id="blog" className="section-pad bg-white">
      <div className="container-x">
        <div className="max-w-2xl mx-auto text-center">
          <span className="eyebrow">From the Blog</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-ink">Insights &amp; Industry Perspectives</h2>
        </div>

        {/* search + sort controls */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles by title or topic…"
              className="w-full pl-11 pr-4 py-3 rounded-full bg-surface text-sm text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary transition-shadow"
            />
          </div>
          <div className="relative sm:w-52">
            <ArrowUpDown size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort articles"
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

        <p className="mt-6 text-center text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? 'article' : 'articles'} found
        </p>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((post, i) => (
            <motion.article
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="card-premium overflow-hidden group"
            >
              <div className="overflow-hidden">
                <img
                  src={post.img}
                  alt={post.title}
                  className="w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-7">
                <div className="flex items-center gap-4 text-xs text-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} /> {post.date}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-deep font-semibold">
                    {post.category}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink leading-snug group-hover:text-deep transition-colors">
                  {post.title}
                </h3>
                <Link to={`/blog/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-deep">
                  Read More
                  <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-muted">
            No articles match “{query}”. Try a different search term.
          </p>
        )}
      </div>
    </section>
  )
}
