import { Plus } from 'lucide-react'
import { useEffect } from 'react'
import { experience, skills, links } from '../data/portfolio'

export default function Background() {
  useEffect(() => {
    const openLinkedRole = () => {
      const target = document.getElementById(window.location.hash.slice(1))
      if (target instanceof HTMLDetailsElement) {
        target.open = true
        target.scrollIntoView()
      }
    }
    openLinkedRole()
    window.addEventListener('hashchange', openLinkedRole)
    return () => window.removeEventListener('hashchange', openLinkedRole)
  }, [])

  return (
    <>
      <section className="wrap section" id="experience" aria-labelledby="history">
        <h2 id="history">Experience<span>.</span></h2>
        <div className="jobs">
          {experience.map((job, i) => (
            <details key={job.id} id={job.id} open={i === 0}>
              <summary>
                <span className="company">{job.company}<span className="meta">{job.location}</span></span>
                <span className="job-title">{job.role}</span>
                <span className="dates">{job.period}</span>
                <Plus aria-hidden="true" />
              </summary>
              <div className="job-content">
                <div className="result"><span>{job.result}</span>{job.measure}</div>
                <div>
                  {job.work.map(line => <p key={line}>{line}</p>)}
                  <p className="tools">{job.tools}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
      <section className="about section" id="about" aria-labelledby="bio">
        <div className="wrap about-grid">
          <figure><img loading="lazy" src="/images/rishitha.webp" alt="Rishitha Muddana" width="896" height="1041" /></figure>
          <div className="about-copy">
            <h2 id="bio">About me<span>.</span></h2>
            <p>I’m Rishitha, a software engineer based in San Francisco. I started out building dashboards for people tracking payments. These days, I build tools for the engineers who keep bank accounts in sync.</p>
            <p>When two records disagree, how do you figure out which one to trust? At Northern Trust, I built a dashboard where engineers can check an agent’s findings against the production logs themselves.</p>
            <details id="education">
              <summary>Education <Plus aria-hidden="true" /></summary>
              <h3>MS in Data Science and Business Analytics</h3>
              <p>University of North Carolina at Charlotte, 2020 to 2021</p>
              <h3>BTech in Computer Science</h3>
              <p>Gandhi Institute of Technology and Management, 2015 to 2019</p>
            </details>
            <details>
              <summary>Technical skills <Plus aria-hidden="true" /></summary>
              {skills.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
            </details>
            <a className="text-link" href={links.resume} download>Download résumé (PDF) ↓</a>
          </div>
        </div>
      </section>
    </>
  )
}
