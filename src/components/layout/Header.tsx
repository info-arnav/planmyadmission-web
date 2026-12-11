'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

import { SlideButton } from '@/components/motion/SlideButton'
import styles from './Header.module.css'

type NavChild = { label: string; url: string }
type NavItem = { label: string; url?: string | null; children?: NavChild[] | null }

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={open ? [styles.chev, styles.up].join(' ') : styles.chev}
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Header({
  siteName,
  navItems,
  cta,
}: {
  siteName: string
  navItems: NavItem[]
  cta?: { label?: string | null; url?: string | null } | null
}) {
  const [onLight, setOnLight] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openSub, setOpenSub] = useState<number | null>(null)
  const [mOpenSub, setMOpenSub] = useState<number | null>(null)
  const ticking = useRef(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const check = () => {
      const probe = document.elementFromPoint(innerWidth / 2, 90)
      const dark = probe?.closest('[data-theme-dark], footer')
      setOnLight(!dark)
      ticking.current = false
    }
    const onScroll = () => {
      if (ticking.current) return
      ticking.current = true
      requestAnimationFrame(check)
    }
    addEventListener('scroll', onScroll, { passive: true })
    check()
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenSub(null)
        setMenuOpen(false)
      }
    }
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenSub(null)
        setMenuOpen(false)
      }
    }
    addEventListener('keydown', onKey)
    addEventListener('pointerdown', onDown)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('pointerdown', onDown)
    }
  }, [])

  const closeAll = () => {
    setMenuOpen(false)
    setOpenSub(null)
    setMOpenSub(null)
  }
  const hoverable = () => matchMedia('(hover: hover)').matches

  return (
    <div className={styles.outer} ref={rootRef}>
      <nav
        className={[styles.nav, onLight ? styles.onLight : '', menuOpen ? styles.menuOpen : '']
          .filter(Boolean)
          .join(' ')}
        aria-label="Main"
      >
        <Link className={styles.logo} href="/" onClick={closeAll}>
          {siteName}
        </Link>
        <ul className={styles.links}>
          {navItems.map((item, i) => {
            const hasChildren = (item.children?.length ?? 0) > 0
            if (!hasChildren) {
              return (
                <li key={item.label}>
                  <Link href={item.url || '/'}>{item.label}</Link>
                </li>
              )
            }
            const open = openSub === i
            return (
              <li
                key={item.label}
                className={open ? [styles.hasSub, styles.open].join(' ') : styles.hasSub}
                onMouseEnter={() => hoverable() && setOpenSub(i)}
                onMouseLeave={() => hoverable() && setOpenSub(null)}
              >
                <button aria-expanded={open} onClick={() => setOpenSub(open ? null : i)}>
                  {item.label} <Chevron open={open} />
                </button>
                <div className={styles.subpanel}>
                  {item.children?.map((c) => (
                    <Link key={c.label} href={c.url} onClick={closeAll}>
                      {c.label}
                    </Link>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
        <div className={styles.right}>
          {cta?.label && cta.url && (
            <SlideButton href={cta.url} variant="gradient" className={styles.navCta}>
              {cta.label}
            </SlideButton>
          )}
          <button
            className={styles.burger}
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
      <div className={menuOpen ? [styles.mnav, styles.mnavOpen].join(' ') : styles.mnav}>
        {navItems.map((item, i) => {
          const hasChildren = (item.children?.length ?? 0) > 0
          if (!hasChildren) {
            return (
              <Link
                className={styles.mItem}
                key={item.label}
                href={item.url || '/'}
                onClick={closeAll}
              >
                {item.label}
              </Link>
            )
          }
          const open = mOpenSub === i
          return (
            <div key={item.label}>
              <button
                className={styles.mItem}
                aria-expanded={open}
                onClick={() => setMOpenSub(open ? null : i)}
              >
                {item.label} <Chevron open={open} />
              </button>
              <div className={open ? [styles.mSub, styles.mSubOpen].join(' ') : styles.mSub}>
                {item.children?.map((c) => (
                  <Link key={c.label} href={c.url} onClick={closeAll}>
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
        {cta?.label && cta.url && (
          <SlideButton href={cta.url} variant="gradient" className={styles.mCta}>
            {cta.label}
          </SlideButton>
        )}
      </div>
    </div>
  )
}
