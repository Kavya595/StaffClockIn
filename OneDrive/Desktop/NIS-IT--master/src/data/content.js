import {
  Users, UserCheck, Wallet, GraduationCap, ShieldCheck, Building2, HeartHandshake, ClipboardCheck,
} from 'lucide-react'

export const company = {
  name: 'NIS IT Consultants Pvt. Ltd.',
  addressLine1: 'Unit 410, 4th Floor, Manjeera Majestic Commercial',
  addressLine2: 'KPHB, Kukatpally, JNTU – Hitex Madhapur Road',
  addressLine3: 'Hyderabad – 500085, Telangana',
  phoneDisplay: '+91 40-3187 0947',
  phoneHref: 'tel:+914031870947',
  whatsappNumber: '+91 9908395735',
  whatsappMessage: "Hi NIS IT Consultants, I'd like to know more about your services.",
  email: 'contactus@nisitconsultants.com',
  mapEmbed:
    'https://www.google.com/maps?q=JNTU+Kukatpally+Hyderabad+500085&output=embed',
}

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Jobs', href: '/jobs' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
]

// Dropdown / accordion structure used by the Navbar + mobile Offcanvas.
// Each item can optionally carry `children` which renders as a hover
// dropdown on desktop and an expandable accordion panel on mobile.
export const navMenu = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Who We Are', href: '/about' },
      { label: 'Careers', href: '/jobs' },
    ],
  },
  {
    label: 'Pages',
    href: '#',
    children: [
      { label: 'About Us', href: '/about' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
    ],
  },
  { label: 'Jobs', href: '/jobs' },
  {
    label: 'Portfolio',
    href: '/portfolio',
    children: [
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Case Studies', href: '/portfolio' },
    ],
  },
  { label: 'Blog', href: '/blog' },
]

// Scrolling highlight band shown under the header — quick, punchy HR taglines.
export const marqueeItems = [
  'Trusted HR Partners',
  'Better Hiring Decisions',
  'People-First HR Solutions',
  'Talent. Culture. Growth.',
  'Smarter Workforce Strategies',
  'Building Careers Together',
]

export const pageHeaderImages = {
  about: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1600&auto=format&fit=crop',
  jobs: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop',
  portfolio: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop',
  team: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1600&auto=format&fit=crop',
  blog: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop',
  contact: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop',
  faq: 'https://images.unsplash.com/photo-1560264280-88b68371db39?q=80&w=1600&auto=format&fit=crop',
  terms: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop',
  privacy: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1600&auto=format&fit=crop',
}

export const faqImage =
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop'

export const officeImages = [
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=400&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=400&auto=format&fit=crop',
]

// Base Unsplash image ids (no size params) — actual widths are requested
// per-device by the Hero component so mobile/tablet/desktop each download
// an appropriately sized image instead of one giant 1920px file for all.
export const heroImages = [
  'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop',
  'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop',
  'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop',
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop',
]

// Companies / clients shown in the logo-style marquee band under the Hero.
export const companiesMarquee = [
  'Google',
  'Microsoft',
  'Amazon',
  'IBM',
  'Accenture',
  'TCS',
  'Infosys',
  'Wipro',
  'Cognizant',
  'Deloitte',
  'Capgemini',
  'HCLTech',
]

