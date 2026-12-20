import { useId } from 'react'
import { Activity, Braces, FileCode2, FileText, Table2, UserRound, Wallet, Database, Layers, Logs, Receipt, Scale, Workflow } from 'lucide-react'

// Each illustration has its own input data and a view of the resulting system.
const diagrams = [
  { inputs: [['Logs',Logs],['Commits',FileCode2],['Issues',Braces]], result: 'Service trace', color: '#699bff', end: '#b692ff' },
  { inputs: [['Invoice',Receipt],['Vendor rules',FileText]], result: 'Reconciliation', color: '#f59483', end: '#ffc56e' },
  { inputs: [['Source tables',Table2],['Schema',Layers],['Totals',Scale]], result: 'Migration checks', color: '#40d6d7', end: '#8a9aff' },
  { inputs: [['Profile',UserRound],['Activity',Activity],['Cases',FileText]], result: 'Investigation', color: '#ba86ff', end: '#ff88b4' },
  { inputs: [['Payments',Wallet],['Settlements',Database]], result: 'ERP dashboard', color: '#61dda4', end: '#4ccdf6' },
] as const

function Instrument({ index }: {index: number}) {
  // The output is drawn inside a small floating monitor.
  if (index === 0) return <>
    {[0,1,2,3,4].map(i => <g key={i} transform={`translate(0 ${i*13})`}>
      <path d="M0 0H19" opacity=".5"/>
      <rect x={28+i*6} y="-2" width={60-i*11} height="4" rx="2" fill={i===3?'#ff917d':'currentColor'} stroke="none" opacity={i===3?1:.76}/>
    </g>)}
  </>
  if (index === 2 || index === 1) return <>
    {[0,1,2,3].map(i => <g key={i} transform={`translate(0 ${i*16})`}>
      <rect x="1" y="-1" width={i%2?31:43} height="3" rx="1.5" fill="currentColor" opacity=".58" stroke="none"/>
      <path d="M54 0h13M79 -1l3 3 6-6" strokeWidth="2"/>
    </g>)}
  </>
  if (index === 3) return <>
    {['M7 30 34 6 54 32 7 30 29 51 54 32 83 13','M54 32 86 50'].map(d => <path key={d} d={d} opacity=".6"/>)}
    {[[7,30],[34,6],[54,32],[29,51],[83,13],[86,50]].map(([x,y])=><circle key={x} cx={x} cy={y} r={x===54?7:4} fill="currentColor"/>)}
  </>
  return <>
    {[19,32,25,37,30,45,52,43,49,57].map((h,i)=><rect key={i} x={i*9} y={58-h} width="5" height={h} rx="1" fill="currentColor" stroke="none" opacity={.38+i*.065}/>)}
  </>
}

export default function System({ index }: {index: number}) {
  const id = useId().replace(/:/g,'')
  const {inputs, result, color, end} = diagrams[index]
  return <svg className="system" viewBox="0 0 490 275" role="img" aria-label={result+' using '+inputs.map(input=>input[0]).join(', ')}>
    <defs>
      <radialGradient id={id+'halo'}>
        <stop stopColor={color} stopOpacity=".2"/><stop offset="1" stopColor={color} stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={id+'wire'} x2="1" y2=".35">
        <stop stopColor={color} stopOpacity=".2"/><stop offset=".53" stopColor={color}/><stop offset="1" stopColor={end}/>
      </linearGradient>
      <linearGradient id={id+'glass'} x2=".55" y2="1">
        <stop stopColor={color} stopOpacity=".85"/><stop offset=".48" stopColor={color} stopOpacity=".09"/>
        <stop offset="1" stopColor={end} stopOpacity=".48"/>
      </linearGradient>
      <pattern id={id+'grid'} width="17" height="17" patternUnits="userSpaceOnUse">
        <circle cx="8" cy="8" r=".8" fill="currentColor" opacity=".32"/>
      </pattern>
    </defs>
    <ellipse cx="249" cy="139" rx="236" ry="144" fill={`url(#${id}halo)`}/>
    <rect width="490" height="275" fill={`url(#${id}grid)`} className="grid-dots"/>
    {inputs.map(([label,Icon],i) => {
      const y = 136 + (i-(inputs.length-1)/2)*81
      return <g key={label}>
        <path d={`M65 ${y} C145 ${y} 131 135 207 135`} className="wire"/>
        <path d={`M65 ${y} C145 ${y} 131 135 207 135`} className="packet" stroke={color} pathLength="100" style={{animationDelay: -i*.8+'s'}}/>
        <rect x="29" y={y-19} width="38" height="38" rx="11" stroke={color} strokeOpacity=".7" fill="var(--solid)"/>
        <Icon x={38} y={y-10} width="20" height="20" color="var(--bright)"/>
        <text x="48" y={y+38}>{label}</text>
      </g>
    })}
    {[0,1,2].map(i => <g key={i}>
      <path d={`M272 135 C330 135 288 ${108+i*27} 361 ${108+i*27}`} className="wire"/>
      <path d={`M272 135 C330 135 288 ${108+i*27} 361 ${108+i*27}`} className="packet" stroke={end} pathLength="100" style={{animationDelay: -(2-i)*.7+'s'}}/>
    </g>)}
    <g className="processor"><Processor index={index} id={id} color={color} end={end}/></g>
    <g transform="translate(347 80)">
      <rect width="121" height="106" rx="11" stroke={end} strokeOpacity=".8" fill="var(--solid)"/>
      <rect width="121" height="106" rx="11" fill={`url(#${id}glass)`} opacity=".32"/>
      <path d="M0 21h121" stroke={end} opacity=".4"/>
      {[12,20,28].map(x=><circle key={x} cx={x} cy="11" r="1.75" fill={end}/>)}
      <g transform="translate(16 37)" color="var(--accent)" stroke="currentColor" fill="none" strokeLinecap="round" strokeWidth="1.5"><Instrument index={index}/></g>
      <text x="60" y="129">{result}</text>
    </g>
  </svg>
}

