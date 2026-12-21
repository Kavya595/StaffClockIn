import PageHeader from '../components/PageHeader'
import { pageHeaderImages, legalContent, company } from '../data/content'

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumb="Privacy Policy"
        eyebrow="// Legal"
        title="Privacy Policy"
        desc="Last updated: July 2026. This policy explains how NIS IT Consultants collects, uses, and protects your information."
        image={pageHeaderImages.privacy}
      />

      <section className="section-pad bg-white">
        <div className="container-x max-w-3xl">
          <div className="space-y-10">
            {legalContent.privacy.map((block) => (
              <div key={block.heading}>
                <h2 className="text-xl font-bold text-deep">{block.heading}</h2>
                <p className="mt-3 text-muted leading-relaxed">{block.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 p-6 rounded-xl2 bg-surface">
            <p className="text-sm text-muted">
              Questions about this policy? Contact us at{' '}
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
