import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

type Vec = { x: number; y: number; z: number }

const knotPoint = (t: number): Vec => {
  const p = 2
  const q = 3
  const c = Math.cos(q * t)
  return {
    x: (2 + c) * Math.cos(p * t),
    y: (2 + c) * Math.sin(p * t),
    z: Math.sin(q * t),
  }
}

const sub = (a: Vec, b: Vec): Vec => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z })

const cross = (a: Vec, b: Vec): Vec => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
})

const normalize = (v: Vec): Vec => {
  const length = Math.hypot(v.x, v.y, v.z) || 1
  return { x: v.x / length, y: v.y / length, z: v.z / length }
}

function buildKnot(segments: number, tube: number, radius: number): Vec[] {
  const points: Vec[] = []
  for (let i = 0; i < segments; i += 1) {
    const t = (i / segments) * Math.PI * 2
    const base = knotPoint(t)
    const next = knotPoint(t + 0.01)
    const tangent = normalize(sub(next, base))
    const up = Math.abs(tangent.y) > 0.9 ? { x: 1, y: 0, z: 0 } : { x: 0, y: 1, z: 0 }
    const normal = normalize(cross(tangent, up))
    const binormal = cross(tangent, normal)
    const phase = i * 0.6

    for (let j = 0; j < tube; j += 1) {
      const angle = (j / tube) * Math.PI * 2 + phase
      const cos = Math.cos(angle) * radius
      const sin = Math.sin(angle) * radius
      points.push({
        x: base.x + normal.x * cos + binormal.x * sin,
        y: base.y + normal.y * cos + binormal.y * sin,
        z: base.z + normal.z * cos + binormal.z * sin,
      })
    }
  }
  return points
}

export function AsciiOrb() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const coarse = window.matchMedia('(pointer: coarse)').matches
    const points = buildKnot(coarse ? 130 : 190, coarse ? 3 : 5, 0.3)
    const chars = '.:-=+*#%@'

    let width = 0
    let height = 0

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const onMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect()
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }
    const onLeave = () => {
      pointer.targetX = 0
      pointer.targetY = 0
    }

    wrap.addEventListener('pointermove', onMove)
    wrap.addEventListener('pointerleave', onLeave)

    const draw = (time: number) => {
      if (!width || !height) return

      pointer.x += (pointer.targetX - pointer.x) * 0.06
      pointer.y += (pointer.targetY - pointer.y) * 0.06

      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height / 2
      const scale = Math.min(width, height) / 8.4
      const fontSize = Math.max(9, Math.min(13, Math.min(width, height) / 46))
      ctx.font = `${fontSize}px "JetBrains Mono Variable", ui-monospace, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = '#ffb020'

      const ry = time * 0.32 + pointer.x * 0.8
      const rx = 0.5 + Math.sin(time * 0.28) * 0.09 + pointer.y * 0.45
      const cosY = Math.cos(ry)
      const sinY = Math.sin(ry)
      const cosX = Math.cos(rx)
      const sinX = Math.sin(rx)

      for (const point of points) {
        const x1 = point.x * cosY - point.z * sinY
        const z1 = point.x * sinY + point.z * cosY
        const y1 = point.y * cosX - z1 * sinX
        const z2 = point.y * sinX + z1 * cosX

        const depth = Math.min(1, Math.max(0, (z2 + 3.2) / 6.4))
        const perspective = 1 + z2 * 0.055
        const px = cx + x1 * perspective * scale
        const py = cy + y1 * perspective * scale
        const glyph = chars[Math.min(chars.length - 1, Math.floor(depth * chars.length))]

        ctx.globalAlpha = 0.1 + depth * 0.72
        ctx.fillText(glyph, px, py)
      }

      ctx.globalAlpha = 1
    }

    let raf = 0
    let last = 0
    let visible = true

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible || now - last < 24) return
      last = now
      draw(now / 1000)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(wrap)

    const onResize = () => {
      resize()
      if (reduced) draw(0)
    }
    window.addEventListener('resize', onResize)

    if (reduced) {
      draw(0)
    } else {
      raf = requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  return (
    <div className="orb" ref={wrapRef}>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="orb-label orb-label-tl">ascii://knot</span>
      <span className="orb-label orb-label-br">canvas2d · 40fps</span>
    </div>
  )
}
