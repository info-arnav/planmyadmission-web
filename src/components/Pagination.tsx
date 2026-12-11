import Link from 'next/link'

import styles from './Pagination.module.css'

const href = (basePath: string, page: number) => (page <= 1 ? basePath : `${basePath}?page=${page}`)

export function Pagination({
  basePath,
  page,
  totalPages,
}: {
  basePath: string
  page: number
  totalPages: number
}) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav className={styles.nav} aria-label="Pagination">
      {page > 1 ? (
        <Link
          className={styles.arrow}
          href={href(basePath, page - 1)}
          rel="prev"
          aria-label="Previous page"
        >
          ‹
        </Link>
      ) : (
        <span className={`${styles.arrow} ${styles.disabled}`} aria-hidden>
          ‹
        </span>
      )}

      <ol className={styles.pages}>
        {pages.map((n) => (
          <li key={n}>
            {n === page ? (
              <span className={`${styles.page} ${styles.current}`} aria-current="page">
                {n}
              </span>
            ) : (
              <Link className={styles.page} href={href(basePath, n)}>
                {n}
              </Link>
            )}
          </li>
        ))}
      </ol>

      {page < totalPages ? (
        <Link
          className={styles.arrow}
          href={href(basePath, page + 1)}
          rel="next"
          aria-label="Next page"
        >
          ›
        </Link>
      ) : (
        <span className={`${styles.arrow} ${styles.disabled}`} aria-hidden>
          ›
        </span>
      )}
    </nav>
  )
}
