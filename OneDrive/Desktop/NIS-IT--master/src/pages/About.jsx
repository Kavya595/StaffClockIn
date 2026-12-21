import PageHeader from '../components/PageHeader'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import Process from '../components/Process'
import CTABand from '../components/CTABand'
import { pageHeaderImages } from '../data/content'

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        eyebrow="// Who We Are"
        title="An HR partner built around accountability"
        desc="15+ years recruiting, developing, and supporting the workforce of growing businesses — with a team that stays with you past placement."
        image={pageHeaderImages.about}
      />
      <About />
      <div className="h-8 md:h-14 bg-white" aria-hidden="true" />
      <WhyChooseUs />
      <Process />
      <CTABand />
    </>
  )
}