// Open roles — internal careers at NIS IT, an HR staffing & consulting firm.
export const jobs = [
  {
    slug: 'senior-talent-acquisition-specialist',
    title: 'Senior Talent Acquisition Specialist',
    department: 'Recruitment',
    location: 'Hyderabad (Hybrid)',
    type: 'Full-time',
    experience: '4 – 7 yrs',
    salary: '₹8L – ₹14L / yr',
    technologies: ['Recruitment', 'Boolean Search', 'ATS Tools', 'Stakeholder Management'],
    posted: 'Jun 28, 2026',
    description:
      'Own end-to-end hiring for marquee client accounts — from role scoping to offer negotiation and onboarding handover.',
  },
  {
    slug: 'hr-business-partner',
    title: 'HR Business Partner',
    department: 'HR Operations',
    location: 'Hyderabad (On-site)',
    type: 'Full-time',
    experience: '3 – 6 yrs',
    salary: '₹9L – ₹15L / yr',
    technologies: ['Employee Relations', 'HRMS', 'Policy Design', 'Performance Management'],
    posted: 'Jun 24, 2026',
    description:
      'Partner with client leadership teams to shape people strategy, resolve employee concerns, and strengthen workplace culture.',
  },
  {
    slug: 'payroll-compliance-executive',
    title: 'Payroll & Compliance Executive',
    department: 'Compliance',
    location: 'Hyderabad (Hybrid)',
    type: 'Full-time',
    experience: '2 – 5 yrs',
    salary: '₹6L – ₹10L / yr',
    technologies: ['Payroll Processing', 'PF & ESI', 'Statutory Compliance', 'Excel'],
    posted: 'Jun 20, 2026',
    description:
      'Run accurate, on-time payroll cycles and keep client accounts fully compliant with labor law and statutory filings.',
  },
  {
    slug: 'learning-development-manager',
    title: 'Learning & Development Manager',
    department: 'Learning & Development',
    location: 'Hyderabad (Hybrid)',
    type: 'Full-time',
    experience: '4 – 8 yrs',
    salary: '₹11L – ₹18L / yr',
    technologies: ['Training Design', 'Leadership Coaching', 'LMS', 'Needs Assessment'],
    posted: 'Jun 15, 2026',
    description:
      'Design and deliver training programs that build employee skills and prepare rising talent for leadership roles.',
  },
  {
    slug: 'client-relationship-manager-staffing',
    title: 'Client Relationship Manager (Staffing)',
    department: 'Client Relations',
    location: 'Hyderabad (On-site)',
    type: 'Full-time',
    experience: '3 – 6 yrs',
    salary: '₹8L – ₹13L / yr',
    technologies: ['Account Management', 'Contract Staffing', 'Negotiation', 'CRM'],
    posted: 'Jun 10, 2026',
    description:
      'Be the trusted point of contact for staffing clients, translating workforce needs into hiring plans that deliver.',
  },
  {
    slug: 'recruitment-consultant-bulk-hiring',
    title: 'Recruitment Consultant – Bulk Hiring',
    department: 'Recruitment',
    location: 'Hyderabad (On-site)',
    type: 'Full-time',
    experience: '2 – 4 yrs',
    salary: '₹5L – ₹9L / yr',
    technologies: ['Volume Hiring', 'Sourcing', 'Screening', 'Vendor Coordination'],
    posted: 'Jun 05, 2026',
    description:
      'Drive high-volume, time-bound hiring drives for retail, BPO, and manufacturing clients across multiple locations.',
  },
]

// HR services we deliver — powers the scrolling "Our Services" band.
export const technologies = [
  { name: 'Recruitment & Staffing', icon: Users },
  { name: 'Payroll & Compliance', icon: Wallet },
  { name: 'Workforce Planning', icon: Building2 },
  { name: 'Training & Development', icon: GraduationCap },
  { name: 'Employee Engagement', icon: HeartHandshake },
  { name: 'HR Consulting', icon: UserCheck },
  { name: 'Background Verification', icon: ClipboardCheck },
  { name: 'HR Compliance', icon: ShieldCheck },
]

// Featured HR services shown in the footer "Our Services" column and other
// service-focused sections across the site.
export const services = [
  { title: 'Recruitment & Staffing', desc: 'End-to-end hiring for permanent, contract, and bulk workforce needs.' },
  { title: 'Workforce Planning', desc: 'Anticipate staffing needs and align headcount with business goals.' },
  { title: 'Payroll & Compliance', desc: 'Accurate payroll runs and full statutory and labor-law compliance.' },
  { title: 'Training & Development', desc: 'Programs that build skills and grow future leaders from within.' },
  { title: 'Employee Engagement', desc: 'Initiatives that build a positive, high-retention workplace culture.' },
  { title: 'HR Consulting', desc: 'Strategic HR support to implement best practices across your organization.' },
]

export const stats = [
  { end: 5000, suffix: '+', label: 'Successful Placements' },
  { end: 300, suffix: '+', label: 'Corporate Clients' },
  { end: 15, suffix: '+', label: 'Years of Experience' },
  { end: 98, suffix: '%', label: 'Client Retention Rate' },
]

export const processSteps = [
  { title: 'Requirement', desc: 'We map role requirements, team fit, and hiring timelines before sourcing begins.' },
  { title: 'Sourcing', desc: 'Targeted sourcing across our talent network, job boards, and referrals.' },
  { title: 'Screening', desc: 'Structured screening and assessments to shortlist only the right-fit candidates.' },
  { title: 'Interviews', desc: 'Coordinated interview loops with fast, transparent feedback for every candidate.' },
  { title: 'Offer & Onboarding', desc: 'Offer negotiation, paperwork, and a smooth first-day onboarding experience.' },
  { title: 'Payroll Setup', desc: 'Payroll, benefits, and compliance set up correctly from day one.' },
  { title: 'Ongoing Support', desc: 'Continued HR support long after placement — reviews, retention, and growth.' },
]

