'use client'

import { captureException } from '@sentry/nextjs'
import { useEffect } from 'react'

import styles from './not-found.module.css'

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    captureException(error)
  }, [error])

  return (
    <>
      <section className={styles.nf}>
        <div className={styles.wrap}>
          <p className={styles.code}>Error</p>
          <h1>Something went wrong</h1>
          <p className={styles.sub}>An unexpected error occurred. You can try again.</p>
          <nav className={styles.links}>
            <button onClick={reset} className={styles.retry}>
              Try again
            </button>
          </nav>
        </div>
      </section>
    </>
  )
}
