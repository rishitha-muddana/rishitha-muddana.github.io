import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Shuffle } from 'lucide-react'

// Each column of the engraving defines two outer lines and an offset for
// the threads in between. Crossings exchange which edge is on top.
const ribbon = [
  [-.2, .54, .63, 0, 0],
  [-.04, .52, .19, -.01, -.22],
  [.095, .09, .62, -.04, .14],
  [.205, .58, .77, .075, .1],
  [.315, .87, .595, .066, -.035],
  [.49, .596, .9, -.055, -.03],
  [.625, .9, .66, -.07, -.04],
  [.75, .74, .58, -.02, .22],
  [.895, .1, .68, .085, -.12],
  [1.04, .55, .18, .012, -.16],
  [1.22, .41, .53, 0, 0],
]

const mobileRibbon = [
  [-.3, .72, .1, 0, 0],
  [-.04, .48, .18, 0, .13],
  [.15, .2, .84, -.04, .08],
  [.39, .82, .55, .09, -.04],
  [.66, .45, .8, -.07, .16],
  [.87, .63, .12, .04, .07],
  [1.06, .14, .67, -.01, -.1],
  [1.2, .83, .45, 0, 0],
]

const inks = [
  ['#6941fa', '#193fff', '#7751ff', '#e04fc3', '#ff4834', '#ff9716'],
  ['#098c61', '#07c496', '#019bd1', '#2743ed', '#7c4ce6', '#c23db6'],
  ['#fa7022', '#f53549', '#d02da6', '#8032e9', '#1455e7', '#0d9ca3'],
  ['#164699', '#096e9a', '#018f85', '#1da854', '#dfaa18', '#f56431'],
]

type Point = [number, number]

// Interpolate through the guide points with a Catmull-Rom spline.
function trace(context: CanvasRenderingContext2D, p: Point[]) {
  context.beginPath()
  context.moveTo(...p[0])
  for (let i = 1; i < p.length; i++) {
    const a = p[i - 2] ?? p[0]
    const b = p[i - 1]
    const c = p[i]
    const d = p[i + 1] ?? c
    context.bezierCurveTo(
      b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6,
      c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6,
      ...c,
    )
  }
  context.stroke()
}

export function draw(ctx: CanvasRenderingContext2D, width: number, height: number, t: number, theme: number, pointer: Point) {
  const small = width <= 760
  const form = small ? mobileRibbon : ribbon
  const lines = small ? 70 : 126
  const palette = inks[theme]
  ctx.clearRect(0, 0, width, height)
  const drift = form.map(([x], i) => {
    const pull = Math.exp(-32 * (x - pointer[0]) ** 2)
    return Math.sin(t * .74 + i * 1.5 + theme * 3) * .04 + pointer[1] * .14 * pull
  })
  for (let i = 0; i <= lines; i++) {
    const u = i / lines
    const arc = Math.sin(Math.PI * u)
    const lift = Math.sin(u * (2 + theme) * Math.PI + t * .52) * arc
    const shift = .16 * (u - .5) + .05 * Math.sin(t * .3)
    const ink = ctx.createLinearGradient(width * (shift - .07), 0, width * (1 + shift), 0)
    palette.forEach((color, j) => ink.addColorStop(j / (palette.length - 1), color))
    ctx.strokeStyle = ink
    ctx.lineWidth = (small ? .85 : 1.15) * (.88 + .25 * Math.sin(u * Math.PI))
    ctx.globalAlpha = .82
    const points = form.map(([x, a, b, dx, dy], j): Point => {
      const wriggle = Math.sin(t * .6 + j * 1.9) * .046
      const twist = [1, -.9, .66, -.45][theme]
      const xPos = x + dx * arc * twist + wriggle * (u - .5) + .023 * lift
      const yPos = a * (1 - u) + b * u + dy * arc * twist + drift[j] + .06 * lift * Math.cos(j + theme)
      // Keep the central fold under the contact links, even when pulled up.
      const upper = .05 + (small ? 0 : .5 * Math.exp(-((xPos - .5) ** 4) * 240))
      return [xPos * width, Math.min(.945, Math.max(upper, yPos)) * height]
    })
    trace(ctx, points)
  }
}

export default function Current() {
  const surface = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)
  const [theme, setTheme] = useState(0)
  const clock = useRef(0)
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(motion.matches)
    sync()
    motion.addEventListener('change', sync)
    return () => motion.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const canvas = surface.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const context = ctx
    const aim: Point = [.5, 0]
    const point: Point = [.5, 0]
    let frame = 0
    let last = 0
    let visible = false
    let width = 0
    let height = 0
    function paint() {
      draw(context, width, height, clock.current, theme, point)
    }
    function tick(time: number) {
      if (time - last >= 1000 / 30 - 1) {
        clock.current += Math.min(.05, (time - last) / 1000)
        last = time
        point[0] += (aim[0] - point[0]) * .12
        point[1] += (aim[1] - point[1]) * .12
        paint()
      }
      frame = requestAnimationFrame(tick)
    }
    function resize() {
      const scale = Math.min(2, window.devicePixelRatio)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      paint()
    }
    function bend(e: PointerEvent) {
      if (paused) return
      const bounds = canvas.getBoundingClientRect()
      aim[0] = (e.clientX - bounds.left) / width
      aim[1] = Math.max(-1, Math.min(1, (e.clientY - bounds.top) / height * 2 - 1))
    }
    function relax() { aim[1] = 0 }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible && !paused) frame = requestAnimationFrame(tick)
    })
    const size = new ResizeObserver(resize)
    resize()
    size.observe(canvas)
    intersection.observe(canvas)
    canvas.addEventListener('pointermove', bend)
    canvas.addEventListener('pointerleave', relax)
    return () => {
      size.disconnect()
      intersection.disconnect()
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointermove', bend)
      canvas.removeEventListener('pointerleave', relax)
    }
  }, [paused, theme])

  return (
    <>
      <canvas className="current" ref={surface} aria-hidden="true" />
      <div className="art-controls" role="group" aria-label="Engraving controls">
        <button className="shuffle" onClick={() => setTheme(i => (i + 1) % inks.length)} title="Change the colors and curves">
          <Shuffle size={17} /> Remix
        </button>
        <button className="motion" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play animation' : 'Pause animation'} title={paused ? 'Play animation' : 'Pause animation'}>
          {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
        </button>
      </div>
    </>
  )
}
