import { useEffect, useRef } from 'react'
import { draw, starfield } from '../art'

export const scenes = ['Orbit', 'Nebula', 'San Francisco']

export default function Current({scene, light}: {scene: number, light: boolean}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const stars = useRef<HTMLCanvasElement>(null)
  const settings = useRef({ scene, light })
  const wake = useRef<() => void>()
  useEffect(() => {
    settings.current = {scene, light}
    wake.current?.()
  }, [scene, light])

  useEffect(() => {
    const wave = canvas.current!
    const sky = stars.current!
    const ctx = wave.getContext('2d')
    const backdrop = sky.getContext('2d')
    if (!ctx || !backdrop) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let active = settings.current.scene, previous = active
    let last = 0, time = 0, travel = 0, mix = 1, frame = 0, visible = false
    const pointer: [number, number] = [.5, 0]
    const aim = [.5, 0]
    const tick = (now: number) => {
      if (now-last > 31) {
        const dt = Math.min(.05, (now-last)/1000)
        last = now
        if (settings.current.scene !== active) {
          previous = active
          active = settings.current.scene
          mix = 0
        }
        mix = motion.matches ? 1 : Math.min(1, mix + dt/1.12)
        const burst = Math.sin(mix*Math.PI)
        travel += dt * burst
        if (!motion.matches) time += dt
        pointer[0] += .1*(aim[0]-pointer[0])
        pointer[1] += .1*(aim[1]-pointer[1])
        const isLight = settings.current.light
        starfield(backdrop, sky.clientWidth, sky.clientHeight, time, travel, burst, isLight)
        draw(ctx, wave.clientWidth, wave.clientHeight, time, active, pointer, isLight, previous, mix*mix*(3-2*mix))
      }
      if (visible && !motion.matches) frame = requestAnimationFrame(tick)
    }
    function refresh() {
      cancelAnimationFrame(frame)
      last = -100
      if (visible) frame = requestAnimationFrame(tick)
    }
    wake.current = refresh
    function resize() {
      const scale = Math.min(2, window.devicePixelRatio)
      for (const element of [wave, sky]) {
        element.width = Math.round(element.clientWidth*scale)
        element.height = Math.round(element.clientHeight*scale)
        element.getContext('2d')!.setTransform(scale,0,0,scale,0,0)
      }
      refresh()
    }
    function bend(event: PointerEvent) {
      if (motion.matches) return
      const bounds = wave.getBoundingClientRect()
      aim[0] = (event.clientX-bounds.left)/bounds.width
      aim[1] = (event.clientY-bounds.top)/bounds.height*2-1
    }
    function relax() { aim[1] = 0 }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    const size = new ResizeObserver(resize)
    size.observe(wave)
    size.observe(sky)
    intersection.observe(sky)
    motion.addEventListener('change', refresh)
    wave.addEventListener('pointermove', bend)
    wave.addEventListener('pointerleave', relax)
    return () => {
      wake.current = undefined
      intersection.disconnect()
      size.disconnect()
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', refresh)
      wave.removeEventListener('pointermove', bend)
      wave.removeEventListener('pointerleave', relax)
    }
  }, [])
  return <>
    <div className="worlds" aria-hidden="true">
      <div className="world orbit" />
      <div className="world nebula" />
      <div className="world bay" />
    </div>
    <canvas ref={stars} className="stars" aria-hidden="true" />
    <canvas ref={canvas} className="current" aria-hidden="true" />
  </>
}
