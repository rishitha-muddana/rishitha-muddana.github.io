import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Menu, X } from 'lucide-react'
import Current from './components/Current'
import Projects from './components/Projects'
import Background from './components/Background'
import { links } from './data/portfolio'

function Monogram() {
  return (
    <a className="monogram" href="#top" aria-label="Rishitha Muddana, back to top">
      <svg viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
        {Array.from({length: 12}, (_, i) => <ellipse key={i} cx="30" cy="30" rx="28" ry="11" transform={`rotate(${i*15} 30 30)`} />)}
      </svg><span>RM</span>
    </a>
  )
}

function Header() {
  const [menu, setMenu] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!menu) return
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenu(false)
        button.current?.focus()
      }
    }
    function outside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setMenu(false)
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [menu])

  return (
    <header className="site-header wrap" ref={header} onClick={e => {
      if ((e.target as HTMLElement).closest('a')) setMenu(false)
    }}>
      <Monogram />
      <button ref={button} className="menu-button circle" aria-expanded={menu}
        aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-controls="navigation"
        onClick={() => setMenu(!menu)}>
        {menu ? <X /> : <Menu />}
      </button>
      <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main">
        <a href="#work">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="resume-link pill" href={links.resume} target="_blank" rel="noopener">Résumé <ArrowUpRight size={18} /></a>
    </header>
  )
}

const sfTime = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles',
})

function Location() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => setTime(sfTime.format(new Date()))
    update()
    const timer = window.setInterval(update, 10000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="location">
      <svg viewBox="0 0 36 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path fill="currentColor" d="M10 17a8 8 0 0 1 16 0Z" />
        <path d="M18 1v4M7 6l2.8 2.8M29 6l-2.8 2.8M2 16h4M30 16h4M4 20h28M10 24h16" />
      </svg>
      San Francisco, CA <span aria-hidden="true">/</span> <time>{time || 'Pacific time'}</time>
    </div>
  )
}

function Intro() {
  return (
    <section aria-labelledby="name" className="intro">
      <div className="intro-text">
        <a href="#about" className="portrait" aria-label="About Rishitha">
          <img src="/images/rishitha.webp" width="80" height="80" alt="Rishitha Muddana" />
          <svg viewBox="0 0 38 38" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round">
            <path d="M5 17Q8 9 8 3M15 22l13-12M21 32l14-3"/>
          </svg>
        </a>
        <h1 id="name">Rishitha <em>Muddana</em></h1>
        <p className="role">Software Engineer at <a href="#northern-trust">Northern Trust</a></p>
        <p className="intro-copy">I build AI agents and data infrastructure for banking.</p>
        <div className="intro-actions">
          <a className="pill solid" href="#work">Explore my work <ArrowDown size={18} /></a>
          <a className="text-link" href="#contact">Get in touch <ArrowUpRight size={18} /></a>
        </div>
      </div>
      <Current />
      <Location />
    </section>
  )
}

function Contact() {
  const [feedback, setFeedback] = useState('')
  useEffect(() => {
    if (!feedback) return
    const timeout = window.setTimeout(() => setFeedback(''), 2800)
    return () => window.clearTimeout(timeout)
  }, [feedback])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email)
      setFeedback('Copied')
    } catch {
      setFeedback('Select the address to copy it')
    }
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact-top">
          <div>
            <h2>Say hello<span>.</span></h2>
            <div className="email">
              <a href={'mailto:' + links.email}>{links.email}</a>
              <button className="circle" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
                {feedback === 'Copied' ? <Check /> : <Copy />}
              </button>
              <span role="status">{feedback}</span>
            </div>
          </div>
          <div className="footer-links">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight /></a>
            <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight /></a>
            <a href={links.resume} target="_blank" rel="noopener">Résumé <ArrowUpRight /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <Monogram />
          <span>© Rishitha Muddana</span>
          <a href="#top">Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#work">Skip to work</a>
      <main>
        <div className="cover">
          <Header />
          <Intro />
        </div>
        <Projects />
        <Background />
      </main>
      <Contact />
    </div>
  )
}
