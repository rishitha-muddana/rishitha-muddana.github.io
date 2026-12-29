// Called by the portfolio's section tracker. Keep a single interactive guide,
// including the existing hints, focus behavior and butterfly/firefly perch.
function attachDockGuide(button, reduced, placeHint) {
  const root = document.documentElement
  const rail = document.querySelector('.rail')
  const stops = Array.from(rail.querySelectorAll('a,button'))
  const sections = stops.slice(0, -1).map(item => document.querySelector(item.hash))
  const slot = button.closest('.wave-slot')
  const head = button.querySelector('.face')
  const expression = head.querySelector('i')
  const accent = button.querySelector('.reaction')
  // Screen sides. The portrait and laptop grip supply the busy hands.
  // Only free arms can swing or wave.
  const leftArm = button.querySelector('.left-arm')
  const rightArm = button.querySelector('.right-arm')
  const freeArms = {
    home: [leftArm], experience: [], projects: [rightArm], tools: [leftArm],
    education: [leftArm, rightArm], about: [], contact: [leftArm]
  }
  const standing = () => root.classList.contains('is-away')
  const still = () => reduced.matches || root.classList.contains('bay-paused')
  const clamp = value => Math.max(0, Math.min(1, value))
  let current = 0, preview = -1, releaseTimer, gestureTimer, sparkle, nod, wave
  let frame = 0, last = 0, flight, x, pace = 0, stride = 0
  let floor, centers, size, approach = 0

  function measure() {
    floor = rail.getBoundingClientRect().top + 1
    centers = stops.map(item => {
      const box = item.getBoundingClientRect()
      return box.left + box.width / 2
    })
    size = button.offsetWidth
  }

  function gesture() {
    if (still() || flight) return
    sparkle?.cancel()
    nod?.cancel()
    const pose = button.dataset.pose
    const happy = pose === 'education'
    wave?.cancel()
    const [freeArm] = freeArms[pose]
    if (standing() && freeArm) {
      const sign = freeArm === rightArm ? -1 : 1
      wave = freeArm.animate(
        [0, 66, 42, 64, 0].map(angle => ({ rotate: sign * angle + 'deg' })),
        { duration: 640, easing: 'ease-in-out' }
      )
    }
    // Move the grip with the prop when neither arm is free.
    const greeting = standing() && !freeArm ? button : head
    nod = greeting.animate([
      { translate: '0 0', rotate: '0deg' },
      { translate: happy ? '0 -3px' : '0 -1.5px', rotate: happy ? '8deg' : '-6deg', offset: .36 },
      { translate: '0 0', rotate: '2deg', offset: .72 },
      { translate: '0 0', rotate: '0deg' }
    ], { duration: 440, easing: 'ease-in-out' })
    sparkle = accent.animate([
      { opacity: 0, scale: .2, translate: '1px 4px', rotate: '-16deg' },
      { opacity: 1, scale: 1.04, translate: '0 -1px', rotate: '3deg', offset: .32 },
      { opacity: .95, scale: .91, translate: '-1px -4px', offset: .60 },
      { opacity: 0, scale: .25, translate: '-2px -10px', rotate: '14deg' }
    ], { duration: happy ? 810 : 640, easing: 'ease-out' })
  }

  function pose() {
    const i = preview >= 0 ? preview : standing() ? current : 0
    const cell = i > 0 && i < sections.length ? i - 1 : -1
    const name = sections[cell + 1].id
    if (button.dataset.pose === name) return
    wave?.cancel()
    nod?.cancel()
    button.dataset.pose = name
    for (const arm of [leftArm, rightArm]) {
      arm.style.display = freeArms[name].includes(arm) ? '' : 'none'
    }
    head.classList.toggle('alternate', cell >= 0)
    if (cell >= 0) {
      expression.style.backgroundPosition = (cell % 3 * 50) + '% ' + (Math.floor(cell / 3) * 100) + '%'
    }
    clearTimeout(gestureTimer)
    if (standing() || preview >= 0) gestureTimer = setTimeout(gesture, 145)
  }

  function aim(index) {
    clearTimeout(releaseTimer)
    stops[preview]?.classList.remove('peek')
    preview = index
    stops[index]?.classList.add('peek')
    pose()
    request()
  }
  function release(delay) {
    clearTimeout(releaseTimer)
    releaseTimer = setTimeout(() => aim(-1), delay)
  }

  stops.forEach((item, index) => {
    item.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') aim(index)
    })
    item.addEventListener('pointerdown', event => {
      aim(index)
      if (event.pointerType !== 'mouse') release(800)
    }, { passive: true })
    item.addEventListener('pointercancel', () => release(0))
    item.addEventListener('focus', () => {
      if (item.matches(':focus-visible')) aim(index)
    })
    item.addEventListener('blur', () => release(30))
    item.addEventListener('click', () => release(650))
  })
  rail.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') release(105)
  })
  button.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && standing()) gesture()
  })
  button.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse') gesture()
  }, { passive: true })
  // A tiny acknowledgement when a visitor investigates a project or skill.
  // Ignore movement between parts of one control and rapid passes over a row.
  let lastHello = 0
  function acknowledge(event) {
    if (!standing() || preview >= 0 || performance.now() - lastHello < 1500) return
    const control = event.target.closest('.opener,.open-project,.tools button,.places button,.copy,.signature')
    if (!control || control.contains(event.relatedTarget)) return
    lastHello = performance.now()
    gesture()
  }
  document.addEventListener('pointerover', acknowledge, { passive: true })
  document.addEventListener('focusin', acknowledge)

  // Move toward the next stop over the last part of a section, then settle
  // directly above its icon. Short steps respond to actual distance travelled.
  function approachNext() {
    const next = sections[current + 1]
    approach = 0
    if (!next || !standing() || still()) return
    const threshold = Math.min(320, innerHeight * .34)
    const edge = next.getBoundingClientRect().top - threshold
    const progress = clamp(1 - edge / Math.min(innerHeight * .28, 205))
    approach = progress * progress * (3 - 2 * progress)
  }
  function target() {
    if (preview >= 0) return centers[preview]
    const from = centers[current]
    return from + ((centers[current + 1] ?? from) - from) * approach
  }
  function request() {
    if (!frame && (standing() || flight)) frame = requestAnimationFrame(move)
  }
  function legs(angle, left, right, tilt) {
    button.style.setProperty('--swing', angle.toFixed(2) + 'deg')
    button.style.setProperty('--lift-l', -left.toFixed(2) + 'px')
    button.style.setProperty('--lift-r', -right.toFixed(2) + 'px')
    button.style.setProperty('--tilt', tilt.toFixed(2) + 'deg')
  }

  function move(now) {
    frame = 0
    const dt = Math.min(.045, (now - last) / 1000 || .016)
    last = now
    const destination = target()
    let centerY = floor - size * .98
    let shift = 0, scale = 1, lean = 0
    if (flight) {
      const t = still() ? 1 : clamp((now - flight.start) / flight.duration)
      // The greeting slot continues to move during a reverse jump.
      const home = !standing() && slot.getBoundingClientRect()
      const endX = home ? home.left + home.width / 2 : destination
      const endY = home ? home.top + home.width / 2 : centerY
      const arc = 4 * t * (1 - t)
      const across = t * t * (3 - 2 * t)
      x = flight.x + (endX - flight.x) * across
      centerY = flight.y + (endY - flight.y) * t - arc * flight.height
      lean = Math.sign(endX - flight.x) * 8 * Math.sin(2 * Math.PI * t)
      scale = 1 + (flight.width / size - 1) * (1 - across)
      legs(24 * arc, 6 * arc, 1 * arc, -lean * .5)
      if (t === 1) {
        flight = null
        button.classList.remove('leaping')
        if (home) {
          button.style.transform = ''
          button.style.transformOrigin = ''
          placeHint()
          return
        }
        if (!still()) {
          button.animate([
            { scale: '1' }, { scale: '1.07 .90', offset: .24 },
            { scale: '.98 1.04', offset: .61 }, { scale: '1' }
          ], { duration: 275, easing: 'ease-out' })
          gesture()
        }
      }
    } else {
      const distance = destination - x
      const step = still() || Math.abs(distance) < .25 ? distance
        : Math.sign(distance) * Math.min(530 * dt, Math.abs(distance) * (1 - Math.exp(-13 * dt)))
      x += step
      pace = still() ? 0 : Math.max(Math.min(1, Math.abs(step) / dt / 93), pace - dt * 7)
      stride += Math.abs(step) * Math.PI / 13
      const foot = Math.sin(stride) * pace
      const lift = Math.cos(stride) * pace
      shift = -1.6 * Math.abs(lift)
      lean = Math.sign(step) * 4 * pace
      legs(foot * 19, Math.max(0, lift * 6), Math.max(0, -lift * 6), -lean * .48)
    }
    if (standing()) {
      button.style.transform = 'translate3d(' + (x - size / 2) + 'px,' +
        (centerY - size / 2 + shift) + 'px,0) rotate(' + lean + 'deg) scale(' + scale + ')'
    } else {
      const anchor = slot.getBoundingClientRect()
      button.style.transform = 'translate3d(' + (x - anchor.left - size / 2) + 'px,' +
        (centerY - anchor.top - size / 2) + 'px,0) rotate(' + lean + 'deg) scale(' + scale + ')'
    }
    if (flight || Math.abs(destination - x) > .01 || pace > 0) request()
    else placeHint()
  }

  function jump(away, animate) {
    const from = head.getBoundingClientRect()
    root.classList.toggle('is-away', away)
    button.style.transform = ''
    button.style.transformOrigin = away ? '50% 34%' : '50% 50%'
    measure()
    approachNext()
    pose()
    last = 0
    pace = 0
    flight = null
    cancelAnimationFrame(frame)
    frame = 0
    button.classList.remove('leaping')
    legs(0, 0, 0, 0)
    x = target()
    if (animate && !still() && from.bottom > 0 && from.top < innerHeight) {
      flight = {
        x: from.left + from.width / 2,
        y: from.top + from.height / 2,
        width: from.width,
        start: performance.now(),
        height: Math.min(174, innerHeight * .23, Math.max(44, from.top * .78)),
        duration: away ? 710 : 590
      }
      button.classList.add('leaping')
      move(flight.start)
    } else if (away) move(performance.now())
    else button.style.transformOrigin = ''
  }

  function resize() {
    measure()
    approachNext()
    request()
  }
  new ResizeObserver(resize).observe(rail)
  window.addEventListener('resize', resize)
  window.addEventListener('scroll', () => {
    if (standing()) {
      approachNext()
      request()
    }
  }, { passive: true })
  reduced.addEventListener('change', resize)
  measure()
  pose()
  return {
    jump,
    section(name) {
      current = Math.max(0, sections.findIndex(section => section.id === name))
      approachNext()
      pose()
      request()
    }
  }
}
