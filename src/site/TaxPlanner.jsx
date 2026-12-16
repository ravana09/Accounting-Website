import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../shared.jsx'
import { compare, inr, inrShort, LIMITS, TAX_YEAR } from './tax.js'

const QUICK = [600000, 1000000, 1500000, 2500000, 5000000]
const AGES = [
  { id: 'below60', label: 'Below 60' },
  { id: 'senior', label: '60 – 79' },
  { id: 'superSenior', label: '80+' },
]

const HELP = [
  { icon: 'compass', title: 'Pick the right regime', text: 'We compare old vs new every year and choose what saves you most.' },
  { icon: 'chart', title: 'Plan tax-saving investments', text: '80C, health insurance and NPS, matched to your goals, not just to save tax.' },
  { icon: 'receipt', title: 'Claim every exemption', text: 'HRA, home loan interest, LTA and more: claimed correctly with proof.' },
  { icon: 'book', title: 'Check Form 16, AIS & 26AS', text: 'We reconcile your TDS so nothing is missed or taxed twice.' },
  { icon: 'check', title: 'File your ITR on time', text: 'Accurate returns, filed before the deadline, with faster refunds.' },
  { icon: 'shield', title: 'Handle notices for you', text: 'If the tax department writes to you, we reply on your behalf.' },
]

const digits = (s) => Number(String(s).replace(/[^\d]/g, '')) || 0
const fmt = (n) => (n ? n.toLocaleString('en-IN') : '')

function MoneyInput({ id, label, hint, value, onChange, max }) {
  return (
    <div className="tx-money">
      <label htmlFor={id}>{label}</label>
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      <div className="tx-money-box">
        <span aria-hidden="true">₹</span>
        <input id={id} inputMode="numeric" autoComplete="off" value={fmt(value)} placeholder="0"
          aria-describedby={hint ? `${id}-hint` : undefined}
          onChange={(e) => onChange(Math.min(digits(e.target.value), max ?? 1e10))} />
      </div>
    </div>
  )
}

/* ---------- "Know more" dialog with lead form ---------- */
function ExpertDialog({ open, onClose, summary }) {
  const ref = useRef(null)
  const nameRef = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', email: '', note: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) { d.showModal(); document.body.style.overflow = 'hidden'; requestAnimationFrame(() => nameRef.current?.focus()) }
    if (!open && d.open) d.close()
  }, [open])

  const close = () => { document.body.style.overflow = ''; onClose() }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Please tell us your name.'
    if (digits(form.phone).toString().length < 10) er.phone = 'Please enter a valid 10-digit mobile number.'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'This email doesn’t look right.'
    setErrors(er)
    if (!Object.keys(er).length) setSent(true)
  }

  return (
    <dialog ref={ref} className="tx-dialog" aria-labelledby="tx-dialog-title" onClose={close}
      onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
      <div className="tx-dialog-in">
        <button className="tx-x" onClick={() => ref.current.close()} aria-label="Close"><Icon name="close" size={22} /></button>
        {sent ? (
          <div className="tx-sent">
            <span className="ls-done-ico"><Icon name="check" size={34} stroke={2.6} /></span>
            <h2 id="tx-dialog-title">Thank you, {form.name.split(' ')[0]}!</h2>
            <p>One of our accountants will call you on <strong>{form.phone}</strong> to go through your personalised tax plan. The first consultation is free.</p>
            <button className="ls-btn ls-btn-primary" onClick={() => ref.current.close()}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <p className="ls-kicker">Free tax consultation</p>
            <h2 id="tx-dialog-title">Get your personalised tax plan</h2>
            <p className="tx-dialog-lead">Share your details and an accountant will call you to confirm your numbers and show you exactly how to save.</p>
            <ul className="tx-summary" aria-label="Your estimate">
              <li><small>Annual salary</small><b>{inrShort(summary.salary)}</b></li>
              <li><small>Better for you</small><b>{summary.best === 'new' ? 'New regime' : 'Old regime'}</b></li>
              <li><small>Possible saving</small><b>{inr(summary.saving + summary.extra)}</b></li>
            </ul>
            <div className="ls-grid2">
              <label className="ls-field">
                <span>Full name</span>
                <input ref={nameRef} autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  aria-invalid={!!errors.name} aria-describedby={errors.name ? 'tx-e-name' : undefined} />
                {errors.name && <small className="ls-error" id="tx-e-name">{errors.name}</small>}
              </label>
              <label className="ls-field">
                <span>Mobile number</span>
                <input type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'tx-e-phone' : undefined} />
                {errors.phone && <small className="ls-error" id="tx-e-phone">{errors.phone}</small>}
              </label>
            </div>
            <label className="ls-field">
              <span>Email <em>(optional)</em></span>
              <input type="email" inputMode="email" autoComplete="email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-invalid={!!errors.email} aria-describedby={errors.email ? 'tx-e-email' : undefined} />
              {errors.email && <small className="ls-error" id="tx-e-email">{errors.email}</small>}
            </label>
            <label className="ls-field">
              <span>Anything we should know? <em>(optional)</em></span>
              <textarea rows="2" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })}
                placeholder="e.g. I pay rent and have a home loan" />
            </label>
            <button type="submit" className="ls-btn ls-btn-primary ls-btn-lg ls-btn-full tx-submit">Request a free call <Icon name="arrow" size={18} /></button>
            <p className="ls-privacy"><Icon name="shield" size={14} /> Your details stay private and are only used to contact you.</p>
          </form>
        )}
      </div>
    </dialog>
  )
}

