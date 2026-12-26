import { useState } from 'react'
import { ArrowUpRight, Check, FileCode2, Github, GitPullRequest, MessageSquare, RotateCcw, ScanLine } from 'lucide-react'
import { links, projects } from '../data/portfolio'

const invoices = [
  { id: '034', events: 24000, billed: 26400, range: '09:00 to 10:00', cause: 'A retry counted the same batch twice.' },
  { id: '035', events: 15600, billed: 13000, range: '12:00 to 13:00', cause: 'A batch arrived after the billing cutoff.' },
  { id: '036', events: 17000, billed: 17200, range: '16:00 to 17:00', cause: 'Two usage windows overlapped.' },
]
const money = (calls:number) => (calls/100).toLocaleString('en-US',{style:'currency', currency:'USD'})
const count = (calls:number) => calls.toLocaleString('en-US')

function Invoice() {
  const [index,setIndex] = useState(0)
  const [stage,setStage] = useState(0)
  const { events, billed, id, range, cause } = invoices[index]
  const difference = billed-events
  const total = stage===2 ? events : billed
  const next = () => {
    if (stage===2) setIndex((index+1)%invoices.length)
    setStage((stage+1)%3)
  }
  return <div className="ledger">
    <div className="slot"/>
    <div className="roll">
      <div className="invoice" key={id}>
        <div className="invoice-head">
          <b>Invoice #{id}</b>
          <span className={stage===2 ? 'stamp matched' : 'stamp'}>{stage===2?'Matched':'Mismatch'}</span>
        </div>
        <p>API usage · $0.01 per call</p>
        <dl>
          <div><dt>Recorded calls</dt><dd>{count(events)}</dd></div>
          <div><dt>Billed calls</dt><dd>{count(total)}</dd></div>
          <div><dt>Amount due</dt><dd>{money(total)}</dd></div>
        </dl>
        <div className="inspection" role="status">
          {stage===0 && <><strong>{count(Math.abs(difference))} {difference>0?'extra':'missing'} calls</strong>{money(Math.abs(difference))} {difference>0?'overbilled':'underbilled'}</>}
          {stage===1 && <><strong>{range} UTC</strong>{cause}</>}
          {stage===2 && <><strong>{money(Math.abs(difference))} {difference>0?'removed from':'added to'} the bill</strong>Usage and invoice now agree.</>}
        </div>
        <div className="barcode"/>
      </div>
    </div>
    <button className="demo-action" onClick={next}>
      {stage===0 ? <ScanLine/> : stage===1 ? <Check/> : <RotateCcw/>}
      {['Trace mismatch','Reconcile invoice','Next invoice'][stage]}
    </button>
  </div>
}

function Review() {
  const [step,setStep] = useState(0)
  const fixed = step>=2
  return <div className="pull">
    <div className="pull-heading">
      <h4>Average charge per call <span>#42</span></h4>
      <div><span className="pr-badge"><GitPullRequest size={14}/>Open</span><code>billing/average</code><span className="added">+{fixed?4:2}</span></div>
    </div>
    <div className="diff">
      <div className="diff-heading"><FileCode2 size={16}/> billing.py</div>
      <pre><code><span>18</span>{'   '}<i>return</i> total</code>
        <code><span>19</span></code>
        <code className="add"><span>20</span> + <i>def</i> <b>average</b>(total, calls):</code>
        {fixed && <><code className="add"><span>21</span> +     <i>if</i> calls == <em>0</em>:</code>
        <code className="add"><span>22</span> +         <i>return</i> <em>0</em></code></>}
        <code className="add"><span>{fixed?'23':'21'}</span> +     <i>return</i> total / calls</code>
      </pre>
    </div>
    <div className="thread" role="status">
      {step===0 ? <div className="draft"><MessageSquare size={16}/><code>/review</code></div> :
        <div className="comment">
          <b><Github size={17}/> code-reviewer <span>bot</span>{step===3 && <small>edited</small>}</b>
          <p>{step===3 ? 'The guard handles zero calls. Add a test for an empty billing period.' : 'This raises ZeroDivisionError when there are no calls. Handle that case before dividing.'}</p>
        </div>}
    </div>
    <button className="demo-action" onClick={() => setStep((step+1)%4)}>
      {step===3 ? <RotateCcw/> : step===1 ? <Check/> : <MessageSquare/>}
      {['Request review','Apply fix','Run /review again','Reset pull request'][step]}
    </button>
  </div>
}

function Gallery() {
  return <div className="gallery">
    {projects.map(({name, repo, image, alt, title, copy, tools}) => {
      const site = `https://rishitha-muddana.github.io/${repo}/`
      return <article className="live" key={repo}>
        <a className="shot" href={site} target="_blank" rel="noopener" aria-label={`Open ${name}`}>
          <img src={`/images/projects/${image}.webp`} width="1380" height="862" alt={alt} loading="lazy" decoding="async"/>
        </a>
        <div className="project-copy copy">
          <span className="project-name">{name}</span>
          <h3><a href={site} target="_blank" rel="noopener">{title}</a></h3>
          <p>{copy}</p>
          <p className="tools">{tools}</p>
          <div className="live-links">
            <a className="pill" href={site} target="_blank" rel="noopener">Open {name} <ArrowUpRight size={18}/></a>
            <a className="inline-link" href={`${links.github}/${repo}`} target="_blank" rel="noopener noreferrer"><Github size={18}/> Code</a>
          </div>
        </div>
      </article>
    })}
  </div>
}

export default function Projects() {
  return (
    <section className="section" id="work" aria-labelledby="projects">
      <div className="wrap">
        <h2 className="section-title" id="projects">Projects</h2>
        <Gallery/>
        <article className="project billing">
          <div className="project-copy copy">
            <span className="project-name">Revenue Assurance Platform</span>
            <h3>One retry, two charges.</h3>
            <p>A batch of API calls gets counted twice. The invoice looks right until you line it up with the usage log. I built a reconciliation engine to find gaps like this and replay only the affected records.</p>
            <p>I planted 275 billing errors in 100,000 synthetic events. The engine caught and corrected every one. A partial replay was 9.6 times faster than a full rebuild.</p>
            <p className="tools">Python, DuckDB, FastAPI, Streamlit, Docker, pytest</p>
          </div>
          <div className="stage billing-art"><Invoice/></div>
        </article>
        <article className="project github">
          <div className="project-copy copy">
            <span className="project-name">AI GitHub Code Reviewer</span>
            <h3>A review that keeps up with the code.</h3>
            <p>Push a fix and yesterday’s review can already be out of date. I wanted a pull request to have one place where a developer could see what still needs work.</p>
            <p>My GitHub app reads the diff when someone comments <code>/review</code>. Run it again after a commit and it edits its original comment, keeping the conversation in one thread.</p>
            <p className="tools">Node.js, Express, GitHub API, OpenAI API</p>
            <a className="inline-link" href={links.github+'/ai-github-code-reviewer'} target="_blank" rel="noopener noreferrer"><Github size={19}/> View on GitHub</a>
          </div>
          <div className="stage code-art"><Review/></div>
        </article>
      </div>
    </section>
  )
}
