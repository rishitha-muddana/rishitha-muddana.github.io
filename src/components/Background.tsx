import { Plus, Download } from 'lucide-react'
import { experience, skills, links } from '../data/portfolio'
import System from './System'

export function Experience() {
  return (
    <section className="section wrap" id="experience" aria-labelledby="history">
      <h2 className="section-title" id="history">Experience</h2>
      <div className="jobs">
        {experience.map((job,i) => (
          <article id={job.id} key={job.id} className="job" aria-labelledby={job.id+'-title'}>
            <div className="job-heading">
              <p className="dates">{job.period}<span> / </span>{job.location}</p>
              <h3 id={job.id+'-title'}>{job.company}</h3>
              <p className="job-title">{job.role}</p>
            </div>
            <System index={i}/>
            <div className="copy">
              {job.work.map(text=><p key={text}>{text}</p>)}
              <p className="tools">{job.tools}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Matcha() {
  return <svg className="matcha" aria-hidden="true" viewBox="0 0 144 144" fill="none" stroke="#273025" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M25 49q0-6 12-10c-7-15 16-11 9-25 11 7 8 16 5 19l12-2c-7-13 13-15 6-26q16 8 8 25l13 2c-7-15 14-16 6-26 22 9 3 29 11 32q11 6 11 13l-5 22c24-13 33 27-13 33q-11 20-26 22c-27 5-49-36-49-79Z" fill="#fbf3dc" stroke="#fbf3dc" strokeWidth="12"/>
    <path d="M110 70C139 53 139 99 99 98l3-9c26 0 24-25 8-10Z" fill="#e39a71"/>
    <path d="M25 49c0 90 93 93 93 0" fill="#f0c9ab"/>
    <ellipse cx="71.5" cy="49" rx="46.5" ry="16.5" fill="#ffe7ca"/>
    <ellipse cx="71" cy="51" rx="41" ry="12" fill="#99ba53" strokeWidth="2"/>
    <path d="M44 53c12-9 29-7 31-2s13 3 21-3" stroke="#eff7b6" strokeWidth="4"/>
    {[0,1,2].map(i=><path className="steam" key={i} style={{animationDelay:-i*.7+'s'}} d={`M${49+i*22} 26c-8-11 9-12 2-21`}/>)}
    <path d="M48 82c11 15 22 20 34 18" stroke="#fff4dd" strokeWidth="5"/>
  </svg>
}

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="bio">
      <div className="wrap biography">
        <figure className="photo">
          <div><img src="/images/rishitha.webp" width="896" height="1041" loading="lazy" alt="Rishitha Muddana"/></div>
          <Matcha/>
        </figure>
        <div className="copy">
          <h2 id="bio">About me</h2>
          <p>My favorite part of building a product is watching someone use it for the first time.</p>
          <p>At Northern Trust, I wanted engineers to be able to check the AI’s work. I designed a dashboard where they could compare accounts and see the logs behind each finding. Testing it together helped us decide when a handful of simple checks would do the job just as well as an agent.</p>
          <p>I love San Francisco. Give me a free afternoon and I’ll spend it hopping between cafés, looking for a good matcha and picking out a new spot for dinner.</p>
          <details id="education">
            <summary>Education <Plus aria-hidden="true"/></summary>
            <h3>MS in Data Science and Business Analytics</h3>
            <p>University of North Carolina at Charlotte, 2020 to 2021</p>
            <h3>BTech in Computer Science</h3>
            <p>Gandhi Institute of Technology and Management, 2015 to 2019</p>
          </details>
          <details>
            <summary>Technical skills <Plus aria-hidden="true"/></summary>
            {skills.map(([name,text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}
          </details>
          <a className="inline-link" href={links.resume} download><Download size={18}/> Download résumé</a>
        </div>
      </div>
    </section>
  )
}
