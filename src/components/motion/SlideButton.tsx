import Link from 'next/link'
import type { ReactNode } from 'react'

import styles from './SlideButton.module.css'

export function SlideButton({
  children,
  href = '#',
  variant = 'gradient',
  className,
  newTab,
}: {
  children: ReactNode
  href?: string
  variant?: 'gradient' | 'light' | 'outline' | 'dark'
  className?: string
  newTab?: boolean
}) {
  return (
    <Link
      className={[styles.sbtn, styles[variant], className].filter(Boolean).join(' ')}
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
    >
      <span className={styles.inner}>
        <span className={styles.lbl}>{children}</span>
        <span className={[styles.lbl, styles.dup].join(' ')} aria-hidden="true">
          {children}
        </span>
      </span>
    </Link>
  )
}
