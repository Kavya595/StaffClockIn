import PageHeader from '../components/PageHeader'
import FAQ from '../components/FAQ'
import CTABand from '../components/CTABand'
import { pageHeaderImages } from '../data/content'

export default function FaqPage() {
  return (
    <>
      <PageHeader
        crumb="FAQ"
        eyebrow="// Quick Answers"
        title="Frequently asked questions"
        desc="Everything you need to know before starting a project with us. Can't find your answer? Reach out directly."
        image={pageHeaderImages.faq}
      />
      <FAQ />
      <CTABand
        title="Still have a question?"
        desc="Our team is happy to walk you through scope, timelines, and next steps on a quick call."
      />
    </>
  )
}
