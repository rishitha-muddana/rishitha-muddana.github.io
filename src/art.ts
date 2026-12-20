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

const night = [
  ['#48dfff', '#386cff', '#7462ff', '#eb80f4', '#ff938c', '#ffd391'],
  ['#ffb52b', '#ff4833', '#ff659f', '#e178ff', '#8b74fe', '#75c9ff'],
  ['#f392bc', '#ff9775', '#ffe28f', '#6ffad4', '#6ab3fc', '#7a92ff'],
]
const day = [
  ['#0d899f', '#1539e9', '#8b37df', '#ca2990', '#ee3226', '#f28222'],
  ['#eb3c19', '#da3466', '#8c199a', '#424db5', '#196fd3', '#048679'],
  ['#bb145b', '#e0442c', '#af5914', '#19867e', '#2456b0', '#6e3fc7'],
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

const { PI, sin, cos, exp } = Math

// Use reproducible positions so stars keep their paths across theme changes.
const stars = Array.from({ length: 560 }, (_, i) => ({
  angle: i * 2.39996,
  depth: (i * .12651) % 1,
  size: .4 + .59 * (sin(i * 3.65) + 1),
}))

export function starfield(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, travel: number, burst: number, light: boolean) {
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = ctx.strokeStyle = light ? '#434d8a' : '#c2dcff'
  for (const { angle, depth, size } of stars) {
    const z = (depth + travel + .008*t) % 1
    const r = .065 / (1.08 - z)
    const x = w * cos(angle) * r
    const y = h * sin(angle) * r
    const a = .5 + .35 * sin(angle * 8 + t * 1.2)
    ctx.globalAlpha = a * (light ? .46 : .95) * Math.min(1, r * 3)
    if (burst > .02) {
      ctx.beginPath()
      ctx.moveTo(w*.5 + x, h*.45 + y)
      ctx.lineTo(w*.5 + x*(1 + .4*burst), h*.45 + y*(1 + .4*burst))
      ctx.stroke()
    } else {
      ctx.fillRect(w*.5 + x, h*.45 + y, size, size)
    }
  }
  ctx.globalAlpha = 1
}

// Deform the same threads into three different curves. Centre stays clear for links.
export function draw(ctx: CanvasRenderingContext2D, width: number, height: number,
  t: number, scene: number, pointer: Point, light = false, previous = scene, mix = 1) {
  const small = width <= 740
  const form = small ? mobileRibbon : ribbon
  const lines = small ? 64 : 110
  const palette = (light ? day : night)[scene]
  const travel = sin(PI * mix)
  ctx.clearRect(0, 0, width, height)

  const guide = form.map(([x, a, b, dx, dy], j) => {
    const pull = exp(-36 * (x - pointer[0]) ** 2)
    const drift = sin(t * .81 + j * 1.5) * .047 + pointer[1] * .22 * pull
    const wriggle = sin(t * .58 + j * 1.9) * .049
    function pose(mode: number) {
      if (mode === 1) {
        return [.47 + .31*cos(x*15+t*.36), .55+.36*sin(x*15+t*.36), -dx, -.76*dy]
      }
      if (mode === 2) {
        return [.64 + .2*sin(x*8-t*.4), .45+.29*cos(x*11+t*.3), .14*sin(x*12), .25*cos(x*13+t*.5)]
      }
      return [a,b,dx,dy]
    }
    const start = pose(previous)
    const end = pose(scene)
    const [left, right, bend, offset] = end.map((n, i) => start[i] + mix*(n-start[i]))
    return {x, left, right, bend, offset, wriggle, drift}
  })
  ctx.globalCompositeOperation = light ? 'source-over' : 'lighter'
  const gradient = ctx.createLinearGradient(0, 0, width, 0)
  palette.forEach((color, i) => gradient.addColorStop(i/(palette.length-1), color))
  ctx.strokeStyle = gradient
  for (let i = 0; i <= lines; i++) {
    const u = i/lines
    const arc = sin(PI*u)
    const lift = sin(u*(2+scene)*PI + t*.58)*arc
    const points = guide.map(({x,left,right,bend,offset,wriggle,drift}, j): Point => {
      const xPos = x + bend*arc + wriggle*(u-.5) + .028*lift
      const yPos = left*(1-u) + right*u + offset*arc + drift + .064*lift*cos(j+scene)
      const upper = small ? .10 : .04+.48*exp(-((xPos-.5)**4)*210)
      const wave = upper + (1-upper)*yPos
      return [xPos*width, (.6 + (wave-.6)*(1-.94*travel))*height]
    })
    const edge = i%22 === 0
    ctx.globalAlpha = (edge ? .95 : (light ? .55 : .47)) * (1 - .54*travel)
    ctx.lineWidth = edge ? 1.15 : (small ? .65 : .78)
    trace(ctx, points)
    if (i%11 === 0 && !light) {
      ctx.globalAlpha = .06
      ctx.lineWidth = 9
      trace(ctx, points)
    }
    // Short glints follow the tangent of a few individual threads.
    if (i%13 === 0) {
      ctx.setLineDash([22, width*1.45])
      ctx.lineDashOffset = -((t*(90+.6*i) + i*109) % (width*1.45))
      ctx.strokeStyle = light ? '#20145f' : '#ffeedd'
      ctx.globalAlpha = .94
      ctx.lineWidth = 1.6
      trace(ctx, points)
      ctx.setLineDash([])
      ctx.strokeStyle = gradient
    }
  }
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'
}
