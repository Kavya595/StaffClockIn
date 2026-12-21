import PageHeader from '../components/PageHeader'
import { pageHeaderImages, legalContent, company } from '../data/content'

export default function TermsPage() {
  return (
    <>
      <PageHeader
        crumb="Terms & Conditions"
        eyebrow="// Legal"
        title="Terms & Conditions"
        desc="Last updated: July 2026. Please read these terms carefully before using our website or services."
        image={pageHeaderImages.terms}
      />

      <section className="section-pad bg-white">
        <div className="container-x max-w-3xl">
          <div className="space-y-10">
            {legalContent.terms.map((block) => (
              <div key={block.heading}>
                <h2 className="text-xl font-bold text-deep">{block.heading}</h2>
                <p className="mt-3 text-muted leading-relaxed">{block.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 p-6 rounded-xl2 bg-surface">
            <p className="text-sm text-muted">
              Questions about these terms? Contact us at{' '}
              <a href={`mailto:${company.email}`} className="text-deep font-semibold hover:underline">
                {company.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