/* ---------- Section ---------- */
export default function TaxPlanner() {
  const [salary, setSalary] = useState(1500000)
  const [age, setAge] = useState('below60')
  const [showDed, setShowDed] = useState(false)
  const [ded, setDed] = useState({ sec80C: 100000, healthSelf: 25000, healthParents: 0, nps: 0, hra: 0, homeLoan: 0 })
  const [dialog, setDialog] = useState(false)

  const r = useMemo(() => compare(salary, age, ded), [salary, age, ded])
  const set = (k) => (v) => setDed((d) => ({ ...d, [k]: v }))
  const maxBar = Math.max(r.newTax, r.oldTax, 1)
  const totalSaving = r.saving + r.extra

  return (
    <>
    <section id="tax" className="ls-calc-sec" aria-labelledby="tax-title">
      <div className="ls-wrap">
        <div className="tx">
          <div className="tx-grid">
            <div className="tx-left">
              <div className="tx-head">
                <p className="ls-kicker ls-kicker-light" data-reveal>Free income tax calculator · {TAX_YEAR}</p>
                <h2 id="tax-title" data-reveal>How much tax could you save?</h2>
                <p data-reveal>Enter your salary to compare the old and new tax regimes and see what you could still claim.</p>
              </div>
              <div className="tx-card">
              <p className="tx-step"><b>1</b> Your details</p>
              <MoneyInput id="tx-salary" label="Your annual salary (gross)" hint="Yearly salary before tax (see your Form 16 or offer letter)."
                value={salary} onChange={setSalary} max={100000000} />
              <div className="tx-quick" aria-label="Quick amounts">
                {QUICK.map((q) => (
                  <button key={q} type="button" className={salary === q ? 'is-on' : ''} onClick={() => setSalary(q)}>{inrShort(q)}</button>
                ))}
              </div>

              <div className="tx-age">
                <span id="tx-age-label">Your age</span>
                <div className="ls-seg" role="radiogroup" aria-labelledby="tx-age-label">
                  {AGES.map((a) => (
                    <label key={a.id} className={age === a.id ? 'is-on' : ''}>
                      <input type="radio" name="tx-age" checked={age === a.id} onChange={() => setAge(a.id)} />{a.label}
                    </label>
                  ))}
                </div>
              </div>

              <button type="button" className="tx-toggle" aria-expanded={showDed} aria-controls="tx-ded" onClick={() => setShowDed(!showDed)}>
                <span>
                  <strong>Your deductions</strong>
                  <small>80C, health insurance, NPS, HRA, home loan · old regime</small>
                </span>
                <span className="ls-acc-ico" aria-hidden="true"><Icon name="plus" size={18} /></span>
              </button>
              <div id="tx-ded" className={`tx-ded ${showDed ? 'is-open' : ''}`} hidden={!showDed}>
                <MoneyInput id="tx-80c" label="Tax-saving investments (80C)" hint={`PF, PPF, ELSS, LIC, tuition fees · max ${inr(LIMITS.sec80C)}`}
                  value={ded.sec80C} onChange={set('sec80C')} max={LIMITS.sec80C} />
                <MoneyInput id="tx-80d" label="Health insurance for you & family (80D)" hint={`max ${inr(LIMITS.healthSelf(age))}`}
                  value={ded.healthSelf} onChange={set('healthSelf')} max={LIMITS.healthSelf(age)} />
                <MoneyInput id="tx-80dp" label="Health insurance for parents (80D)" hint="max ₹50,000 if parents are 60+, else ₹25,000"
                  value={ded.healthParents} onChange={set('healthParents')} max={LIMITS.healthParents} />
                <MoneyInput id="tx-nps" label="Extra NPS contribution (80CCD 1B)" hint={`max ${inr(LIMITS.nps)}`}
                  value={ded.nps} onChange={set('nps')} max={LIMITS.nps} />
                <MoneyInput id="tx-hra" label="HRA exemption" hint="If you pay rent: the exempt amount on your Form 16"
                  value={ded.hra} onChange={set('hra')} max={salary} />
                <MoneyInput id="tx-home" label="Home loan interest (self-occupied)" hint={`max ${inr(LIMITS.homeLoan)}`}
                  value={ded.homeLoan} onChange={set('homeLoan')} max={LIMITS.homeLoan} />
              </div>
            </div>

            </div>

            {/* results */}
            <div className="tx-result" aria-live="polite">
              <p className="tx-step"><b>2</b> Your estimate</p>
              <div className="ls-lcd tx-lcd">
                <span className="ls-lcd-label">{r.saving === 0 ? 'Your estimated tax' : `You save with the ${r.best} regime`}</span>
                <span className="ls-lcd-num">{inr(r.saving === 0 ? r.newTax : r.saving)}</span>
              </div>

              <div className="tx-bars">
                {[['new', 'New regime', r.newTax], ['old', 'Old regime', r.oldTax]].map(([k, label, v]) => (
                  <div key={k} className={`tx-bar ${r.best === k ? 'is-best' : ''}`}>
                    <div className="tx-bar-top">
                      <span>{label}{r.best === k && r.saving > 0 && <em>Better for you</em>}</span>
                      <b>{inr(v)}</b>
                    </div>
                    <div className="tx-track"><i style={{ width: `${Math.max(2, (v / maxBar) * 100)}%` }} /></div>
                  </div>
                ))}
              </div>
              <p className="tx-rate">Tax per year · about <b>{inr(Math.min(r.newTax, r.oldTax) / 12)}</b> a month ({r.effectiveRate.toFixed(1)}% of your salary)</p>

              {r.extra > 0 ? (
                <div className="tx-tip">
                  <Icon name="chat" size={20} />
                  <p>With smart planning you could save <b>{inr(r.extra)} more</b>. You still have room in:
                    {' '}{r.headroom.map((h) => `${h.label.split(' (')[0]} (${inrShort(h.left)})`).join(', ')}.</p>
                </div>
              ) : (
                <div className="tx-tip">
                  <Icon name="chat" size={20} />
                  <p>{salary <= 1275000
                    ? 'Good news: under the new regime your salary is effectively tax-free. We can still file your return and help you claim refunds of any TDS deducted.'
                    : 'You’re on the best option for these numbers. We can still find exemptions a calculator can’t see, like LTA and allowances.'}</p>
                </div>
              )}

              <button type="button" className="ls-btn ls-btn-butter ls-btn-lg ls-btn-full" onClick={() => setDialog(true)}>
                Know more &amp; save tax <Icon name="arrow" size={18} />
              </button>
              <p className="tx-note">Estimate for salaried residents, {TAX_YEAR}, incl. 4% cess. Not tax advice.</p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <section id="tax-help" className="ls-sec ls-taxhelp" aria-labelledby="taxhelp-title">
      <div className="ls-wrap">
        <div className="tx-help">
          <div className="tx-help-top">
            <div>
              <p className="ls-kicker" data-reveal>Your tax, handled</p>
              <h2 id="taxhelp-title" data-reveal>What we do for you as your accountant</h2>
            </div>
            <button type="button" className="ls-btn ls-btn-primary ls-btn-lg tx-help-cta" onClick={() => setDialog(true)}>
              Know more <Icon name="arrow" size={18} />
            </button>
          </div>
          <ul>
            {HELP.map((h, i) => (
              <li key={h.title} data-reveal style={{ '--d': `${(i % 3) * 0.06}s` }}>
                <span className="tx-help-ico"><Icon name={h.icon} size={20} /></span>
                <div><strong>{h.title}</strong><p>{h.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
    <ExpertDialog open={dialog} onClose={() => setDialog(false)} summary={{ salary, best: r.best, saving: r.saving, extra: r.extra }} />
    </>
  )
}
