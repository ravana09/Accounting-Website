// Content specific to the final Lemoria site. Shared copy lives in ../content.js.
// Anything marked placeholder must be confirmed with the client before launch.
import { services } from '../content.js'

const byTitle = (t) => services.find((s) => s.title === t)

// Hero "What can we help with?" picker → the receipt that prints for each choice.
export const helpTopics = [
  { id: 'bookkeeping', label: 'Bookkeeping', service: byTitle('Bookkeeping Services'), cadence: 'Every month' },
  { id: 'tax', label: 'Taxes', service: byTitle('Tax Preparation'), cadence: 'All year round' },
  { id: 'payroll', label: 'Payroll', service: byTitle('Payroll Management'), cadence: 'Every pay run' },
  { id: 'reports', label: 'Reports', service: byTitle('Financial Reporting'), cadence: 'Monthly or quarterly' },
  { id: 'advice', label: 'Growth advice', service: byTitle('Advisory & CFO Services'), cadence: 'When you need it' },
  {
    id: 'unsure', label: 'Not sure yet', cadence: 'Starts with one call',
    service: { title: 'A friendly first chat', points: ['Free discovery call', 'Review of your current setup', 'Clear recommendation & quote'] },
  },
]

// "Who we help" audience tabs
export const audiences = [
  {
    id: 'solo', label: 'Freelancers & sole traders',
    pain: 'Receipts in a shoebox and a tax deadline that sneaks up every year?',
    answer: 'We keep your books tidy, file your returns on time and make sure you claim every expense you’re entitled to.',
    services: ['Bookkeeping Services', 'Tax Preparation'],
  },
  {
    id: 'small', label: 'Small businesses',
    pain: 'Spending your evenings on spreadsheets instead of your customers?',
    answer: 'We take over bookkeeping, payroll and reporting so you always know where your money is going — without lifting a finger.',
    services: ['Bookkeeping Services', 'Payroll Management', 'Financial Reporting'],
  },
  {
    id: 'growing', label: 'Growing companies',
    pain: 'Growing fast but flying blind on cash flow and forecasts?',
    answer: 'Get CFO-level guidance, investor-ready reports and audit-proof records as you scale — without a full-time finance team.',
    services: ['Advisory & CFO Services', 'Financial Reporting', 'Audit & Compliance'],
  },
]

export const trustPoints = [
  { icon: 'chat', text: 'Free first consultation' },
  { icon: 'receipt', text: 'Clear, upfront quotes' },
  { icon: 'shield', text: 'Secure & confidential' },
  { icon: 'users', text: 'A dedicated accountant' },
]

export const businessTypes = ['Freelancer / sole trader', 'Small business', 'Growing company', 'Non-profit', 'Other']
