import { Link } from 'react-router-dom'

export default function PageHeader({ eyebrow, title, desc, crumb, image }) {
  return (
    <section className="relative pt-44 pb-16 md:pt-48 md:pb-20 overflow-hidden bg-deep">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/90 to-deep/60" />
          <div className="absolute inset-0 bg-deep/40" />
        </>
      )}
      <div className="absolute -right-20 -top-16 w-80 h-80 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-24 bottom-0 w-72 h-72 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
      <div className="container-x relative">
        <nav className="text-xs text-white/50 flex items-center gap-2 mb-5">
          <Link to="/" className="hover:text-white/80">Home</Link>
          <span>/</span>
          <span className="text-primary">{crumb}</span>
        </nav>
        {eyebrow && <span className="eyebrow-tag">{eyebrow}</span>}
        <h1 className="mt-5 text-3xl md:text-5xl font-bold text-white max-w-2xl">{title}</h1>
        {desc && <p className="mt-4 text-white/70 max-w-xl leading-relaxed">{desc}</p>}
      </div>
    </section>
  )
}
