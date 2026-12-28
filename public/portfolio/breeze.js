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
  const air = document.createElement('div')
  air.className = 'windfall'
  air.setAttribute('aria-hidden', 'true')
  document.body.append(air)
  const pick = (a, b) => a + Math.random() * (b - a)
  const clamp = n => Math.min(1, Math.max(0, n))
  const pi = Math.PI
  const drafts = new Set()
  const leaves = new Set()
  let inView = false, running = false, last = 0, windTime = 0, frame
  let nextGust = .68, gustStart = -10, scrollMark = window.scrollY, lastFall = -500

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

  // Paint a folded leaf or a single poppy petal once. Its two halves catch
  // different amounts of light as it rolls edge-on in the air.
  function makeLeaf(kind) {
    const sprite = document.createElement('canvas')
    sprite.width = sprite.height = 72
    const pen = sprite.getContext('2d')
    if (!pen) return
    const [light, mid, shade] = [
      ['#fde181','#d9932e','#a55224'], ['#e1df85','#92a451','#536e40'],
      ['#ffccaa','#f59376','#c65c5c']
    ][kind]
    const petal = kind === 2
    const fill = pen.createLinearGradient(5, 21, 63, 48)
    fill.addColorStop(0, shade)
    fill.addColorStop(.39, mid)
    fill.addColorStop(1, light)
    pen.fillStyle = fill
    pen.beginPath()
    pen.moveTo(10, 43)
    if (petal) {
      pen.bezierCurveTo(16, 16, 39, 11, 47, 21)
      pen.bezierCurveTo(71, 15, 66, 63, 10, 43)
    } else {
      pen.bezierCurveTo(20, 7, 48, 28, 67, 21)
      pen.bezierCurveTo(49, 35, 44, 61, 10, 43)
    }
    pen.fill()
    pen.beginPath()
    pen.moveTo(10,43)
    pen.quadraticCurveTo(33,36,petal ? 56 : 67,petal ? 26 : 21)
    pen.bezierCurveTo(46,38,37,57,10,43)
    pen.fillStyle = shade + '77'
    pen.fill()
    pen.strokeStyle = light
    pen.lineWidth = 1.6
    pen.beginPath()
    pen.moveTo(11,42)
    pen.quadraticCurveTo(30,37,53,28)
    pen.stroke()
    if (!petal) {
      pen.strokeStyle = shade
      pen.beginPath()
      pen.moveTo(2,48)
      pen.lineTo(15,41)
      pen.stroke()
    }
    return sprite
  }

  function drift({ x, y, dx, dy, rise, size, duration, delay, kind, margin }) {
    if (leaves.size >= 8 || stopped()) return
    const leaf = makeLeaf(kind)
    if (!leaf) return
    leaf.style.width = size + 'px'
    leaf.style.height = size + 'px'
    air.append(leaf)
    const phase = pick(0, 6.28)
    const turn = pick(1.6, 2.8) * pi
    const frames = []
    for (let k = 0; k <= 60; k++) {
      const t = k / 60
      const arc = Math.sin(t * pi)
      const flutter = Math.sin(t * turn * 1.7 + phase)
      const a = x + dx * (1 - (1-t) ** 1.8) + (margin ? 27 : 14) * arc * flutter
      const b = y + dy * (.3*t + .7*t*t) - rise * arc + 10 * arc * Math.cos(turn*t*2 + phase)
      const roll = Math.cos(t * turn + phase) * 62 + 15
      const spin = 22 + t * 110 * Math.sign(dx) + flutter * 43
      frames.push({
        transform: 'translate3d(' + a + 'px,' + b + 'px,0) perspective(90px) rotate(' +
          spin + 'deg) rotateX(' + roll + 'deg) rotateY(' + (t*240+phase*30) + 'deg)',
        opacity: Math.min(1, t*8, (1-t)*4) * (margin ? .78 : .94)
      })
    }
    const animation = leaf.animate(frames, { duration, delay, fill: 'both' })
    leaves.add(animation)
    animation.onfinish = animation.oncancel = () => {
      leaves.delete(animation)
      leaf.remove()
    }
  }

  function blow() {
    if (!running || windTime - gustStart < 4.25) return
    gustStart = windTime
    nextGust = windTime + pick(8, 12)
    const box = bay.getBoundingClientRect()
    const w = box.width, h = box.height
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
    // The first leaves pass over the bay. The next ones lift off the flowers
    // and keep moving beyond the painted border into the page margins.
    for (let i = 0; i < 5; i++) {
      const far = i < 2, near = i === 2
      drift({
        x: box.left + w * (far ? pick(.08,.22) : near ? .47 : pick(.76,.91)),
        y: box.top + h * (far ? pick(.39,.56) : pick(.78,.89)),
        dx: far ? w * .56 : near ? w * .33 : w * .17 + 29,
        dy: far ? h * .20 : pick(92, 206),
        rise: h * (far ? .21 : pick(.24,.47)),
        size: far ? pick(12,17) : near ? 20 : pick(18,25),
        duration: pick(3240, 4820), delay: i * 212, kind: [1,0,2,0,1][i]
      })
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
    for (const motion of [...drafts, ...leaves]) {
      if (reduced.matches) motion.cancel()
      else if (pause) motion.pause()
      else motion.play()
    }
    if (reduced.matches) drafts.clear()
  }
  function fall() {
    const down = scrollY > scrollMark
    if (!down) scrollMark = scrollY
    if (stopped() || reader.open || !down || performance.now() - lastFall < 420) return
    if (scrollY - scrollMark < (scrollMark < 10 ? 48 : 245)) return
    lastFall = performance.now()
    scrollMark = scrollY
    const edge = Math.random() < .5 ? -1 : 1
    const room = Math.max(20, (innerWidth - 760) / 2)
    const gutter = Math.min(innerWidth * .19, room * .68)
    const x = edge < 0 ? gutter : innerWidth - gutter - 11
    drift({
      x, y: pick(-20, 18), dx: -edge * pick(9, Math.max(19,gutter*.75)),
      dy: Math.min(670, innerHeight * pick(.53, .85)), rise: 12,
      size: innerWidth < 650 ? pick(14,18) : pick(17,24), duration: pick(3450, 4950),
      delay: 0, margin: true, kind: Math.floor(Math.random()*3)
    })
  }
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    refresh()
  }).observe(bay)
  new MutationObserver(refresh).observe(root, { attributes: true, attributeFilter: ['class'] })
  new MutationObserver(refresh).observe(reader, { attributes: true, attributeFilter: ['open'] })
  document.addEventListener('visibilitychange', refresh)
  window.addEventListener('scroll', fall, { passive: true })
  bay.addEventListener('pointerdown', event => {
    if (!event.target.closest('button')) blow()
  }, { passive: true })
  reduced.addEventListener('change', refresh)
})()
