import { useState } from 'react'
import { Icon, useReveal, Counter, useScrolled, ContactForm } from '../shared.jsx'
import { nav, hero, stats, services, about, process, industries, testimonials, faqs, cta, contact, footerLinks } from '../content.js'
import './ledger.css'

const bars = [38, 52, 45, 63, 58, 72, 68, 84, 79, 92, 88, 100]
const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']

function Dashboard() {
  return (
    <div className="lx-dash">
      <div className="lx-dash-bar"><i /><i /><i /><span>lemoria · client portal</span></div>
      <div className="lx-dash-body">
        <div className="lx-card lx-card-wide">
          <div className="lx-card-head"><span>Net revenue · FY</span><span className="lx-up">▲ 18.4%</span></div>
          <strong className="lx-big">$1,284,500</strong>
          <div className="lx-chart">
            {bars.map((h, i) => (
              <div key={i} className="lx-bar-col">
                <div className="lx-bar" style={{ '--h': `${h}%`, '--i': i }} />
                <span>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lx-card">
          <div className="lx-card-head"><span>Tax filing</span></div>
          <div className="lx-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" /><circle className="lx-ring-v" cx="18" cy="18" r="15.9" /></svg><b>100%</b></div>
          <p className="lx-ok"><Icon name="check" size={14} /> Ready to submit</p>
        </div>
        <div className="lx-card">
          <div className="lx-card-head"><span>Reconciled</span></div>
          {[['Bank', 100], ['Payables', 92], ['Payroll', 86]].map(([k, v]) => (
            <div key={k} className="lx-prog"><span>{k}</span><div><i style={{ '--w': `${v}%` }} /></div></div>
          ))}
        </div>
      </div>
      <div className="lx-toast"><Icon name="shield" size={16} /> Books closed for November</div>
    </div>
  )
}

export default function Ledger() {
  const ref = useReveal()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const [faq, setFaq] = useState(0)

  return (
    <div className="lx" ref={ref}>
      <header className={`lx-nav ${scrolled ? 'is-solid' : ''}`}>
        <div className="lx-wrap lx-nav-in">
          <a href="#" className="lx-logo"><span className="lx-mark"><i /><i /><i /></span>lemoria</a>
          <nav className={`lx-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <a href="#contact" className="lx-btn lx-btn-primary lx-hide-m">Get started <Icon name="arrow" size={16} /></a>
          <button className="lx-burger" onClick={() => setOpen(!open)} aria-label="Menu"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <section className="lx-hero">
        <div className="lx-grid-bg" aria-hidden="true" />
        <div className="lx-glow" aria-hidden="true" />
        <div className="lx-wrap lx-hero-in">
          <a href="#services" className="lx-pill" data-reveal><span>New</span> Real-time financial reporting for every client →</a>
          <h1 data-reveal style={{ '--d': '.1s' }}>Streamline your accounting with <span className="lx-grad">trusted expertise</span></h1>
          <p className="lx-lead" data-reveal style={{ '--d': '.2s' }}>{hero.text}</p>
          <div className="lx-actions" data-reveal style={{ '--d': '.3s' }}>
            <a href={hero.primary.href} className="lx-btn lx-btn-primary lx-btn-lg">{hero.primary.label} <Icon name="arrow" size={18} /></a>
            <a href={hero.secondary.href} className="lx-btn lx-btn-ghost lx-btn-lg">{hero.secondary.label}</a>
          </div>
          <div className="lx-hero-dash" data-reveal style={{ '--d': '.4s' }}><Dashboard /></div>
        </div>
      </section>

      <section className="lx-logos">
        <p>Trusted by growing businesses across every industry</p>
        <div className="lx-logos-track">
          {[...industries, ...industries].map((x, i) => <span key={i}>{x}</span>)}
        </div>
      </section>

      <section className="lx-sec">
        <div className="lx-wrap lx-stats">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <strong><Counter {...s} /></strong><span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="lx-sec">
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="lx-tag" data-reveal>Services</span>
            <h2 data-reveal>Expert accounting solutions <span className="lx-grad">you can trust</span></h2>
            <p data-reveal>Explore our comprehensive accounting services, dedicated to accuracy and client success.</p>
          </div>
          <div className="lx-bento">
            {services.map((s, i) => (
              <article key={s.title} className={`lx-tile lx-tile-${i}`} data-reveal style={{ '--d': `${(i % 3) * 0.08}s` }}
                onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`) }}>
                <div className="lx-ico"><Icon name={s.icon} size={22} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((p) => <li key={p}><Icon name="check" size={14} />{p}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="lx-sec">
        <div className="lx-wrap lx-about">
          <div>
            <span className="lx-tag" data-reveal>About Lemoria</span>
            <h2 data-reveal>Streamlining your success with <span className="lx-grad">trusted financial expertise</span></h2>
            <p className="lx-body" data-reveal>{about.text}</p>
          </div>
          <div className="lx-values">
            {about.values.map((v, i) => (
              <div key={v.title} className="lx-value" data-reveal style={{ '--d': `${i * 0.1}s` }}>
                <span>0{i + 1}</span><div><h4>{v.title}</h4><p>{v.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="lx-sec">
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="lx-tag" data-reveal>Process</span>
            <h2 data-reveal>From first call to <span className="lx-grad">full clarity</span></h2>
          </div>
          <div className="lx-steps">
            {process.map((p, i) => (
              <div key={p.title} className="lx-step" data-reveal style={{ '--d': `${i * 0.1}s` }}>
                <div className="lx-step-n">Step {i + 1}</div>
                <h3>{p.title}</h3><p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="lx-sec">
        <div className="lx-wrap">
          <div className="lx-head">
            <span className="lx-tag" data-reveal>Testimonials</span>
            <h2 data-reveal>Loved by the businesses <span className="lx-grad">we serve</span></h2>
            <p data-reveal>Hear from our satisfied clients who trust Lemoria for accurate and efficient financial management.</p>
          </div>
          <div className="lx-testi">
            {testimonials.map((t, i) => (
              <figure key={i} className="lx-tcard" data-reveal style={{ '--d': `${i * 0.08}s` }}>
                <div className="lx-stars">{[...Array(5)].map((_, k) => <Icon key={k} name="star" size={15} />)}</div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><span className="lx-av">{t.role[0]}</span><div><b>{t.name}</b><small>{t.role}</small></div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="lx-sec">
        <div className="lx-wrap lx-faq">
          <div className="lx-head lx-head-left">
            <span className="lx-tag" data-reveal>FAQ</span>
            <h2 data-reveal>Questions, <span className="lx-grad">answered</span></h2>
          </div>
          <div>
            {faqs.map((f, i) => (
              <div key={f.q} className={`lx-acc ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}<Icon name="plus" size={18} /></button>
                <div className="lx-acc-body"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="lx-sec">
        <div className="lx-wrap">
          <div className="lx-cta">
            <div className="lx-cta-glow" aria-hidden="true" />
            <div className="lx-cta-copy">
              <span className="lx-tag">Get started</span>
              <h2>{cta.title}</h2>
              <p>{cta.text}</p>
              <ul className="lx-cinfo">
                <li><Icon name="mail" size={17} />{contact.email}</li>
                <li><Icon name="phone" size={17} />{contact.phone}</li>
                <li><Icon name="clock" size={17} />{contact.hours}</li>
              </ul>
            </div>
            <ContactForm className="lx-form" buttonClass="lx-btn lx-btn-primary lx-btn-lg lx-btn-full" buttonLabel={cta.button} />
          </div>
        </div>
      </section>

      <footer className="lx-foot">
        <div className="lx-wrap lx-foot-grid">
          <div>
            <a href="#" className="lx-logo"><span className="lx-mark"><i /><i /><i /></span>lemoria</a>
            <p>Dependable accounting solutions tailored to your financial needs.</p>
          </div>
          {Object.entries(footerLinks).map(([k, v]) => (
            <div key={k}><h4>{k}</h4>{v.map((x) => <a key={x} href="#">{x}</a>)}</div>
          ))}
        </div>
        <div className="lx-wrap lx-foot-bottom">
          <span>© {new Date().getFullYear()} Lemoria. All rights reserved.</span>
          <span className="lx-status"><i /> All systems secure</span>
        </div>
        <div className="lx-foot-word" aria-hidden="true">lemoria</div>
      </footer>
    </div>
  )
}
