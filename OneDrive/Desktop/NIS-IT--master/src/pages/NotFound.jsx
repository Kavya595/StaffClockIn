import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container-x pt-48 pb-32 text-center">
      <div className="text-7xl font-display font-bold text-deep/15">404</div>
      <h1 className="mt-4 text-2xl font-bold text-deep">Page not found</h1>
      <p className="mt-3 text-muted max-w-md mx-auto">
        The page you're looking for may have moved or no longer exists.
      </p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        Back to home
      </Link>
    </section>
  )
}
