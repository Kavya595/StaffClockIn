import Hero from '../components/Hero'
import CompaniesMarquee from '../components/CompaniesMarquee'
import About from '../components/About'
import Stats from '../components/Stats'
import Portfolio from '../components/Portfolio'
import WhyChooseUs from '../components/WhyChooseUs'
import Technologies from '../components/Technologies'
import Testimonials from '../components/Testimonials'
import Blog from '../components/Blog'
import CTABand from '../components/CTABand'

export default function Home() {
  return (
    <>
      <Hero />
      <CompaniesMarquee />
      <About />
      <div className="h-8 md:h-14 bg-white" aria-hidden="true" />
      <Stats />
      <Portfolio />
      <WhyChooseUs />
      <Technologies />
      <Testimonials />
      <Blog />
      <CTABand />
    </>
  )
}
