import Heritage from './designs/Heritage.jsx'
import Ledger from './designs/Ledger.jsx'
import Clarity from './designs/Clarity.jsx'
import Studio from './designs/Studio.jsx'
import Site from './site/Site.jsx'

export const designs = [
  { id: 'heritage', n: '01', name: 'Heritage', vibe: 'Editorial luxury', desc: 'Deep navy, antique gold and refined serif type. Timeless, established and premium — the feel of a private wealth firm.', swatch: ['#0c2233', '#d6b26e', '#f5efe4'], C: Heritage },
  { id: 'ledger', n: '02', name: 'Ledger', vibe: 'Modern fintech', desc: 'Dark mode, emerald glow, glass cards and a live dashboard hero. Tech-forward and data-driven.', swatch: ['#07110f', '#34d399', '#a7f3d0'], C: Ledger },
  { id: 'clarity', n: '03', name: 'Clarity', vibe: 'Swiss minimal', desc: 'Paper white, ink black and one electric accent on a ledger grid. Bold typography, crisp and confident.', swatch: ['#f6f5f1', '#111111', '#3b3bff'], C: Clarity },
  { id: 'studio', n: '04', name: 'Studio', vibe: 'Warm & approachable', desc: 'Cream, forest green and terracotta with soft rounded shapes. Friendly and human — ideal for small businesses.', swatch: ['#fbf6ee', '#1f3d2f', '#e07a4f'], C: Studio },
]

function Picker() {
  return (
    <main className="picker">
      <header className="picker-head">
        <p className="picker-eyebrow">Lemoria · Website redesign</p>
        <h1>Choose a design direction</h1>
        <p>Four complete homepage concepts built on the same content. Open each one, scroll through it, and pick the direction you want to take forward.</p>
      </header>
      <div className="picker-grid">
        {designs.map((d) => (
          <a key={d.id} href={`?d=${d.id}`} className="picker-card" style={{ '--a': d.swatch[0], '--b': d.swatch[1], '--c': d.swatch[2] }}>
            <div className="picker-preview">
              <span className="pp-n">{d.n}</span>
              <span className="pp-name">{d.name}</span>
              <div className="pp-sw">{d.swatch.map((s) => <i key={s} style={{ background: s }} />)}</div>
            </div>
            <div className="picker-body">
              <p className="picker-vibe">{d.vibe}</p>
              <h2>{d.name}</h2>
              <p>{d.desc}</p>
              <span className="picker-open">Open concept →</span>
            </div>
          </a>
        ))}
      </div>
      <p className="picker-note">Contact details, stats, client names and the extra services marked “placeholder” in <code>src/content.js</code> are samples. Confirm them with the client before launch.</p>
    </main>
  )
}

function Switcher({ current }) {
  return (
    <nav className="switcher" aria-label="Design concepts">
      <a href="?d=concepts" className="sw-all">All</a>
      {designs.map((d) => (
        <a key={d.id} href={`?d=${d.id}`} className={d.id === current ? 'on' : ''} title={d.vibe}>
          <i style={{ background: d.swatch[1] }} />{d.n} {d.name}
        </a>
      ))}
    </nav>
  )
}

export default function App() {
  const id = new URLSearchParams(window.location.search).get('d')
  // Final site is the default. ?d=concepts shows the original picker; ?d=<id> a single concept.
  if (!id) return <Site />
  // The concept designs use extra fonts; load them only when a concept is opened.
  if (!document.getElementById('concept-fonts')) {
    const l = document.createElement('link')
    l.id = 'concept-fonts'; l.rel = 'stylesheet'
    l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;600;700;800&family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap'
    document.head.appendChild(l)
  }
  if (id === 'concepts') return <Picker />
  const d = designs.find((x) => x.id === id)
  if (!d) return <Site />
  const C = d.C
  return (<><C /><Switcher current={d.id} /></>)
}