export const portfolio = [
  {
    slug: 'finbridge-talent-transformation',
    title: 'FinBridge Talent Transformation',
    category: 'Recruitment',
    img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop',
    client: 'FinBridge Financial Services',
    startDate: 'March 3, 2025',
    projectUrl: 'https://www.finbridge.example.com',
    services: ['Recruitment & Staffing', 'Workforce Planning', 'HR Consulting'],
    description:
      'FinBridge needed to scale its operations team quickly while meeting strict compliance and background-check requirements. We ran a structured hiring program that filled every critical role within an aggressive quarter-end deadline.',
    highlights: [
      'Filled 40+ critical roles in under 90 days',
      'Full background verification and compliance checks',
      'Streamlined interview-to-offer process',
      'Zero attrition in placed roles after six months',
    ],
  },
  {
    slug: 'medcare-workforce-wellness',
    title: 'MedCare Workforce Wellness Program',
    category: 'Culture',
    img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop',
    client: 'MedCare Health Group',
    startDate: 'July 14, 2025',
    projectUrl: 'https://www.medcare.example.com',
    services: ['Employee Engagement', 'HR Consulting', 'Training & Development'],
    description:
      'MedCare wanted to reduce frontline staff burnout and improve morale across its care teams. We designed an engagement and wellness program built around real employee feedback and healthcare-specific workflows.',
    highlights: [
      'Employee satisfaction scores up 28% in one year',
      'Monthly recognition and wellness initiatives launched',
      'Manager training on supportive feedback practices',
      'Turnover among frontline staff down significantly',
    ],
  },
  {
    slug: 'retailiq-leadership-development',
    title: 'RetailIQ Leadership Development Initiative',
    category: 'Development',
    img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
    client: 'RetailIQ',
    startDate: 'October 6, 2024',
    projectUrl: 'https://www.retailiq.example.com',
    services: ['Training & Development', 'HR Consulting', 'Workforce Planning'],
    description:
      'RetailIQ was promoting store managers into regional roles without a structured path to prepare them. We built a leadership development track combining coaching, workshops, and on-the-job milestones.',
    highlights: [
      '60+ managers completed the leadership track',
      'Custom coaching plans for high-potential employees',
      'Clear promotion criteria rolled out company-wide',
      'Internal promotion rate up across regional teams',
    ],
  },
  {
    slug: 'cloudfleet-workforce-planning',
    title: 'CloudFleet Workforce Planning Overhaul',
    category: 'Workforce',
    img: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop',
    client: 'CloudFleet',
    startDate: 'January 20, 2025',
    projectUrl: 'https://www.cloudfleet.example.com',
    services: ['Workforce Planning', 'Payroll & Compliance', 'HR Consulting'],
    description:
      'CloudFleet\u2019s seasonal delivery spikes were causing constant understaffing and overtime costs. We rebuilt their workforce planning model to forecast demand and staff proactively across every depot.',
    highlights: [
      'Seasonal staffing forecasts accurate within 5%',
      'Overtime costs reduced by 32%',
      'Contract-to-permanent pipeline established',
      'Real-time headcount visibility across every depot',
    ],
  },
  {
    slug: 'edusphere-hr-strategy',
    title: 'EduSphere HR Strategy Redesign',
    category: 'Strategy',
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    client: 'EduSphere Learning',
    startDate: 'May 2, 2025',
    projectUrl: 'https://www.edusphere.example.com',
    services: ['HR Consulting', 'Workforce Planning', 'Employee Engagement'],
    description:
      'EduSphere was scaling fast but had no formal HR strategy in place. We built their people strategy from the ground up — policies, career frameworks, and a hiring roadmap tied to business growth.',
    highlights: [
      'First formal HR policy handbook launched company-wide',
      'Career leveling framework introduced for 200+ staff',
      'Hiring roadmap aligned to 3-year growth plan',
      'Manager satisfaction with HR support up sharply',
    ],
  },
  {
    slug: 'securenet-culture-engagement',
    title: 'SecureNet Culture & Engagement Program',
    category: 'Culture',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    client: 'SecureNet Systems',
    startDate: 'August 11, 2025',
    projectUrl: 'https://www.securenet.example.com',
    services: ['Employee Engagement', 'HR Consulting', 'Training & Development'],
    description:
      'SecureNet\u2019s distributed security teams felt disconnected from company culture. We built a unified engagement program with regular check-ins, recognition, and shared rituals across every location.',
    highlights: [
      'Employee engagement survey scores up 22 points',
      'Cross-location recognition program launched',
      'Manager check-in cadence standardized company-wide',
      'Voluntary attrition down within the first year',
    ],
  },
]

