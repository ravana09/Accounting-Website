import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Icon, useReveal, Counter } from '../shared.jsx'
import { hero, stats, services, about, process, industries, testimonials, faqs, contact, footerLinks } from '../content.js'
import { helpTopics, audiences, trustPoints, businessTypes } from './data.js'
import BrandLogo, { Mark } from './BrandLogo.jsx'
import TaxPlanner from './TaxPlanner.jsx'
import './site.css'

const NAV = [
  { id: 'services', label: 'Services' },
  { id: 'who', label: 'Who we help' },
  { id: 'tax', label: 'Tax calculator' },
  { id: 'how', label: 'How it works' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
]

const FOOT_LABELS = { Process: 'How it works', Testimonials: 'Reviews' }
const FOOT_IDS = { About: 'about', Process: 'how', Testimonials: 'reviews', FAQ: 'faq', Contact: 'contact' }
const SERVICE_TONES = ['forest', 'butter', 'sage', 'peach', 'paper', 'forest2']
const shortName = (t) => t.replace(' Services', '').replace(' Management', '')

/* ---------- small building blocks ---------- */

export function Logo({ size = 42 }) {
  // The official logo is designed for dark backgrounds, so it always sits on forest green.
  return (
    <a href="#top" className="ls-logo" aria-label="Lemoria, Beyond Numbers — home">
      <BrandLogo size={size} tone="original" />
    </a>
  )
}

function useScrollSpy(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

function useScrollY() {
  const [y, setY] = useState(0)
  useEffect(() => {
    const on = () => setY(window.scrollY)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return y
}

function SectionHead({ kicker, title, text, center = true, id }) {
  return (
    <div className={`ls-head ${center ? 'is-center' : ''}`}>
      <p className="ls-kicker" data-reveal>{kicker}</p>
      <h2 id={id} data-reveal style={{ '--d': '.05s' }}>{title}</h2>
      {text && <p className="ls-head-text" data-reveal style={{ '--d': '.1s' }}>{text}</p>}
    </div>
  )
}

/* ---------- Header ---------- */

function Header() {
  const [open, setOpen] = useState(false)
  const y = useScrollY()
  const active = useScrollSpy(useMemo(() => NAV.map((n) => n.id), []))

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <aside className="ls-util" aria-label="Quick contact">
        <div className="ls-wrap ls-util-in">
          <p><Icon name="chat" size={15} /> Your first consultation is <strong>free</strong> — no obligation.</p>
          <div className="ls-util-links">
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}><Icon name="phone" size={15} /> {contact.phone}</a>
            <span><Icon name="clock" size={15} /> {contact.hours}</span>
          </div>
        </div>
      </aside>
      <header className={`ls-nav ${y > 40 ? 'is-stuck' : ''}`}>
        <div className="ls-wrap ls-nav-in">
          <Logo />
          <nav id="main-nav" className={`ls-menu ${open ? 'is-open' : ''}`} aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} onClick={() => setOpen(false)}>{n.label}</a>
                </li>
              ))}
            </ul>
            <div className="ls-menu-cta">
              <a href="#contact" className="ls-btn ls-btn-primary ls-btn-lg" onClick={() => setOpen(false)}>Book a free call <Icon name="arrow" size={18} /></a>
              <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className="ls-btn ls-btn-outline ls-btn-lg"><Icon name="phone" size={18} /> Call us</a>
            </div>
          </nav>
          <a href="#contact" className="ls-btn ls-btn-primary ls-nav-cta">Book a free call</a>
          <button className="ls-burger" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </header>
    </>
  )
}

/* ---------- Hero with receipt ---------- */

