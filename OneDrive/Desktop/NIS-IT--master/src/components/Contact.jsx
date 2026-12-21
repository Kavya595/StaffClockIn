import { motion } from 'framer-motion'
import { MapPin, Phone, Mail } from 'lucide-react'
import { company } from '../data/content'

const fields = [
  { name: 'name', label: 'Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'company', label: 'Company', type: 'text' },
]

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thanks! We will get back to you shortly. (Wire this up to your backend or a service like Formspree.)')
  }

  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-x grid lg:grid-cols-2 gap-14">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Contact Us</span>
          <h2 className="mt-5 text-3xl md:text-4xl font-bold text-ink">Let&rsquo;s Build a Stronger Team</h2>
          <p className="mt-4 text-muted leading-relaxed max-w-md">
            Reach out for a free consultation on your hiring or HR needs. We usually reply
            within one business day.
          </p>

          <div className="mt-9 space-y-5">
            <div className="flex items-start gap-4">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-primary/20 flex items-center justify-center">
                <MapPin size={19} className="text-deep" />
              </span>
              <p className="text-sm text-ink leading-relaxed pt-2">
                {company.addressLine1}
                <br />
                {company.addressLine2}
                <br />
                {company.addressLine3}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-primary/20 flex items-center justify-center">
                <Phone size={19} className="text-deep" />
              </span>
              <a href={company.phoneHref} className="text-sm text-ink font-semibold">
                {company.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-primary/20 flex items-center justify-center">
                <Mail size={19} className="text-deep" />
              </span>
              <a href={`mailto:${company.email}`} className="text-sm text-ink font-semibold">
                {company.email}
              </a>
            </div>
          </div>

          <div className="mt-8 rounded-xl2 overflow-hidden shadow-soft h-64">
            <iframe
              title="NIS IT Consultants location"
              src={company.mapEmbed}
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="bg-surface rounded-xl3 shadow-soft p-8 md:p-10"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            {fields.map((f) => (
              <div key={f.name} className={f.name === 'company' ? 'sm:col-span-2' : ''}>
                <label className="text-sm font-medium text-ink mb-1.5 block">{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  required={f.name !== 'company'}
                  className="w-full rounded-full border border-black/10 px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all"
                />
              </div>
            ))}
          </div>
          <div className="mt-5">
            <label className="text-sm font-medium text-ink mb-1.5 block">Message</label>
            <textarea
              rows={4}
              required
              className="w-full rounded-2xl border border-black/10 px-5 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all resize-none"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="btn-primary mt-7 w-full justify-center"
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  )
}
