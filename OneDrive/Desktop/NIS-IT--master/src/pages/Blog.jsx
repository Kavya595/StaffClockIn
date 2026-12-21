import PageHeader from '../components/PageHeader'
import Blog from '../components/Blog'
import FAQ from '../components/FAQ'
import { pageHeaderImages } from '../data/content'

export default function BlogPage() {
  return (
    <>
      <PageHeader
        crumb="Blog"
        eyebrow="// Notes"
        title="Insights & industry perspectives"
        desc="Practical writing on recruitment, HR strategy, employee engagement, and running people teams well."
        image={pageHeaderImages.blog}
      />
      <Blog />
      <FAQ />
    </>
  )
}
