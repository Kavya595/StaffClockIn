import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, Search, Menu, ChevronDown } from 'lucide-react'
import { navMenu, company } from '../data/content'
import Logo from './Logo.jsx'
import Offcanvas from './Offcanvas.jsx'
import SearchOverlay from './SearchOverlay.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setActiveDropdown(null)
  }, [location.pathname])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 glass shadow-soft' : 'py-5 bg-white'
        }`}
      >
        <div className="container-x !px-3 sm:!px-6 md:!px-10 flex items-center justify-between gap-1.5 sm:gap-6">
          <Link to="/" className="flex items-center shrink-0">
            <Logo variant="dark" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1.5">
            {navMenu.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `flex items-center gap-1.5 px-5 py-3 text-base font-medium rounded-full transition-colors ${
                        isActive ? 'text-deep' : 'text-ink hover:text-deep'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        activeDropdown === link.label ? 'rotate-180' : ''
                      }`}
                    />
                  </NavLink>

                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 transition-all duration-300 ${
                      activeDropdown === link.label
                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                        : 'opacity-0 -translate-y-2 pointer-events-none'
                    }`}
                  >
                    <div className="bg-white rounded-2xl shadow-premium border border-black/5 p-2 overflow-hidden">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          className="flex items-center justify-between px-4 py-3 text-sm font-medium text-ink rounded-xl hover:bg-primary/15 hover:text-deep transition-colors group/item"
                        >
                          {child.label}
                          <ChevronDown
                            size={13}
                            className="-rotate-90 opacity-0 -translate-x-1 group-hover/item:opacity-60 group-hover/item:translate-x-0 transition-all"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.label}
                  to={link.href}
                  end={link.href === '/'}
                  className={({ isActive }) =>
                    `px-5 py-3 text-base font-medium relative group rounded-full ${
                      isActive ? 'text-deep' : 'text-ink hover:text-deep'
                    }`
                  }
                >
                  {link.label}
                  <span className="absolute bottom-1.5 left-5 right-5 h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a href={company.phoneHref} className="flex items-center gap-2.5 text-base text-ink group whitespace-nowrap">
              <span className="w-11 h-11 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors shrink-0">
                <Phone size={19} className="text-deep" />
              </span>
              <span className="font-semibold whitespace-nowrap">{company.phoneDisplay}</span>
            </a>
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="text-ink hover:text-deep transition-colors"
            >
              <Search size={22} />
            </button>
            <Link to="/contact" className="btn-primary !px-7 !py-4 text-base">
              Get Free Consultation
            </Link>
            <button
              aria-label="Open menu panel"
              onClick={() => setOpen(true)}
              className="w-11 h-11 rounded-full bg-primary text-deep flex items-center justify-center shrink-0 hover:bg-deep hover:text-primary transition-colors outline-none [-webkit-tap-highlight-color:transparent]"
            >
              <Menu size={20} />
            </button>
          </div>

          <div className="lg:hidden flex items-center gap-1 xs:gap-2 shrink-0">
            <Link
              to="/contact"
              style={{ whiteSpace: 'nowrap' }}
              className="inline-flex items-center justify-center shrink-0 bg-primary text-deep font-semibold rounded-full shadow-glow transition-all duration-300 hover:bg-deep hover:text-white active:scale-95 px-2 py-1.5 text-[8px] leading-none xs:px-3 xs:py-2 xs:text-[11px] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Get Free Consultation
            </Link>
            <button
              className="text-ink p-1 xs:p-1.5 shrink-0 bg-transparent border-0 outline-none [-webkit-tap-highlight-color:transparent]"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search size={17} className="xs:w-5 xs:h-5" />
            </button>
            <button
              className="text-deep bg-primary rounded-full p-1.5 xs:p-2 shrink-0 border-0 outline-none [-webkit-tap-highlight-color:transparent]"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={16} className="xs:w-[18px] xs:h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      <Offcanvas open={open} onClose={() => setOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
