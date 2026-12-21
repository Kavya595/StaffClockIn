import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, MapPin, Phone, Mail, ChevronDown, Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { company, navMenu, officeImages } from '../data/content'
import Logo from './Logo.jsx'

export default function Offcanvas({ open, onClose }) {
  const [expanded, setExpanded] = useState(null)

  const toggle = (label) => setExpanded((cur) => (cur === label ? null : label))

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-ink/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[80] w-full sm:w-[420px] bg-deep text-white/85 overflow-y-auto"
          >
            <div className="flex items-center justify-between px-7 pt-7 pb-4">
              <Logo variant="lime" />
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-deep transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-7 pb-10">
              {/* mobile nav lives here as an accordion, doubling as the mobile menu */}
              <nav className="lg:hidden flex flex-col py-4 border-b border-white/10 mb-6">
                {navMenu.map((link) =>
                  link.children ? (
                    <div key={link.label} className="border-b border-white/5 last:border-b-0">
                      <button
                        onClick={() => toggle(link.label)}
                        className="w-full flex items-center justify-between py-3 text-lg font-display font-semibold text-white hover:text-primary transition-colors"
                        aria-expanded={expanded === link.label}
                      >
                        {link.label}
                        <ChevronDown
                          size={18}
                          className={`transition-transform duration-300 ${
                            expanded === link.label ? 'rotate-180 text-primary' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="flex flex-col gap-1 pb-3 pl-3">
                              {link.children.map((child) => (
                                <Link
                                  key={child.label}
                                  to={child.href}
                                  onClick={onClose}
                                  className="py-2 text-sm text-white/70 hover:text-primary transition-colors"
                                >
                                  — {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={onClose}
                      className="py-3 text-lg font-display font-semibold text-white hover:text-primary transition-colors border-b border-white/5 last:border-b-0"
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </nav>

              <p className="text-lg leading-relaxed text-white/80">
                Whether you're hiring talent, planning your workforce, or rethinking your
                people strategy, we turn your HR vision into lasting results.
              </p>

              <div className="mt-6 grid grid-cols-3 gap-2">
                {officeImages.map((src, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden">
                    <img src={src} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-5">
                <div className="flex gap-3">
                  <MapPin size={19} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">
                    {company.addressLine1}, {company.addressLine2}, {company.addressLine3}
                  </span>
                </div>
                <div className="flex gap-3 items-center">
                  <Phone size={19} className="text-primary shrink-0" />
                  <a href={company.phoneHref} className="text-sm hover:text-primary transition-colors">
                    {company.phoneDisplay}
                  </a>
                </div>
                <div className="flex gap-3 items-center">
                  <Mail size={19} className="text-primary shrink-0" />
                  <a href={`mailto:${company.email}`} className="text-sm hover:text-primary transition-colors">
                    {company.email}
                  </a>
                </div>
              </div>

              <div className="mt-9">
                <h4 className="text-sm font-semibold uppercase tracking-widest text-white mb-4">
                  Follow us
                </h4>
                <div className="flex gap-3">
                  {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      aria-label="Social link"
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary hover:text-deep transition-colors"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              <Link to="/contact" onClick={onClose} className="btn-primary mt-10 w-full justify-center">
                Get in touch
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
