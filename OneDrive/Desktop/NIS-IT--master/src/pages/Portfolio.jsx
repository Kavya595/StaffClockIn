import PageHeader from '../components/PageHeader'
import Portfolio from '../components/Portfolio'
import Testimonials from '../components/Testimonials'
import CTABand from '../components/CTABand'
import { pageHeaderImages } from '../data/content'

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        crumb="Portfolio"
        eyebrow="// Our Work"
        title="HR programs we've helped design and scale"
        desc="A sample of recruitment drives, workforce plans, and HR programs delivered for clients across banking, healthcare, retail, and logistics."
        image={pageHeaderImages.portfolio}
      />
      <Portfolio />
      <Testimonials />
      <CTABand />
    </>
  )
}
