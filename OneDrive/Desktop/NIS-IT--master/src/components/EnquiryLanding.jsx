import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, CheckCircle2, ArrowRight } from 'lucide-react'
import Logo from './Logo.jsx'
import { services } from '../data/content'

export default function EnquiryLanding() {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 500)
    return () => clearTimeout(t)
  }, [])

  const close = () => {
    setOpen(false)
  }

  // WhatsApp number that receives every enquiry submitted through this form.
  const WHATSAPP_NUMBER = '919908395735' // +91 99083 95735

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const message = [
      'New enquiry from website:',
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Email: ${data.get('email')}`,
      `Interested in: ${data.get('service')}`,
      `Message: ${data.get('message')}`,
    ].join('\n')

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank'
    )

    setSubmitted(true)
    setTimeout(close, 1800)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-deep/70 backdrop-blur-sm"
            onClick={close}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-label="Welcome — quick enquiry"
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-xl3 bg-white shadow-premium grid md:grid-cols-2"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/5 hover:bg-primary flex items-center justify-center transition-colors group"
            >
              <X size={18} className="text-ink group-hover:text-deep transition-colors" />
            </button>

            {/* left: welcome copy */}
            <div className="relative bg-deep p-8 sm:p-10 flex flex-col justify-center overflow-hidden">
              <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
              <div className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-primary/5 blur-3xl" aria-hidden="true" />
              <Logo variant="lime" className="relative" />
              <h2 className="relative mt-6 text-2xl sm:text-3xl font-bold text-white leading-tight">
                Welcome to NIS IT Consultants
              </h2>
              <p className="relative mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                Tell us a bit about what you're looking for — hiring, staffing, payroll, or HR
                support — and our team will reach out within one business day. Or, feel free to
                explore the site first.
              </p>
              <button
                onClick={close}
                className="relative mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-white transition-colors w-fit"
              >
                Just browsing, take me to the site
                <ArrowRight size={16} />
              </button>
            </div>

            {/* right: form */}
            <div className="p-8 sm:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10">
                  <CheckCircle2 size={48} className="text-primary" />
                  <h3 className="mt-5 text-xl font-bold text-ink">Thank you!</h3>
                  <p className="mt-2 text-sm text-muted max-w-xs">
                    We've received your enquiry and our team will get back to you within one
                    business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-ink mb-1.5 block">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full rounded-full border border-black/10 px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-ink mb-1.5 block">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        className="w-full rounded-full border border-black/10 px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-ink mb-1.5 block">Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full rounded-full border border-black/10 px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-ink mb-1.5 block">I'm interested in</label>
                    <select
                      name="service"
                      required
                      defaultValue=""
                      className="w-full rounded-full border border-black/10 px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all bg-white"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {services.map((s) => (
                        <option key={s.title} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-ink mb-1.5 block">Message</label>
                    <textarea
                      rows={3}
                      name="message"
                      required
                      className="w-full rounded-2xl border border-black/10 px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all resize-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="btn-primary w-full justify-center"
                  >
                    Submit Enquiry
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
