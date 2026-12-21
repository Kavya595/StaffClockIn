import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HelpCircle, ChevronDown, ChevronRight } from 'lucide-react'
import { faqs, faqImage, faqHeading } from '../data/content'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section-pad bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <span className="eyebrow-tag">{faqHeading.eyebrow}</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-ink max-w-md">
            {faqHeading.title}
          </h2>

          <div className="mt-10 divide-y divide-black/10 border-t border-black/10">
            {faqs.map((f, i) => {
              const isOpen = openIndex === i
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full flex items-center gap-4 py-6 text-left group"
                  >
                    <span className="shrink-0 w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
                      <HelpCircle size={18} className="text-deep" />
                    </span>
                    <span
                      className={`flex-1 font-semibold transition-colors ${
                        isOpen ? 'text-deep' : 'text-ink group-hover:text-deep'
                      }`}
                    >
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 0 : 0 }}
                      className="shrink-0 text-deep/60"
                    >
                      {isOpen ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="pl-[3.25rem] pb-6 text-sm text-muted leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>

        <div className="relative lg:sticky lg:top-32">
          <div className="rounded-xl3 overflow-hidden shadow-premium">
            <img
              src={faqImage}
              alt="Our team supporting a client"
              className="w-full h-[420px] md:h-[560px] object-cover"
            />
          </div>
          <div className="absolute -z-10 -right-6 -bottom-6 w-40 h-40 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
