import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Menu, X, Mail, Download, Linkedin, Github, Shuffle, Sun, Moon } from 'lucide-react'
import Current, { scenes } from './components/Current'
import Projects from './components/Projects'
import { Experience, About } from './components/Background'
import { links } from './data/portfolio'

function Monogram() {
  return (
    <a className="monogram" href="#top" aria-label="Rishitha Muddana, back to top">
      <svg viewBox="0 0 68 36" fill="none" stroke="currentColor" strokeWidth="5.5" aria-hidden="true">
        <path d="M4 32V5h14a7 7 0 0 1 0 14h-6l13 13M33 32V5h2l12 17L59 5h2v27" strokeLinejoin="round" />
      </svg>
    </a>
  )
}

function Header({ light, toggle }: {light: boolean, toggle: () => void}) {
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
      <div className="identity"><Monogram /><span>Open to work</span></div>
      <button ref={button} className="menu-button circle" aria-expanded={menu}
        aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-controls="navigation"
        onClick={() => setMenu(!menu)}>
        {menu ? <X /> : <Menu />}
      </button>
      <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main">
        <a href="#experience">Experience</a>
        <a href="#work">Projects</a>
        <a href="#about">About</a>
        <a href={links.resume} target="_blank" rel="noopener">Résumé <Download size={15} /></a>
      </nav>
      <div className="quick-links">
        <button className="mode circle" onClick={toggle} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}
          title={light ? 'Switch to dark mode' : 'Switch to light mode'}>
          {light ? <Moon size={20}/> : <Sun size={20}/>}
        </button>
        <a className="pill email-me" href={'mailto:' + links.email}><Mail size={16}/> Email me</a>
      </div>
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
      <div className="wrap footer-row">
        <div className="email">
          <a href={'mailto:' + links.email}>{links.email}</a>
          <button className="circle" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
            {feedback === 'Copied' ? <Check size={17}/> : <Copy size={17}/>}
          </button>
          <span role="status">{feedback}</span>
        </div>
        <div className="footer-links">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn</a>
          <a href={links.github} target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [scene, setScene] = useState(0)
  const [light, setLight] = useState(false)

  useEffect(() => {
    try { setLight(localStorage.getItem('theme') === 'light') } catch { /* Storage is optional. */ }
  }, [])
  useEffect(() => {
    const bg = getComputedStyle(document.getElementById('top')!).getPropertyValue('--bg')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg.trim())
    document.documentElement.style.backgroundColor = bg
  }, [light, scene])
  function toggle() {
    setLight(!light)
    try { localStorage.setItem('theme', light ? 'dark' : 'light') } catch { /* Private browsing. */ }
  }
  return (
    <div id="top" data-scene={scene} data-theme={light ? 'light' : 'dark'}>
      <a className="skip-link" href="#experience">Skip to experience</a>
      <main>
        <div className="cover">
          <Current scene={scene} light={light}/>
          <Header light={light} toggle={toggle}/>
          <section aria-labelledby="name" className="intro">
            <a href="#about" className="portrait" aria-label="About Rishitha">
              <img src="/images/rishitha.webp" width="92" height="92" alt="Rishitha Muddana" />
            </a>
            <h1 id="name">Rishitha Muddana</h1>
            <p className="role">Software Engineer at <a href="#northern-trust">Northern Trust</a></p>
            <p className="intro-copy">I build backend systems for financial products and AI tools for the engineers who run them.</p>
            <div className="intro-actions">
              <a className="pill connect" href={links.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> Get in touch</a>
              <a className="pill" href={links.github} target="_blank" rel="noopener noreferrer"><Github size={19}/> GitHub</a>
            </div>
          </section>
          <div className="intro-base wrap">
            <Location />
            <a href="#experience" className="scroll" aria-label="Scroll to experience"><span/></a>
            <button className="pill shuffle" onClick={() => setScene(i => (i+1)%scenes.length)} title="Change the scene">
              <Shuffle size={18}/> Remix
              <span className="swatch" aria-hidden="true"/>
            </button>
            <span className="sr-only" aria-live="polite">{scenes[scene]}</span>
          </div>
        </div>
        <Experience/>
        <Projects/>
        <About/>
      </main>
      <Contact/>
    </div>
  )
}
