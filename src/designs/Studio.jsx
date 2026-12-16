import { useState } from 'react'
import { Icon, useReveal, Counter, useScrolled, ContactForm } from '../shared.jsx'
import { nav, hero, stats, services, about, process, industries, testimonials, faqs, cta, contact, footerLinks } from '../content.js'
import './studio.css'

const tones = ['forest', 'clay', 'butter', 'sage', 'clay', 'forest']

export default function Studio() {
  const ref = useReveal()
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const [faq, setFaq] = useState(0)

  return (
    <div className="sx" ref={ref}>
      <header className={`sx-nav ${scrolled ? 'is-solid' : ''}`}>
        <div className="sx-wrap sx-nav-in">
          <a href="#" className="sx-logo"><span className="sx-logo-dot">l</span>lemoria</a>
          <nav className={`sx-links ${open ? 'open' : ''}`} onClick={() => setOpen(false)}>
            {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <a href="#contact" className="sx-btn sx-btn-dark sx-hide-m">Say hello 👋</a>
          <button className="sx-burger" onClick={() => setOpen(!open)} aria-label="Menu"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </header>

      <section className="sx-hero">
        <div className="sx-wrap sx-hero-grid">
          <div>
            <span className="sx-chip" data-reveal><i /> Now welcoming new clients</span>
            <h1 data-reveal style={{ '--d': '.1s' }}>
              Streamline your accounting with{' '}
              <span className="sx-hl">trusted
                <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14 C 50 4, 100 4, 197 12" /></svg>
              </span>{' '}expertise
            </h1>
            <p className="sx-lead" data-reveal style={{ '--d': '.2s' }}>{hero.text}</p>
            <div className="sx-actions" data-reveal style={{ '--d': '.3s' }}>
              <a href={hero.primary.href} className="sx-btn sx-btn-clay sx-btn-lg">{hero.primary.label} <Icon name="arrow" size={18} /></a>
              <a href={hero.secondary.href} className="sx-btn sx-btn-soft sx-btn-lg">{hero.secondary.label}</a>
            </div>
            <div className="sx-proof" data-reveal style={{ '--d': '.4s' }}>
              <div className="sx-avs">{['A', 'M', 'J', 'R'].map((x, i) => <span key={x} style={{ '--i': i }}>{x}</span>)}</div>
              <div><div className="sx-stars">{[...Array(5)].map((_, i) => <Icon key={i} name="star" size={14} />)}</div><small>Loved by 250+ business owners</small></div>
            </div>
          </div>
          <div className="sx-hero-art" data-reveal style={{ '--d': '.2s' }}>
            <div className="sx-blob" />
            <div className="sx-photo"><img src="/img/photo4.jpg" alt="Calculator, notebook and pen" /></div>
            <div className="sx-sticker sx-st-1"><Icon name="check" size={16} stroke={2.5} /> Tax season? Sorted.</div>
            <div className="sx-sticker sx-st-2">
              <small>Saved this year</small><strong>$18,240</strong>
              <div className="sx-mini">{[40, 65, 50, 80, 72, 95].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
            </div>
            <div className="sx-badge-spin" aria-hidden="true">
              <svg viewBox="0 0 100 100"><defs><path id="sxc" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" /></defs>
                <text><textPath href="#sxc">FRIENDLY · ACCURATE · ON TIME ·</textPath></text></svg>
              <span>★</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sx-band">
        <div className="sx-band-track">
          {[...industries, ...industries].map((x, i) => <span key={i}>{x} <b>✿</b></span>)}
        </div>
      </section>

      <section id="services" className="sx-sec">
        <div className="sx-wrap">
          <div className="sx-head">
            <span className="sx-kicker" data-reveal>What we do</span>
            <h2 data-reveal>Expert accounting solutions you can trust</h2>
            <p data-reveal>Explore our comprehensive accounting services, dedicated to accuracy and client success.</p>
          </div>
          <div className="sx-cards">
            {services.map((s, i) => (
              <article key={s.title} className={`sx-card sx-${tones[i]}`} data-reveal style={{ '--d': `${(i % 3) * 0.08}s` }}>
                <div className="sx-card-ico"><Icon name={s.icon} size={26} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                <a href="#contact" className="sx-card-go" aria-label={`Enquire about ${s.title}`}><Icon name="arrow" size={20} /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="sx-sec sx-about-sec">
        <div className="sx-wrap sx-about">
          <div className="sx-about-pics" data-reveal>
            <div className="sx-pic sx-pic-a"><img src="/img/photo3.jpg" alt="Accountant working on a laptop" /></div>
            <div className="sx-pic sx-pic-b"><img src="/img/photo1.jpg" alt="Desk with calculator and paperwork" /></div>
            <div className="sx-about-stat"><strong>12+</strong><span>years helping<br />businesses grow</span></div>
          </div>
          <div>
            <span className="sx-kicker" data-reveal>About us</span>
            <h2 data-reveal>Streamlining your success with trusted financial expertise</h2>
            <p className="sx-body" data-reveal>{about.text}</p>
            <div className="sx-vals">
              {about.values.map((v, i) => (
                <div key={v.title} className="sx-val" data-reveal style={{ '--d': `${i * 0.08}s` }}>
                  <span className="sx-val-ico"><Icon name={['check', 'compass', 'users'][i]} size={18} /></span>
                  <div><h4>{v.title}</h4><p>{v.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sx-stats-sec">
        <div className="sx-wrap sx-stats">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <strong><Counter {...s} /></strong><span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="process" className="sx-sec">
        <div className="sx-wrap">
          <div className="sx-head">
            <span className="sx-kicker" data-reveal>How it works</span>
            <h2 data-reveal>Getting started is easy</h2>
          </div>
          <div className="sx-steps">
            {process.map((p, i) => (
              <div key={p.title} className="sx-step" data-reveal style={{ '--d': `${i * 0.1}s` }}>
                <span className="sx-step-n">{i + 1}</span>
                <h3>{p.title}</h3><p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="sx-sec sx-testi-sec">
        <div className="sx-wrap">
          <div className="sx-head">
            <span className="sx-kicker" data-reveal>Kind words</span>
            <h2 data-reveal>Clients who sleep better at night</h2>
            <p data-reveal>Hear from our satisfied clients who trust Lemoria for accurate and efficient financial management.</p>
          </div>
          <div className="sx-testi">
            {testimonials.map((t, i) => (
              <figure key={i} className="sx-tcard" data-reveal style={{ '--d': `${i * 0.08}s`, '--r': `${[-2, 1.5, -1, 2][i]}deg` }}>
                <div className="sx-stars">{[...Array(5)].map((_, k) => <Icon key={k} name="star" size={14} />)}</div>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption><span className="sx-av">{t.role[0]}</span><div><b>{t.name}</b><small>{t.role}</small></div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="sx-sec">
        <div className="sx-wrap sx-faq">
          <div>
            <span className="sx-kicker" data-reveal>FAQ</span>
            <h2 data-reveal>Got questions? We’ve got answers.</h2>
            <div className="sx-faq-card" data-reveal>
              <h4>Still unsure?</h4>
              <p>Book a free, no-pressure call and we’ll walk you through everything.</p>
              <a href="#contact" className="sx-btn sx-btn-clay">Book a call</a>
            </div>
          </div>
          <div className="sx-acc-wrap">
            {faqs.map((f, i) => (
              <div key={f.q} className={`sx-acc ${faq === i ? 'open' : ''}`}>
                <button onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}<span><Icon name="plus" size={18} /></span></button>
                <div className="sx-acc-body"><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="sx-sec sx-contact-sec">
        <div className="sx-wrap">
          <div className="sx-contact">
            <div className="sx-contact-copy">
              <span className="sx-kicker sx-kicker-light">Let’s chat</span>
              <h2>{cta.title}</h2>
              <p>{cta.text}</p>
              <ul>
                <li><span><Icon name="mail" size={18} /></span>{contact.email}</li>
                <li><span><Icon name="phone" size={18} /></span>{contact.phone}</li>
                <li><span><Icon name="clock" size={18} /></span>{contact.hours}</li>
              </ul>
            </div>
            <ContactForm className="sx-form" buttonClass="sx-btn sx-btn-clay sx-btn-lg sx-btn-full" buttonLabel={cta.button} />
          </div>
        </div>
      </section>

      <footer className="sx-foot">
        <div className="sx-wrap sx-foot-grid">
          <div>
            <a href="#" className="sx-logo"><span className="sx-logo-dot">l</span>lemoria</a>
            <p>Dependable accounting solutions tailored to your financial needs.</p>
          </div>
          {Object.entries(footerLinks).map(([k, v]) => (
            <div key={k}><h4>{k}</h4>{v.map((x) => <a key={x} href="#">{x}</a>)}</div>
          ))}
          <div><h4>Say hello</h4><a href="#">{contact.email}</a><a href="#">{contact.phone}</a></div>
        </div>
        <div className="sx-wrap sx-foot-bottom">
          <span>© {new Date().getFullYear()} Lemoria. Made with care.</span>
          <span>Privacy · Terms</span>
        </div>
      </footer>
    </div>
  )
}
