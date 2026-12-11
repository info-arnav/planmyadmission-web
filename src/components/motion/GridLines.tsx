import styles from './GridLines.module.css'

export function GridLines({ cols = 4, rows = 0 }: { cols?: number; rows?: number }) {
  return (
    <div className={styles.gridlines} aria-hidden="true">
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <span className={styles.v} key={`v${i}`} />
      ))}
      {rows > 0 &&
        Array.from({ length: rows + 1 }).map((_, i) => (
          <span className={styles.h} key={`h${i}`} style={{ top: `${(i / rows) * 100}%` }} />
        ))}
    </div>
  )
}
