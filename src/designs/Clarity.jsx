import { useState } from 'react'
import { Icon, useReveal, Counter, useScrolled, ContactForm } from '../shared.jsx'
import { nav, hero, stats, services, about, process, industries, testimonials, faqs, cta, contact } from '../content.js'
import './clarity.css'

export default function Clarity() {
  const ref = useReveal()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const [svc, setSvc] = useState(0)
  const [faq, setFaq] = useState(-1)

  return (
    <div className="cx" ref={ref}>
      <div className="cx-cols" aria-hidden="true"><i /><i /><i /><i /></div>

      <header className={`cx-nav ${scrolled ? 'is-solid' : ''}`}>
        <div className="cx-wrap cx-nav-in">
          <a href="#" className="cx-logo">Lemoria<sup>®</sup></a>
          <nav className={`cx-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
            {nav.map((n, i) => <a key={n.href} href={n.href}><small>0{i + 1}</small>{n.label}</a>)}
          </nav>
          <a href="#contact" className="cx-btn cx-hide-m">Let’s talk <Icon name="arrow" size={16} /></a>
          <button className="cx-burger" onClick={() => setOpen(!open)} aria-label="Menu"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <section className="cx-hero">
        <div className="cx-wrap">
          <div className="cx-hero-meta" data-reveal>
            <span>(Accounting firm)</span><span>Bookkeeping — Tax — Reporting</span><span>Est. for growing businesses</span>
          </div>
          <h1 className="cx-h1">
            <span data-reveal>Streamline your</span>
            <span data-reveal style={{ '--d': '.08s' }}>accounting with</span>
            <span data-reveal style={{ '--d': '.16s' }}><em>trusted</em> expertise<b className="cx-dot">.</b></span>
          </h1>
          <div className="cx-hero-foot">
            <p data-reveal style={{ '--d': '.25s' }}>{hero.text}</p>
            <div className="cx-hero-cta" data-reveal style={{ '--d': '.3s' }}>
              <a href={hero.primary.href} className="cx-btn cx-btn-accent cx-btn-lg">{hero.primary.label} <Icon name="arrow" size={18} /></a>
              <a href={hero.secondary.href} className="cx-ulink">{hero.secondary.label} ↓</a>
            </div>
            <div className="cx-hero-img" data-reveal style={{ '--d': '.35s' }}>
              <img src="/img/photo1.jpg" alt="Calculator and paperwork on a clean desk" />
              <span className="cx-img-tag">Fig. 01 — Clarity, by design</span>
            </div>
          </div>
        </div>
      </section>

      <section className="cx-stats">
        <div className="cx-wrap cx-stats-in">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ '--d': `${i * 0.06}s` }}>
              <small>({String(i + 1).padStart(2, '0')})</small>
              <strong><Counter {...s} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="cx-sec">
        <div className="cx-wrap">
          <div className="cx-sec-head">
            <span className="cx-label" data-reveal>(01) Services</span>
            <h2 data-reveal>Expert accounting solutions you can trust.</h2>
          </div>
          <div className="cx-svc">
            <div className="cx-svc-list">
              {services.map((s, i) => (
                <button key={s.title} className={`cx-svc-row ${svc === i ? 'on' : ''}`} onMouseEnter={() => setSvc(i)} onClick={() => setSvc(i)}>
                  <span className="cx-svc-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="cx-svc-t">{s.title}</span>
                  <Icon name="arrow" size={22} />
                </button>
              ))}
            </div>
            <div className="cx-svc-detail" key={svc}>
              <div className="cx-svc-ico"><Icon name={services[svc].icon} size={34} stroke={1.4} /></div>
              <h3>{services[svc].title}</h3>
              <p>{services[svc].text}</p>
              <ul>{services[svc].points.map((p) => <li key={p}><Icon name="check" size={16} />{p}</li>)}</ul>
              <a href="#contact" className="cx-btn">Enquire about this <Icon name="arrow" size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="cx-sec cx-ink">
        <div className="cx-wrap cx-about">
          <span className="cx-label" data-reveal>(02) About</span>
          <p className="cx-about-big" data-reveal>
            At Lemoria, we commit to delivering <em>precise</em> accounting solutions designed to support your growth — so you can focus on <u>building your business</u> with confidence and clarity.
          </p>
          <div className="cx-about-vals">
            {about.values.map((v, i) => (
              <div key={v.title} data-reveal style={{ '--d': `${i * 0.08}s` }}>
                <span>/{String(i + 1).padStart(2, '0')}</span><h4>{v.title}</h4><p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="cx-sec">
        <div className="cx-wrap">
          <div className="cx-sec-head">
            <span className="cx-label" data-reveal>(03) Process</span>
            <h2 data-reveal>Four steps. Zero guesswork.</h2>
          </div>
          <div className="cx-steps">
            {process.map((p, i) => (
              <div key={p.title} className="cx-step" data-reveal style={{ '--d': `${i * 0.08}s` }}>
                <span className="cx-step-n">{i + 1}</span>
                <h3>{p.title}</h3><p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-ind">
        <div className="cx-wrap cx-ind-in">
          <span className="cx-label">(04) Industries</span>
          <div className="cx-ind-list">
            {industries.map((x) => <span key={x}>{x}</span>)}
          </div>
        </div>
      </section>

      <section id="testimonials" className="cx-sec">
        <div className="cx-wrap">
          <div className="cx-sec-head">
            <span className="cx-label" data-reveal>(05) Testimonials</span>
            <h2 data-reveal>What our clients say.</h2>
          </div>
          <div className="cx-testi">
            {testimonials.map((t, i) => (
              <figure key={i} data-reveal style={{ '--d': `${i * 0.08}s` }}>
                <span className="cx-qm">“</span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>{t.name}<span>{t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="cx-sec cx-faq-sec">
        <div className="cx-wrap cx-faq">
          <div className="cx-sec-head cx-sec-head-col">
            <span className="cx-label" data-reveal>(06) FAQ</span>
            <h2 data-reveal>Good questions.</h2>
          </div>
          <div>
            {faqs.map((f, i) => (
              <div key={f.q} className={`cx-acc ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)}><span>{String(i + 1).padStart(2, '0')}</span>{f.q}<Icon name="plus" size={22} /></button>
                <div className="cx-acc-body"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="cx-contact">
        <div className="cx-wrap">
          <span className="cx-label">(07) Contact</span>
          <h2 className="cx-mega">Let’s talk<b className="cx-dot">.</b></h2>
          <div className="cx-contact-grid">
            <div>
              <p className="cx-contact-lead">{cta.text}</p>
              <a href={`mailto:${contact.email}`} className="cx-mail">{contact.email} <Icon name="arrow" size={26} /></a>
              <dl className="cx-dl">
                <div><dt>Phone</dt><dd>{contact.phone}</dd></div>
                <div><dt>Hours</dt><dd>{contact.hours}</dd></div>
                <div><dt>Office</dt><dd>{contact.address}</dd></div>
              </dl>
            </div>
            <ContactForm className="cx-form" buttonClass="cx-btn cx-btn-accent cx-btn-lg cx-btn-full" buttonLabel={cta.button} />
          </div>
        </div>
      </section>

      <footer className="cx-foot">
        <div className="cx-wrap cx-foot-in">
          <span>© {new Date().getFullYear()} Lemoria®</span>
          <nav>{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
          <a href="#" className="cx-ulink">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}
