import { useState } from 'react'
import { Icon, useReveal, Counter, useScrolled, ContactForm } from '../shared.jsx'
import { nav, hero, stats, services, about, process, industries, testimonials, faqs, cta, contact, footerLinks } from '../content.js'
import './heritage.css'

const roman = ['I', 'II', 'III', 'IV']

export default function Heritage() {
  const ref = useReveal()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const [t, setT] = useState(0)
  const [faq, setFaq] = useState(0)

  return (
    <div className="hx" ref={ref}>
      <div className="hx-top">
        <div className="hx-wrap">
          <span><Icon name="mail" size={14} /> {contact.email}</span>
          <span><Icon name="clock" size={14} /> {contact.hours}</span>
        </div>
      </div>

      <header className={`hx-nav ${scrolled ? 'is-solid' : ''}`}>
        <div className="hx-wrap hx-nav-in">
          <a href="#" className="hx-logo"><span className="hx-mono">L</span>Lemoria</a>
          <nav className={`hx-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            <a href="#contact" className="hx-btn hx-btn-gold hx-only-m">Book a Consultation</a>
          </nav>
          <a href="#contact" className="hx-btn hx-btn-line hx-hide-m">Book a Consultation</a>
          <button className="hx-burger" onClick={() => setOpen(!open)} aria-label="Menu"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </header>

      {/* HERO */}
      <section className="hx-hero">
        <div className="hx-hero-lines" aria-hidden="true" />
        <div className="hx-wrap hx-hero-grid">
          <div>
            <p className="hx-eyebrow" data-reveal>{hero.eyebrow}</p>
            <h1 data-reveal style={{ '--d': '.1s' }}>Streamline Your Accounting with <em>Trusted</em> Expertise</h1>
            <p className="hx-lead" data-reveal style={{ '--d': '.2s' }}>{hero.text}</p>
            <div className="hx-actions" data-reveal style={{ '--d': '.3s' }}>
              <a href={hero.primary.href} className="hx-btn hx-btn-gold">{hero.primary.label} <Icon name="arrow" size={18} /></a>
              <a href={hero.secondary.href} className="hx-link">{hero.secondary.label}</a>
            </div>
          </div>
          <div className="hx-hero-art" data-reveal style={{ '--d': '.25s' }}>
            <div className="hx-arch"><img src="/img/photo3.jpg" alt="Accountant working at a desk" /></div>
            <div className="hx-float hx-float-a">
              <span className="hx-float-k">99.8%</span>
              <span>Filing accuracy</span>
            </div>
            <div className="hx-float hx-float-b">
              <Icon name="shield" size={20} />
              <span>Confidential &amp; secure</span>
            </div>
            <div className="hx-seal" aria-hidden="true">
              <svg viewBox="0 0 100 100"><defs><path id="hxc" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
                <text><textPath href="#hxc">PRECISION · CLARITY · PARTNERSHIP ·</textPath></text></svg>
              <span>L</span>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="hx-stats">
        <div className="hx-wrap hx-stats-grid">
          {stats.map((s, i) => (
            <div key={s.label} className="hx-stat" data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <strong><Counter {...s} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="hx-sec hx-cream">
        <div className="hx-wrap">
          <div className="hx-head">
            <p className="hx-eyebrow" data-reveal>Our Services</p>
            <h2 data-reveal>Expert Accounting Solutions <em>You Can Trust</em></h2>
            <p data-reveal>Explore our comprehensive accounting services, dedicated to accuracy and client success.</p>
          </div>
          <div className="hx-svc-grid">
            {services.map((s, i) => (
              <article key={s.title} className="hx-svc" data-reveal style={{ '--d': `${(i % 3) * 0.08}s` }}>
                <div className="hx-svc-top"><span className="hx-svc-n">0{i + 1}</span><Icon name={s.icon} size={28} stroke={1.3} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((p) => <li key={p}><Icon name="check" size={15} />{p}</li>)}</ul>
                <a href="#contact" className="hx-svc-more">Enquire <Icon name="arrow" size={16} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="hx-sec hx-ivory">
        <div className="hx-wrap hx-about">
          <div className="hx-about-img" data-reveal>
            <img src="/img/photo1.jpg" alt="Calculator and documents on a desk" />
            <div className="hx-about-badge"><strong>12+</strong><span>years of<br />trusted service</span></div>
          </div>
          <div>
            <p className="hx-eyebrow" data-reveal>About Lemoria</p>
            <h2 data-reveal>Streamlining Your Success with <em>Trusted</em> Financial Expertise</h2>
            <p className="hx-body" data-reveal>{about.text}</p>
            <div className="hx-values">
              {about.values.map((v, i) => (
                <div key={v.title} data-reveal style={{ '--d': `${i * 0.1}s` }}>
                  <h4>{v.title}</h4><p>{v.text}</p>
                </div>
              ))}
            </div>
            <a href="#contact" className="hx-btn hx-btn-navy" data-reveal>Meet the Team <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="hx-sec hx-navy">
        <div className="hx-wrap">
          <div className="hx-head hx-head-light">
            <p className="hx-eyebrow" data-reveal>How We Work</p>
            <h2 data-reveal>A Considered Path to <em>Financial Clarity</em></h2>
          </div>
          <ol className="hx-steps">
            {process.map((p, i) => (
              <li key={p.title} data-reveal style={{ '--d': `${i * 0.1}s` }}>
                <span className="hx-step-n">{roman[i]}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="hx-marquee" aria-label="Industries we serve">
        <div className="hx-marquee-track">
          {[...industries, ...industries].map((x, i) => <span key={i}>{x}<i>✦</i></span>)}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="hx-sec hx-cream">
        <div className="hx-wrap hx-testi">
          <p className="hx-eyebrow" data-reveal>Client Testimonials</p>
          <Icon name="quote" size={44} stroke={1.2} className="hx-q" />
          <blockquote key={t} className="hx-quote">“{testimonials[t].quote}”</blockquote>
          <p className="hx-cite">{testimonials[t].name} <span>— {testimonials[t].role}</span></p>
          <div className="hx-dots">
            {testimonials.map((_, i) => <button key={i} className={i === t ? 'on' : ''} onClick={() => setT(i)} aria-label={`Testimonial ${i + 1}`} />)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="hx-sec hx-ivory">
        <div className="hx-wrap hx-faq">
          <div>
            <p className="hx-eyebrow" data-reveal>Questions</p>
            <h2 data-reveal>Frequently <em>Asked</em></h2>
            <p className="hx-body" data-reveal>Can’t find what you’re looking for? Our team is happy to help with any question.</p>
            <a href="#contact" className="hx-link hx-link-dark" data-reveal>Ask us directly</a>
          </div>
          <div className="hx-acc">
            {faqs.map((f, i) => (
              <div key={f.q} className={`hx-acc-item ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}<Icon name="plus" size={20} /></button>
                <div className="hx-acc-body"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + CONTACT */}
      <section id="contact" className="hx-sec hx-navy hx-contact-sec">
        <div className="hx-wrap hx-contact">
          <div>
            <p className="hx-eyebrow" data-reveal>Get Started</p>
            <h2 data-reveal>{cta.title.replace('Tailored for You', '')}<em>Tailored for You</em></h2>
            <p className="hx-lead" data-reveal>{cta.text}</p>
            <ul className="hx-cinfo">
              <li><Icon name="mail" size={18} />{contact.email}</li>
              <li><Icon name="phone" size={18} />{contact.phone}</li>
              <li><Icon name="pin" size={18} />{contact.address}</li>
              <li><Icon name="clock" size={18} />{contact.hours}</li>
            </ul>
          </div>
          <div className="hx-form-card" data-reveal>
            <h3>Request a Consultation</h3>
            <ContactForm className="hx-form" buttonClass="hx-btn hx-btn-gold hx-btn-full" />
          </div>
        </div>
      </section>

      <footer className="hx-foot">
        <div className="hx-wrap hx-foot-grid">
          <div>
            <a href="#" className="hx-logo"><span className="hx-mono">L</span>Lemoria</a>
            <p>Dependable accounting solutions tailored to your financial needs.</p>
          </div>
          {Object.entries(footerLinks).map(([k, v]) => (
            <div key={k}><h4>{k}</h4>{v.map((x) => <a key={x} href="#">{x}</a>)}</div>
          ))}
          <div><h4>Contact</h4><a href="#">{contact.email}</a><a href="#">{contact.phone}</a></div>
        </div>
        <div className="hx-wrap hx-foot-bottom">
          <span>© {new Date().getFullYear()} Lemoria. All rights reserved.</span>
          <span>Privacy · Terms</span>
        </div>
      </footer>
    </div>
  )
}
