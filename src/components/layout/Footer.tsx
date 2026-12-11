import Link from 'next/link'
import type { ReactNode } from 'react'

import { CopyrightYear } from './CopyrightYear'
import { WordmarkLight } from '@/components/motion/WordmarkLight'
import type { Footer as FooterType, SiteSetting } from '@/payload-types'
import styles from './Footer.module.css'

const socialIcon = (platform?: string | null): ReactNode => {
  if (platform === 'LinkedIn')
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14.8H.2V8zm7.6 0h4.4v2h.06c.62-1.16 2.12-2.4 4.36-2.4 4.66 0 5.52 3.06 5.52 7.04v8.16h-4.6v-7.24c0-1.72-.04-3.94-2.4-3.94-2.4 0-2.78 1.88-2.78 3.82v7.36H7.8V8z" />
      </svg>
    )
  if (platform === 'Instagram')
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.62 2.16 15.24 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.18 8.8 2.16 12 2.16zm0 3.64A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 3.99zm6.4-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z" />
      </svg>
    )
  if (platform === 'X')
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.6l5.24 6.93 6.06-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z" />
      </svg>
    )
  return platform
}

export function Footer({ footer, settings }: { footer: FooterType; settings: SiteSetting }) {
  return (
    <footer className={styles.footer} id="footer">
      <WordmarkLight label={settings.siteName.toUpperCase()} />
      <div className={styles.wrap}>
        <div className={styles.cols}>
          {footer.columns?.map((col) => (
            <div className={styles.col} key={col.id}>
              <p className={styles.h}>{col.label}</p>
              <ul>
                {col.links?.map((l) => (
                  <li key={l.id}>
                    <Link
                      href={l.url}
                      target={l.newTab ? '_blank' : undefined}
                      rel={l.newTab ? 'noopener noreferrer' : undefined}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {(settings.socialLinks?.length ?? 0) > 0 && (
            <div className={`${styles.col} ${styles.connect}`}>
              <div className={`${styles.cell} ${styles.socials}`}>
                {settings.socialLinks?.map((s) => (
                  <Link
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.platform ?? 'Social'}
                  >
                    {socialIcon(s.platform)}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className={styles.bottom}>
          <address>
            © <CopyrightYear /> {settings.siteName}
          </address>
        </div>
      </div>
    </footer>
  )
}