function Processor({ id, index, color, end }: { id: string, index: number, color: string, end: string }) {
  const glass = `url(#${id}glass)`
  const edge = `url(#${id}wire)`
  if (index === 1) return <g transform="translate(231 132)">
    {[-14,-7,0].map((x,i)=><g key={x} transform={`translate(${x} ${-x*.38}) rotate(${x/1.2})`}>
      <rect x="-42" y="-64" width="93" height="128" rx="7" fill="var(--solid)" stroke={color}/>
      <rect x="-42" y="-64" width="93" height="128" rx="7" fill={glass} opacity={i===2?.55:.25}/>
    </g>)}
    <g stroke="var(--bright)" strokeWidth="2" strokeLinecap="round" opacity=".85">
      <path d="M-25 -41h23m-23 9h13m32 0h14"/>
      {[-14,-4,6,16].map(y=><path key={y} d={`M-25 ${y}h28m16 0h15`} opacity=".6"/>)}
      <path d="M-25 30h59m-24 11h24"/>
    </g>
    <g className="scanner">
      <path d="M-59 0H68" stroke={end} strokeWidth="11" opacity=".18"/>
      <path d="M-59 0H68" stroke={end} strokeWidth="2"/>
    </g>
  </g>
  if (index === 2) return <g transform="translate(230 130)">
    {[1,0,-1].map(i => <g key={i} transform={`translate(0,${i*33})`}>
      <g className={'plate layer'+(i+1)}>
        <path d="M-50-12V9A50 18 0 0 0 50 9V-12Z" fill="var(--solid)" stroke={end}/>
        <path d="M-50-12V9A50 18 0 0 0 50 9V-12Z" fill={glass}/>
        <ellipse cy="-12" rx="50" ry="18" fill="var(--solid)" stroke={color}/>
        <ellipse cy="-12" rx="50" ry="18" fill={glass}/>
        <circle cx="32" cy="9" r="2.2" fill={color}/><circle cx="39" cy="6" r="2.2" fill={color}/>
        {i===-1 && <ellipse cy="-12" rx="32" ry="11" fill="none" stroke={color} opacity=".8"/>}
      </g>
    </g>)}
  </g>
  if (index === 3) return <g transform="translate(230 135)">
    <circle r="59" fill="var(--solid)" stroke={end}/>
    <circle r="59" fill={glass} opacity=".39"/>
    {[17,32,46,56].map(radius=><circle key={radius} r={radius} fill="none" stroke={color} opacity=".48"/>)}
    <path d="M-59 0H59M0-59V59" stroke={end} opacity=".45"/>
    <g className="sweep">
      <path d="M0 0L48-32A58 58 0 0 1 58 0Z" fill={glass}/>
      <path d="M0 0H58" stroke={end} strokeWidth="2"/>
    </g>
    {[[12,9],[-27,-10],[37,-20],[-15,38]].map(([x,y])=><g key={x}>
      <circle cx={x} cy={y} r="7" fill={end} opacity=".35"/>
      <circle cx={x} cy={y} r="3" fill={end}/>
    </g>)}
  </g>
  if (index === 4) return <g transform="translate(230 135)" stroke={edge}>
    {[-1,1].map(i=><ellipse key={i} rx="78" ry="38" transform={`rotate(${i*40})`} fill="none" strokeWidth="1.5"/>)}
    <g className="sweep">
      <circle cx="54" cy="0" r="4" fill={end}/><circle cx="-54" cy="0" r="4" fill={color}/>
      <circle r="54" fill="none" strokeDasharray="2 4" stroke={color} opacity=".7"/>
    </g>
    <g transform="rotate(-12)">
      <rect x="-50" y="-31" width="100" height="62" rx="9" fill="var(--solid)"/>
      <rect x="-50" y="-31" width="100" height="62" rx="9" fill={glass}/>
      <rect x="-37" y="-14" width="17" height="13" rx="3" fill={color}/>
      <path d="M-37 15h13m6 0h13m6 0h13m6 0h13" strokeWidth="3" stroke="var(--bright)"/>
    </g>
  </g>
  return <g>

      {[2,1,0].map(layer => <g key={layer} className={'plate layer'+layer}>
        <g transform={`translate(0,${layer*24})`} strokeLinejoin="round" stroke={`url(#${id}wire)`} strokeWidth="1.35">
          <path d="M163 110v9q0 5 6 8l52 28q10 5 20 0l52-28q6-3 6-8v-9" fill="var(--solid)"/>
          <path d="M169 103l52-28q10-5 20 0l52 28q12 7 0 14l-52 28q-10 5-20 0l-52-28q-12-7 0-14Z" fill="var(--solid)"/>
          <path d="M169 103l52-28q10-5 20 0l52 28q12 7 0 14l-52 28q-10 5-20 0l-52-28q-12-7 0-14Z" fill={`url(#${id}glass)`}/>
          <path d="M202 139l17 9m24 0l32-17" stroke={end} strokeWidth="2"/>
          <circle cx="187" cy="132" r="1.6" fill={color}/>
          <circle cx="194" cy="136" r="1.6" fill={end}/>
        </g>
      </g>)}
      <g className="chip-icon"><g transform="translate(231 110) scale(1 .64) rotate(-32)"><Workflow x="-20" y="-20" width="40" height="40" color="var(--ink)"/></g></g>
    </g>
}
