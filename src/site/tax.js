// Indian income tax estimator for salaried resident individuals, FY 2026-27 (AY 2027-28).
// Budget 2026 kept the FY 2025-26 rates unchanged. Review these numbers after every Budget.
// Estimate only: salary income, no capital gains / other income, no employer NPS.

export const TAX_YEAR = 'FY 2026-27'

const NEW_SLABS = [[400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15], [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]]
const OLD_SLABS = {
  below60: [[250000, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]],
  senior: [[300000, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]],
  superSenior: [[500000, 0], [1000000, 0.20], [Infinity, 0.30]],
}
// [threshold, rate]: surcharge applies to income above the threshold
const SURCHARGE_OLD = [[5e6, 0.10], [1e7, 0.15], [2e7, 0.25], [5e7, 0.37]]
const SURCHARGE_NEW = [[5e6, 0.10], [1e7, 0.15], [2e7, 0.25]] // capped at 25%
const CESS = 0.04

export const STD_DEDUCTION = { new: 75000, old: 50000 }

// Deduction limits under the old regime
export const LIMITS = {
  sec80C: 150000,
  nps: 50000,
  homeLoan: 200000,
  healthSelf: (age) => (age === 'below60' ? 25000 : 50000),
  healthParents: 50000, // 25,000 if parents are below 60
}

function slabTax(income, slabs) {
  let tax = 0
  let prev = 0
  for (const [limit, rate] of slabs) {
    if (income <= prev) break
    tax += (Math.min(income, limit) - prev) * rate
    prev = limit
  }
  return tax
}

// Tax + surcharge, with marginal relief at each surcharge threshold.
function withSurcharge(income, taxFn, table) {
  const base = taxFn(income)
  let idx = -1
  table.forEach(([t], i) => { if (income > t) idx = i })
  if (idx < 0) return base
  const [threshold, rate] = table[idx]
  const prevRate = idx > 0 ? table[idx - 1][1] : 0
  const full = base * (1 + rate)
  const capped = taxFn(threshold) * (1 + prevRate) + (income - threshold)
  return Math.min(full, capped)
}

function newRegimeBase(taxable) {
  const tax = slabTax(taxable, NEW_SLABS)
  if (taxable <= 1200000) return 0 // Section 87A rebate (up to ₹60,000)
  return Math.min(tax, taxable - 1200000) // marginal relief just above ₹12 lakh
}

function oldRegimeBase(taxable, age) {
  const tax = slabTax(taxable, OLD_SLABS[age])
  if (taxable <= 500000) return Math.max(0, tax - 12500) // Section 87A rebate
  return tax
}

const round10 = (n) => Math.round(n / 10) * 10

export function newRegime(salary) {
  const taxable = Math.max(0, salary - STD_DEDUCTION.new)
  const tax = withSurcharge(taxable, newRegimeBase, SURCHARGE_NEW)
  return { taxable, total: round10(tax * (1 + CESS)) }
}

export function clampDeductions(d, age, salary) {
  return {
    sec80C: Math.min(d.sec80C || 0, LIMITS.sec80C),
    healthSelf: Math.min(d.healthSelf || 0, LIMITS.healthSelf(age)),
    healthParents: Math.min(d.healthParents || 0, LIMITS.healthParents),
    nps: Math.min(d.nps || 0, LIMITS.nps),
    homeLoan: Math.min(d.homeLoan || 0, LIMITS.homeLoan),
    hra: Math.min(d.hra || 0, salary),
  }
}

export function oldRegime(salary, age, deductions) {
  const d = clampDeductions(deductions, age, salary)
  const claimed = Object.values(d).reduce((a, b) => a + b, 0)
  const taxable = Math.max(0, salary - STD_DEDUCTION.old - claimed)
  const tax = withSurcharge(taxable, (x) => oldRegimeBase(x, age), SURCHARGE_OLD)
  return { taxable, claimed, total: round10(tax * (1 + CESS)) }
}

// Full comparison + the extra saving possible by using unused 80C / 80D / NPS limits.
export function compare(salary, age, deductions) {
  const n = newRegime(salary)
  const o = oldRegime(salary, age, deductions)
  const maxed = {
    ...deductions,
    sec80C: LIMITS.sec80C,
    healthSelf: LIMITS.healthSelf(age),
    nps: LIMITS.nps,
  }
  const oMax = oldRegime(salary, age, maxed)
  const best = n.total <= o.total ? 'new' : 'old'
  const bestTotal = Math.min(n.total, o.total)
  const optimised = Math.min(bestTotal, oMax.total)
  const d = clampDeductions(deductions, age, salary)
  const headroom = [
    { label: 'Tax-saving investments (80C)', left: LIMITS.sec80C - d.sec80C },
    { label: 'Health insurance (80D)', left: LIMITS.healthSelf(age) - d.healthSelf },
    { label: 'NPS contribution (80CCD 1B)', left: LIMITS.nps - d.nps },
  ].filter((h) => h.left > 0)
  return {
    newTax: n.total,
    oldTax: o.total,
    best,
    saving: Math.abs(n.total - o.total),
    extra: Math.max(0, bestTotal - optimised), // more saving possible with planning
    optimisedRegime: oMax.total < bestTotal ? 'old' : best,
    headroom,
    effectiveRate: salary > 0 ? (bestTotal / salary) * 100 : 0,
  }
}

export const inr = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.round(n))
export const inrShort = (n) => (n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${+(n / 1e5).toFixed(2)} L` : inr(n))
