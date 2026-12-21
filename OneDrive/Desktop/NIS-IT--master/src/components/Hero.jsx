import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Award } from 'lucide-react'
import { heroImages } from '../data/content'

const heading = 'Driving Success Through Smarter HR Solutions'

// Widths we ask Unsplash for. The browser picks whichever matches the
// device's viewport + pixel density, so phones don't download the same
// 1920px asset a desktop monitor needs.
const HERO_WIDTHS = [480, 768, 1024, 1440, 1920, 2560]

function buildSrcSet(baseUrl) {
  return HERO_WIDTHS.map((w) => `${baseUrl}&w=${w}&q=75 ${w}w`).join(', ')
}

const HERO_SIZES = '100vw'

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % heroImages.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="home" className="relative min-h-[100svh] min-h-screen w-full overflow-hidden flex items-center pt-24 pb-14 sm:pt-28 sm:pb-16 md:pt-0 md:pb-0">
      <AnimatePresence mode="sync">
        <motion.img
          key={index}
          src={`${heroImages[index]}&w=1920&q=75`}
          srcSet={buildSrcSet(heroImages[index])}
          sizes={HERO_SIZES}
          alt=""
          role="presentation"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.12 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.4 }, scale: { duration: 6, ease: 'linear' } }}
          className="absolute inset-0 w-full h-full bg-deep object-cover object-center sm:object-[center_30%] md:object-center"
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-deep/92 via-deep/78 to-deep/50" />

      {/* floating shapes */}
      <div className="absolute -top-20 -right-20 w-56 h-56 sm:w-96 sm:h-96 rounded-full bg-primary/20 blur-3xl animate-blobmove" />
      <div className="absolute bottom-10 right-1/4 w-40 h-40 sm:w-64 sm:h-64 rounded-full bg-primary/10 blur-3xl animate-blobmove" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/3 left-10 w-6 h-6 rounded-full bg-primary/60 animate-floaty hidden md:block" />
      <div className="absolute bottom-1/4 left-1/3 w-4 h-4 rounded-full bg-primary/50 animate-floaty hidden md:block" style={{ animationDelay: '1.5s' }} />

      <div className="relative z-10 w-full pl-6 md:pl-14 lg:pl-20 pr-6">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow-tag"
          >
            // Trusted HR Partners
          </motion.span>

          <h1 className="mt-4 sm:mt-6 text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold text-white leading-[1.12] sm:leading-[1.08] flex flex-wrap">
            {heading.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.06 }}
                className="mr-2 sm:mr-3 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-4 sm:mt-6 text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl"
          >
            Empowering businesses with Recruitment & Staffing, Payroll & Compliance, Workforce
            Planning, Training & Development, Employee Engagement, and HR Consulting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link to="/contact" className="btn-primary !px-6 !py-3 text-sm sm:!px-7 sm:!py-3.5 sm:text-base">
                Get Started
              </Link>
            </motion.div>
            <Link to="/jobs" aria-label="Explore jobs" className="btn-circle !w-12 !h-12 sm:!w-14 sm:!h-14">
              <ArrowUpRight size={20} className="sm:w-[22px] sm:h-[22px]" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* floating badge card, glass-morphism style like the reference hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="hidden lg:block glass-dark absolute bottom-16 right-10 xl:right-20 rounded-2xl px-8 py-8 max-w-xs z-10"
      >
        <Award size={40} className="text-primary" strokeWidth={1.25} />
        <p className="mt-5 text-sm text-white/90 leading-relaxed">
          We provide tailored HR solutions that enhance employee performance, streamline
          processes, and drive organizational growth.
        </p>
      </motion.div>
    </section>
  )
}
