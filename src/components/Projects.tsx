import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, GitPullRequest, RotateCcw } from 'lucide-react'
import { links } from '../data/portfolio'

const examples = [
  { used: 24000, billed: 26400, id: '034' },
  { used: 15600, billed: 13000, id: '035' },
  { used: 17000, billed: 17200, id: '036' },
]

const number = new Intl.NumberFormat('en-US')
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

function Invoice() {
  const [index, setIndex] = useState(0)
  const [corrected, setCorrected] = useState(false)
  const { used, billed, id } = examples[index]
  const total = corrected ? used : billed
  const difference = used - billed
  function change() {
    if (corrected) setIndex((index + 1) % examples.length)
    setCorrected(!corrected)
  }
  return (
    <div className="receipt instrument">
      <div className="receipt-title">
        <strong>Invoice #{id}</strong>
        <span className={corrected ? 'good' : 'flag'}>{corrected ? 'Matched' : 'Mismatch'}</span>
      </div>
      <p className="caption">API usage at $0.01 per call</p>
      <dl className="amounts">
        <div><dt>Recorded calls</dt><dd>{number.format(used)}</dd></div>
        <div><dt>Billed calls</dt><dd>{number.format(total)}</dd></div>
        <div><dt>Total</dt><dd>{money.format(total / 100)}</dd></div>
      </dl>
      <div className="demo-outcome" role="status">{corrected
        ? `${money.format(Math.abs(difference) / 100)} ${difference > 0 ? 'added to' : 'removed from'} the bill.`
        : `${number.format(Math.abs(difference))} ${difference > 0 ? 'missing' : 'extra'} calls on this bill.`}
      </div>
      <button className="demo-button" onClick={change}>
        {corrected ? <>Next sample <ArrowRight /></> : <>Reconcile invoice <Check /></>}
      </button>
    </div>
  )
}

const revisions = [
  {
    code: ['balance = amount / count', 'return balance'],
    comment: 'A count of zero will cause a division error. Check count before dividing.',
  },
  {
    code: ['if count == 0: return 0', 'return amount / count'],
    comment: 'The guard handles zero. Add a test to confirm the expected result for an empty group.',
  },
]

function Review() {
  const [step, setStep] = useState(0)
  const revision = step < 2 ? 0 : 1
  const showReview = step > 0
  const comment = revisions[step === 3 ? 1 : 0].comment
  return (
    <div className="review instrument">
      <div className="review-title"><GitPullRequest /> Calculate average <span>#42</span></div>
      <div className="code">
        <span>balance.py</span>
        {revisions[revision].code.map(line => <code key={line}>+ {line}</code>)}
      </div>
      <div className="comment" role="status">
        {showReview ? <><strong>Reviewer {step === 3 && ' · edited'}</strong><p>{comment}</p></>
          : <p>Request a review to see the bot’s comment on this sample change.</p>}
      </div>
      <button className="demo-button" onClick={() => setStep((step + 1) % 4)}>
        {['Run /review', 'Apply fix', 'Run /review again', 'Reset sample'][step]}
        {step === 3 ? <RotateCcw /> : <ArrowRight />}
      </button>
    </div>
  )
}

function Print({ alternate = false }: { alternate?: boolean }) {
  return (
    <svg className="watermark" viewBox="-300 -300 600 600" stroke="currentColor" fill="none" strokeWidth=".9" aria-hidden="true">
      {Array.from({length: 100}, (_, i) =>
        <ellipse key={i} cx={alternate ? 74 : 0} cy={alternate ? 45 : 0} rx={alternate ? 155 : 268} ry={alternate ? 255 : 120}
          transform={`rotate(${i * (alternate ? 3.6 : 1.8)})`} />
      )}
    </svg>
  )
}

export default function Projects() {
  return (
    <section className="wrap section" id="work" aria-labelledby="projects">
      <div className="project-heading">
        <h2 id="projects">Selected projects<span>.</span></h2>
        <p>Try the demos with sample data.</p>
      </div>
      <div className="projects">
        <article>
          <div className="stage ledger"><Print /><Invoice /></div>
          <div className="project-copy">
            <h3>Revenue Assurance Platform</h3>
            <p>I built a system to check invoices against actual API usage. In a test with 100,000 synthetic events, it found and corrected all 275 errors planted in the bills.</p>
            <p>Reprocessing just the affected records was 9.6 times faster than rebuilding everything.</p>
            <p className="tools">Python, DuckDB, FastAPI, Streamlit, Docker, pytest</p>
          </div>
        </article>
        <article>
          <div className="stage code-stage"><Print alternate /><Review /></div>
          <div className="project-copy">
            <h3>AI GitHub Code Reviewer</h3>
            <p>I built a GitHub app that reviews a pull request when someone types <code>/review</code>. Each new review updates a single comment, so feedback stays in one place as the code changes.</p>
            <p className="tools">Node.js, Express, GitHub API, OpenAI API</p>
            <a className="text-link" href={links.github + '/ai-github-code-reviewer'} target="_blank" rel="noopener noreferrer">View source <ArrowUpRight /></a>
          </div>
        </article>
      </div>
    </section>
  )
}