export const testimonials = [
  { name: 'Rohan Malhotra', role: 'FinBridge Financial Services', quote: 'We had 40 open roles and a hard quarter-end deadline. NIS IT filled every single one in under three months, and every hire is still with us a year later.', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop' },
  { name: 'Ayesha Khan', role: 'MedCare Health Group', quote: 'Frontline staff burnout was our biggest problem. The wellness program NIS IT built brought our satisfaction scores up nearly 30% within a year.', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop' },
  { name: 'David Chen', role: 'RetailIQ', quote: 'Sixty of our store managers went through the leadership track NIS IT designed. Our internal promotion rate has never been higher, and turnover in that group is down sharply.', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop' },
  { name: 'Priya Nair', role: 'CloudFleet', quote: 'They rebuilt our entire seasonal staffing model from scratch. We cut overtime costs by 32% in the first year and finally have real visibility into headcount across every depot.', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop' },
]

export const blogPosts = [
  { slug: 'top-recruitment-trends-2026', title: 'Top Recruitment Trends Shaping Hiring in 2026', category: 'Recruitment', date: 'Jun 18, 2026', img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop' },
  { slug: 'remote-first-hr-policy-guide', title: 'A Practical Guide to Building a Remote-First HR Policy', category: 'HR Strategy', date: 'Jun 04, 2026', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop' },
  { slug: 'employee-engagement-retention-strategy', title: 'Why Employee Engagement Is the New Retention Strategy', category: 'Employee Engagement', date: 'May 22, 2026', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop' },
]

export const faqHeading = {
  eyebrow: '// Quick Answers',
  title: 'HR Support and Guidance',
}

export const faqs = [
  { q: 'What services do you offer?', a: 'We offer a full range of HR services including recruitment, workforce planning, employee engagement, training, and HR compliance support.' },
  { q: 'How do you hire talent?', a: 'We combine targeted sourcing, structured screening, and coordinated interview loops to shortlist only the right-fit candidates for every role.' },
  { q: 'Can you handle payroll?', a: 'Yes, our payroll and compliance services ensure accurate compensation, benefits management, and adherence to labor laws so operations run smoothly.' },
  { q: 'Do you provide training programs?', a: 'Yes, we design training programs that build employee skills and leadership abilities, helping teams grow and meet new challenges.' },
  { q: 'How quickly can we start?', a: 'We can usually begin sourcing within a few days after completing the initial consultation and requirement mapping.' },
  { q: 'Do you support contract and bulk staffing?', a: 'Yes. We run both individual placements and large-scale, time-bound hiring drives for clients across retail, BPO, and manufacturing.' },
  { q: 'Do you offer post-placement support?', a: 'Every engagement includes post-placement check-ins, and we offer ongoing HR retainer support for ongoing workforce needs.' },
]

export const legalContent = {
  terms: [
  {
    heading: '1. Agreement to Terms',
    body: 'By accessing or using the NIS IT Consultants Private Limited website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue using our website and services.',
  },
  {
    heading: '2. Services',
    body: 'NIS IT Consultants Private Limited provides recruitment, staffing, payroll support, HR consulting, IT consulting, workforce planning, training, and related professional services. The scope, pricing, timeline, and deliverables of each engagement shall be governed by a mutually agreed proposal, quotation, agreement, or Statement of Work (SOW).',
  },
  {
    heading: '3. Eligibility',
    body: 'By using our website, you confirm that you are at least 18 years of age and legally capable of entering into binding agreements under the Indian Contract Act, 1872.',
  },
  {
    heading: '4. Client Responsibilities',
    body: 'Clients agree to provide accurate information, timely feedback, required documentation, and necessary cooperation to enable successful delivery of recruitment, consulting, or staffing services. Delays caused by incomplete or inaccurate information may affect project timelines.',
  },
  {
    heading: '5. Confidentiality',
    body: 'All client, candidate, and business information shared during an engagement shall be treated as confidential and used solely for providing the agreed services unless disclosure is required by applicable law or authorized by the concerned party.',
  },
  {
    heading: '6. Payments',
    body: 'Invoices shall be payable according to the payment terms specified in the applicable proposal or agreement. Delayed payments may result in suspension of services until outstanding dues are cleared.',
  },
  {
    heading: '7. Intellectual Property',
    body: 'All website content, including text, graphics, logos, designs, software, and other materials, are the intellectual property of NIS IT Consultants Private Limited unless otherwise stated and may not be copied, reproduced, or distributed without prior written permission.',
  },
  {
    heading: '8. Limitation of Liability',
    body: 'To the maximum extent permitted under applicable Indian laws, NIS IT Consultants Private Limited shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from the use of its website or services.',
  },
  {
    heading: '9. Termination',
    body: 'We reserve the right to suspend or terminate access to our website or services without prior notice if these Terms & Conditions are violated or where required to comply with applicable laws.',
  },
  {
    heading: '10. Governing Law & Jurisdiction',
    body: 'These Terms & Conditions shall be governed by the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the competent courts located in Hyderabad, Telangana.',
  },
  {
    heading: '11. Changes to These Terms',
    body: 'We may revise these Terms & Conditions periodically. Updated versions will be posted on this page with a revised effective date. Continued use of our website and services after such changes constitutes acceptance of the updated Terms & Conditions.',
  },
],
 privacy: [
  {
    heading: '1. Information We Collect',
    body: 'We collect personal information such as your name, email address, phone number, resume, employment details, and any information you voluntarily submit through our website, contact forms, or recruitment services. We may also collect technical information such as IP address, browser type, device information, and website usage data.',
  },
  {
    heading: '2. How We Use Your Information',
    body: 'Your information is used to provide recruitment, staffing, payroll, HR consulting, IT consulting, training, customer support, respond to enquiries, improve our services, process job applications, communicate with you, and comply with applicable legal obligations.',
  },
  {
    heading: '3. Sharing of Information',
    body: 'We do not sell or rent your personal information. We may share your information with prospective employers, clients, trusted service providers, government authorities when required by law, or other authorized parties necessary to provide our services, subject to appropriate confidentiality obligations.',
  },
  {
    heading: '4. Data Security',
    body: 'We implement reasonable administrative, technical, and organizational safeguards to protect your personal information from unauthorized access, disclosure, alteration, misuse, or destruction. While we strive to protect your data, no method of electronic storage or internet transmission is completely secure.',
  },
  {
    heading: '5. Cookies',
    body: 'Our website may use cookies and similar technologies to enhance your browsing experience, remember your preferences, analyze website traffic, and improve our services. You may disable cookies through your browser settings; however, some website features may not function properly.',
  },
  {
    heading: '6. Your Rights',
    body: 'Subject to applicable Indian laws, you may request access to, correction, updating, or deletion of your personal information. You may also withdraw your consent for processing where legally permitted by contacting us through the details provided on our Contact page.',
  },
  {
    heading: '7. Data Retention',
    body: 'We retain your personal information only for as long as necessary to fulfil the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce our agreements.',
  },
  {
    heading: '8. Governing Law',
    body: 'This Privacy Policy shall be governed by the laws of India, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023, where applicable.',
  },
  {
    heading: '9. Changes to This Policy',
    body: 'We reserve the right to modify this Privacy Policy at any time. Updated versions will be published on this page with a revised effective date. Continued use of our website after such updates constitutes acceptance of the revised policy.',
  },
]
}

// Flat, searchable index built from the data above. Powers the Navbar
// search overlay — every entry knows its own type, label, blurb and
// the route it should send the user to.
export const searchIndex = [
  ...jobs.map((j) => ({
    type: 'Job',
    title: j.title,
    desc: `${j.department} \u2022 ${j.location}`,
    url: '/jobs',
  })),
  ...portfolio.map((p) => ({
    type: 'Portfolio',
    title: p.title,
    desc: p.category,
    url: '/portfolio',
  })),
  ...blogPosts.map((b) => ({
    type: 'Blog',
    title: b.title,
    desc: `${b.category} \u2022 ${b.date}`,
    url: '/blog',
  })),
  ...faqs.map((f) => ({
    type: 'FAQ',
    title: f.q,
    desc: f.a,
    url: '/faq',
  })),
  { type: 'Page', title: 'About Us', desc: 'Who we are and how we work.', url: '/about' },
  { type: 'Page', title: 'Contact', desc: 'Get in touch with our team.', url: '/contact' },
  { type: 'Page', title: 'FAQ', desc: 'Answers to common questions.', url: '/faq' },
  { type: 'Page', title: 'Terms & Conditions', desc: 'Our terms of service.', url: '/terms-and-conditions' },
  { type: 'Page', title: 'Privacy Policy', desc: 'How we handle your data.', url: '/privacy-policy' },
]
