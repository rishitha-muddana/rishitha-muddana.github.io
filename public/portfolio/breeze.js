// A gust bends the hair first at the roots, then runs out to the tips.
// The still illustration sits in front of the locks, keeping the face intact.
(() => {
  const root = document.documentElement
  const bay = document.querySelector('.vista')
  const canvas = bay.querySelector('.hair')
  const ctx = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const stopped = () => reduced.matches || root.classList.contains('bay-paused')
  const reader = document.querySelector('#reader')
  const pick = (a, b) => a + Math.random() * (b - a)
  const clamp = n => Math.min(1, Math.max(0, n))
  const drafts = new Set()
  let inView = false, running = false, last = 0, windTime = 0, frame
  let nextGust = .68, gustStart = -10

  // Hair roots, widths and resting curves in the portrait's coordinate system.
  // Each joint is a damped angular spring. Its length never changes.
  const locks = [
    [38, [625,116,651,131,668,164,690,188,706,196,704,213,688,222]],
    [36, [610,82,649,98,672,125,680,152,704,172,720,166,721,146]],
    [28, [599,61,639,74,658,103,691,120,702,138,695,160,712,172]],
    [17, [582,43,615,48,641,69,655,94,689,106,706,129,702,142]],
    [21, [625,115,654,138,674,166,701,182,714,173,709,157]],
    [6,  [601,45,630,53,651,76,674,93,699,103,709,119,708,133]],
    [4,  [621,115,648,142,674,175,697,190,719,183,725,167]]
  ].map(([width, coords], k) => {
    const parts = []
    for (let i = 2; i < coords.length; i += 2) {
      const dx = coords[i] - coords[i-2], dy = coords[i+1] - coords[i-1]
      const angle = Math.atan2(dy, dx)
      parts.push({
        length: Math.hypot(dx, dy), rest: angle, angle, speed: 0,
        phase: k * 1.48 + i * .42
      })
    }
    return { width, x: coords[0], y: coords[1], parts }
  })

  // Catmull-Rom tangents make the tapered ink strokes continuous at joints.
  function stroke(points, reverse = false) {
    if (reverse) points.reverse()
    const [x, y] = points[0]
    if (reverse) ctx.lineTo(x, y)
    else ctx.moveTo(x, y)
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i - 1] || points[i]
      const b = points[i], c = points[i + 1]
      const d = points[i + 2] || c
      ctx.bezierCurveTo(b[0] + (c[0]-a[0])/6, b[1] + (c[1]-a[1])/6,
        c[0] - (d[0]-b[0])/6, c[1] - (d[1]-b[1])/6, c[0], c[1])
    }
  }

  function wind(t) {
    const rise = clamp(t / .85), fade = clamp((3.65 - t) / 1.6)
    return rise * rise * (3 - 2 * rise) * fade * fade * (3 - 2 * fade)
  }
  function hair(dt) {
    if (!ctx) return
    ctx.setTransform(1, 0, 0, 1, -390, 0)
    ctx.clearRect(390, 0, canvas.width, canvas.height)
    const t = windTime
    for (const [k, lock] of locks.entries()) {
      let { x, y } = lock
      const points = [[x, y, 0, 1]]
      for (const [i, joint] of lock.parts.entries()) {
        const distance = (i + 1) / lock.parts.length
        const pressure = wind(t - gustStart - .48 * distance)
        // Lift adjacent curls together, keeping the hook at each end.
        const sway = Math.sin(4.3*t - joint.phase) * .065 + Math.sin(3.1*t - i*.8) * .075
        const lift = pressure * (.25 + .05 * Math.sin(k*3) + .12 * Math.sin(joint.rest))
        const goal = joint.rest - lift + sway * (.36 + pressure * .54 + distance * .55)
        joint.speed += ((goal - joint.angle) * 84 - joint.speed * 13) * dt
        joint.angle += joint.speed * dt
        const dx = Math.cos(joint.angle), dy = Math.sin(joint.angle)
        x += dx * joint.length
        y += dy * joint.length
        points.push([x, y, -dy, dx])
      }
      const line = (offset, fine = 0) => points.map(([a,b,nx,ny], j) => {
        const u = j / lock.parts.length
        const width = lock.width * (1 - u * u) * (.97 + .08 * Math.sin(k + j))
        const d = offset * width + fine * u * Math.sin(t*3 - j * .73 + k)
        return [a + nx * d, b + ny * d]
      })
      ctx.beginPath()
      stroke(line(-.5))
      stroke(line(.5), true)
      ctx.closePath()
      ctx.fillStyle = ['#241e1e','#2b2322','#312624','#2a2120'][k % 4]
      ctx.fill()
      for (const [edge, thickness, tone] of [
        [-.49,1.1,'#cf9a69b0'],[-.36,1.5,'#78513c99'],[-.23,.8,'#a7785580'],
        [.03,2,'#48332b'],[.19,1.6,'#171617'],[.38,.9,'#61433577'],
        [-.60,.85,'#493126bf']
      ]) {
        ctx.beginPath()
        stroke(line(edge, edge < -.5 ? 5 : 0))
        ctx.strokeStyle = tone
        ctx.lineWidth = thickness
        ctx.stroke()
      }
    }
  }

  function blow() {
    if (!running || windTime - gustStart < 4.25) return
    gustStart = windTime
    nextGust = windTime + pick(8, 12)
    for (const [i, line] of bay.querySelectorAll('.air path').entries()) {
      const sweep = line.animate([
        { strokeDashoffset: .3, opacity: 0 },
        { strokeDashoffset: -.16, opacity: .54, offset: .36 },
        { strokeDashoffset: -.61, opacity: .42, offset: .72 },
        { strokeDashoffset: -1, opacity: 0 }
      ], { duration: i ? 1100 : 1810, delay: i ? 240 : 0 })
      drafts.add(sweep)
      sweep.onfinish = () => drafts.delete(sweep)
    }
  }

  function tick(now) {
    if (!running) return
    frame = requestAnimationFrame(tick)
    if (now - last < 31) return
    const dt = Math.min(.048, (now - last) * .001)
    last = now
    windTime += dt
    if (windTime >= nextGust) blow()
    hair(dt)
  }
  function refresh() {
    const pause = stopped() || document.hidden || reader.open
    running = inView && !pause
    cancelAnimationFrame(frame)
    if (running) {
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    for (const motion of drafts) {
      if (reduced.matches) motion.cancel()
      else if (pause) motion.pause()
      else motion.play()
    }
    if (reduced.matches) drafts.clear()
  }
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    refresh()
  }).observe(bay)
  new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ['class'] })
  new MutationObserver(refresh).observe(reader, { attributes: true, attributeFilter: ['open'] })
  document.addEventListener('visibilitychange', refresh)
  bay.addEventListener('pointerdown', event => {
    if (!event.target.closest('button')) blow()
  }, { passive: true })
  reduced.addEventListener('change', refresh)
})()
