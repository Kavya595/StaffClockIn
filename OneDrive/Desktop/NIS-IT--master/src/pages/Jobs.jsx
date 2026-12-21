import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import JobCard from '../components/JobCard'
import FAQ from '../components/FAQ'
import CTABand from '../components/CTABand'
import { jobs, pageHeaderImages } from '../data/content'
import { Search } from 'lucide-react'

export default function Jobs() {
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All')

  const departments = ['All', ...new Set(jobs.map((j) => j.department))]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return jobs.filter((j) => {
      const matchesQuery =
        !q ||
        j.title.toLowerCase().includes(q) ||
        j.technologies.some((t) => t.toLowerCase().includes(q))
      const matchesDept = department === 'All' || j.department === department
      return matchesQuery && matchesDept
    })
  }, [query, department])

  return (
    <>
      <PageHeader
        crumb="Jobs"
        eyebrow="// We're Hiring"
        title="Build your career with NIS IT Consultants"
        desc="Explore open roles across recruitment, HR operations, learning & development, and compliance — and help us support real clients."
        image={pageHeaderImages.jobs}
      />

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl mx-auto">
            <div className="relative flex-1">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by role or skill…"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-surface text-sm text-ink placeholder:text-muted outline-none focus:ring-2 focus:ring-primary transition-shadow"
              />
            </div>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              aria-label="Filter by department"
              className="sm:w-52 appearance-none px-5 py-3 rounded-full bg-surface text-sm text-ink outline-none focus:ring-2 focus:ring-primary transition-shadow cursor-pointer"
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <p className="mt-6 text-center text-sm text-muted">
            {filtered.length} {filtered.length === 1 ? 'opening' : 'openings'} found
          </p>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((job, i) => (
              <JobCard key={job.slug} job={job} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="mt-10 text-center text-muted">
              No roles match “{query}”. Try a different search term.
            </p>
          )}
        </div>
      </section>

      <FAQ />
      <CTABand
        title="Don't see the right role?"
        desc="Send us your resume anyway — we're always looking for great people to join the team."
      />
    </>
  )
}