function Receipt({ topic }) {
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  return (
    <div className="ls-receipt-wrap">
      <div className="ls-receipt" key={topic.id} aria-live="polite">
        <div className="ls-r-head">
          <span className="ls-r-mark"><Mark size={30} tone="deep" /></span>
          <strong>LEMORIA</strong>
          <span>Your plan · {topic.label}</span>
          <span>{today}</span>
        </div>
        <hr />
        <p className="ls-r-title">{topic.service.title}</p>
        <ul className="ls-r-items">
          {topic.service.points.map((p) => (
            <li key={p}><span>{p}</span><i aria-hidden="true" /><b aria-label="included">✓</b></li>
          ))}
          <li><span>Dedicated accountant</span><i aria-hidden="true" /><b aria-label="included">✓</b></li>
          <li><span>First consultation</span><i aria-hidden="true" /><b>FREE</b></li>
        </ul>
        <hr />
        <div className="ls-r-row"><span>How often</span><span>{topic.cadence}</span></div>
        <div className="ls-r-total"><span>TOTAL</span><span>Peace of mind</span></div>
        <div className="ls-r-barcode" aria-hidden="true" />
        <p className="ls-r-thanks">Thank you for trusting Lemoria</p>
      </div>
      <div className="ls-stamp-badge" aria-hidden="true">
        <svg viewBox="0 0 100 100"><defs><path id="lsc" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" /></defs>
          <text><textPath href="#lsc">ACCURATE · ON TIME · TRUSTED ·</textPath></text></svg>
        <Icon name="check" size={30} stroke={2.6} />
      </div>
    </div>
  )
}

