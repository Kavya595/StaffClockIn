import PageHeader from '../components/PageHeader'
import Contact from '../components/Contact'
import { pageHeaderImages } from '../data/content'

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        eyebrow="// Let's Talk"
        title="Tell us about your hiring or HR needs"
        desc="Whether it's one role or your whole workforce strategy, we'll reply within one business day."
        image={pageHeaderImages.contact}
      />
      <Contact />
    </>
  )
}
