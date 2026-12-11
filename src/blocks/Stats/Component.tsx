import { GridLines } from '@/components/motion/GridLines'
import { NumberTicker } from '@/components/motion/NumberTicker'
import { Reveal } from '@/components/motion/Reveal'
import type { StatsBlock } from '@/payload-types'
import styles from './styles.module.css'

export function StatsComponent({ eyebrow, heading, stats }: StatsBlock) {
  return (
    <section className={styles.section}>
      <GridLines cols={stats?.length ?? 4} />
      <div className={styles.wrap}>
        <div className={styles.head}>
          {eyebrow && (
            <Reveal>
              <p className={styles.eyebrow}>{eyebrow}</p>
            </Reveal>
          )}
          {heading && (
            <Reveal delay={0.08}>
              <h2 className={styles.heading}>{heading}</h2>
            </Reveal>
          )}
        </div>
        <div className={styles.grid}>
          {stats?.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <div className={styles.stat}>
                <NumberTicker
                  className={styles.num}
                  value={s.value}
                  prefix={s.prefix ?? undefined}
                  suffix={s.suffix ?? undefined}
                />
                <p className={styles.label}>{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
