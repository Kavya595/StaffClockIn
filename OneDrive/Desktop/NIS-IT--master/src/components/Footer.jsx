import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowRight, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { company, navLinks, services } from '../data/content'
import Logo from './Logo.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative bg-deep text-white/80 pt-20 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />

      {/* newsletter band */}
      <div className="container-x relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-14 mb-16 border-b border-white/10">
        <h3 className="text-white text-3xl md:text-[2.5rem] leading-tight font-display font-bold max-w-md">
          Get the support you need, when you need it
        </h3>
        <div>
          <p className="text-sm text-white/50 mb-3">Sign up for our Newsletter</p>
          <form
            className="flex w-full lg:w-auto gap-3"
            onSubmit={(e) => {
              e.preventDefault()
              alert('Thanks for subscribing! (Wire this up to your email service.)')
            }}
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full lg:w-72 rounded-full bg-white/10 border border-white/15 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" className="btn-primary !px-5 shrink-0" aria-label="Subscribe">
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>

      <div className="container-x relative grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo variant="lime" />
          <p className="mt-5 text-sm leading-relaxed">
            Building smarter HR solutions for modern businesses — recruitment, payroll,
            training, and workforce consulting under one roof.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { Icon: Facebook, href: '#', label: 'Facebook' },
              { Icon: Instagram, href: '#', label: 'Instagram' },
              { Icon: Linkedin, href: '#', label: 'LinkedIn' },
              { Icon: Youtube, href: '#', label: 'YouTube' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-deep transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-primary font-semibold text-xl mb-5">Useful Links</h4>
          <ul className="space-y-3 text-sm">
            {navLinks
              .filter((l) => l.label !== 'Contact')
              .map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className="hover:text-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h4 className="text-primary font-semibold text-xl mb-5">Our Services</h4>
          <ul className="space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.title}>
                <Link to="/#services" className="hover:text-primary transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-primary font-semibold text-xl mb-5">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3 items-center">
              <Phone size={17} className="text-primary shrink-0" />
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
            </li>
            <li className="flex gap-3 items-center">
              <Mail size={17} className="text-primary shrink-0" />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin size={17} className="text-primary shrink-0 mt-0.5" />
              <span>
                {company.addressLine1}, {company.addressLine2}, {company.addressLine3}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative mt-14 bg-primary text-deep py-6">
        <div className="container-x flex flex-col sm:flex-row items-center justify-between gap-3 text-sm font-medium">
          <p>© Copyright {year} {company.name} All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/terms-and-conditions" className="hover:underline">Terms & Conditions</Link>
            <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
            <Link to="/faq" className="hover:underline">FAQ</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
