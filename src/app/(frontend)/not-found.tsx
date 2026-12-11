import Link from 'next/link'

import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <>
      <section className={styles.nf}>
        <div className={styles.wrap}>
          <p className={styles.code}>404</p>
          <h1>Page not found</h1>
          <p className={styles.sub}>The page you are looking for does not exist or has moved.</p>
          <nav className={styles.links} aria-label="Helpful links">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
          </nav>
        </div>
      </section>
    </>
  )
}
