'use client'

import NumberFlow from '@number-flow/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'

export function NumberTicker({
  value,
  prefix,
  suffix,
  duration = 1.6,
  className,
}: {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const timing = { duration: duration * 1000, easing: 'cubic-bezier(.22,1,.36,1)' }
  return (
    <span ref={ref} className={className}>
      <NumberFlow
        value={inView ? value : 0}
        prefix={prefix}
        suffix={suffix}
        transformTiming={timing}
        spinTiming={timing}
        opacityTiming={{ duration: 400, easing: 'ease-out' }}
      />
    </span>
  )
}
