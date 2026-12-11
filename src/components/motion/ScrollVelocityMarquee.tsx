'use client'

import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

import styles from './ScrollVelocityMarquee.module.css'

export function ScrollVelocityMarquee({
  children,
  axis = 'x',
  speed = 30,
  reverse = false,
  scrollReactive = true,
  className,
}: {
  children: ReactNode
  axis?: 'x' | 'y'
  speed?: number
  reverse?: boolean
  scrollReactive?: boolean
  className?: string
}) {
  const outer = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = outer.current
    const tr = track.current
    if (!el || !tr) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const horizontal = axis === 'x'

    let pos = 0
    let dragging = false
    let startClient = 0
    let startPos = 0
    let resumeAt = 0
    let hovering = false
    let hoverFactor = 1
    const dir = reverse ? -1 : 1
    let smoothV = 0
    let lastScroll = window.scrollY
    let raf = 0
    let last = performance.now()

    const half = () => (horizontal ? tr.scrollWidth : tr.scrollHeight) / 2
    const apply = () => {
      const h = half()
      if (h > 0) {
        pos = ((pos % h) + h) % h
        tr.style.transform = horizontal
          ? `translate3d(${-pos}px,0,0)`
          : `translate3d(0,${-pos}px,0)`
      }
    }

    const onDown = (e: PointerEvent) => {
      dragging = true
      startClient = horizontal ? e.clientX : e.clientY
      startPos = pos
      el.setPointerCapture(e.pointerId)
      el.classList.add(styles.dragging)
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      pos = startPos - ((horizontal ? e.clientX : e.clientY) - startClient)
      apply()
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      resumeAt = performance.now() + 800
      el.classList.remove(styles.dragging)
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    }
    const onEnter = () => (hovering = true)
    const onLeave = () => (hovering = false)
    const onWheel = (e: WheelEvent) => {
      const d = horizontal ? e.deltaX : e.deltaY
      if (!d) return
      e.preventDefault()
      pos += d
      apply()
    }

    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('mouseenter', onEnter)
    el.addEventListener('mouseleave', onLeave)
    el.addEventListener('wheel', onWheel, { passive: false })

    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t

      if (scrollReactive) {
        const sy = window.scrollY
        const rawV = (sy - lastScroll) / (dt || 0.016)
        lastScroll = sy
        smoothV += (rawV - smoothV) * 0.1
      }
      const velFactor = Math.min(Math.abs(smoothV) / 120, 8)

      const targetHF = hovering ? 0.3 : 1
      hoverFactor += (targetHF - hoverFactor) * 0.08

      if (!reduced && !dragging && t > resumeAt) {
        const moveBy = dir * speed * dt * (1 + velFactor) * hoverFactor
        pos += moveBy
        apply()
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('mouseenter', onEnter)
      el.removeEventListener('mouseleave', onLeave)
      el.removeEventListener('wheel', onWheel)
    }
  }, [axis, speed, reverse, scrollReactive])

  return (
    <div
      ref={outer}
      className={[styles.sloop, axis === 'x' ? styles.sx : styles.sy, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div ref={track} className={styles.track}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
