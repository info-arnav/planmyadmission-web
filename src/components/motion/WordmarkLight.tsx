'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import styles from './WordmarkLight.module.css'

export function WordmarkLight({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [pos, setPos] = useState({ x: -9999, y: -9999 })
  const [fontSize, setFontSize] = useState(100)

  useLayoutEffect(() => {
    const fit = () => {
      if (!ref.current || !textRef.current) return
      const target = ref.current.getBoundingClientRect().width
      const el = textRef.current
      el.style.fontSize = '100px'
      const natural = el.scrollWidth
      el.style.fontSize = ''
      if (natural > 0) setFontSize((100 * target) / natural)
    }
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [label])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let scheduled = false

    const onMove = (e: MouseEvent) => {
      if (scheduled || !ref.current) return
      scheduled = true
      requestAnimationFrame(() => {
        if (ref.current) {
          const r = ref.current.getBoundingClientRect()
          setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
        }
        scheduled = false
      })
    }

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) window.addEventListener('mousemove', onMove)
        else window.removeEventListener('mousemove', onMove)
      }
    })
    if (ref.current) io.observe(ref.current)

    return () => {
      io.disconnect()
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  const reveal = `radial-gradient(circle 460px at ${pos.x}px ${pos.y}px, rgba(0,0,0,0.95), rgba(0,0,0,0.38) 55%, transparent 78%)`

  return (
    <div
      className={styles.wm}
      ref={ref}
      aria-hidden="true"
      style={{ maskImage: reveal, WebkitMaskImage: reveal }}
    >
      <span className={styles.text} ref={textRef} style={{ fontSize }}>
        {label}
      </span>
    </div>
  )
}