function Hero({ topicId, setTopicId }) {
  const topic = helpTopics.find((t) => t.id === topicId)
  return (
    <section className="ls-hero" id="top" aria-labelledby="hero-title">
      <div className="ls-wrap ls-hero-grid">
        <div className="ls-hero-copy">
          <p className="ls-pill" data-reveal><span className="ls-dot" aria-hidden="true" /> Accounting · Tax · Advisory</p>
          <h1 id="hero-title" data-reveal style={{ '--d': '.06s' }}>
            Streamline your accounting with <span className="ls-mark">trusted</span> expertise.
          </h1>
          <p className="ls-lead" data-reveal style={{ '--d': '.12s' }}>{hero.text}</p>

          <fieldset className="ls-picker" data-reveal style={{ '--d': '.18s' }}>
            <legend>What can we help you with?</legend>
            <div className="ls-chips">
              {helpTopics.map((t) => (
                <label key={t.id} className={`ls-chip ${t.id === topicId ? 'is-on' : ''}`}>
                  <input type="radio" name="topic" value={t.id} checked={t.id === topicId} onChange={() => setTopicId(t.id)} />
                  {t.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="ls-hero-actions" data-reveal style={{ '--d': '.24s' }}>
            <a href="#contact" className="ls-btn ls-btn-primary ls-btn-lg">
              {topic.id === 'unsure' ? 'Book a free call' : `Get help with ${topic.label.toLowerCase()}`} <Icon name="arrow" size={18} />
            </a>
            <a href="#services" className="ls-btn ls-btn-ghost ls-btn-lg">See all services</a>
          </div>
        </div>
        <div className="ls-hero-art" data-reveal style={{ '--d': '.15s' }}>
          <Receipt topic={topic} />
        </div>
      </div>

      <div className="ls-wrap">
        <ul className="ls-trust" aria-label="Why clients choose Lemoria">
          {trustPoints.map((t, i) => (
            <li key={t.text} data-reveal style={{ '--d': `${0.3 + i * 0.05}s` }}>
              <span className="ls-trust-ico"><Icon name={t.icon} size={20} /></span>{t.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Services: file folders ---------- */

function Services({ onPick }) {
  return (
    <section id="services" className="ls-sec" aria-labelledby="services-title">
      <div className="ls-wrap">
        <SectionHead id="services-title" kicker="Our services" title="Everything your finances need, in one place"
          text="Explore our comprehensive accounting services, dedicated to accuracy and client success." />
        <ul className="ls-folders">
          {services.map((s, i) => (
            <li key={s.title} className={`ls-folder tone-${SERVICE_TONES[i]}`} data-reveal style={{ '--d': `${(i % 3) * 0.07}s` }}>
              <span className="ls-folder-tab" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <span className="ls-folder-sheet" aria-hidden="true" />
              <div className="ls-folder-body">
                <div className="ls-folder-top">
                  <span className="ls-folder-ico"><Icon name={s.icon} size={24} /></span>
                  <h3>{s.title}</h3>
                </div>
                <p>{s.text}</p>
                <p className="ls-folder-sub">What’s included</p>
                <ul className="ls-ticks">
                  {s.points.map((p) => <li key={p}><Icon name="check" size={16} stroke={2.4} />{p}</li>)}
                </ul>
                <a href="#contact" className="ls-folder-link" onClick={() => onPick(s.title)}>
                  Ask about {shortName(s.title).replace(/\b([A-Z])([a-z])/g, (m, a, b) => a.toLowerCase() + b)} <Icon name="arrow" size={16} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Who we help (tabs) ---------- */

function WhoWeHelp({ onPick }) {
  const [tab, setTab] = useState(0)
  const tabs = useRef([])
  const baseId = useId()
  const a = audiences[tab]

  const onKey = (e) => {
    const n = audiences.length
    let next = null
    if (e.key === 'ArrowRight') next = (tab + 1) % n
    if (e.key === 'ArrowLeft') next = (tab - 1 + n) % n
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = n - 1
    if (next !== null) { e.preventDefault(); setTab(next); tabs.current[next]?.focus() }
  }

  return (
    <section id="who" className="ls-sec ls-who" aria-labelledby="who-title">
      <div className="ls-wrap">
        <SectionHead id="who-title" kicker="Who we help" title="Find the right support for where you are" />
        <div className="ls-tabs" role="tablist" aria-label="Business type" onKeyDown={onKey}>
          {audiences.map((x, i) => (
            <button key={x.id} ref={(el) => (tabs.current[i] = el)} role="tab" id={`${baseId}-t${i}`}
              aria-selected={tab === i} aria-controls={`${baseId}-p${i}`} tabIndex={tab === i ? 0 : -1}
              className={tab === i ? 'is-on' : ''} onClick={() => setTab(i)}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="ls-panel" role="tabpanel" id={`${baseId}-p${tab}`} aria-labelledby={`${baseId}-t${tab}`} key={a.id}>
          <div>
            <p className="ls-panel-pain">{a.pain}</p>
            <p className="ls-panel-answer">{a.answer}</p>
            <a href="#contact" className="ls-btn ls-btn-primary" onClick={() => onPick(a.services[0])}>Talk to us about it <Icon name="arrow" size={18} /></a>
          </div>
          <div className="ls-panel-rec">
            <p className="ls-folder-sub">We’d recommend</p>
            <ul>
              {a.services.map((t) => {
                const s = services.find((x) => x.title === t)
                return (
                  <li key={t}>
                    <span className="ls-rec-ico"><Icon name={s.icon} size={20} /></span>
                    <div><strong>{s.title}</strong><span>{s.text}</span></div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="ls-industries">
          <p>We also work with</p>
          <ul>{industries.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

/* ---------- Process: stamps ---------- */

function HowItWorks() {
  return (
    <section id="how" className="ls-sec" aria-labelledby="how-title">
      <div className="ls-wrap">
        <SectionHead id="how-title" kicker="How it works" title="Getting started is simple"
          text="Most clients are fully set up within one to two weeks — and we do the heavy lifting." />
        <p className="ls-swipe" aria-hidden="true">Swipe through the {process.length} steps <Icon name="arrow" size={16} /></p>
        <ol className="ls-stamps" tabIndex={0} aria-label="Steps to get started">
          {process.map((p, i) => (
            <li key={p.title} className="ls-stamp" data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <div className="ls-stamp-in">
                <span className="ls-stamp-n">Step {i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- About ---------- */

function About() {
  return (
    <section id="about" className="ls-sec ls-about-sec" aria-labelledby="about-title">
      <div className="ls-wrap ls-about">
        <div className="ls-about-media" data-reveal>
          <picture>
            <source srcSet="/img/photo3.webp" type="image/webp" />
            <img src="/img/photo3.jpg" alt="An accountant working on a laptop at a tidy desk" loading="lazy" decoding="async" width="1200" height="802" />
          </picture>
          <div className="ls-about-note">
            <span className="ls-tape" aria-hidden="true" />
            <p>“Our mission is to simplify financial management.”</p>
          </div>
        </div>
        <div>
          <p className="ls-kicker" data-reveal>About Lemoria</p>
          <h2 id="about-title" data-reveal>Streamlining your success with trusted financial expertise</h2>
          <p className="ls-body" data-reveal>{about.text}</p>
          <ul className="ls-values">
            {about.values.map((v, i) => (
              <li key={v.title} data-reveal style={{ '--d': `${i * 0.07}s` }}>
                <span className="ls-val-n">{['A', 'B', 'C'][i]}</span>
                <div><h3>{v.title}</h3><p>{v.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Numbers() {
  return (
    <section className="ls-numbers" aria-label="Lemoria in numbers">
      <div className="ls-wrap">
        <dl className="ls-stats">
          {stats.map((s) => (
            <div key={s.label} data-reveal>
              <dt>{s.label}</dt>
              <dd><Counter {...s} /></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------- Reviews: pinned notes ---------- */

function Reviews() {
  return (
    <section id="reviews" className="ls-sec ls-reviews" aria-labelledby="reviews-title">
      <div className="ls-wrap">
        <SectionHead id="reviews-title" kicker="Client reviews" title="Kind words from the people we help"
          text="Hear from our satisfied clients who trust Lemoria for accurate and efficient financial management." />
        <p className="ls-swipe ls-swipe-light" aria-hidden="true">Swipe for more reviews <Icon name="arrow" size={16} /></p>
        <ul className="ls-notes" tabIndex={0} aria-label="Client reviews">
          {testimonials.map((t, i) => (
            <li key={i} className={`ls-note n${i}`} data-reveal style={{ '--d': `${i * 0.07}s` }}>
              <span className="ls-tape" aria-hidden="true" />
              <figure>
                <div className="ls-stars" role="img" aria-label="5 out of 5 stars">{[...Array(5)].map((_, k) => <Icon key={k} name="star" size={16} />)}</div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><span className="ls-av" aria-hidden="true">{t.role[0]}</span><span><strong>{t.name}</strong>{t.role}</span></figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- FAQ with search ---------- */

function Faq() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(0)
  const list = faqs.filter((f) => (f.q + f.a).toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <section id="faq" className="ls-sec" aria-labelledby="faq-title">
      <div className="ls-wrap ls-faq">
        <div className="ls-faq-side">
          <p className="ls-kicker" data-reveal>FAQ</p>
          <h2 id="faq-title" data-reveal>Questions? We’ve got answers.</h2>
          <label className="ls-search" data-reveal>
            <span className="ls-sr">Search questions</span>
            <Icon name="search" size={20} />
            <input type="search" placeholder="Search questions…" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
          <div className="ls-faq-help" data-reveal>
            <h3>Still unsure?</h3>
            <p>Book a free, no-pressure call and we’ll walk you through everything.</p>
            <a href="#contact" className="ls-btn ls-btn-primary">Book a call <Icon name="arrow" size={18} /></a>
          </div>
        </div>
        <div className="ls-acc-list">
          {list.length === 0 && <p className="ls-empty">No matching questions. <a href="#contact">Ask us directly</a> — we’re happy to help.</p>}
          {list.map((f, i) => {
            const isOpen = open === i || q.trim() !== ''
            const pid = `faq-p-${i}`
            return (
              <div key={f.q} className={`ls-acc ${isOpen ? 'is-open' : ''}`}>
                <h3>
                  <button id={`${pid}-btn`} aria-expanded={isOpen} aria-controls={pid} onClick={() => setOpen(open === i ? -1 : i)}>
                    {f.q}<span className="ls-acc-ico" aria-hidden="true"><Icon name="plus" size={18} /></span>
                  </button>
                </h3>
                <div className="ls-acc-body" id={pid} role="region" aria-labelledby={`${pid}-btn`}><p>{f.a}</p></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- Contact: guided 3-step form ---------- */

const STEPS = ['What you need', 'Your business', 'Your details']

function ContactWizard({ picked, setPicked }) {
  const [step, setStep] = useState(0)
  const [biz, setBiz] = useState('')
  const [msg, setMsg] = useState('')
  const [form, setForm] = useState({ name: '', email: '', phone: '', pref: 'Email' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const headRef = useRef(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    headRef.current?.focus()
  }, [step, done])

  const toggle = (t) => setPicked(picked.includes(t) ? picked.filter((x) => x !== t) : [...picked, t])

  const next = () => {
    if (step === 0 && picked.length === 0) { setErrors({ picked: 'Choose at least one option — or pick “Not sure yet”.' }); return }
    setErrors({})
    setStep(step + 1)
  }

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Please tell us your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Please enter a valid email, like jane@company.com.'
    setErrors(er)
    if (Object.keys(er).length === 0) setDone(true)
  }

  const options = [...services.map((s) => s.title), 'Not sure yet']

  if (done) {
    return (
      <div className="ls-wizard ls-done">
        <span className="ls-done-ico"><Icon name="check" size={34} stroke={2.6} /></span>
        <h3 ref={headRef} tabIndex={-1}>Thanks, {form.name.split(' ')[0]}! You’re all set.</h3>
        <p>We’ve received your request about <strong>{picked.map(shortName).join(', ')}</strong> and will contact you by {form.pref.toLowerCase()} to book your free consultation.</p>
        <button className="ls-btn ls-btn-ghost" onClick={() => { setDone(false); setStep(0) }}>Send another request</button>
      </div>
    )
  }

  return (
    <form className="ls-wizard" onSubmit={submit} noValidate>
      <div className="ls-progress">
        <p>Step {step + 1} of 3 · <strong>{STEPS[step]}</strong></p>
        <ol aria-hidden="true">{STEPS.map((s, i) => <li key={s} className={i <= step ? 'is-on' : ''} />)}</ol>
      </div>

      {step === 0 && (
        <fieldset aria-describedby={errors.picked ? 'err-picked' : undefined}>
          <legend ref={headRef} tabIndex={-1}>What would you like help with?</legend>
          <p className="ls-hint">Choose as many as you like.</p>
          <div className="ls-opts">
            {options.map((o) => (
              <label key={o} className={`ls-opt ${picked.includes(o) ? 'is-on' : ''}`}>
                <input type="checkbox" checked={picked.includes(o)} onChange={() => toggle(o)} />
                <span className="ls-opt-box" aria-hidden="true"><Icon name="check" size={14} stroke={3} /></span>
                {shortName(o)}
              </label>
            ))}
          </div>
          {errors.picked && <p className="ls-error" id="err-picked" role="alert">{errors.picked}</p>}
        </fieldset>
      )}

      {step === 1 && (
        <fieldset>
          <legend ref={headRef} tabIndex={-1}>Tell us a little about your business</legend>
          <p className="ls-hint">Optional — it helps us prepare for your call.</p>
          <div className="ls-opts ls-opts-radio">
            {businessTypes.map((b) => (
              <label key={b} className={`ls-opt ${biz === b ? 'is-on' : ''}`}>
                <input type="radio" name="biz" checked={biz === b} onChange={() => setBiz(b)} />
                <span className="ls-opt-box is-round" aria-hidden="true" />
                {b}
              </label>
            ))}
          </div>
          <label className="ls-field">
            <span>Anything else we should know? <em>(optional)</em></span>
            <textarea rows="3" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="e.g. We use spreadsheets today and have 4 employees." />
          </label>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend ref={headRef} tabIndex={-1}>How can we reach you?</legend>
          <div className="ls-grid2">
            <label className="ls-field">
              <span>Full name</span>
              <input autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} />
              {errors.name && <small className="ls-error" id="err-name">{errors.name}</small>}
            </label>
            <label className="ls-field">
              <span>Email</span>
              <input type="email" inputMode="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} />
              {errors.email && <small className="ls-error" id="err-email">{errors.email}</small>}
            </label>
          </div>
          <label className="ls-field">
            <span>Phone <em>(optional)</em></span>
            <input type="tel" inputMode="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </label>
          <div className="ls-field">
            <span id="pref-label">Preferred contact</span>
            <div className="ls-seg" role="radiogroup" aria-labelledby="pref-label">
              {['Email', 'Phone'].map((p) => (
                <label key={p} className={form.pref === p ? 'is-on' : ''}>
                  <input type="radio" name="pref" checked={form.pref === p} onChange={() => setForm({ ...form, pref: p })} />{p}
                </label>
              ))}
            </div>
          </div>
        </fieldset>
      )}

      <div className="ls-wizard-nav">
        {step > 0 ? <button type="button" className="ls-btn ls-btn-ghost" onClick={() => setStep(step - 1)}>Back</button> : <span />}
        {step < 2
          ? <button type="button" className="ls-btn ls-btn-primary" onClick={next}>Continue <Icon name="arrow" size={18} /></button>
          : <button type="submit" className="ls-btn ls-btn-primary">Request my free call <Icon name="arrow" size={18} /></button>}
      </div>
      <p className="ls-privacy"><Icon name="shield" size={14} /> Your details stay private and are only used to contact you.</p>
    </form>
  )
}

function Contact({ picked, setPicked }) {
  const tel = contact.phone.replace(/[^+\d]/g, '')
  return (
    <section id="contact" className="ls-sec ls-contact-sec" aria-labelledby="contact-title">
      <div className="ls-wrap">
        <div className="ls-contact">
          <div className="ls-contact-copy">
            <p className="ls-kicker ls-kicker-light">Get started</p>
            <h2 id="contact-title">Expert accounting, tailored for you</h2>
            <p>Discover how Lemoria’s trusted financial expertise can simplify your accounting needs. Schedule a consultation today and take control of your financial future with confidence.</p>
            <ul className="ls-direct">
              <li><a href={`tel:${tel}`}><span><Icon name="phone" size={20} /></span><div><small>Call us</small>{contact.phone}</div></a></li>
              <li><a href={`mailto:${contact.email}`}><span><Icon name="mail" size={20} /></span><div><small>Email us</small>{contact.email}</div></a></li>
              <li><div className="ls-direct-static"><span><Icon name="clock" size={20} /></span><div><small>Office hours</small>{contact.hours}</div></div></li>
            </ul>
            <ol className="ls-next">
              <li><b>1</b> Send us a few details</li>
              <li><b>2</b> We call to book your free consultation</li>
              <li><b>3</b> You get a clear plan and quote</li>
            </ol>
          </div>
          <ContactWizard picked={picked} setPicked={setPicked} />
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer + mobile bar ---------- */

function Footer() {
  return (
    <footer className="ls-foot">
      <div className="ls-wrap ls-foot-grid">
        <div>
          <Logo />
          <p>Dependable accounting solutions tailored to your financial needs.</p>
        </div>
        {Object.entries(footerLinks).map(([k, v]) => (
          <nav key={k} aria-label={k}><h2>{k}</h2><ul>{v.map((x) => <li key={x}><a href={k === 'Services' ? '#services' : `#${FOOT_IDS[x] || 'top'}`}>{FOOT_LABELS[x] || x}</a></li>)}</ul></nav>
        ))}
        <div><h2>Contact</h2><ul><li><a href={`mailto:${contact.email}`}>{contact.email}</a></li><li><a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}>{contact.phone}</a></li><li>{contact.hours}</li></ul></div>
      </div>
      <div className="ls-wrap ls-foot-bottom">
        <p>© {new Date().getFullYear()} Lemoria. All rights reserved.</p>
        <a href="#top" className="ls-top"><Icon name="arrowUp" size={16} /> Back to top</a>
      </div>
    </footer>
  )
}

function MobileBar() {
  const y = useScrollY()
  return (
    <nav className={`ls-mbar ${y > 500 ? 'is-on' : ''}`} aria-label="Quick actions">
      <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className="ls-btn ls-btn-outline"><Icon name="phone" size={18} /> Call</a>
      <a href="#contact" className="ls-btn ls-btn-primary">Book a free call</a>
    </nav>
  )
}

/* ---------- Page ---------- */

export default function Site() {
  const ref = useReveal()
  const [topicId, setTopicId] = useState('bookkeeping')
  const [picked, setPicked] = useState(['Bookkeeping Services'])

  // Keep the contact form in sync with what the visitor showed interest in.
  const pickTopic = (id) => {
    setTopicId(id)
    const t = helpTopics.find((x) => x.id === id)
    setPicked([t.id === 'unsure' ? 'Not sure yet' : t.service.title])
  }
  const pickService = (title) => setPicked((p) => (p.includes(title) ? p : [...p.filter((x) => x !== 'Not sure yet'), title]))

  return (
    <div className="ls" ref={ref}>
      <a href="#main" className="ls-skip">Skip to content</a>
      <Header />
      <main id="main">
        <Hero topicId={topicId} setTopicId={pickTopic} />
        <Services onPick={pickService} />
        <WhoWeHelp onPick={pickService} />
        <TaxPlanner />
        <HowItWorks />
        <About />
        <Numbers />
        <Reviews />
        <Faq />
        <Contact picked={picked} setPicked={setPicked} />
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}
