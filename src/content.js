// Shared content used by every design concept.
// Items marked `placeholder` are NOT on the client's current site and must be
// confirmed with Lemoria before launch (contact details, stats, extra services).

export const brand = {
  name: 'Lemoria',
  tagline: 'Trusted Accounting Expertise',
}

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Accounting · Tax · Advisory',
  title: 'Streamline Your Accounting with Trusted Expertise',
  text: 'Lemoria delivers dependable accounting solutions tailored to your financial needs, so you can focus on building your business with confidence and clarity.',
  primary: { label: 'Book a Free Consultation', href: '#contact' },
  secondary: { label: 'Discover Services', href: '#services' },
}

// placeholder — confirm real numbers with client
export const stats = [
  { value: 250, suffix: '+', label: 'Businesses supported' },
  { value: 12, suffix: '+', label: 'Years of experience' },
  { value: 99.8, suffix: '%', label: 'Filing accuracy', decimals: 1 },
  { value: 48, suffix: 'h', label: 'Average response time' },
]

export const services = [
  {
    icon: 'book',
    title: 'Bookkeeping Services',
    text: 'Reliable bookkeeping solutions to keep your finances organized and up to date.',
    points: ['Monthly reconciliations', 'Accounts payable & receivable', 'Cloud software setup'],
  },
  {
    icon: 'receipt',
    title: 'Tax Preparation',
    text: 'Customized tax services to maximize your savings and ensure compliance.',
    points: ['Business & personal returns', 'Tax planning strategies', 'Year-round support'],
  },
  {
    icon: 'chart',
    title: 'Financial Reporting',
    text: 'Accurate financial reports designed to keep your business informed and compliant.',
    points: ['P&L and balance sheets', 'Cash-flow statements', 'Custom KPI dashboards'],
  },
  {
    icon: 'users',
    title: 'Payroll Management',
    placeholder: true,
    text: 'On-time, accurate payroll with every deduction, filing and payslip handled for you.',
    points: ['Salary processing', 'Statutory compliance', 'Employee self-service'],
  },
  {
    icon: 'compass',
    title: 'Advisory & CFO Services',
    placeholder: true,
    text: 'Strategic guidance on budgeting, forecasting and growth, without a full-time CFO.',
    points: ['Budgets & forecasts', 'Cash-flow planning', 'Growth strategy'],
  },
  {
    icon: 'shield',
    title: 'Audit & Compliance',
    placeholder: true,
    text: 'Stay audit-ready all year with clean records and proactive regulatory checks.',
    points: ['Audit preparation', 'Regulatory filings', 'Internal controls'],
  },
]

export const about = {
  title: 'Streamlining Your Success with Trusted Financial Expertise',
  text: 'At Lemoria, we commit to delivering precise accounting solutions designed to support your growth. Our mission is to simplify financial management, enabling you to focus on what matters most—building your business with confidence and clarity.',
  values: [
    { title: 'Precision', text: 'Every figure checked, every filing on time.' },
    { title: 'Clarity', text: 'Plain-language insight, never jargon.' },
    { title: 'Partnership', text: 'A dedicated team that knows your business.' },
  ],
}

export const process = [
  { title: 'Discovery Call', text: 'A free consultation to understand your business, goals and current financial setup.' },
  { title: 'Tailored Plan', text: 'We design a service package and transparent quote that fits your needs exactly.' },
  { title: 'Seamless Onboarding', text: 'We migrate your records and connect your tools with zero disruption.' },
  { title: 'Ongoing Clarity', text: 'Regular reports, proactive advice and a team that is always one message away.' },
]

export const industries = [
  'Small Businesses', 'Startups', 'E-commerce', 'Healthcare', 'Real Estate',
  'Restaurants & Hospitality', 'Professional Services', 'Non-profits',
]

export const testimonials = [
  { quote: 'Lemoria transformed our financial processes—professional, reliable, and exceptionally thorough service.', name: 'Client Name', role: 'Business Owner' },
  { quote: 'The team at Lemoria made accounting simple and stress-free with their personalized approach.', name: 'Client Name', role: 'Founder' },
  { quote: 'Professional, detail-oriented, and always available—Lemoria exceeded all our expectations.', name: 'Client Name', role: 'Managing Director' },
  { quote: 'From start to finish, Lemoria delivered exceptional service and clear financial insights.', name: 'Client Name', role: 'Operations Lead' },
]

export const faqs = [
  { q: 'What size of business do you work with?', a: 'From sole traders and startups to established companies. Our packages scale with you, so you only pay for what you need.' },
  { q: 'Can you work with my existing accounting software?', a: 'Yes. We work with all major cloud accounting platforms and can also help you choose and set one up.' },
  { q: 'How does pricing work?', a: 'We offer clear, fixed monthly packages based on the services you need. After a free consultation you receive a transparent quote with no hidden fees.' },
  { q: 'How quickly can you get started?', a: 'Most clients are fully onboarded within one to two weeks of their discovery call.' },
  { q: 'Is my financial data secure?', a: 'Absolutely. We use encrypted, access-controlled systems and follow strict confidentiality standards.' },
]

export const cta = {
  title: 'Expert Accounting Services Tailored for You',
  text: "Discover how Lemoria's trusted financial expertise can simplify your accounting needs. Schedule a consultation today and take control of your financial future with confidence.",
  button: 'Get Started',
}

// placeholder — the current site lists no contact details
export const contact = {
  title: 'Expert Accounting Solutions Tailored for You',
  text: 'Reach out to us with these convenient contact options.',
  email: 'hello@lemoriaaccounting.com',
  phone: '+1 (000) 000-0000',
  address: 'Office address to be confirmed',
  hours: 'Mon – Fri, 9:00 – 18:00',
}

export const footerLinks = {
  Services: ['Bookkeeping', 'Tax Preparation', 'Financial Reporting', 'Payroll', 'Advisory'],
  Company: ['About', 'Process', 'Testimonials', 'FAQ', 'Contact'],
}
